const linkStyle =
  'text-lamp decoration-lamp-low hover:decoration-lamp font-serif font-medium tracking-[-0.02em] underline decoration-1 underline-offset-[0.25em]'

/** How readers reach the author. Every "Contact" link points here. */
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

      <p className="text-[1.15rem] sm:text-[1.6rem]">
        <a
          href="https://www.linkedin.com/in/muhammad-daniyal-3139a23b2/"
          target="_blank"
          rel="noopener noreferrer"
          className={linkStyle}
        >
          Write to me on LinkedIn
        </a>
      </p>
    </section>
  )
}
