# Najat · crochet fait main

Site vitrine de mes accessoires en crochet faits main au Maroc (serre-têtes, chouchous, marque-pages), en français et en arabe.
Les commandes se font par message privé sur Instagram : [@najat.craft](https://www.instagram.com/najat.craft/).

## Contenu

```
index.html           la page
css/style.css        le design (couleurs en haut du fichier)
js/creations.js      mes créations et mes couleurs de fil  ← à modifier pour ajouter une pièce
js/translations.js   tous les textes, en français et en arabe
js/main.js           le fonctionnement (langue, filtre, galerie)
img/                 les photos (apercu.jpg = image affichée quand on partage le lien)
favicon.svg          l'icône de l'onglet
```

Site statique : pas de framework, pas d'installation. Il suffit d'ouvrir `index.html` dans un navigateur.

## Ajouter une création

1. Mettre la photo dans `img/` (portrait, de préférence en JPG ou WebP, moins de 300 Ko).
2. Dans `js/creations.js`, copier un bloc de `ITEMS` et changer le nom, la description, la catégorie et les couleurs.
3. Ouvrir `index.html` pour vérifier, puis faire un commit.

## Mise en ligne

Le site est prévu pour GitHub Pages, à l'adresse `https://najato8.github.io/najat-craft/`.
Si le nom du dépôt change, mettre à jour les deux liens `og:image` et `og:url` dans `index.html`.
