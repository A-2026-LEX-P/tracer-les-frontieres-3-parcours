# Tracer des frontières — application HGGSP

## Lancer le site
Ouvrir `index.html` dans un navigateur pour tester localement. Pour le publier, déposer l'ensemble du dossier dans un dépôt GitHub puis activer **Settings > Pages** (branche `main`, dossier `/root` si les fichiers sont à la racine du dépôt).

## Images à ajouter
Copier les fichiers visuels dans `public/images/` avec exactement les noms suivants (ou modifier les chemins dans `js/limes-data.js`) :

- `saalburg-porte-pretorienne.jpg` (vignette du parcours Limes, porte prétorienne de Saalburg)
- `j1-carte-empire.jpg`
- `j1-texte-limes.jpg`
- `j2-carte-limes.jpg`
- `j2-plan-saalburg.jpg`
- `j2-reconstitution-saalburg.jpg`
- `j3-tacite-bataves.jpg`
- `j3-birciana-photo.jpg`
- `j3-birciana-texte.jpg`
- `j4-dion-cassius.jpg`
- `j4-whittaker.jpg`

Le jour 5 réutilise la carte du jour 2 et le texte du jour 1 : il n'est pas nécessaire de téléverser une deuxième copie.

Les extensions peuvent être `.png`, `.webp` ou `.jpg` : si vos fichiers ne sont pas en JPG, adaptez simplement le nom correspondant dans `js/limes-data.js`.

## Fonctionnement
- Le parcours du limes comporte 5 journées d’enquête et une sixième séance de 30 minutes pour préparer la restitution orale.
- Chaque journée présente deux documents, trois activités ouvertes et une synthèse rédigée.
- Les aides sont facultatives.
- Les documents-images peuvent être agrandis en cliquant dessus.
- L’activité 2 du jour 1 affiche les cinq repères chronologiques du document dans le désordre pour permettre leur classement.
- Après chacune des trois activités, deux volets facultatifs permettent d'afficher une proposition de réponse et une explication détaillée. Aucun corrigé n'est proposé pour la synthèse : elle est reprise collectivement lors de la restitution.
- Les réponses sont enregistrées automatiquement dans le stockage local du navigateur utilisé. Elles ne sont pas transmises à l'enseignant et ne suivent pas l'élève sur un autre appareil/navigateur.
- Les réponses ouvertes ne sont pas corrigées automatiquement.
- Les pages Berlin et Corées sont des pages d'attente : leur contenu doit être construit à partir des documents retenus, sans inventer de supports.

## Arborescence
```
index.html
limes.html
berlin.html
corees.html
css/style.css
js/app.js
js/limes-data.js
public/images/   <-- vos documents visuels
```


## Parcours 03 — Les deux Corées

Le parcours `corees.html` est construit sur cinq séances, avec deux documents, trois activités guidées et une synthèse par séance. Les réponses sont enregistrées localement dans le navigateur sous une clé distincte (`hggsp-corees-v1`). Les visuels du manuel des pages 6 à 8 sont placés dans `public/images/`.
