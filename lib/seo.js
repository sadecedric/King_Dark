// The environment variable can override the official production domain.
const configuredUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim() || 'https://kingdark69.com';

export const SITE_URL = new URL(configuredUrl).origin;
export const SEO_TITLE = 'KingDark69 | King Dark, assistant Crash et code promo TRAP69';
export const SEO_DESCRIPTION =
  'KingDark69 : discute avec King Dark, ton assistant Crash. Découvre le fonctionnement du jeu, l’inscription sur 1xBet et WinWin et le code promo TRAP69.';
