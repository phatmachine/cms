import { MongoClient } from 'mongodb'

/**
 * One-off migration: the exit-guide app logo used to default to 160px
 * (`exitGuide.subject.logoWidth` defaultValue + render fallback). Both are now
 * 300px in code (see Subject.tsx / exitGuideFields.ts), but posts saved before
 * that change still carry `logoWidth: 160` in the database, and a stored value
 * always beats the code fallback — so those pages keep rendering at 160px.
 *
 * This script rewrites the stored 160 to 300 on every post that has it, in both
 * the live `posts` collection (what the site serves) and `_posts_versions`
 * (so a pending draft that gets published later can't resurrect 160). Posts
 * with any other explicit width (a deliberate per-post override) and posts with
 * no width set (they pick up the 300px fallback automatically) are untouched.
 * Idempotent: once nothing is at 160 any more, it changes nothing.
 *
 * Why it talks to MongoDB directly instead of the Payload API: a stored value
 * can only change in the database, and `payload.update()` runs field
 * validation, which rejects live writes on exit-guide posts that are missing a
 * now-required field (e.g. Why Exit > Video) — pre-existing data the schema no
 * longer accepts. A direct `$set` touches only `logoWidth` and can't trip
 * validation. Post pages are `force-dynamic`, so skipping the revalidate hook
 * is safe (nothing is cached).
 *
 * Preview first with DRY_RUN=1 (the env var, not a flag — `payload run`
 * swallows a bare --dry-run).
 *
 * Run it against the database the site actually reads, e.g. on the server:
 *   DATABASE_URI='mongodb://...' npm run payload -- run scripts/set-exit-guide-logo-width.ts
 */

const OLD_WIDTH = 160
const NEW_WIDTH = 300

const dryRun = process.env.DRY_RUN === '1'

async function main() {
  const uri = process.env.DATABASE_URI
  if (!uri) {
    console.error('DATABASE_URI is not set — point it at the database the site reads (see .env)')
    process.exit(1)
  }

  const client = new MongoClient(uri)
  await client.connect()
  const db = client.db()

  const collections = [
    { name: 'posts', path: 'exitGuide.subject.logoWidth' },
    { name: '_posts_versions', path: 'version.exitGuide.subject.logoWidth' },
  ]

  let total = 0
  for (const { name, path } of collections) {
    const col = db.collection(name)
    const filter = { [path]: OLD_WIDTH }
    const count = await col.countDocuments(filter)
    if (count === 0) {
      console.log(`${name}: no documents at logoWidth ${OLD_WIDTH} — nothing to do`)
      continue
    }
    const sample = await col
      .find(filter, { projection: { slug: 1, 'version.slug': 1 } })
      .limit(20)
      .toArray()
    console.log(
      `${name}: ${count} document(s) at logoWidth ${OLD_WIDTH}${dryRun ? ' (dry run — nothing will be written)' : ''}`,
    )
    for (const doc of sample) {
      console.log(`  - ${doc.slug ?? doc.version?.slug ?? doc._id}`)
    }
    if (!dryRun) {
      const res = await col.updateMany(filter, {
        $set: { [path]: NEW_WIDTH, updatedAt: new Date() },
      })
      console.log(`  -> updated ${res.modifiedCount} document(s) to ${NEW_WIDTH}px`)
      total += res.modifiedCount
    } else {
      total += count
    }
  }

  await client.close()
  console.log(dryRun ? `Dry run: ${total} document(s) would be updated.` : `Done: ${total} document(s) updated.`)
  process.exit(0)
}

await main()
