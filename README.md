# GOAT IA Academy

Application web installable (iPhone et ordinateur) pour maîtriser l'IA de zéro à expert et préparer les certifications.

- **Parcours** : 13 modules en 4 niveaux (Fondations, IA générative, Bâtisseur, Expert).
- **Leçons en 8 étapes** : objectifs, vidéo animée avec voix et sous-titres, explication, schéma, exemples, exercice pratique, quiz, résumé.
- **Révisions** : cartes mémo en répétition espacée.
- **Certifications** : échelle de 10 certifs, de la plus accessible à la plus exigeante, avec score de préparation et examens blancs chronométrés.
- **Synchronisation** : code de transfert de progression entre appareils (Profil).

## Structure
- `index.html`, `css/app.css`, `js/app.js` : l'application.
- `js/data/curriculum.js` : carte du parcours et des certifications.
- `js/data/m1.js` … : contenu des modules.
- `js/data/exam-*.js` : banques de questions d'examen blanc.
- `videos/` : vidéos MP4 + sous-titres VTT + affiches, produites par `../studio-video` (Remotion + Edge-TTS).
