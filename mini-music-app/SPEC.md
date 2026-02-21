# Spécification du projet — Mini Music App

Objectif
- Créer une mini-application musicale permettant de rechercher des morceaux via l'API Deezer et d'écouter un aperçu.

Fonctionnalités principales
- Recherche texte (artiste / titre / album)
- Liste de résultats paginée (limite initiale = 25)
- Carte pour chaque piste : image, titre, artiste, album, bouton lecture, lien vers Deezer

Tech stack
- HTML/CSS/Vanilla JS
- Deezer public API (JSONP)

Déploiement
- Héberger le dossier `mini-music-app` sur GitHub et activer GitHub Pages (branche `main` ou `gh-pages`).

Étapes d'amélioration futures
- Ajouter pagination/chargement incrémental
- Sauvegarder playlists locales via `localStorage`
- Authentification Deezer pour actions avancées (favoris, lectures complètes)
