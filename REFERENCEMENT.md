# Référencement Google de King Dark

## Configuration avant déploiement

Le domaine officiel configuré par défaut est `https://kingdark69.com`.
La variable `NEXT_PUBLIC_SITE_URL` permet de le remplacer si nécessaire,
dans les variables du déploiement ou dans `.env.local` pour les essais.
Reconstruire et redéployer après toute modification.

Cette adresse est utilisée pour l'URL canonique, les métadonnées de partage,
`/sitemap.xml` et sa déclaration dans `/robots.txt`.

Adresses à vérifier après déploiement :
- https://kingdark69.com/robots.txt
- https://kingdark69.com/sitemap.xml

La page publique est indexable. Les pages d'administration comportent une
balise `noindex` ; les routes API sont exclues de l'exploration.

## Google Search Console

1. Ajouter la propriété de domaine `kingdark69.com` dans
   https://search.google.com/search-console.
2. Valider la propriété avec l'enregistrement DNS indiqué par Google.
   Pour une propriété « Préfixe de l'URL », la méthode « Balise HTML » peut
   aussi être utilisée : copier uniquement la valeur `content` de la balise
   dans `GOOGLE_SITE_VERIFICATION`, puis reconstruire et redéployer.
3. Vérifier que `/robots.txt` et `/sitemap.xml` sont accessibles publiquement
   et contiennent le bon domaine.
4. Dans « Sitemaps », soumettre `sitemap.xml`.
5. Inspecter l'URL de la page d'accueil et demander son indexation.

Le site doit être en ligne et accessible sans authentification.
La soumission ne garantit ni l'indexation ni une position dans les résultats.

Références :
- https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap
- https://developers.google.com/search/docs/crawling-indexing/ask-google-to-recrawl
