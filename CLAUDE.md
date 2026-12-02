# DEVIX — thème Shopify (refonte complète)

Thème neuf, basé sur le Skeleton theme officiel de Shopify. On ne refait **que le thème** : produits, commandes, clients, domaine et paiements restent en place.
Objectif : un site de mode minimal et premium, porté par la photo. On reprend la *logique* d'Acne Studios, sans rien copier (ni police, ni textes, ni images, ni mise en page au pixel).

Le client n'est pas développeur : toute action dans l'admin ou en ligne de commande s'explique en français simple, étape par étape.
Travail par phases avec des ✋ CHECKPOINTS (lien de preview + captures desktop/mobile + décisions prises seul).

## Boutique

- Domaine public : `devix.studio`
- Admin : `giquav-0f.myshopify.com` (boutique protégée par mot de passe avant lancement)
- Devise EUR, livraison FR + BE. Site bilingue FR (défaut) + EN.
- Thème en ligne actuel : « Horizon » (ID 190358651215), sauvegardé dans `../devix-backup-theme`. **Ne jamais y toucher.**
- Thème DEVIX : « DEVIX — refonte (en cours) », ID **205424099663**, **publié par le client le 2 déc. 2026 (thème en ligne)**. Tout push dessus modifie le site public : demander l'accord du client avant chaque push (ou travailler sur une copie non publiée). Horizon (190358651215) est désormais non publié.
  Preview : https://giquav-0f.myshopify.com?preview_theme_id=205424099663
