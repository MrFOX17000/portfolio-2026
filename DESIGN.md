---
name: Portfolio de Mathias Renard
description: Portfolio 2027, composition éditoriale et gravure naturaliste.
colors:
  background: "#F8F5EE"
  primary: "#173522"
  accent: "#356B3C"
  sage: "#A7B98C"
  border: "#B8BDB1"
  text-secondary: "#526052"
typography:
  display:
    fontFamily: "Cormorant Garamond, Times New Roman, serif"
    fontSize: "clamp(3.75rem, 7.95vw, 7.2rem)"
    fontWeight: 600
    lineHeight: 0.9
  body:
    fontFamily: "Manrope, Arial, sans-serif"
    fontSize: "clamp(1rem, 1.32vw, 1.1875rem)"
    fontWeight: 500
    lineHeight: 1.52
---

# Portfolio 2027

Référence fournie dans `docs/design/reference-portfolio-2027.png`. Les variables de `src/styles/global.css` fixent les couleurs, les dimensions, le rythme et le mouvement. Les titres utilisent Cormorant Garamond 600, en italique pour Renard. Manrope variable couvre les textes et les commandes. Les trois WOFF2 latins proviennent de [Google Fonts](https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,600;1,600&family=Manrope:wght@400..800&display=swap). Licences SIL OFL 1.1 conservées dans public/fonts.

Le contenu mesure au plus 80 rem. L’introduction répartit 55 % du cadre au texte et 45 % à l’illustration. Sous 56 rem le menu se replie avec JavaScript. Sous 46 rem le nom occupe deux lignes et le renard suit les actions. Sans JavaScript la navigation reste visible. Respecter les préférences de réduction du mouvement et les contours de focus. Réserver les teintes pâles aux ornements et aux séparateurs.

Les réalisations utilisent des captures WebP des pages publiques du [domaine](https://chateaulacanorgue.com/au-coeur-du-parc-du-luberon) et de [GRCA](https://grca-courtier-assurance.fr/), en 640 et 1280 pixels de large, au format 2:1. Les marques et les images restent la propriété de leurs titulaires. Les projets personnels forment une liste. Garder les détails de contribution à portée de clavier.

Les SVG MR et les pictogrammes sont dessinés pour le portfolio. Les ornements proviennent de la référence fournie. Le rameau de l’introduction apparaît au-delà de 56 rem. Les deux liens soulignés conservent une cible haute d’au moins 44 px et peuvent passer sur deux lignes.

La gravure fournie dans `src/assets/renard-gravure.png` conserve sa transparence et son cadrage de 1902 × 827 px. Astro génère les variantes WebP en qualité 88. Les tailles déclarées dans `index.astro` suivent la largeur du cadre moins les deux marges internes de 1 vw, puis la part de la grille dédiée au dessin. Sur mobile, la gravure seule occupe au plus 22 rem. Confirmer les droits de diffusion des visuels avant publication.
