# DEVIX — Ce qu'il reste à faire dans l'admin Shopify

À cocher dans l'ordre. Rien ici ne demande de code.

## Avant la publication

- [x] **Format des prix sur le site** *(corrigé : « 690,00 € »)*.
- [ ] **Format des prix dans les e-mails** (encore « €690,00€ ») : Paramètres > Général > Devise de la boutique > Modifier le format. Mettre `{{amount_with_comma_separator}} €` dans les deux champs « e-mails ».
- [x] **Menu principal** *(fait par Claude le 2 déc. : Boutique · Contact)* : Contenu > Menus > Menu principal. Garder « Boutique » (→ Collections > Tous les produits) et « Contact » (→ Pages > Contact). Supprimer « Accueil ».
- [x] **Menu « Aide »** *(fait : Contact, FAQ, Livraison & retours)* (colonne du footer) : Contenu > Menus > Créer un menu, titre `Aide`. Liens : Contact, FAQ, Livraison & retours.
- [x] **Menu « Légal »** *(fait : Mentions légales, CGV, Confidentialité, Cookies)* : titre `Légal`. Liens : Mentions légales, CGV, Politique de confidentialité, Politique de cookies.
- [x] **Pages créées** *(FAQ avec le modèle faq, Livraison & retours, Politique de cookies : textes rédigés le 2 déc.)* (Boutique en ligne > Pages) : `FAQ`, `Livraison & retours`, `Politique de cookies`. Les textes se trouvent dans `docs/gabarits-legaux.md`.
- [x] **Politiques** *(rédigées le 2 déc. : Mentions légales, Remboursement, Expédition ; CGV adaptées au droit français ; Confidentialité gérée automatiquement par Shopify)*. Une relecture par un professionnel reste conseillée.
- [ ] **Mentions légales : 2 trous à combler** (Paramètres > Politiques > Mentions légales) : le **numéro de téléphone** (obligatoire) et le **médiateur de la consommation** (obligatoire pour vendre à des particuliers ; adhésion à un médiateur agréé, environ 50 à 100 € par an). Penser à faire de même dans la version anglaise (Paramètres > Langues > Anglais > Traduire).
- [ ] **Adresse** : les mentions légales reprennent l'adresse de « Coordonnées » (3 Villa George Sand, Paris 16e). L'adresse de facturation de la boutique est à Bièvres. Garder celle qui correspond au SIRET.
- [x] **Métachamps produit** *(les 5 définitions sont créées et épinglées : à remplir sur chaque produit)* : Paramètres > Métachamps et métaobjets > Produits. Liste et marche à suivre dans `docs/metachamps.md`.
- [ ] **Produits** :
  - mettre en ligne le nouveau catalogue avec des photos conformes à `docs/guide-photos.md` ;
  - vérifier que les t-shirts sont disponibles sur le canal « Boutique en ligne » ;
  - nettoyer les descriptions qui contiennent du code collé depuis un autre outil.
- [ ] **Référencement de l'accueil** : Boutique en ligne > Préférences > Titre et méta-description de la page d'accueil. Une description par défaut se règle aussi dans Personnaliser > Paramètres du thème > Référencement.
- [ ] **Barre d'annonce** : Personnaliser > Barre d'annonce. Vérifier le texte (« Livraison en France et en Belgique »), et ajouter « offerte » seulement si c'est le cas.
- [x] **Bannière cookies** *(déjà active, consentement demandé en France et en Belgique)*. La page Politique de cookies contient un lien « Modifier mes préférences cookies » qui rouvre la bannière.

## Checkout et e-mails

- [ ] **Personnaliser le checkout** : Paramètres > Paiement > Personnaliser.
  - Logo : `references/logo/devix-logo-turquoise.png` (largeur conseillée : 160 à 200 px).
  - Couleurs : accent et boutons `#58C8B6`, texte des boutons `#111111`.
  - Police : choisir **Inter**. Inter Tight n'est pas proposée au checkout, et Inter est sa version la plus proche.
  - Coins : carrés (arrondi 0) si l'option existe.
- [ ] **E-mails de notification** : Paramètres > Notifications > Personnaliser les modèles d'e-mail. Logo PNG turquoise, couleur d'accent `#58C8B6`.
- [ ] **Newsletter** : les inscrits arrivent dans Clients, avec le tag `newsletter`. L'envoi se fait avec Marketing > Shopify Email, l'application gratuite de Shopify.

## Langues

- [x] **Anglais publié** *(2 déc.)* : adresse `devix.studio/en`, sélecteur de langue en bas de page.
- [x] **Contenus traduits** *(2 déc. : produits, collections, pages, FAQ, menus, politiques, livraison, textes des sections du thème DEVIX)*.
- [ ] **À chaque nouveau produit ou texte modifié** : traduire aussi la version anglaise (Paramètres > Langues > Anglais > Traduire, ou l'application gratuite « Translate & Adapt »). Sinon le texte français s'affiche sur le site anglais.

## Publication (c'est vous qui publiez)

- [ ] Boutique en ligne > Thèmes > « DEVIX — refonte (en cours) » > **Publier**. L'ancien thème « Horizon » reste disponible dans la bibliothèque.
- [ ] **Juste après la publication** :
  - la page FAQ a déjà le modèle **faq** ;
  - si vous utilisez une page À propos, lui associer le modèle **about** ;
  - Contact utilise déjà le modèle **contact**.
- [ ] **Application « Variants on Collection »** : vérifier qu'elle n'ajoute pas de sélecteur de variantes dans la grille de la boutique. Une pièce = un seul coloris. Si c'est le cas : Personnaliser > Intégrations d'applications, puis la désactiver.
- [ ] **Quand tout est prêt** : Boutique en ligne > Préférences > Protection par mot de passe > désactiver le mot de passe.

## Plus tard

- [x] **Favicon** *(ajouté le 2 déc.)*.
- [ ] **Photos du hero en haute définition** (2400 px de large ou plus) pour les grands écrans.
- [ ] *(Optionnel)* **Relier le thème à GitHub** : Boutique en ligne > Thèmes > Ajouter un thème > Connecter depuis GitHub > dépôt `arthur-boulonnais/devix-theme`, branche `main`. Les modifications faites dans l'éditeur sont alors enregistrées dans le dépôt.
