import './globals.css';

export const metadata = {
  title: 'King Dark — Apple of Fortune',
  description: 'Assistant Apple of Fortune — King Dark',
  icons: {
    icon: '/apple.png',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  );
}
