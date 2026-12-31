# SOCIAL QUIZ

Quiz responsive en français sur les réseaux sociaux, Internet et la culture web.

## Fonctionnalités
- Mode solo : 10 questions tirées au hasard.
- Interface colorée adaptée aux téléphones, tablettes et ordinateurs.
- Multijoueur local : un ordinateur héberge les salons, chaque joueur utilise son propre téléphone.
- Salons privés par code, jusqu'à 20 joueurs, questions communes et classement du salon.

## Démarrer le multijoueur local (sans Firebase)

Tous les appareils doivent être connectés au même Wi-Fi. L'ordinateur héberge le serveur et doit rester allumé pendant la partie.

1. Sur l'ordinateur, installe Node.js LTS : https://nodejs.org/.
2. Télécharge ce dépôt depuis GitHub et décompresse-le.
3. Ouvre un terminal dans le dossier du projet.
4. Exécute :
   ```bash
   cd server
   npm install
   npm start
   ```
5. Trouve l'adresse IP locale de l'ordinateur :
   - Windows : dans Invite de commandes, tape `ipconfig` et repère « Adresse IPv4 » sous Wi-Fi.
   - macOS : Réglages Système > Wi-Fi > Détails > Adresse IP.
   - Linux : tape `hostname -I` dans le terminal.
6. Sur chaque téléphone, ouvre le navigateur et entre `http://ADRESSE-IP:3000` (remplace ADRESSE-IP par l'adresse trouvée, par exemple `http://192.168.1.25:3000`).
7. Dans SOCIAL QUIZ, chacun choisit Multijoueur et entre son pseudo. Un joueur crée le salon, les autres saisissent le code. L'hôte lance la partie.

Si le pare-feu demande une autorisation, autorise Node.js sur le réseau privé. Évite le Wi-Fi invité, qui peut empêcher les appareils de communiquer.

## À savoir
- Aucun compte, Firebase ou accès Internet n'est requis pour les parties locales, mais le Wi-Fi doit fonctionner.
- Les salons et scores sont conservés en mémoire : ils disparaissent lorsque le serveur s'arrête.
- Le serveur local n'est pas accessible depuis l'extérieur du réseau Wi-Fi.
- Le mode solo reste disponible depuis le site publié sur GitHub Pages. Pour le multijoueur local, il faut ouvrir l'adresse IP de l'ordinateur hôte.
- Sur téléphone, le navigateur peut proposer « Ajouter à l'écran d'accueil ».

## GitHub Pages et APK Android
GitHub Pages publie le mode solo. Le mode multijoueur local doit être ouvert depuis l'adresse LAN du serveur, car GitHub Pages ne peut pas accéder au serveur qui tourne sur ton ordinateur.
