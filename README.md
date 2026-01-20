# Plateforme Artisans – Région Auvergne-Rhône-Alpes

## 📌 Description du projet

Cette plateforme permet aux particuliers de rechercher et contacter des artisans de la région Auvergne-Rhône-Alpes.

* Frontend : ReactJS + Bootstrap + Sass
* Backend : Node.js + Express + Sequelize + MySQL
* API sécurisée et responsive, accessible sur tous supports
* Respect des normes WCAG 2.1 et charte graphique de la région

## 📂 Structure du projet

```
backend/
  ├── models/          # Sequelize models
  ├── routes/          # Express routes (categories, artisans, contact)
  ├── app.js           # Serveur principal
  └── seed.sql         # Script d’alimentation MySQL

frontend/
  ├── src/components/  # Header, Footer, ArtisanCard, ContactForm
  ├── src/pages/       # Home, Liste artisans, Fiche artisan, 404, LegalPage
  ├── src/services/    # API calls
  └── App.jsx          # Router principal
```

## 🛠️ Prérequis

* Node.js (v18+ recommandé)
* npm (fourni avec Node.js)
* MySQL ou MariaDB

## ⚡ Installation et lancement

### Backend

```bash
cd backend
npm install
```

Créer `.env` :

```env
PORT=5000
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=ton_mdp
DB_NAME=artisans_db
FRONT_URL=http://localhost:3000

SMTP_HOST=smtp.exemple.com
SMTP_PORT=587
SMTP_USER=monemail@exemple.com
SMTP_PASS=motdepasse
CONTACT_RECIPIENT=artisan@example.com
```

Importer la base de données :

```bash
mysql -u root -p artisans_db < backend/seed.sql
```

Lancer le backend :

```bash
npm start
```

API accessible sur `http://localhost:5000/api`

### Frontend

```bash
cd frontend
npm install
```

Créer `.env` :

```env
REACT_APP_API_URL=http://localhost:5000/api
```

Lancer le frontend :

```bash
npm start
```

Site accessible sur `http://localhost:3000`

## 🔗 Fonctionnalités

* Page d'accueil avec 3 artisans du mois et guide étapes
* Liste des artisans par catégorie ou recherche
* Fiche artisan complète : nom, image, note, localisation, description, site web
* Formulaire de contact fonctionnel avec envoi d’e-mail via API
* Pages légales et 404
* Barre de recherche dynamique

## 📦 API Endpoints

| Méthode | Endpoint                     | Description                  |
| ------- | ---------------------------- | ---------------------------- |
| GET     | /api/categories              | Liste des catégories         |
| GET     | /api/categories/:id/artisans | Artisans par catégorie       |
| GET     | /api/artisans                | Liste de tous les artisans   |
| GET     | /api/artisans/:id            | Détails d’un artisan         |
| GET     | /api/artisans/search?nom=xxx | Recherche artisan par nom    |
| POST    | /api/contact                 | Envoyer un email à l’artisan |

## 🔒 Sécurité et accessibilité

* Helmet pour sécurité HTTP headers
* CORS limité à FRONT_URL
* Rate-limit 100 requêtes / 15 min
* Labels et aria-required pour tous les champs du formulaire
* Focus visible et navigation clavier
* Contraste suffisant et textes alternatifs pour images

## 📊 Base de données

* Tables : `categories`, `specialites`, `artisans`
* Relations :

  * Une catégorie → plusieurs spécialités
  * Une spécialité → plusieurs artisans
* Jeu de données exemple inclus (3 catégories, 5 spécialités, 10 artisans)

## 🌐 Déploiement

* Backend : Heroku / Railway / Render ou serveur Node.js
* Frontend : Vercel / Netlify / GitHub Pages
* Vérifier que REACT_APP_API_URL pointe vers le backend déployé

## 📌 Test du projet

1. Accueil : affichage des 3 artisans du mois
2. Recherche artisan → Liste artisans
3. Cliquer sur artisan → Fiche artisan + formulaire contact
4. Envoyer un message → mail reçu via SMTP
5. Vérifier responsive design mobile, tablette, desktop

## 🔗 Liens

* GitHub : [insérer lien du repo]
* Site en ligne : [insérer lien hébergé]

## ✅ Remarques finales

* Toutes les images des artisans doivent être dans `frontend/public/images/artisans/`
* Police Graphik et palette de couleurs respectées
* Accessible et conforme WCAG 2.1
* Projet prêt pour évolution future (ajout artisan, application mobile…)
