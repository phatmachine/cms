import configPromise from '@payload-config'
import { getPayload } from 'payload'
import React from 'react'

import type { Category, Post, StudyCardsBlock as Props } from '@/payload-types'

import { CMSLink } from '@/components/Link'
import { Media } from '@/components/Media'
import { resolvePostImage } from '@/utilities/defaultPostImage'

// A category's own dot colour wins; without one, dots cycle through the
// colourway as in the design.
const dots = ['bg-cw-blue', 'bg-cw-grey-dark', 'bg-cw-accent']
const categoryDot: Record<NonNullable<Category['colour']>, string> = {
  blue: 'bg-cw-blue',
  grey: 'bg-cw-grey-dark',
  ink: 'bg-cw-ink',
  teal: 'bg-cw-accent',
  yellow: 'bg-cw-yellow',
}

/**
 * Colourway post cards (FieldUnit.dc.html, "Current studies"): a row of
 * three cards, each a 4:5 photo over a numbered category label, an uppercase
 * title and the post's SEO description.
 */
export const StudyCardsBlock: React.FC<Props> = async ({
  categories,
  enableLink,
  heading,
  limit,
  link,
  populateBy,
  selectedDocs,
}) => {
  let posts: Post[] = []

  if (populateBy === 'selection') {
    posts = (selectedDocs || []).filter((p): p is Post => typeof p === 'object' && p !== null)
  } else {
    const payload = await getPayload({ config: configPromise })
    const categoryIds = categories?.map((c) => (typeof c === 'object' ? c.id : c)) || []
    const result = await payload.find({
      collection: 'posts',
      depth: 1,
      limit: limit || 3,
      overrideAccess: false,
      sort: '-publishedAt',
      ...(categoryIds.length ? { where: { categories: { in: categoryIds } } } : {}),
    })
    posts = result.docs
  }

  if (!posts.length) return null

  return (
    <section className="cw-scope px-3 pb-[120px]">
      <div className="flex items-end justify-between gap-6 px-5 pb-7">
        <h2 className="m-0 font-rtm-display text-[clamp(32px,3.6vw,56px)] font-black uppercase leading-[0.9] tracking-[-0.04em] text-cw-ink">
          {heading}
        </h2>
        {enableLink && link && (
          <CMSLink
            {...link}
            appearance="inline"
            className="cw-m whitespace-nowrap border-b border-current pb-[3px] text-cw-muted no-underline hover:text-cw-ink"
          />
        )}
      </div>
      <div className="grid grid-cols-3 gap-3 max-md:grid-cols-1">
        {posts.map((post, i) => {
          const category = post.categories?.find((c): c is Category => typeof c === 'object')
          const categoryTitle = category?.title ?? null
          const dot = category?.colour ? categoryDot[category.colour] : dots[i % dots.length]
          const number = String(i + 1).padStart(3, '0')
          return (
            <a
              className="cw-card flex flex-col bg-cw-card text-cw-ink no-underline"
              href={`/posts/${post.slug}`}
              key={post.id}
            >
              <div className="relative aspect-[4/5] overflow-hidden">
                <Media
                  alt=""
                  fill
                  imgClassName="cw-zoom object-cover [filter:sepia(0.2)_contrast(1)]"
                  resource={resolvePostImage(post.heroImage, post.meta?.image)}
                  size="(max-width: 768px) 100vw, 33vw"
                />
              </div>
              <div className="px-[22px] pt-[22px] pb-[26px]">
                <div className="cw-m mb-3.5 flex justify-between text-cw-muted">
                  <span>
                    [{number}]{categoryTitle ? ` ${categoryTitle}` : ''}
                  </span>
                  <span aria-hidden="true" className={`cw-dot ${dot}`} />
                </div>
                <h3 className="m-0 mb-2.5 font-rtm-display text-[28px] font-bold uppercase leading-[1.05] tracking-[-0.02em]">
                  {post.title}
                </h3>
                {post.meta?.description && (
                  <p className="m-0 text-[16px] leading-normal text-cw-body">{post.meta.description}</p>
                )}
              </div>
            </a>
          )
        })}
      </div>
    </section>
  )
}
