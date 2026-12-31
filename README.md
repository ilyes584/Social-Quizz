# SOCIAL QUIZ

Quiz responsive en français sur les réseaux sociaux, Internet et la culture web.

## Fonctionnalités
- Mode solo : 10 questions tirées au hasard.
- Interface plus colorée et adaptée aux mobiles.
- Mode multijoueur : création d'un salon privé avec code, entrée par code, liste des joueurs et classement en direct.
- Chaque joueur répond sur son propre appareil. Les questions du salon sont partagées.

## Activer le multijoueur (obligatoire une seule fois)
Le mode solo fonctionne tout de suite. Pour les salons en ligne, il faut relier le site à un projet Firebase gratuit :

1. Crée un projet sur https://console.firebase.google.com/.
2. Dans Authentication > Sign-in method, active **Anonymous**.
3. Dans Firestore Database, crée une base de données.
4. Copie les règles du fichier `firestore.rules` dans l'onglet Rules de Firestore, puis publie-les.
5. Dans les paramètres du projet, crée une application Web et copie sa configuration.
6. Remplace les valeurs `REMPLACE_MOI` et `TON-PROJET` dans `www/firebase-config.js` par les valeurs de ta configuration Firebase.
7. Vérifie que GitHub Pages est activé : Settings > Pages > Build and deployment > Source : GitHub Actions.

La configuration Firebase Web est destinée à être publique dans une application web. Les règles Firestore sont indispensables : ne publie pas une base avec des règles ouvertes à tout le monde.

## Déploiement
Le workflow `.github/workflows/pages.yml` publie le contenu de `www` sur GitHub Pages. Après chaque modification sur `main`, GitHub relance le déploiement.

## APK Android
Le workflow `.github/workflows/main.yml` génère un APK de débogage. Dans Actions, ouvre le workflow **Build SOCIAL QUIZ APK**, puis télécharge l'artefact `SOCIAL-QUIZ-APK`.

## Limites actuelles
- Les salons sont limités à 10 questions et le score est individuel.
- Le classement est celui des joueurs du salon courant, pas encore un classement mondial permanent.
- La création des salons en ligne nécessite la configuration Firebase décrite plus haut.
- Le jeu n'intègre pas encore de fil d'actualités en direct.
