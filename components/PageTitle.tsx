import { ReactNode } from 'react'

interface Props {
  children: ReactNode
}

export default function PageTitle({ children }: Props) {
  return (
    <h1 className="journal-page-title [padding:1.25rem_0] font-sans text-[clamp(2.2rem,_4.5vw,_3.25rem)] leading-[1.2] font-[650] tracking-[-0.035em] max-[639.01px]:text-[2.5rem]">
      {children}
    </h1>
  )
}
