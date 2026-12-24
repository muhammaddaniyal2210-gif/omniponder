import CommentForm from '@/components/CommentForm'
import { contact } from '@/lib/site'

const linkStyle =
  'text-lamp decoration-lamp-low hover:decoration-lamp font-serif font-medium tracking-[-0.02em] underline decoration-1 underline-offset-[0.25em]'

/** How readers reach the author. Every "Comment" link points here. */
export default function Contact() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="relative mx-auto grid max-w-6xl scroll-mt-8 gap-10 px-6 py-16 sm:px-10 sm:py-20 md:grid-cols-2 md:gap-16"
    >
      <div>
        <h2
          id="contact-heading"
          className="font-serif font-medium tracking-[-0.03em] text-[2.25rem] leading-[1.08] text-balance sm:text-[2.75rem]"
        >
          Share your comments
        </h2>
        <p className="text-moon-muted mt-4 max-w-md font-serif text-lg leading-[1.55] text-pretty">
          Say what an essay left you with, or where you think it is wrong. Or send the question that
          keeps you awake.
        </p>
        <p className="text-moon-muted mt-6 max-w-md font-serif text-lg leading-[1.55] text-pretty">
          To hear when a new essay is out,{' '}
          <a href={contact.substack} target="_blank" rel="noopener noreferrer" className={linkStyle}>
            subscribe on Substack
          </a>
          .
        </p>
        {contact.whatsapp && (
          <p className="mt-6 text-xl">
            <a href={contact.whatsapp} target="_blank" rel="noopener noreferrer" className={linkStyle}>
              Join the readers on WhatsApp
            </a>
          </p>
        )}
      </div>

      {contact.commentsKey ? (
        <CommentForm accessKey={contact.commentsKey} />
      ) : (
        <p className="self-center text-[1.15rem] sm:text-[1.6rem]">
          <a href={contact.linkedin} target="_blank" rel="noopener noreferrer" className={linkStyle}>
            Write to me on LinkedIn
          </a>
        </p>
      )}
    </section>
  )
}
