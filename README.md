# ilyasbbb.github.io

Mon portfolio : https://ilyasbbb.github.io/

Je suis élève-ingénieur à l'École Centrale Casablanca et je cherche un stage de fin d'études de 5 à 6 mois à partir du 8 mars 2027, au Maroc. Le site présente trois travaux (CFL Cargo, ProjeX, InvestMind), ma façon de travailler avec l'IA et mon parcours, en français et en anglais.

## Construire le site

Il faut Node.js 22 ou plus récent.

```bash
npm ci
npm run dev      # http://localhost:4321
npm run build    # site statique dans dist/
npm run check    # contrôles après la compilation
```

`npm run check` vérifie trois règles du site : mon nom reste du texte sans image, le site ne vise que le Maroc, et les couleurs passent toutes par les variables de `src/styles/global.css`.

## Organisation

- `src/content/pages/fr` et `en` : les études de cas et les pages « L'IA et moi » et « À propos », en Markdown.
- `src/data/home.ts` : les textes de l'accueil.
- `src/components`, `src/layouts` : l'accueil, le modèle des articles et la mise en page commune.
- `src/scripts/motion.ts` : le mouvement (Lenis, GSAP). Le contenu reste lisible sans JavaScript et rien ne bouge si le visiteur a réduit les animations.
- `public/` : les CV en PDF, les schémas et l'image de partage.

Chaque push sur `main` compile le site et le publie sur GitHub Pages avec l'action officielle d'Astro.

## Droits

Textes, photos et captures : tous droits réservés. Les polices Anybody et Hanken Grotesk sont sous licence SIL Open Font License.
