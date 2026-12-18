import ChatPage from '@/components/ChatPage';
import { SITE_URL, SEO_TITLE, SEO_DESCRIPTION } from '@/lib/seo';

export const metadata = {
  robots: { index: true, follow: true },
  ...(SITE_URL ? {
    alternates: { canonical: `${SITE_URL}/` },
    openGraph: {
      title: SEO_TITLE,
      description: SEO_DESCRIPTION,
      url: `${SITE_URL}/`,
      siteName: 'King Dark',
      locale: 'fr_FR',
      type: 'website',
      images: [{ url: `${SITE_URL}/crash.png`, alt: 'King Dark — Crash' }],
    },
    twitter: {
      card: 'summary',
      title: SEO_TITLE,
      description: SEO_DESCRIPTION,
      images: [`${SITE_URL}/crash.png`],
    },
  } : {}),
};

export default function Page() {
  return <ChatPage />;
}
