import { permanentRedirect } from 'next/navigation'

import { localized, type LocalePage } from '@/data/i18n'
export default async function Page({ params }: LocalePage) {
  permanentRedirect(localized('/', (await params).lang) + '#about')
}
