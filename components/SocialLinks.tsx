import { LinkedInIcon, SubstackIcon, XIcon } from '@/components/BrandIcons'
import { contact } from '@/lib/site'

type SocialLinksProps = {
  /** `sm` (18px) for the footer rail, `md` (20px) for the author block. */
  size?: 'sm' | 'md'
  className?: string
  /** Which ground the icons sit on. */
  tone?: 'paper' | 'night'
  /** Screen-reader name for the list, e.g. "OmniPonder social accounts". */
  label?: string
}

const accounts = [
  { name: 'X', href: 'https://x.com/RedactLocal', Icon: XIcon },
  {
    name: 'LinkedIn',
    href: contact.linkedin,
    Icon: LinkedInIcon,
  },
  { name: 'Substack', href: contact.substack, Icon: SubstackIcon },
]

const sizes = {
  sm: 'h-[18px] w-[18px]',
  md: 'h-5 w-5',
} as const

const tones = {
  paper: 'text-ink-muted hover:text-ink',
  night: 'text-moon-muted hover:text-moon',
} as const

export default function SocialLinks({
  size = 'sm',
  className = '',
  tone = 'paper',
  label = 'Social accounts',
}: SocialLinksProps) {
  return (
    <ul aria-label={label} className={`flex items-center -mx-2 gap-2 ${className}`}>
      {accounts.map(({ name, href, Icon }) => (
        <li key={name}>
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={name}
            title={name}
            className={`inline-flex p-2 transition-colors ${tones[tone]}`}
          >
            <Icon className={sizes[size]} />
          </a>
        </li>
      ))}
    </ul>
  )
}
