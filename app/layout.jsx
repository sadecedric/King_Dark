import './globals.css';
import { SITE_URL, SEO_TITLE, SEO_DESCRIPTION } from '@/lib/seo';

export const metadata = {
  title: SEO_TITLE,
  description: SEO_DESCRIPTION,
  applicationName: 'King Dark',
  ...(SITE_URL ? { metadataBase: new URL(SITE_URL) } : {}),
  verification: {
    google: process.env.GOOGLE_SITE_VERIFICATION || undefined,
  },
  icons: {
    icon: '/crash.png',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  );
}
