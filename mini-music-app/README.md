# Mini Music App — Deezer

Application web statique simple qui permet de rechercher des morceaux via l'API publique Deezer et d'écouter un aperçu (30s) des pistes retournées.

Fonctionnalités
- Recherche d'artistes/titres/albums via l'API Deezer (JSONP)
- Affichage de cartes pour chaque piste (pochette, titre, artiste, album)
- Lecture/pause de l'aperçu (30s) via la propriété `preview` fournie par Deezer

Utilisation
1. Ouvrir `index.html` dans un navigateur moderne (ou déployer sur GitHub Pages)
2. Saisir une recherche et appuyer sur "Rechercher"
3. Cliquer sur "Écouter" pour entendre l'aperçu

Remarques techniques
- L'application utilise JSONP pour appeler `https://api.deezer.com/search` afin d'éviter les restrictions CORS.
- Les aperçus audio sont des fichiers MP3 fournis par Deezer via la propriété `preview`.

Licence
Projet d'exemple pour exercice — pas de licence spéciale.
