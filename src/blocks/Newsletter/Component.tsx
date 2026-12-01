import React from 'react'

import type { NewsletterBlock as Props } from '@/payload-types'

import { lines } from '../DisciplineTiles/tones'
import { NewsletterForm } from './Component.client'

/**
 * Colourway newsletter card (FieldUnit.dc.html, "Join the slow list"): an
 * ink card split in two, heading left, copy and a pill email form right.
 */
export const NewsletterBlock: React.FC<Props> = ({
  body,
  buttonLabel,
  finePrint,
  form,
  heading,
  label,
  successMessage,
}) => {
  const formId = form ? (typeof form === 'object' ? form.id : form) : null

  return (
    <section className="cw-scope px-3 pb-6">
      <div className="cw-card grid grid-cols-2 items-end gap-10 bg-cw-ink px-8 py-14 text-cw-bg max-md:grid-cols-1 max-sm:px-6">
        <div>
          {label && <div className="cw-m mb-[18px] text-cw-yellow">{label}</div>}
          <h2 className="m-0 font-rtm-display text-[clamp(36px,4.4vw,72px)] font-black uppercase leading-[0.88] tracking-[-0.045em]">
            {lines(heading).map((l, i) => (
              <React.Fragment key={i}>
                {i > 0 && <br />}
                {l}
              </React.Fragment>
            ))}
          </h2>
        </div>
        <div>
          {body && <p className="m-0 mb-6 max-w-[440px] text-[17px] leading-normal text-cw-grey">{body}</p>}
          {formId && (
            <NewsletterForm buttonLabel={buttonLabel} formId={String(formId)} successMessage={successMessage} />
          )}
          {finePrint && <p className="cw-m m-0 mt-2 text-[9px] text-cw-grey-dark">{finePrint}</p>}
        </div>
      </div>
    </section>
  )
}
