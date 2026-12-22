# Portfolio de Mathias Renard

Refonte du portfolio professionnel de Mathias Renard avec Astro, génération statique et déploiement Netlify.

## Prérequis

Utiliser Node.js 26.15.1 LTS (version indiquée dans `.nvmrc`) et npm 12.2.3.
Vérifier les deux versions séparément, car npm fourni avec Node peut différer.
Avec un gestionnaire compatible, `nvm use` lit la version du projet.

## Installation

```bash
node -v
npm -v
npm ci
```

## Développement

```bash
npm run dev
```

Le serveur est accessible sur [localhost:4321](http://localhost:4321/). Garder l’écoute locale.

## Vérification et prévisualisation

```bash
npm run build
npm run preview
```

`npm run build` exécute `astro check` puis génère le site statique dans `dist/`.
Arrêter le serveur de développement avant la prévisualisation si le port est occupé.

## Dépendances et scripts d’installation

Utiliser `npm ci` pour reproduire le verrouillage de `package-lock.json`. La commande
remplace `node_modules/`. Arrêter le serveur avant de la relancer dans le même dossier.
Conserver les dépendances optionnelles pour les binaires natifs de Sharp et Rolldown.
Vérifier les scripts avec `npm install-scripts ls` et les alertes avec `npm audit`.
Aucune autorisation de script supplémentaire n’est nécessaire avec ce verrouillage sur Windows et Linux x64.

La règle `overrides` limitée à `svgo@4.1.0` impose `css-what@8.1.0` pour ses deux
chemins de dépendance, dont celui via `css-select`. Cette version corrige trois avis
de sécurité et passe en ESM. Réévaluer cette exception à la prochaine mise à jour
de SVGO et la retirer dès que la résolution native est corrigée. Vérifier alors
`npm ls css-what`, l’optimisation SVG, le build et l’audit.

## Documentation

Le cadrage et les décisions se trouvent dans [`docs/`](docs/).

## Déploiement Netlify

Netlify lit la version de Node dans `.nvmrc` et celle de npm dans `netlify.toml`.
La commande `npm run build` produit le dossier publié `dist`.
