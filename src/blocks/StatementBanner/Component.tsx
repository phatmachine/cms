import React from 'react'

import type { StatementBannerBlock as Props } from '@/payload-types'

import { CMSLink } from '@/components/Link'
import RichText from '@/components/RichText'

/**
 * Colourway statement banner (FieldUnit.dc.html, section 2): a mono label
 * over a hairline in columns 1–3, and one serif sentence in columns 4–12 with
 * one phrase set in italic (no underline).
 */
export const StatementBannerBlock: React.FC<Props> = ({
  anchorId,
  enableLink,
  label,
  link,
  statement,
  sublabel,
}) => {
  return (
    <section
      className="cw-scope grid grid-cols-12 gap-6 px-8 pt-[140px] pb-[120px] max-md:grid-cols-1 max-md:px-5 max-md:pt-24 max-md:pb-20 scroll-mt-[var(--header-height)]"
      id={anchorId || undefined}
    >
      {(label || sublabel) && (
        <div className="col-span-3 border-t-[0.5px] border-cw-ink pt-3 font-rtm-mono-label text-[12px] uppercase tracking-[0.1em] text-cw-muted max-md:col-span-1">
          {label}
          {sublabel && (
            <>
              <br />
              <br />
              <span className="text-cw-ink">{sublabel}</span>
            </>
          )}
        </div>
      )}
      <div className="col-span-9 col-start-4 max-md:col-span-1 max-md:col-start-1">
        <RichText
          className="[&_p]:m-0 [&_p]:font-cw-serif [&_p]:font-normal [&_p]:text-[3.6vw] max-md:[&_p]:text-[clamp(28px,8vw,44px)] [&_p]:leading-[1.12] [&_p]:tracking-[-0.02em] [&_p]:text-cw-ink-soft [&_p]:text-pretty [&_em]:italic"
          data={statement}
          enableGutter={false}
          enableProse={false}
        />
        {enableLink && link && (
          <CMSLink {...link} appearance="inline" className="cw-pill cw-pill-line mt-11 text-cw-ink" />
        )}
      </div>
    </section>
  )
}
