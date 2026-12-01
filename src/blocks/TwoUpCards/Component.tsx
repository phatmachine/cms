import React from 'react'

import type { TwoUpCardsBlock as Props } from '@/payload-types'

import { CMSLink, resolveHref } from '@/components/Link'
import { cn } from '@/utilities/ui'

import { asTone, lines, toneClass, tonePill } from '../DisciplineTiles/tones'

/**
 * Colourway two-up cards (FieldUnit.dc.html, "Read slowly"): a heading with
 * a serif intro, then two tall colour cards, each one big link.
 */
export const TwoUpCardsBlock: React.FC<Props> = ({ cards, heading, intro }) => {
  if (!cards?.length) return null

  return (
    <section className="cw-scope px-3 pb-[120px]">
      {(heading || intro) && (
        <div className="px-5 pb-7">
          {heading && (
            <h2 className="m-0 font-rtm-display text-[clamp(32px,3.6vw,56px)] font-black uppercase leading-[0.9] tracking-[-0.04em] text-cw-ink">
              {heading}
            </h2>
          )}
          {intro && <p className="m-0 mt-3.5 font-cw-serif text-[20px] text-cw-text">{intro}</p>}
        </div>
      )}
      <div className="grid grid-cols-2 gap-3 max-md:grid-cols-1">
        {cards.map((card, i) => {
          const tone = asTone(card.tone)
          const className = cn(
            'cw-card flex min-h-[460px] flex-col justify-between p-8 no-underline max-sm:p-6',
            toneClass[tone],
          )
          // A card whose link can't resolve (e.g. its page was unpublished)
          // still renders, just without the link.
          const inner = (
            <>
              <div className="cw-m flex justify-between">
                <span>{card.metaLeft}</span>
                <span>{card.metaRight}</span>
              </div>
              <div>
                <h3 className="m-0 mb-[22px] font-rtm-display text-[clamp(40px,5vw,84px)] font-black uppercase leading-[0.85] tracking-[-0.045em]">
                  {lines(card.title).map((l, j) => (
                    <React.Fragment key={j}>
                      {j > 0 && <br />}
                      {l}
                    </React.Fragment>
                  ))}
                </h3>
                {card.body && (
                  <p className="m-0 mb-6 max-w-[380px] text-[17px] leading-normal">{card.body}</p>
                )}
                {card.buttonLabel && (
                  <span className={cn('cw-pill', tonePill[tone])}>{card.buttonLabel}</span>
                )}
              </div>
            </>
          )
          return resolveHref(card.link) ? (
            <CMSLink key={i} {...card.link} appearance="inline" className={className} label={null}>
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
