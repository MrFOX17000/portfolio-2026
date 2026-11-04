---
name: Portfolio de Mathias Renard
description: Travaux en situation — rapide, concis, professionnel.
colors:
  paper: "#fafbf6"
  ink: "#20372b"
  muted: "#526157"
  signal: "#e6edb5"
  line: "#b8c3b3"
  primary-hover: "#34563b"
  focus: "#9a431b"
typography:
  display:
    fontFamily: "Arial, Helvetica, sans-serif"
    fontSize: "clamp(3.5rem, 6.3vw, 6rem)"
    fontWeight: 750
    lineHeight: 1.08
    letterSpacing: "-.035em"
  headline:
    fontFamily: "Arial, Helvetica, sans-serif"
    fontSize: "clamp(1.8rem, 3.3vw, 3.1rem)"
    fontWeight: 700
    lineHeight: 1.08
    letterSpacing: "-.035em"
  title:
    fontFamily: "Arial, Helvetica, sans-serif"
    fontSize: "clamp(1.35rem, 2.2vw, 2rem)"
    fontWeight: 700
    lineHeight: 1.08
    letterSpacing: "-.035em"
  body:
    fontFamily: "Arial, Helvetica, sans-serif"
    lineHeight: 1.6
  label:
    fontFamily: "Arial, Helvetica, sans-serif"
    fontSize: ".85rem"
components:
  button-primary:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    padding: ".7rem 1.2rem"
  button-primary-hover:
    backgroundColor: "{colors.primary-hover}"
  link-secondary:
    textColor: "{colors.ink}"
  project-feature:
    backgroundColor: "{colors.signal}"
    textColor: "{colors.ink}"
    padding: "clamp(1.5rem, 3.6vw, 3.5rem)"
---

# Design System: Portfolio de Mathias Renard

## Overview

**Creative North Star: "Travaux en situation"**

Direction B choisie par Mathias puis simplifiée : rapide, concise, professionnelle. Les réalisations donnent le ton ; une interface sobre les accompagne, sans terminal factice ni mise en scène de preuves inexistantes.

Le système abandonne l’ancien papier chaud, la terre cuite et les titres serif au profit du blanc cassé, du vert profond et du citron pâle. Cette rupture éloigne l’apparence éditoriale générique précédente ; la singularité repose désormais sur les proportions, les retraits et la présence des travaux.

**Key Characteristics:**

- Typographie système franche, sans téléchargement.
- Surfaces plates, séparateurs fins et asymétrie mesurée.
- Accueil synthétique, détails dans les études de cas.

## Colors

Palette claire et végétale ; les valeurs normatives sont dans le frontmatter, extraites de `src/styles/global.css`.

### Primary

- **Vert profond** (`ink`) : textes, séparateurs structurants, bouton principal et sélection de texte.
- **Vert de survol** (`primary-hover`) : réponse immédiate du bouton principal.

### Secondary

- **Citron pâle** (`signal`) : grand aplat du projet vedette, sans halo ni dégradé.

### Neutral

- **Blanc cassé** (`paper`) : fond général et texte du bouton principal.
- **Vert grisé** (`muted`) : statuts, dates et technologies, jamais seule indication d’un état.
- **Ligne sauge** (`line`) : séparateurs secondaires et contours des captures.
- **Brun de focus** (`focus`) : repère clavier contrasté, pas une couleur décorative.

Les noms CSS historiques `cobalt` et `terracotta` ne décrivent plus la direction et ne sont pas des accents à réintroduire. Les fonds ponctuels des images et de la formation restent secondaires, sans créer une nouvelle gamme de tokens.

## Typography

Titres et texte utilisent Arial, puis Helvetica et sans-serif. Aucune nouvelle police pour cette itération. La variable monospace existe dans le CSS mais n’est pas appliquée aux composants documentés : ne pas en déduire un style de terminal.

La hiérarchie du frontmatter correspond aux titres globaux. Le nom est composé sur deux lignes ; les titres de projet peuvent être plus grands que les titres de section. Les métadonnées restent en casse naturelle, sans nuage de badges. Le corps n’impose pas de taille racine supplémentaire.

