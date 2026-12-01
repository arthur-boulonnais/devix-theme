# DEVIX — Métachamps produit à créer

Les métachamps sont des champs supplémentaires sur la fiche de chaque produit dans l'admin. Le thème les lit pour remplir les accordéons de la fiche produit. Un champ vide = l'accordéon correspondant est masqué (rien d'inventé n'est affiché).

## Où les créer

Admin Shopify > **Paramètres** (en bas à gauche) > **Métachamps et métaobjets** > **Produits** > **Ajouter une définition**.

Pour chacun : saisir le **Nom**, vérifier que l'**Espace de noms et clé** est exactement celui indiqué (`custom.xxx`), choisir le **Type**, puis **Enregistrer**.

| Nom | Espace de noms et clé | Type | Utilisé dans | Exemple de contenu |
|---|---|---|---|---|
| Composition | `custom.composition` | Texte multiligne | Accordéon « Composition & entretien » | 100 % cuir d'agneau. Doublure 100 % coton. |
| Entretien | `custom.entretien` | Texte multiligne | Accordéon « Composition & entretien » | Nettoyage à sec uniquement. |
| Fabrication | `custom.fabrication` | Texte sur une seule ligne | Accordéon « Composition & entretien » | Fait main en France. |
| Guide des tailles | `custom.guide_tailles` | Texte enrichi | Accordéon « Taille & coupe » + lien « Guide des tailles » | Mesures, coupe, taille portée par le mannequin. |
| Pièce unique | `custom.piece_unique` | Vrai ou faux | Mention « Pièce unique » sous le prix | Vrai |

Notes :

- **Pièce unique** : la mention s'affiche déjà automatiquement quand le produit n'a qu'un exemplaire en stock (sans tailles). Le métachamp sert à forcer la mention dans les autres cas.
- Les exemples ci-dessus sont des exemples de **format** : les vraies compositions et origines doivent venir de DEVIX (le thème n'invente rien).
- Une fois créés, les champs apparaissent en bas de chaque fiche produit dans l'admin (section « Métachamps »).

## Accordéon « Livraison & retours »

Il est commun à tous les produits : son texte se règle une seule fois dans l'éditeur de thème
(Personnaliser > modèle **Produits** > section Fiche produit > bloc « Livraison & retours »),
ou il peut afficher le contenu de la page « Livraison & retours » (créée en phase 5).
Actuellement : `[À COMPLÉTER]`.
