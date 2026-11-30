# ONE STOP SHOP — Projet Angular (TP2 à TP11)

## Démarrage
1. Installer Node.js (version compatible avec Angular 21).
2. Dans le dossier du projet : `npm install`
3. Dans un premier terminal : `npm start` puis ouvrir `http://localhost:4200`.
4. Pour les TPs 9 et 11 avec données HTTP, dans un deuxième terminal :
   - `npm install -g json-server`
   - depuis la racine du projet : `json-server --watch src/app/shared/mock-data/data.json --port 3000`
   - vérifier `http://localhost:3000/produits`.

Si json-server n'est pas lancé, la page Produits affiche le catalogue local de secours. Les opérations d'ajout/suppression dans l'espace admin nécessitent json-server.

## Navigation
- `/products` : boutique
- `/about` : à propos
- `/contact` : contact
- `/admin/homeadm` : accueil administration
- `/admin/gestprod` : gestion des produits
- Toute URL inconnue affiche la page 404.

## TPs couverts dans la version finale
- TP2 : composants Angular.
- TP3 : modèles Produit, Catégorie, Client et catalogue local.
- TP4 : interpolation, property/event binding, boucle `@for`.
- TP5 : conditions `@if`, `ngClass`, stock et soldes.
- TP6 : routage plat (étape de TP réalisée dans l'historique), puis routage imbriqué final demandé au TP7.
- TP7 : routes enfants Home et Admin.
- TP8 : communication parent/enfant avec `@Input()` et affichage conditionnel du détail.
- TP9 : service ProductService et injection.
- TP10 : formulaire réactif avec FormGroup/FormControl et validations.
- TP11 : HttpClient, Observables et opérations CRUD via json-server.

Note : les TPs 6 et 7 sont des étapes successives du cours. La configuration finale conserve le routage imbriqué du TP7, qui remplace le routage plat du TP6.
