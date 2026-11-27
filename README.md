# La Nature 🌿

Un site vitrine en HTML, CSS et JavaScript, sans framework. Il fait découvrir cinq forêts du monde : **Chine, Japon, Afrique, Brésil et Serbie**. Chaque destination a sa diapositive plein écran avec une grande photo, un titre en verre dépoli, une courte description et un lien pour en savoir plus.

🔗 **Démo en ligne :** https://pdha8.github.io/La_Nature/

---

## Aperçu

- **Diaporama plein écran** : une diapositive par forêt. On navigue avec les boutons précédent / suivant, les points indicateurs, les flèches du clavier ou un balayage sur mobile. La navigation boucle de la dernière diapositive à la première.
- **Titre en verre dépoli** : le nom du pays est coupé en deux. La première moitié est découpée dans un panneau flouté (`backdrop-filter` + `mask-composite`), la seconde est en relief 3D grâce à des ombres de texte superposées.
- **Animations d'entrée** : les panneaux gauche et droit glissent depuis les bords quand une diapositive devient active.
- **En-tête fixe** : logo, icônes de réseaux sociaux (Boxicons) et menu de navigation.

## Technologies

| Outil | Rôle |
|---|---|
| HTML5 | Structure de la page et des diapositives |
| CSS3 | Mise en page, flou, masques, animations |
| JavaScript (vanilla) | Navigation du diaporama |
| [Boxicons](https://boxicons.com/) | Icônes (réseaux sociaux, flèches) |
| [Google Fonts – Montserrat](https://fonts.google.com/specimen/Montserrat) | Police |

## Structure du projet

```
La_Nature/
├── index.html    # Page unique : en-tête + 5 diapositives
├── style.css     # Tous les styles et animations
├── script.js     # Diaporama : boutons, points, clavier, swipe
├── china.jpg     # Images de fond des diapositives
├── japan.jpg
├── africa.jpg
├── brazil.jpg
└── serbia.jpg
```

## Lancer le projet en local

Aucune installation n'est nécessaire.

1. Cloner le dépôt :
   ```bash
   git clone https://github.com/pdha8/La_Nature.git
   ```
2. Ouvrir `index.html` dans un navigateur.

Pour recharger automatiquement à chaque modification, vous pouvez utiliser l'extension **Live Server** de VS Code.

## Ajouter une destination

1. Ajouter l'image (par exemple `canada.jpg`) à la racine du projet.
2. Dans `index.html`, copier un bloc `<div class="slide">…</div>` et modifier :
   - le `src` de l'image ;
   - les deux moitiés du nom (`.penetrte-blur h1` et `.right-info h1`) ;
   - le titre, la description et le lien du bouton.

Le script compte les diapositives et crée les points indicateurs tout seul : il n'y a rien à changer dans `script.js`.

## Feuille de route

**Fait**

- [x] Image de la Serbie corrigée (le nom du fichier ne respectait pas les majuscules)
- [x] Balise `<p>` de la Serbie fermée
- [x] Vraies descriptions pour le Japon (Aokigahara), l'Afrique (bassin du Congo) et le Brésil (Amazonie)
- [x] Site entièrement en français, avec `lang="fr"` et un vrai `<title>`
- [x] Site responsive : les titres s'adaptent à l'écran et la mise en page est revue pour mobile
- [x] Textes `alt` sur les images et `aria-label` sur les boutons et icônes
- [x] Images compressées : environ 2,5 Mo au total au lieu de 9,3 Mo
- [x] Diaporama : navigation au clavier (← →), balayage tactile et points indicateurs cliquables
- [x] Les liens « Plus de détails » s'ouvrent dans un nouvel onglet

**Reste à faire**

- [ ] Brancher le menu (Destinations, Réservation, Services, Contact) sur de vraies sections
- [ ] Renseigner les liens des réseaux sociaux (ils pointent pour l'instant vers `#`)
- [ ] Défilement automatique du diaporama (optionnel)

## Crédits

- Design inspiré d'un tutoriel de [Codehal](https://www.youtube.com/@CodeHal).
- Les liens « Plus de détails » renvoient vers National Geographic, Japan Experience, France Info, Le Monde et Tripadvisor.

## Auteur

**pdha8** – [github.com/pdha8](https://github.com/pdha8)
