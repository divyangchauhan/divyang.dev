import Resume from '../../components/Resume'
import { openGraphImages, twitterCard } from '../site-metadata'

const title = 'Résumé | Divyang Chauhan'

const description =
  'Divyang Chauhan is a Principal Software Engineer at NST Cyber. His résumé covers five years of work in security, AI and backend engineering.'

export const metadata = {
  title: 'Résumé',
  description,
  alternates: { canonical: '/resume' },
  openGraph: {
    type: 'profile',
    locale: 'en_US',
    siteName: 'Divyang Chauhan',
    url: '/resume',
    title,
    description,
    images: openGraphImages,
  },
  twitter: { ...twitterCard, title, description },
}

export default function ResumePage() {
  return <Resume />
}
