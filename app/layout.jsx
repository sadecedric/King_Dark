import './globals.css';

export const metadata = {
  title: 'King Barki — Crash',
  description: 'Assistant Crash — King Barki',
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
