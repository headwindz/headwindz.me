import { ReactNode } from 'react'

interface Props {
  children: ReactNode
}

export default function SectionContainer({ children }: Props) {
  return (
    <section className="site-container mx-auto [width:min(calc(100%_-_4rem),_1120px)] max-[767.01px]:[width:calc(100%_-_2rem)] [.site-container_&]:w-full">
      {children}
    </section>
  )
}
