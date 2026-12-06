import {
  Mail,
  Github,
  Facebook,
  Youtube,
  Linkedin,
  Twitter,
  X,
  Mastodon,
  Threads,
  Instagram,
  Medium,
  Bluesky,
} from './icons'

const components = {
  mail: Mail,
  github: Github,
  facebook: Facebook,
  youtube: Youtube,
  linkedin: Linkedin,
  twitter: Twitter,
  x: X,
  mastodon: Mastodon,
  threads: Threads,
  instagram: Instagram,
  medium: Medium,
  bluesky: Bluesky,
}

type SocialIconProps = {
  kind: keyof typeof components
  href: string | undefined
  size?: number
  label?: string
}

const SocialIcon = ({ kind, href, size = 8, label }: SocialIconProps) => {
  if (
    !href ||
    (kind === 'mail' && !/^mailto:[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(href))
  )
    return null

  const SocialSvg = components[kind]

  return (
    <a
      className={`inline-flex min-h-11 min-w-11 items-center justify-center gap-2 rounded-md text-sm text-gray-500 transition-colors hover:text-gray-600 ${label ? 'px-2' : ''}`}
      target="_blank"
      rel="noopener noreferrer"
      href={href}
    >
      <SocialSvg
        aria-hidden="true"
        style={{ width: size * 4, height: size * 4 }}
        className={`hover:text-primary-500 dark:hover:text-primary-400 fill-current text-gray-700 dark:text-gray-200`}
      />
      <span className={label ? undefined : 'sr-only'}>{label || kind}</span>
    </a>
  )
}

export default SocialIcon
