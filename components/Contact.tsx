import CopyAddress from '@/components/CopyAddress'
import { contact } from '@/lib/site'

const linkStyle =
  'text-lamp decoration-lamp-low hover:decoration-lamp font-serif font-medium tracking-[-0.02em] underline decoration-1 underline-offset-[0.25em]'

/**
 * How readers reach the author. It lives in the footer, so every page has it and
 * every "Contact" link can point at #contact on the page it is already on. The
 * address is written out, because a mail link does nothing on a computer with
 * no mail program.
 */
export default function Contact() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="mx-auto grid max-w-6xl scroll-mt-8 gap-8 px-6 py-16 sm:px-10 sm:py-20 md:grid-cols-2 md:items-center md:gap-16"
    >
      <div>
        <h2
          id="contact-heading"
          className="font-serif font-medium tracking-[-0.03em] text-[2.25rem] leading-[1.08] text-balance sm:text-[2.75rem]"
        >
          Which question keeps you awake?
        </h2>
        <p className="text-moon-muted mt-4 max-w-md font-serif text-lg leading-[1.55] text-pretty">
          Write and tell me. Or tell me what an essay left you with, and where you think it is
          wrong.
        </p>
      </div>

      <div>
        <p className="text-moon-muted text-[0.9375rem]">Write to me at</p>
        <p className="mt-2 text-[1.15rem] leading-snug [overflow-wrap:anywhere] sm:text-[1.6rem]">
          <a
            href={`mailto:${contact.email}?subject=${encodeURIComponent('From a reader of OmniPonder')}`}
            className={linkStyle}
          >
            {contact.email}
          </a>
        </p>
        <CopyAddress address={contact.email} />
        {contact.whatsapp && (
          <p className="mt-6 text-[1.15rem] sm:text-[1.35rem]">
            <a href={contact.whatsapp} target="_blank" rel="noopener noreferrer" className={linkStyle}>
              Join the readers on WhatsApp
            </a>
          </p>
        )}
      </div>
    </section>
  )
}
