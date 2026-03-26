# Trello Clone - Frontend

Application frontend moderne pour le clone Trello construite avec **Vue 3**, **PrimeVue** et **TailwindCSS**.

---

## 🚀 Fonctionnalités

### 📋 Gestion de Projets
- **Création et modification** de projets
- **Interface intuitive** pour organiser les tâches
- **Affichage en temps réel** des modifications

### ✅ Gestion des Tâches
- **Drag & Drop** natif avec vuedraggable
- **Création/modification/suppression** des tâches
- **Organisation par statuts** personnalisables
- **Mise à jour en temps réel** des positions

### 🎨 Interface Utilisateur
- **Design moderne** avec PrimeVue
- **Thème responsive** avec TailwindCSS
- **Mode sombre/clair** intégré
- **Interface intuitive** et accessible

### 🔐 Authentification
- **Connexion/inscription** sécurisées
- **Gestion des sessions** avec tokens
- **Protection des routes** privées

---

## 🛠️ Stack Technique

| Technologie | Version | Description |
|-------------|--------|-------------|
| **Vue.js** | 3.5+ | Framework frontend |
| **PrimeVue** | 4.5+ | Composants UI |
| **TailwindCSS** | 4.2+ | Framework CSS |
| **Pinia** | 3.0+ | Gestion d'état |
| **Vue Router** | 4.6+ | Routage |
| **Axios** | 1.13+ | Client HTTP |
| **Vite** | 7.3+ | Build tool |

---

## 📋 Prérequis

- **Node.js** 20.19+ ou 22.12+
- **npm** ou **yarn**
- **Backend API** Laravel démarré sur `http://localhost:8000`

---

## 🚀 Installation

### 1. Cloner le projet
```bash
git clone https://github.com/trello-clone-fullstack/trello-vue-client
```

### 2. Installation des dépendances
```bash
npm install
# ou
yarn install
```

### 3. Configuration de l'API
Créer un fichier `.env` à la racine :
```env
VITE_API_BASE_URL=http://localhost:8000/api
```

### 4. Démarrage du serveur de développement
```bash
npm run dev
# ou
yarn dev
```

L'application sera accessible sur `http://localhost:5173`

---

## 🔧 Scripts Disponibles

```bash
# Développement
npm run dev          # Serveur de développement
npm run build        # Build pour production
npm run preview      # Aperçu du build de production
```

---

## 📁 Structure du Projet

```
src/
├── assets/          # Images et styles
├── components/      # Composants réutilisables
├── i18n/           # Internationalisation
├── layouts/        # Mises en page
├── router/         # Configuration des routes
├── stores/         # Stores Pinia
├── views/          # Pages principales
├── App.vue         # Composant racine
└── main.js         # Point d'entrée
```

---

## 🖼️ Captures d'écran

### 🏠 Page d'accueil
![Page d'accueil](public/screenshots/home.png)
Interface principale avec la liste des projets et accès rapide aux fonctionnalités.

### 🔐 Authentification
#### Connexion
![Page de connexion](public/screenshots/login.png)
Formulaire de connexion sécurisé avec validation des champs.

#### Inscription  
![Page d'inscription](public/screenshots/register.png)
Formulaire d'inscription avec vérification des données utilisateur.

### 📋 Gestion des Projets
#### Liste des projets
![Liste des projets](public/screenshots/projects.png)
Vue d'ensemble de tous les projets avec options de gestion.

#### Détails d'un projet
![Détails projet](public/screenshots/project_detail.png)
Interface Kanban complète avec drag & drop des tâches.

### 📊 Statistiques
![Page statistiques](public/screenshots/statistics.png)
Tableau de bord avec visualisation des données du projet.

### 🎨 Interface utilisateur
#### Traduction EN/FR
![Traduction Française Anglaise](public/screenshots/translate.png)
Interface traduite en français et anglais.

#### Mode clair
![Mode clair](public/screenshots/lightmode.png)
Interface en mode clair avec design moderne.

---

## 🔗 Connexion avec le Backend

L'application frontend se connecte automatiquement à l'API Laravel configurée dans `VITE_API_BASE_URL`. Assurez-vous que :

1. Le backend Laravel est démarré
2. Les identifiants de base de données sont valides

---

## 🚀 Déploiement

### Build pour production
```bash
npm run build
```

Les fichiers build seront générés dans le dossier `dist/` et pourront être déployés sur un serveur web statique.

---

**Développé avec ❤️ et Vue 3**