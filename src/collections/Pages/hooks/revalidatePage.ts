import type { CollectionAfterChangeHook, CollectionAfterDeleteHook } from 'payload'

import { revalidatePath, revalidateTag } from 'next/cache'

import type { Page } from '../../../payload-types'

export const revalidatePage: CollectionAfterChangeHook<Page> = ({
  doc,
  previousDoc,
  req: { payload, context },
}) => {
  if (!context.disableRevalidate) {
    // The header and footer cache their links with the linked page populated
    // (slug, status). Refresh them so a renamed, published or unpublished
    // page (e.g. a Privacy page in the legal links) shows up correctly.
    // Only when a published version is involved: a draft can't appear in
    // them, and the admin "Create new" view saves a draft *during render*,
    // where Next.js forbids revalidateTag (it broke page creation).
    if (doc._status === 'published' || previousDoc?._status === 'published') {
      revalidateTag('global_header', 'max')
      revalidateTag('global_footer', 'max')
    }

    if (doc._status === 'published') {
      const path = doc.slug === 'home' ? '/' : `/${doc.slug}`

      payload.logger.info(`Revalidating page at path: ${path}`)

      revalidatePath(path)
      revalidateTag('pages-sitemap', 'max')
    }

    // If the page was previously published, we need to revalidate the old path
    if (previousDoc?._status === 'published' && doc._status !== 'published') {
      const oldPath = previousDoc.slug === 'home' ? '/' : `/${previousDoc.slug}`

      payload.logger.info(`Revalidating old page at path: ${oldPath}`)

      revalidatePath(oldPath)
      revalidateTag('pages-sitemap', 'max')
    }
  }
  return doc
}

export const revalidateDelete: CollectionAfterDeleteHook<Page> = ({ doc, req: { context } }) => {
  if (!context.disableRevalidate) {
    const path = doc?.slug === 'home' ? '/' : `/${doc?.slug}`
    revalidatePath(path)
    revalidateTag('pages-sitemap', 'max')
    revalidateTag('global_header', 'max')
    revalidateTag('global_footer', 'max')
  }

  return doc
}
