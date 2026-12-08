# LocAuto — Frontend (Vue 3)

Interface web du projet **Location de voitures**. Elle utilise l'API REST
[location-voitures-api](https://github.com/ferhatyassine/location-voitures-api).

Projet de conception web — **La Cité**, cours de Dr Bakary Diarra (Partie 2).

## Technologies

- **Vue 3**, Composition API (`<script setup>`, `ref`, `computed`, `onBeforeMount`)
- **Vite** : serveur de développement sur le port 3000
- **Vue Router** : routes protégées avec `meta` (`roles`, `connecte`) et une garde `beforeEach`
- **Pinia**, avec `pinia-plugin-persistedstate` : le store de l'utilisateur connecté (le jeton reste après F5)
- **Axios** : instance `src/services/http.js` et intercepteur qui ajoute `Authorization: Bearer <token>`
- **Bootstrap 5** : mise en page responsive

## Installation

1. Démarrer l'API (dépôt `location-voitures-api`) sur `http://localhost:5000`.
2. Dans ce dossier :

```bash
npm install
npm run dev
```

3. Ouvrir http://localhost:3000

Le fichier `.env` contient l'adresse de l'API :

```
VITE_APP_API_URL = http://localhost:5000/api
```

## Fonctionnalités

| Page | Accès |
|---|---|
| Accueil, recherche d'une agence et de dates | Tout le monde |
| Connexion / Inscription | Tout le monde |
| Agences : liste et détails | Tout le monde |
| Agences : ajouter, modifier, supprimer, image | Admin |
| Locations : ajouter (un client réserve pour lui-même) | Utilisateur connecté |
| Locations : liste et modification | Admin et employé |
| Locations : supprimer | Admin |
| Voitures, Catégories, Marques, Paiements, Users, Roles | Selon le rôle (voir chaque partie) |

**Validations :** chaque formulaire est vérifié avant l'envoi (champs obligatoires, formats, dates et montants cohérents). Les erreurs renvoyées par l'API s'affichent aussi sous les champs.

## Structure

```
src/
├── components/     un dossier par table (agences/, locations/, ...)
├── services/       http.js + un service useXxx() par table, validations.js
├── stores/         userStore.js (Pinia)
├── router/         routes et protection des routes
├── views/          HomeView, LoginView, RegisterView
└── App.vue         barre de navigation et pied de page
docs/maquettes/     modèle de design commun de l'équipe
```

## Équipe

| Membre | Partie |
|---|---|
| Mohamed Yassine Ferhat (@ferhatyassine) | Base du projet, accueil, Agences, Locations, validations |
| Delon Lucien Siagbe (@DelonLucien) | Authentification, Users, Roles |
| Laurent Bertrand Fokam (@Laurent9090) | Catégories, Voitures |
| Dorcas Kanko (@dorcaskanko) | Marques, Paiements, design et responsive |

## Organisation Git

- `main` : la version finale
- `develop` : l'intégration du travail de l'équipe
- `feature/xxx` : une branche par fonctionnalité, fusionnée dans `develop` par une Pull Request
