'use client'

import React, { useId, useState } from 'react'

import { getClientSideURL } from '@/utilities/getURL'

type NewsletterFormProps = {
  buttonLabel?: string | null
  formId: string
  successMessage?: string | null
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

/**
 * Posts one `email` value to the chosen form-builder form, so sign-ups land
 * in Form Submissions like the contact form's do.
 */
export const NewsletterForm: React.FC<NewsletterFormProps> = ({ buttonLabel, formId, successMessage }) => {
  const id = useId()
  const [email, setEmail] = useState('')
  const [state, setState] = useState<'error' | 'idle' | 'sending' | 'sent'>('idle')
  const [message, setMessage] = useState('')

  const submit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!EMAIL_RE.test(email.trim())) {
      setState('error')
      setMessage("That doesn't read as an email address. Try again.")
      return
    }
    setState('sending')
    try {
      const res = await fetch(`${getClientSideURL()}/api/form-submissions`, {
        body: JSON.stringify({
          form: formId,
          submissionData: [{ field: 'email', value: email.trim() }],
        }),
        headers: { 'Content-Type': 'application/json' },
        method: 'POST',
      })
      if (!res.ok) throw new Error(String(res.status))
      setState('sent')
      setMessage(successMessage || "You're on the list.")
      setEmail('')
    } catch {
      setState('error')
      setMessage('That did not go through. Please try again in a moment.')
    }
  }

  return (
    <form noValidate onSubmit={submit}>
      <div className="flex flex-wrap gap-2.5">
        <label className="sr-only" htmlFor={id}>
          Email address
        </label>
        <input
          autoComplete="email"
          className="h-11 min-w-[220px] flex-1 rounded-full border border-cw-muted bg-transparent px-[22px] font-rtm-mono-label text-[12px] text-cw-bg placeholder:text-cw-grey-dark"
          id={id}
          onChange={(e) => {
            setEmail(e.target.value)
            if (state === 'error') setState('idle')
          }}
          placeholder="Email address"
          type="email"
          value={email}
        />
        <button className="cw-pill cw-pill-accent" disabled={state === 'sending'} type="submit">
          {state === 'sending' ? 'Sending' : buttonLabel || 'Sign up'}
        </button>
      </div>
      <p aria-live="polite" className="m-0 mt-3 min-h-[1.4em] text-[14px] text-cw-grey">
        {state === 'sent' || state === 'error' ? message : ''}
      </p>
    </form>
  )
}
