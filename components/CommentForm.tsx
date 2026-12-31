'use client'

import { useState, type FormEvent } from 'react'

const ENDPOINT = 'https://api.web3forms.com/submit'

const field =
  'border-night-line bg-night-deep text-moon placeholder:text-moon-muted focus-visible:border-lamp mt-2 block w-full border px-4 py-3 text-base'

/**
 * Sends a reader's comment to the author's inbox. The key stands in for the
 * address and is meant to be public; the address itself must never appear in
 * this repository or on the site.
 */
export default function CommentForm({ accessKey }: { accessKey: string }) {
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'failed'>('idle')

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    const values = Object.fromEntries(new FormData(form))
    if (!String(values.message).trim()) return

    setStatus('sending')
    try {
      const response = await fetch(ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          ...values,
          // An empty reply address is refused, so it is only sent when given.
          email: values.email || undefined,
          name: values.name || 'A reader',
          access_key: accessKey,
          subject: `OmniPonder comment: ${document.querySelector('h1')?.textContent ?? document.title}`,
          from_name: 'OmniPonder',
          page: window.location.origin + window.location.pathname,
        }),
      })
      const result = await response.json()
      if (!response.ok || !result.success) throw new Error(result.message)
      form.reset()
      setStatus('sent')
    } catch {
      // The reader's words stay in the box, so nothing they wrote is lost.
      setStatus('failed')
    }
  }

  if (status === 'sent') {
    return (
      <div role="status">
        <p className="text-lamp font-title text-[1.85rem] leading-tight font-semibold">
          Thank you. Your comment has been sent.
        </p>
        <button
          type="button"
          onClick={() => setStatus('idle')}
          className="text-moon-muted hover:text-moon mt-4 text-[0.9375rem] underline underline-offset-4"
        >
          Write another
        </button>
      </div>
    )
  }

  return (
    <form onSubmit={onSubmit} className="text-[0.9375rem]">
      <label className="block">
        Your comment
        <textarea name="message" required rows={5} maxLength={5000} className={`${field} resize-y`} />
      </label>
      <div className="mt-5 grid gap-5 sm:grid-cols-2">
        <label className="block">
          Name <span className="text-moon-muted">(optional)</span>
          <input name="name" autoComplete="name" maxLength={100} className={field} />
        </label>
        <label className="block">
          Email <span className="text-moon-muted">(if you want a reply)</span>
          <input name="email" type="email" autoComplete="email" maxLength={200} className={field} />
        </label>
      </div>
      {/* Hidden from people. Only a robot ticks it, and the service then drops the message. */}
      <input type="checkbox" name="botcheck" tabIndex={-1} aria-hidden="true" className="hidden" />

      <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3">
        <button
          type="submit"
          disabled={status === 'sending'}
          className="bg-moon text-night px-6 py-3.5 font-medium transition-colors hover:bg-white disabled:opacity-60"
        >
          {status === 'sending' ? 'Sending' : 'Send comment'}
        </button>
        <p role="status" className="text-moon-muted">
          {status === 'failed'
            ? 'It could not be sent. Your words are still here, so please try again.'
            : 'It goes to the author privately and is not published.'}
        </p>
      </div>
    </form>
  )
}
