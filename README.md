# API REST - Gestion d'articles, avis et utilisateurs

## Description
API REST développée avec Express.js et MongoDB (Mongoose) pour gérer des utilisateurs, des articles et des avis.

## Structure du projet
```
projet_api/
├── config/
│   └── database.js          # Configuration de la connexion MongoDB
├── controllers/
│   ├── userController.js    # Logique métier pour les utilisateurs
│   ├── avisController.js    # Logique métier pour les avis
│   └── articleController.js # Logique métier pour les articles
├── models/
│   ├── User.js              # Schéma Mongoose pour User
│   ├── Avis.js              # Schéma Mongoose pour Avis
│   └── Article.js           # Schéma Mongoose pour Article
├── routes/
│   ├── userRoutes.js        # Routes pour les utilisateurs
│   ├── avisRoutes.js        # Routes pour les avis
│   └── articleRoutes.js     # Routes pour les articles
├── server.js                # Point d'entrée de l'application
├── package.json
└── README.md
```

## Installation

1. Installer les dépendances :
```bash
npm install
```

2. Configurer la base de données :
   - Créer un fichier `.env` à la racine du projet
   - Ajouter : `MONGODB_URI=mongodb://localhost:27017/projet_api`

3. Démarrer le serveur :
```bash
npm start
```

Pour le développement avec auto-reload :
```bash
npm run dev
```

## Endpoints API

### Utilisateurs (`/api/users`)
- `POST /api/users` - Ajouter un utilisateur
- `GET /api/users` - Lire tous les utilisateurs
- `GET /api/users/:id` - Lire un utilisateur par son ID
- `PUT /api/users/:id` - Modifier un utilisateur
- `DELETE /api/users/:id` - Supprimer un utilisateur

### Articles (`/api/articles`)
- `POST /api/articles` - Ajouter un article
- `GET /api/articles` - Lire tous les articles
- `GET /api/articles/:id` - Lire un article par son ID
- `PUT /api/articles/:id` - Modifier un article
- `DELETE /api/articles/:id` - Supprimer un article
- `GET /api/articles/:id/avis` - Récupérer les avis d'un article
- `GET /api/articles/sort/price?order=asc|desc` - Trier les articles par prix
- `GET /api/articles/sort/rating?order=asc|desc` - Trier les articles par note

### Avis (`/api/avis`)
- `POST /api/avis` - Ajouter un avis
- `GET /api/avis` - Lire tous les avis
- `GET /api/avis/:id` - Lire un avis par son ID
- `GET /api/avis/article/:articleId` - Récupérer les avis d'un article
- `PUT /api/avis/:id` - Modifier un avis
- `DELETE /api/avis/:id` - Supprimer un avis

## Schémas

### User
- `prenom` (String, requis)
- `avatar` (String)
- `email` (String, requis, unique)
- `isActive` (Boolean, défaut: true)
- `password` (String, requis)
- `role` (String, enum: ['admin', 'user'], défaut: 'user')

### Avis
- `rating` (Number, requis, min: 1, max: 5)
- `comment` (String, requis)
- `user` (ObjectId, ref: 'User', requis)
- `article` (ObjectId, ref: 'Article', requis)

### Article
- `name` (String, requis)
- `content` (String, requis)
- `category` (String, requis)
- `brand` (String, requis)
- `price` (Number, requis, min: 0)
- `user` (ObjectId, ref: 'User', requis)
- `avis` (Array of ObjectId, ref: 'Avis')
- `picture` (String, requis)
- `img` (String, requis)
- `img1` (String, optionnel)
- `img2` (String, optionnel)
- `img3` (String, optionnel)
- `img4` (String, optionnel)
- `status` (Boolean, défaut: true)
- `stock` (Number, requis, min: 0)

