import { ReactNode } from 'react'
import type { Authors } from 'contentlayer/generated'
import Image from '@/components/Image'
import HomeProjects from '@/components/HomeProjects'
import SocialIcon from '@/components/social-icons'
import AboutTerminal from '@/components/AboutTerminal'
import siteMetadata from '@/data/siteMetadata'

interface Props {
  children: ReactNode
  content: Omit<Authors, '_id' | '_raw' | 'body'>
}

export default function AuthorLayout({ children, content }: Props) {
  const { name, avatar, occupation, company, email, twitter, linkedin, github } = content
  return (
    <div id="about" className="about-command-page home-profile">
      <AboutTerminal
        identity={
          <>
            {avatar && (
              <Image
                src={avatar}
                alt={name}
                width={72}
                height={72}
                className="size-12 shrink-0 rounded-full object-cover ring-1 ring-[#c0df99]/35 sm:size-[72px]"
              />
            )}
            <div>
              <h1>{name}</h1>
              <p>
                {occupation}
                {company ? ` · ${company}` : ''}
              </p>
            </div>
          </>
        }
        contactLinks={
          <ul className="flex !list-none flex-wrap gap-x-6 !pl-0 [&_li]:empty:hidden">
            <li>
              <SocialIcon
                label="GitHub"
                kind="github"
                size={5}
                href={github || siteMetadata.github}
              />
            </li>
            <li>
              <SocialIcon
                label="Email"
                kind="mail"
                size={5}
                href={email ? `mailto:${email}` : undefined}
              />
            </li>
            <li>
              <SocialIcon label="LinkedIn" kind="linkedin" size={5} href={linkedin} />
            </li>
            <li>
              <SocialIcon label="X" kind="x" size={5} href={twitter || siteMetadata.x} />
            </li>
          </ul>
        }
        projects={<HomeProjects />}
      >
        {children}
      </AboutTerminal>
    </div>
  )
}
