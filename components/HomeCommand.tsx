import { ArrowLeft } from 'lucide-react'
import Link from './Link'

export default function HomeCommand({
  className = 'mt-2 text-sm hover:underline focus-visible:underline',
}: {
  className?: string
}) {
  return (
    <Link
      href="/"
      className={`inline-flex min-h-11 items-center gap-2 rounded-sm font-medium underline-offset-4 ${className}`}
    >
      <ArrowLeft size={16} aria-hidden="true" />
      cd ..
    </Link>
  )
}
