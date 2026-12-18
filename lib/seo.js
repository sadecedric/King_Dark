// The environment variable can override the official production domain.
const configuredUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim() || 'https://kingdark69.com';

export const SITE_URL = new URL(configuredUrl).origin;
export const SEO_TITLE = 'King Dark — Assistant Crash et code promo TRAP69';
export const SEO_DESCRIPTION =
  'Discute avec King Dark, ton assistant Crash : fonctionnement du jeu, inscription sur 1xBet et WinWin, code promo TRAP69 et chaîne WhatsApp officielle.';
