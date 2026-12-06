# Parcours « La conférence de Berlin »

## Fichiers
- `berlin.html` : page du parcours.
- `js/berlin-data.js` : documents, activités, aides, propositions de réponse et explications.
- `js/berlin-app.js` : navigation, sauvegarde locale, progression et agrandissement des images.

## Installation dans le site existant
1. Copier `berlin.html` à la racine du site.
2. Copier `js/berlin-data.js` et `js/berlin-app.js` dans le dossier `js/`.
3. La page réutilise `css/style.css` du site existant. Elle contient également quelques règles complémentaires propres au parcours Berlin.
4. Déposer les images dans `public/images/` avec les noms exacts ci-dessous.
5. Ajouter un lien `berlin.html` sur la carte « Conférence de Berlin » de `index.html`.

## Images attendues

### Jour 1
- `j1-carte-afrique-1884.jpg` — carte étudiée
- `j1-caricature-draner.jpg` — caricature étudiée
- `j1-carte-afrique-1889.jpg` — illustration d’archive uniquement, sans question

### Jour 2
- `j2-preambule-acte-berlin.jpg`
- `j2-discours-victor-hugo-1879.jpg`
- `j2-carte-mentale-a-completer.jpg` — facultative si tu souhaites fournir une carte mentale vierge en image
- `j2-carte-mentale-correction.jpg` — carte mentale complétée, facultative pour correction

La carte mentale n'est pas présentée comme un troisième document. L'activité 2 demande aux élèves de classer les éléments du discours de Hugo dans trois catégories. Le schéma peut être fourni sur papier ou sous forme d'image vierge.

### Jour 3 — Cameroun
- `j3-texte-origines-cameroun.jpg`
- `j3-carte-cameroun-allemand.jpg`
- `j3-convention-frontiere-cameroun-1885.jpg`
- `j3-dessin-mission-frontiere-cameroun.jpg`
- `j3-texte-mission-frontiere-cameroun.jpg`

Les pièces du dossier « naissance territoriale » forment le document 1 ; le dessin et le texte sur la mission forment le document 2. Le dessin est traité comme une représentation publiée dans la presse : il permet d'interroger le décalage entre les frontières décidées sur le papier et les conditions du terrain, sans être pris pour un compte rendu exhaustif de la mission.

### Jour 4
- `j4-convention-franco-britannique.jpg` — document étudié
- `j4-carte-afrique-1914.jpg` — carte étudiée
- `j4-carte-ancienne-afrique-1914.jpg` — illustration d'archive uniquement, sans analyse demandée

### Jour 5
- `j5-carte-postale-maroc-1906.jpg`
- `j5-texte-hiribarren.jpg`

### Page d'accueil
- `vignette-berlin.jpg`

## Fonctionnement
- Les réponses sont enregistrées dans le `localStorage` du navigateur utilisé. Elles ne sont pas transmises à l'enseignant et ne se synchronisent pas entre appareils.
- Les activités proposent une aide, une proposition de réponse et une explication distinctes.
- La synthèse n'a pas de corrigé automatique.
- Les images s'agrandissent au clic.
- Les illustrations d'archives des jours 1 et 4 sont explicitement signalées comme non évaluées.

## Précautions historiques intégrées
- La conférence de Berlin (1884-1885) ne dessine pas à elle seule toutes les frontières africaines.
- Les articles et conventions doivent être distingués des conquêtes et négociations ultérieures.
- Le texte d'Owona souligne la diversité des organisations politiques précoloniales : le Cameroun colonial n'est pas un État précolonial unifié, mais cela ne signifie pas que la région était dépourvue d'histoire ou de pouvoirs.
- La convention de 1885 est distinguée de la convention franco-allemande du 4 novembre 1911.
- Le dessin de la mission est analysé comme une représentation coloniale, à confronter au texte de *La Quinzaine coloniale*.
