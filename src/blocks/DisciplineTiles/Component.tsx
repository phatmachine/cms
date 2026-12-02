import React from 'react'

import type { DisciplineTilesBlock as Props, Media as MediaType } from '@/payload-types'

import { CMSLink, resolveHref } from '@/components/Link'
import { Media } from '@/components/Media'
import { cn } from '@/utilities/ui'

import { asTone, lines, toneClass } from './tones'

const isMedia = (value: unknown): value is MediaType => Boolean(value) && typeof value === 'object'

const titleClass =
  'font-rtm-display text-[clamp(22px,2vw,30px)] font-black uppercase leading-[0.92] tracking-[-0.03em] text-cw-paper'

/**
 * Colourway tiles (FieldUnit.dc.html, section 3): up to four 3:4 colour
 * cards. A photo is greyscaled and multiplied into the card colour; a tile
 * without one can carry a yellow serif quote instead.
 */
export const DisciplineTilesBlock: React.FC<Props> = ({ countLabel, heading, tiles }) => {
  if (!tiles?.length) return null

  return (
    <section className="cw-scope px-3 pb-[120px]">
      {(heading || countLabel) && (
        <div className="flex items-end justify-between px-5 pb-7">
          {heading && (
            <h2 className="m-0 font-rtm-display text-[clamp(32px,3.6vw,56px)] font-black uppercase leading-[0.9] tracking-[-0.04em] text-cw-ink">
              {lines(heading).map((l, i) => (
                <React.Fragment key={i}>
                  {i > 0 && <br />}
                  {l}
                </React.Fragment>
              ))}
            </h2>
          )}
          {countLabel && <span className="cw-m text-cw-muted">{countLabel}</span>}
        </div>
      )}

      <div className="grid grid-cols-4 gap-3 max-lg:grid-cols-2">
        {tiles.map((tile, i) => {
          const tone = asTone(tile.tone)
          const image = isMedia(tile.image) ? tile.image : null
          // Over a grey photo the title is blended "difference" so it stays legible.
          const blendTitle = tone === 'grey' && image

          const inner = (
            <>
              {image && (
                <div className="cw-duo">
                  <Media
                    alt=""
                    fill
                    htmlElement={null}
                    imgClassName="object-cover"
                    resource={image}
                    size="(max-width: 1024px) 50vw, 25vw"
                  />
                </div>
              )}
              <div className="absolute inset-0 flex flex-col justify-between p-[22px]">
                <span className="cw-m flex justify-between">
                  {tile.number && <span>( {tile.number} )</span>}
                  {tile.quote && (
                    <span aria-hidden="true" className="flex gap-1.5">
                      <span className="cw-dot bg-cw-blue" />
                      <span className="cw-dot bg-cw-grey" />
                      <span className="cw-dot bg-cw-accent" />
                      <span className="cw-dot bg-cw-yellow" />
                    </span>
                  )}
                </span>
                {tile.quote && (
                  <span className="font-cw-serif text-[clamp(20px,1.9vw,28px)] leading-[1.15] text-cw-yellow">
                    {tile.quote}
                  </span>
                )}
                <span className={cn(titleClass, blendTitle && 'text-cw-paper mix-blend-difference')}>
                  {lines(tile.title).map((l, j) => (
                    <React.Fragment key={j}>
                      {j > 0 && <br />}
                      {l}
                    </React.Fragment>
                  ))}
                </span>
              </div>
            </>
          )

          const className = cn('cw-card cw-tile block aspect-[3/4] no-underline', toneClass[tone])

          // A tile whose link can't resolve still renders, just without the link.
          return tile.enableLink && resolveHref(tile.link) ? (
            <CMSLink key={i} {...tile.link} appearance="inline" className={className} label={null}>
              {inner}
            </CMSLink>
          ) : (
            <div className={className} key={i}>
              {inner}
            </div>
          )
        })}
      </div>
    </section>
  )
}
