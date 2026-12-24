'use client'

import { useState } from 'react'

/** Copies the address, for readers whose mail lives in a browser tab. */
export default function CopyAddress({ address }: { address: string }) {
  const [status, setStatus] = useState<'idle' | 'copied' | 'failed'>('idle')

  async function copy() {
    try {
      await navigator.clipboard.writeText(address)
      setStatus('copied')
    } catch {
      setStatus('failed')
    }
  }

  const label = {
    idle: 'Copy address',
    copied: 'Address copied',
    failed: 'Select the address above to copy it',
  }[status]

  return (
    <button
      type="button"
      onClick={copy}
      className="border-night-line text-moon hover:border-moon-muted mt-5 border px-4 py-2.5 text-[0.9375rem] transition-colors"
    >
      <span aria-live="polite">{label}</span>
    </button>
  )
}
