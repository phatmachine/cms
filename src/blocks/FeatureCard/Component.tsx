import React from 'react'

import type { FeatureCardBlock as Props, Media as MediaType } from '@/payload-types'

import { CMSLink } from '@/components/Link'
import { Media } from '@/components/Media'

import { lines } from '../DisciplineTiles/tones'

const isMedia = (value: unknown): value is MediaType => Boolean(value) && typeof value === 'object'

/**
 * Colourway feature card (FieldUnit.dc.html, section 5): one rounded,
 * near-full-height card with a sepia photo or video, a giant blended title
 * and a caption with a light pill bottom-left.
 */
export const FeatureCardBlock: React.FC<Props> = ({
  backgroundType,
  body,
  enableLink,
  eyebrow,
  image,
  link,
  title,
  video,
}) => {
  const resource = backgroundType === 'video' && isMedia(video) ? video : isMedia(image) ? image : null

  return (
    <section className="cw-scope px-3 pb-[120px]">
      <div className="cw-card flex h-[88vh] min-h-[560px] items-center justify-center bg-cw-feature">
        {resource && (
          <Media
            fill
            imgClassName="cw-zoom object-cover [filter:sepia(0.3)_contrast(1.05)_brightness(0.9)] opacity-90"
            resource={resource}
            size="100vw"
            videoClassName="cw-zoom [filter:sepia(0.3)_contrast(1.05)_brightness(0.9)] opacity-90"
          />
        )}
        <h2 className="relative z-[2] m-0 text-center font-rtm-display text-[11vw] font-black uppercase leading-[0.85] tracking-[-0.04em] text-cw-paper mix-blend-difference">
          {lines(title).map((l, i) => (
            <React.Fragment key={i}>
              {i > 0 && <br />}
              {l}
            </React.Fragment>
          ))}
        </h2>
        {(eyebrow || body || (enableLink && link)) && (
          <div className="absolute bottom-8 left-8 z-[3] max-w-[440px] text-cw-paper max-sm:right-5 max-sm:bottom-5 max-sm:left-5">
            {eyebrow && <div className="cw-m mb-3.5">{eyebrow}</div>}
            {body && <p className="m-0 mb-5 text-[17px] leading-normal">{body}</p>}
            {enableLink && link && (
              <CMSLink {...link} appearance="inline" className="cw-pill cw-pill-light" />
            )}
          </div>
        )}
      </div>
    </section>
  )
}
