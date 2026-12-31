import { SubstackIcon } from '@/components/BrandIcons'
import CommentForm from '@/components/CommentForm'
import { contact } from '@/lib/site'

const linkStyle =
  'text-lamp decoration-lamp-low hover:decoration-lamp font-serif font-medium underline decoration-1 underline-offset-[0.25em]'

/** The one thing the footer asks for: a reader who subscribes is told of every essay. */
function Subscribe({ className = '' }: { className?: string }) {
  return (
    <div className={className}>
      <p className="max-w-sm font-serif font-medium text-[1.65rem] leading-[1.25] text-balance sm:text-[1.85rem]">
        Every new essay can come to your email, free.
      </p>
      <a
        href={`${contact.substack}/subscribe`}
        target="_blank"
        rel="noopener noreferrer"
        className="rises bg-lamp text-ink hover:bg-moon mt-6 inline-flex items-center gap-3.5 px-6 py-3.5 font-serif text-[1.3rem] leading-7 font-medium transition-colors"
      >
        <SubstackIcon className="size-[1.05rem] shrink-0" />
        Subscribe on Substack
      </a>
    </div>
  )
}

/** How readers reach the author, and how the essays reach them. Every "Comment" link points here. */
export default function Contact() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="relative mx-auto grid max-w-6xl scroll-mt-8 gap-12 px-6 py-16 sm:px-10 sm:py-20 md:grid-cols-2 md:gap-16"
    >
      <div>
        <h2
          id="contact-heading"
          className="font-title text-[2.7rem] leading-none text-balance sm:text-[3.3rem]"
        >
          Share your comments
        </h2>
        <p className="text-moon-muted mt-5 max-w-md font-serif text-[1.3rem] leading-[1.48] text-pretty">
          Say what an essay left you with, or where you think it is wrong. Or send the question that
          keeps you awake.
          {!contact.commentsKey && (
            <>
              {' '}
              You can write to me{' '}
              <a
                href={contact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className={`${linkStyle} whitespace-nowrap`}
              >
                on LinkedIn
              </a>
              .
            </>
          )}
        </p>
        {contact.whatsapp && (
          <p className="mt-6 text-xl">
            <a href={contact.whatsapp} target="_blank" rel="noopener noreferrer" className={linkStyle}>
              Join the readers on WhatsApp
            </a>
          </p>
        )}
        {contact.commentsKey && <Subscribe className="mt-10" />}
      </div>

      {contact.commentsKey ? (
        <CommentForm accessKey={contact.commentsKey} />
      ) : (
        <Subscribe className="self-center" />
      )}
    </section>
  )
}
