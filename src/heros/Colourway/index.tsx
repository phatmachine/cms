import React from 'react'

import type { Media as MediaType, Page } from '@/payload-types'

import { CMSLink } from '@/components/Link'
import { Media } from '@/components/Media'
import RichText from '@/components/RichText'

const isMediaObject = (value: unknown): value is MediaType =>
  Boolean(value) && typeof value === 'object'

const titleClass =
  '[&_h1]:relative [&_h1]:z-[2] [&_h1]:m-0 [&_h1]:w-full [&_h1]:font-rtm-display [&_h1]:font-black [&_h1]:uppercase [&_h1]:text-[min(21.5vw,30vh)] [&_h1]:leading-[0.78] [&_h1]:tracking-[-0.06em] [&_h1]:text-center [&_h1]:text-cw-paper [&_h1]:mix-blend-difference ' +
  '[&_p]:relative [&_p]:z-[2] [&_p]:mx-auto [&_p]:mt-6 [&_p]:max-w-[52ch] [&_p]:text-center [&_p]:font-cw-serif [&_p]:text-[clamp(17px,1.6vw,22px)] [&_p]:leading-[1.4] [&_p]:text-cw-paper'

/**
 * Colourway hero (design canvas FieldUnit.dc.html, section 1): full-screen
 * sepia photo or video, the H1 set as large as the viewport allows and
 * blended "difference", a light pill and an eyebrow bottom-left, mono meta
 * bottom-right. Pulls up under the fixed nav like the other full-bleed heroes.
 */
export const ColourwayHero: React.FC<Page['hero']> = ({
  colourwaySettings,
  eyebrow,
  links,
  richText,
}) => {
  const video =
    colourwaySettings?.backgroundType === 'video' && isMediaObject(colourwaySettings.video)
      ? colourwaySettings.video
      : null
  // Only the Colourway image field: the hero's generic `media` field is hidden
  // for this type, so falling back to it would show a photo editors can't change.
  const image =
    !video && isMediaObject(colourwaySettings?.image) ? colourwaySettings.image : null
  const primary = links?.[0]?.link

  return (
    <section className="cw-scope relative mt-[calc((var(--header-height)+4rem)*-1)] flex h-screen min-h-[620px] items-center justify-center overflow-hidden bg-rtm-ground-hero px-[1.5vw]">
      {video && (
        <Media
          fill
          resource={video}
          videoClassName="z-[1] [filter:sepia(0.3)_contrast(1.05)_brightness(0.9)] opacity-[0.85]"
        />
      )}
      {image && (
        <Media
          fill
          imgClassName="z-[1] object-cover [filter:sepia(0.3)_contrast(1.05)_brightness(0.9)] opacity-[0.85]"
          priority
          resource={image}
        />
      )}

      {richText && (
        <RichText
          // No z-index here: it would create a stacking context and the h1's
          // `difference` blend would only blend inside this empty wrapper.
          className={`relative mt-[-2vh] w-full ${titleClass}`}
          data={richText}
          enableGutter={false}
          enableProse={false}
        />
      )}

      {(primary || eyebrow) && (
        <div className="absolute bottom-7 left-8 z-[3] flex flex-wrap items-center gap-5 text-cw-paper max-sm:left-5 max-sm:right-5">
          {primary && <CMSLink {...primary} appearance="inline" className="cw-pill cw-pill-light" />}
          {eyebrow && (
            <span className="cw-m flex items-center gap-2.5">
              <span aria-hidden="true" className="cw-dot bg-cw-accent" />
              {eyebrow}
            </span>
          )}
        </div>
      )}

      {colourwaySettings?.metaLine && (
        <div className="absolute right-8 bottom-8 z-[3] whitespace-pre-line text-right font-rtm-mono-label text-[11px] uppercase text-cw-paper opacity-85 max-sm:hidden">
          {colourwaySettings.metaLine}
        </div>
      )}
    </section>
  )
}