Les descriptions de projet sont limitées à (42ch), les introductions d’étude à (45ch), les sections détaillées à (70ch). Les titres de l’accueil se recomposent aux breakpoints, sans troncature.

## Layout

Conteneur centré, largeur maximale (1380px), largeur disponible moins (3rem). Hero en deux colonnes (5fr / 8fr), nom à gauche et projet vedette à droite. Les projets sont des lignes documentées, pas une grille uniforme de cartes : REELICS est en retrait (16%), Atelier Moka (7%). Les espacements de section sont fluides avec `clamp()` ; aucune échelle d’espacement artificielle n’est ajoutée.

- À (1000px) et moins : hero (5fr / 7fr), métadonnées du projet vedette empilées, retrait droit de LIFEPLAY supprimé.
- À (700px) et moins : marge latérale (1rem), hero et projets sur une colonne, retraits annulés, navigation visible qui peut revenir à la ligne. Aucun menu JavaScript.

Les études de cas gardent une barre de retour, un titre, un statut, une introduction et des métadonnées. Résumé sur deux colonnes, sections détaillées (3fr / 8fr) avec index, puis colonne unique sur mobile. Les captures réelles conservent leur ratio et une légende ; la dernière image de galerie peut être en retrait (88%) avant de reprendre toute la largeur sur mobile.

## Elevation & Depth

Aucune ombre. La profondeur vient des aplats, des filets et de l’espace entre les contenus, pas de cartes flottantes. Aucun effet au survol ne déplace la mise en page.

## Shapes

Angles droits, séparateurs (1px), petit carré dans la signature. Pas de pilules pour les technologies ni d’arrondis décoratifs. Les images restent entières avec `object-fit: contain`, sans recadrage trompeur.

## Components

### Buttons

Action principale compacte et solide : lien rectangulaire rempli de vert profond, bordure (1px), graisse (700), hauteur minimale (48px). Le survol change seulement le fond. L’action secondaire est un lien souligné, de même hauteur minimale, sans second bouton rempli.

Tous les liens ont un focus visible : contour brun (3px), décalage (5px). Les survols épaississent les soulignements ; aucune information ne dépend du survol.

### Navigation

Nom à gauche, trois liens explicites à droite, filet inférieur. Cibles d’au moins (44px) ; survol souligné. Sur mobile, les liens restent exposés ; pas d’état actif inventé pour cette navigation d’ancres.

### Technologies

Liste sémantique en texte vert grisé (.85rem), retour à la ligne autorisé, séparateurs obliques. Ce sont des informations, pas des filtres ou des badges interactifs.

### Projet vedette

LIFEPLAY est un grand lien sur aplat citron : statut, titre typographique, promesse courte, deux aventures et accès à l’étude de cas. Aucune capture réelle n’étant disponible, cette présentation n’imite pas une interface du produit. Survol signalé par le soulignement renforcé de l’appel à l’action.

### Projets et études de cas

Chaque ligne porte titre, statut, contexte, rôle, technologies et liens disponibles. Les images sont optionnelles et réelles. Les dépôts privés sont signalés par du texte, sans faux lien public. Les études de cas développent décisions, contrôles et limites sans alourdir l’accueil.

Le contenu fonctionne sans JavaScript client. Aucune animation ni transition décorative ; seul le défilement d’ancre est fluide, désactivé avec `prefers-reduced-motion`.

## Do's and Don'ts

### Do:

- **Do** conserver des preuves réelles, des statuts explicites et des limites visibles.
- **Do** préserver les polices système, le focus visible et la lecture sans JavaScript.
- **Do** réserver les explications longues aux pages projets et annuler les retraits sur mobile.

### Don't:

- **Don't** inventer une capture, un terminal, une métrique ou un lien public de dépôt privé.
- **Don't** réintroduire la palette chaude et les serif de l’ancienne direction.
- **Don't** ajouter ombres flottantes, halos, jauges, nuages de badges ou animations permanentes.
