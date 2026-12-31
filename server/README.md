# SOCIAL QUIZ — serveur multijoueur

Le serveur héberge les salons et synchronise les joueurs avec Socket.IO. Il sert le site situé dans `www/`.

## Déploiement sans installation locale

1. Ouvrir https://render.com/ et se connecter avec GitHub.
2. Choisir **New > Blueprint** et sélectionner `ilyes584/Social-Quizz`.
3. Render détecte `render.yaml` et propose le service `social-quiz`.
4. Attendre le statut **Live**, puis ouvrir l'URL fournie par Render.
5. L'organisateur ouvre le site sur son ordinateur, crée un salon et partage le code. Les joueurs ouvrent la même URL sur leurs téléphones.

Le forfait gratuit peut mettre le serveur en veille après une période sans activité. Le premier lancement peut alors prendre un peu de temps.

## Banque de questions

La banque actuelle est encore limitée. Les 20 000 questions originales et vérifiées demandées ne sont pas encore générées. Les doublons ou variantes automatiques ne seront pas présentés comme 20 000 questions distinctes.