- Styleguide caché : `/collections/all?view=styleguide` (outil interne : seule exception à la règle « aucun texte en dur »)
- Menu principal (décision client) : **Boutique** (→ collection Tous les produits) · **Contact** (page). Pas de Lookbook ni d'À propos dans le menu pour l'instant.
- Hero accueil (décision client) : photo 1 · vidéo en boucle · photo 2 (fichiers `devix-hero-01.jpg`, `devix-hero-video.mp4`, `devix-hero-02.jpg` dans Contenu > Fichiers).
- ⚠️ Si le client modifie le thème de dev dans l'éditeur, faire `shopify theme pull --theme 205424099663 --only templates/*.json --only config/settings_data.json --only sections/*.json` AVANT tout push, sinon ses changements sont écrasés.
- Admin (fait via `shopify store execute` le 2 déc. 2026) : menus `main-menu` (Boutique, Contact), `aide`, `legal` ; pages `faq` (modèle faq), `livraison-retours`, `politique-de-cookies` ; métachamps custom.composition/entretien/fabrication/guide_tailles/piece_unique ; langue EN ajoutée non publiée.
- Offre (2 déc. 2026) : réduction automatique « T-shirt offert pour un ensemble acheté » (Achetez X obtenez Y : 1 produit de la collection auto `ensembles` [titre commence par « Set »] → 1 produit de `t-shirts` [titre commence par « T-shirt »] à 100 %, sans limite par commande). Thème : bloc « Offre cadeau » sur la fiche produit + rappel panier (Paramètres du thème > Offre cadeau).
- Catalogue (2 déc. 2026) : 17 pièces du nouveau shooting (photos 2:3 sur fond clair → format produit réglé en 2:3), majoritairement **pièces uniques** + 3 t-shirts en XS–XL. **Tout le stock est à Bièvres** (seul entrepôt avec tarifs d'expédition ; Paris vidé le 2 déc. 2026 à la demande du client). Packshots t-shirts : métachamp custom.photo_offre.
- Livraison (profil général, Bièvres) : FR et BE 4,90 € si < 350 €, « Livraison offerte » dès 350 € (= tout panier avec un ensemble), délai 4 à 6 jours. Retours : 1 mois.
- Accueil (ordre) : hero (logo turquoise sur les 3 slides) · « Les ensembles » (collection ensembles, défilement horizontal) · image éditoriale t-shirts · « Les t-shirts » (grille 3 colonnes) · newsletter. Grille lookbook et diptyque retirés à la demande du client. Image éditoriale : photo du nouveau shooting.
- Retours : frais à la charge du client, mentionné uniquement sur la page Livraison & retours (pas sur les fiches produits, dont l'onglet a son propre texte).
- Format de prix du site corrigé (`{{amount_with_comma_separator}} €`) ; format des e-mails encore à corriger par le client.
- Légal (2 déc. 2026) : éditeur Alix Devanlay, EI (micro-entreprise), nom commercial DEVIX, SIRET 993 568 872 00010, TVA FR30993568872, adresse 4 Route de Gisy, Apt 17, 91570 Bièvres (décision client, aussi dans Coordonnées). Politiques rédigées via `shopPolicyUpdate` : LEGAL_NOTICE, REFUND_POLICY (1 mois, frais de retour client, remboursement 14 j), SHIPPING_POLICY ; CGV : liens [LIEN] remplacés, droit français, note marchand retirée. Confidentialité = gérée automatiquement par Shopify (ne pas réécrire). Pas de téléphone ni de médiateur de la consommation dans les mentions légales (décision client du 2 déc. 2026).
- Image de partage (aperçu du lien dans Messages/WhatsApp) : `references/devix-partage.jpg` (1200 × 630, photo des 3 mannequins en t-shirts + logo turquoise au-dessus), envoyée dans Contenu > Fichiers (`devix-partage.jpg`). Réglage thème `share_image` (Paramètres du thème > Référencement) utilisé hors fiches produit/article/collection ; à défaut, image de Boutique en ligne > Préférences.
- Cookies : bannière Shopify active (consentement FR + BE). Lien `#preferences-cookies` (page ou menu) → `window.privacyBanner.showPreferences()` (assets/theme.js).
- Anglais publié le 2 déc. 2026 (`/en`, toutes les présences web). Contenus traduits via `translationsRegister` (produits, options, métachamps, collections, pages, menus, livraison, politiques, contenu des templates/groupes du thème 205424099663). Les traductions du thème sont liées au contenu : si un texte FR d'un template change, retraduire la clé (sinon elle devient « obsolète » et le FR s'affiche). Dans les textes EN, liens internes en `/en/...`.

## Règles de marque

- Un produit = **un seul coloris**. Jamais de sélecteur, de pastille ou de variante de couleur.
- Couleur signature : Pantone 14-5420 TCX « Cockatoo » = `#58C8B6`, utilisée avec parcimonie.
- Une seule famille sans-serif grotesk, graisses 400 et 500 uniquement.
- Pas d'ombres, pas d'arrondis (`border-radius: 0`), pas de dégradés. Filets de 1px.
- Pas de pop-up, de compte à rebours, de badge promo criard ni de bandeau qui clignote.

### Couleurs (variables CSS)

```css
--color-bg: #FFFFFF;
--color-text: #111111;
--color-muted: #767676;       /* gris secondaire, AA sur blanc */
--color-line: #E5E5E5;        /* filets 1px */
--color-accent: #58C8B6;      /* Cockatoo */
--color-accent-ink: #2B8274;  /* seulement si un texte turquoise est indispensable (4.6:1 sur blanc) */
--color-on-accent: #111111;   /* texte posé sur le turquoise */
```

Turquoise **autorisé** : logo, fond des boutons principaux (texte #111), pastille du compteur panier (chiffre #111), taille sélectionnée (fond turquoise, texte #111), barre d'annonce éventuelle (texte #111).
Turquoise **interdit** : texte turquoise sur blanc, texte blanc sur turquoise, grands aplats de section, seul indicateur de focus.
Focus clavier : `outline: 2px solid #111; outline-offset: 2px` (un anneau turquoise peut s'ajouter, jamais remplacer).
Survol des liens : soulignement, jamais de passage au turquoise.

### Typographie

- Échelle : 11 / 13 / 15 / 20 / 32 px + `clamp()` pour les rares grands titres. Texte d'interface à 13px.
- Casse normale (phrase). Majuscules seulement pour des micro-étiquettes.
- Police auto-hébergée en woff2 dans `assets/`, `font-display: swap`.

### Mise en page

- Bord à bord, pas de conteneur étroit centré. Marges latérales 20px (mobile) / 32px (desktop).
- Grille 12 colonnes, gouttières 8px (mobile) → 16px (desktop).
- Animations : fondus 200–400ms ease-out, `prefers-reduced-motion` respecté.

### Photos

- Produit : fond blanc pur, ratio 4:5 par défaut (réglage du thème), conteneur `#FFF` + `object-fit: contain`.
- Campagne : `object-fit: cover`, une image desktop (paysage) + une image mobile (portrait) par bloc.
- Guide photographe : `docs/guide-photos.md`.

### Logo

- Calligraphie avec déliés fins et grand paraphe. **Version 2** (déc. 2026), vectorisée depuis `references/logo/devix-logo-v2-source.webp` : viewBox 3960 × 2166 (~1,83:1). Ancienne version dans `references/logo/v1/`.
- Fichiers : `assets/devix-logo-{turquoise,blanc,noir}.svg` ; PNG 2400px dans `references/logo/` pour checkout et e-mails.
- Header : logo complet (option B validée), header plus haut (hauteur = logo + 16px).
- Rendu en SVG inline, `fill: currentColor` piloté par une variable CSS, avec `aria-label="DEVIX"` et `<title>`.
- Hero : 42 % de la largeur (desktop) / 53 % (mobile) par défaut (réduit de 40 % à la demande du client). Header : jamais moins de 140px de large.
- Jamais déformé, étiré, recadré, ni recréé en police. Pas d'ombre ni de halo.
- Favicon : provisoire et neutre en attendant un monogramme.

## Conventions de code

- Online Store 2.0 : templates JSON, sections + blocs avec schémas complets. Tout (photos, textes, liens, ordre des sections) est modifiable dans l'éditeur de thème.
- Liquid + CSS natif (variables) + JavaScript vanilla (custom elements). Pas de jQuery, de framework, de librairie de slider ni d'app tierce sans accord.
- Images : `image_url` + `image_tag` avec `srcset`/`sizes` ; `loading="lazy"` partout sauf l'image principale du haut de page (`loading="eager"` + `fetchpriority="high"`).
- Aucun texte en dur : réglages de section ou `locales/fr.default.json` (+ `en.json` si bilingue).
- Liens de navigation : menus Shopify (Contenu > Menus), jamais codés en dur.
- Panier : tiroir + API Cart AJAX (`/cart/add.js`, `/cart/change.js`) + Section Rendering API ; page `/cart` de secours.
- Contenu juridique, prix, composition, origine : jamais inventés → `[À COMPLÉTER]`.
- Si un choix n'est pas couvert : option la plus sobre, la plus « maison de mode », et on la note.

## Sécurité (interdits)

- Ne jamais publier ni supprimer un thème. Ne jamais toucher au thème en ligne.
- Ne jamais supprimer produit, page ou collection. Ne jamais modifier produits, prix ou stocks sans accord.
- Développement : `shopify theme dev`, puis `shopify theme push --unpublished`. **Le client publie lui-même.**

## Commandes utiles

Dans cet environnement cloud, la CLI Shopify a besoin du proxy :

```bash
export SHOPIFY_HTTPS_PROXY=$HTTPS_PROXY NODE_USE_ENV_PROXY=1 SHOPIFY_CLI_NO_ANALYTICS=1
```

```bash
shopify theme list --store giquav-0f.myshopify.com
shopify theme pull --live --path ../devix-backup-theme --store giquav-0f.myshopify.com
shopify theme dev --store giquav-0f.myshopify.com
shopify theme check
shopify theme push --theme 205424099663 --store giquav-0f.myshopify.com
```

`shopify theme check` doit sortir **0 erreur** à la fin de chaque phase. Un commit Git clair à chaque étape.

## Qualité visée

Lighthouse mobile (accueil, shop, fiche produit) : Perf ≥ 90, A11y ≥ 95, Bonnes pratiques ≥ 95, SEO ≥ 95.
WCAG 2.1 AA, responsive testé en 375 / 414 / 768 / 1024 / 1440 / 1920, aucun scroll horizontal, CLS nul, console propre.
