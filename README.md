# Kaméhamusik

Le blind test de la famille : de 1 à 10 joueurs, buzzers, 11 thèmes, 3 niveaux de difficulté.
Les extraits viennent de Deezer, ou d'iTunes en secours. Il faut une connexion internet.

- `index.html` : toute l'appli, sauf les questions
- `tv/` : images affichées sur la télé (Chromecast) ; `tv/reste/N.gif` est le décompte animé qui part de N secondes
- `ecran-tele.html` : écran télé complet, actif dès que `RECEIVER` contient un identifiant Google Cast
- `songs.js` : les chansons, par thème
- `logos.js`, `tv/logos/` : le thème des logos (dessins Simple Icons, CC0)
- `manifest.webmanifest`, `sw.js`, `icons/` : installation sur l'écran d'accueil

## Mise en ligne

Dans Settings > Pages, choisir « Deploy from a branch », puis `main` et `/ (root)`.
Chaque push sur `main` met ensuite le site à jour.
