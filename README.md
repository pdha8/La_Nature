# La Nature 🌿

Un site de découverte des forêts du monde, en HTML, CSS et JavaScript, sans framework. Il présente cinq forêts : **Chine, Japon, Afrique, Brésil et Serbie**. Un grand diaporama plein écran ouvre la page, suivi d'une fiche par forêt, des services, d'un formulaire de réservation et d'un formulaire de contact.

🔗 **Démo en ligne :** https://pdha8.github.io/La_Nature/

---

## Aperçu

### Le diaporama
- **Une diapositive plein écran par forêt** : grande photo, nom du pays en verre dépoli à moitié découpé, texte et lien vers un article.
- **Défilement automatique** toutes les 7 secondes. Le point actif se remplit pour montrer le temps restant.
- **Plusieurs façons de naviguer** : boutons précédent / suivant (50 px, faciles à toucher), points cliquables, flèches ← → du clavier et balayage du doigt sur téléphone.
- **Pause automatique** quand la souris est sur le texte ou les boutons, quand on navigue au clavier, quand le diaporama sort de l'écran ou quand l'onglet est caché. Un bouton ⏸ permet aussi de l'arrêter.

### Les sections
| Section | Contenu |
|---|---|
| **Destinations** | Une fiche par forêt : photo, description, où la trouver, quoi y voir, quand y aller. « Préparer une visite » remplit automatiquement le formulaire de réservation. |
| **Réservation** | Formulaire : forêt, date de départ, nombre de voyageurs, nom, e-mail, message. |
| **Services** | Balades guidées, observation de la faune, hébergements écoresponsables, ateliers nature, avec les bons gestes en forêt et quelques chiffres de la FAO. |
| **Contact** | Formulaire : nom, e-mail, message. |

### Le reste
- **En-tête** : il devient sombre et flou dès qu'on fait défiler la page. Sur téléphone et tablette, il affiche un bouton ☰ qui ouvre un menu plein écran.
- **Partage** : les icônes X (Twitter), Facebook, WhatsApp et LinkedIn partagent le site. Elles sont dans l'en-tête sur grand écran et dans le pied de page partout.
- **Accessibilité** : textes `alt`, libellés sur tous les boutons, lien « Aller au contenu », focus visible, diapositives cachées inaccessibles au clavier, réglage « réduire les animations » respecté (le défilement automatique est alors coupé).

## Responsive

Le site a été testé sur ces tailles d'écran :

| Appareil | Mise en page du diaporama |
|---|---|
| Ordinateur (1280 px et plus) | Titre au centre, texte à gauche, commandes à droite |
| Ordinateur portable peu haut (moins de 800 px de haut) | Même mise en page avec un texte plus compact |
| Tablette en portrait (iPad, 768 à 1024 px de large) | Titre en haut, texte sur toute la largeur, commandes en bas |
| Téléphone en portrait (360 à 430 px) | Comme la tablette, texte raccourci si l'écran est bas |
| Téléphone à l'horizontale | Titre en haut, texte réduit à 2 lignes, commandes en bas à droite |

Les sections passent d'une colonne sur téléphone à deux colonnes sur tablette et ordinateur. Le diaporama utilise `100svh` pour que les boutons ne passent pas sous la barre du navigateur sur iPhone.

## Technologies

| Outil | Rôle |
|---|---|
| HTML5 | Structure de la page |
| CSS3 | Mise en page (grid, flexbox), flou, masques, animations, couleurs OKLCH |
| JavaScript (vanilla) | Diaporama, menu mobile, formulaires |
| [Boxicons](https://boxicons.com/) | Icônes |
| [Google Fonts – Montserrat](https://fonts.google.com/specimen/Montserrat) | Police |

## Structure du projet

```
La_Nature/
├── index.html    # La page : en-tête, diaporama, sections, pied de page
├── style.css     # Styles, animations et règles responsive
├── script.js     # Diaporama, menu mobile, formulaires
├── china.jpg     # Photos (1920 × 1080, compressées)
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

## Les formulaires

Le site est hébergé sur GitHub Pages, qui n'a pas de serveur. Les formulaires sont donc des **démonstrations** : ils vérifient les champs, affichent les erreurs en français, puis une confirmation qui précise qu'aucune donnée n'a été envoyée.

Pour recevoir les messages par e-mail :

1. Créer un formulaire gratuit sur [Formspree](https://formspree.io/).
2. Ajouter son adresse sur la balise `<form>`, par exemple :
   ```html
   <form class="form" id="contact-form" novalidate data-endpoint="https://formspree.io/f/votre-code">
   ```

Le script envoie alors les données à cette adresse et la mention « démonstration » disparaît.

## Ajouter une destination

1. Ajouter l'image (par exemple `canada.jpg`) à la racine du projet.
2. Dans le diaporama de `index.html`, copier un bloc `<div class="slide">…</div>` et modifier :
   - le `src` et le `alt` de l'image ;
   - les deux moitiés du nom (`.penetrte-blur h1` et `.right-info h1`) ;
   - le titre, la description et le lien du bouton ;
   - le `aria-label` (« 6 sur 6 »).
3. Dans la section Destinations, copier un bloc `<article class="forest">…</article>` et l'adapter.
4. Ajouter la forêt dans la liste `<select id="res-forest">` du formulaire de réservation, avec le même identifiant que l'attribut `data-forest` du bouton « Préparer une visite ».

Le script compte les diapositives et crée les points tout seul : il n'y a rien à changer dans `script.js`.

## Feuille de route

- [x] Image de la Serbie, balise `<p>` et descriptions corrigées
- [x] Site entièrement en français
- [x] Images compressées (2,5 Mo au lieu de 9,3 Mo)
- [x] Responsive téléphone (portrait et paysage), tablette et ordinateur
- [x] Menu mobile
- [x] Sections Destinations, Réservation, Services et Contact
- [x] Boutons de partage sur les réseaux sociaux
- [x] Défilement automatique avec pause
- [ ] Brancher un vrai envoi des formulaires (Formspree, voir plus haut)

## Crédits

- Design du diaporama inspiré d'un tutoriel de [Codehal](https://www.youtube.com/@CodeHal).
- Chiffres sur les forêts : FAO et PNUE, *La situation des forêts du monde 2020*.
- Les liens « Plus de détails » renvoient vers National Geographic, Japan Experience, France Info, Le Monde et Tripadvisor.

## Auteur

**pdha8** – [github.com/pdha8](https://github.com/pdha8)
