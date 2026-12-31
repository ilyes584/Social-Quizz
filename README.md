# SOCIAL QUIZ

Prototype multiplateforme de quiz sur les réseaux sociaux et la culture Internet.

## APK Android
Le workflow GitHub Actions `.github/workflows/main.yml` construit un APK de débogage. Ouvre l'onglet **Actions**, lance **Build SOCIAL QUIZ APK**, puis télécharge l'artefact `SOCIAL-QUIZ-APK`.

## Web et iPhone
`index.html` est une application web responsive. Elle peut être hébergée sur un service web statique et installée comme PWA après ajout du manifeste et du service worker. Pour publier sur l'App Store, une compilation iOS sur macOS avec Xcode et un compte développeur Apple sont nécessaires.

## Limites de cette version
- Le quiz solo fonctionne localement.
- Les questions sont un petit jeu de démonstration et ne sont pas un flux d'actualités en direct.
- Les salons multijoueurs, comptes et classements en ligne ne sont pas encore connectés.
