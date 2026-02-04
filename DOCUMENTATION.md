# 🏢 Plateforme de Réservation de Salles - RéserveSalle.dz

## 📋 Description du Projet

RéserveSalle.dz est une plateforme complète de réservation de salles de réunion et d'événements en Algérie. Elle permet aux propriétaires de proposer leurs salles à la location et aux clients de réserver facilement ces espaces.

## ✨ Fonctionnalités Principales

### 🔐 Système d'Authentification
- **Inscription et connexion** avec JWT (JSON Web Tokens)
- **Trois types d'utilisateurs** avec des permissions différentes :
  - **Visiteur** : Consultation des salles sans compte
  - **Client** : Réservation de salles, gestion des réservations, avis
  - **Propriétaire** : Ajout/modification de salles, gestion des réservations, statistiques
  - **Administrateur** : Gestion complète de la plateforme

### 👤 Interface Client
- ✅ Recherche et filtrage des salles (par wilaya, capacité, prix)
- ✅ Visualisation sur carte interactive (Leaflet/OpenStreetMap)
- ✅ Réservation de salles avec sélection de dates
- ✅ Historique des réservations avec statuts
- ✅ Système d'avis et de notation (1-5 étoiles)

### 🏠 Interface Propriétaire
- ✅ Ajout de nouvelles salles avec toutes les informations
- ✅ Modification et suppression des salles
- ✅ Gestion des réservations (confirmation/refus)
- ✅ Consultation des avis clients
- ✅ Statistiques détaillées :
  - Nombre de salles
  - Nombre de réservations
  - Revenus générés (en DZD)
  - Nombre d'avis
  - Note moyenne

### 👨‍💼 Interface Administrateur
- ✅ Gestion des utilisateurs (activation/désactivation)
- ✅ Suppression des salles si nécessaire
- ✅ Modération des avis
- ✅ Statistiques globales de la plateforme

## 🛠️ Technologies Utilisées

### Frontend
- **React** avec TypeScript
- **Tailwind CSS v4** pour le styling
- **Lucide React** pour les icônes
- **Leaflet** pour la carte interactive

### Backend
- **Supabase** (Backend as a Service)
  - Base de données PostgreSQL
  - Authentification JWT
  - Edge Functions avec Hono (Node.js/Deno)
  - Stockage clé-valeur pour les données

### API
- **API REST** complète avec les routes suivantes :
  - `/auth/*` : Authentification (inscription, connexion)
  - `/salles/*` : CRUD des salles
  - `/reservations/*` : Gestion des réservations
  - `/avis/*` : Gestion des avis
  - `/admin/*` : Administration
  - `/statistiques/*` : Statistiques

## 📊 Structure de la Base de Données

### Table KV Store (Clé-Valeur)

#### Utilisateurs (`utilisateur:{id}`)
```typescript
{
  id: string,
  email: string,
  nom: string,
  role: 'client' | 'proprietaire' | 'admin',
  dateInscription: string,
  actif: boolean
}
```

#### Salles (`salle:{id}`)
```typescript
{
  id: string,
  idProprietaire: string,
  nomProprietaire: string,
  titre: string,
  description: string,
  capacite: number,
  prix: number, // En DZD
  adresse: string,
  ville: string,
  wilaya: string,
  latitude: number,
  longitude: number,
  equipements: string[],
  photos: string[],
  dateCreation: string,
  actif: boolean
}
```

#### Réservations (`reservation:{id}`)
```typescript
{
  id: string,
  idSalle: string,
  titreSalle: string,
  idClient: string,
  nomClient: string,
  emailClient: string,
  idProprietaire: string,
  dateDebut: string,
  dateFin: string,
  nombrePersonnes: number,
  prixTotal: number,
  message: string,
  statut: 'en_attente' | 'confirmee' | 'annulee',
  dateReservation: string
}
```

#### Avis (`avis:{id}`)
```typescript
{
  id: string,
  idSalle: string,
  titreSalle: string,
  idClient: string,
  nomClient: string,
  note: number, // 1-5
  commentaire: string,
  dateAvis: string,
  modere: boolean
}
```

## 🚀 Installation et Démarrage

### Prérequis
- Node.js 18+
- Compte Supabase

### Étapes d'Installation

1. **Cloner le projet**
```bash
git clone [url-du-repo]
cd plateforme-reservation-salles
```

2. **Installer les dépendances**
```bash
npm install
```

3. **Configurer Supabase**
- Créer un projet sur [supabase.com](https://supabase.com)
- Copier l'URL et les clés API dans `/utils/supabase/info.tsx`

4. **Démarrer l'application**
```bash
npm run dev
```

5. **Initialiser les données de test** (optionnel)
- Un compte administrateur sera créé automatiquement :
  - Email: `admin@reservesalle.dz`
  - Mot de passe: `admin123`

## 👥 Comptes de Test

### Administrateur
- **Email** : admin@reservesalle.dz
- **Mot de passe** : admin123

### Propriétaire
- **Email** : proprietaire@reservesalle.dz
- **Mot de passe** : proprio123

### Client
- **Email** : client@reservesalle.dz
- **Mot de passe** : client123

## 🗂️ Structure du Projet

```
/
├── App.tsx                          # Composant principal
├── components/
│   ├── Navigation.tsx               # Barre de navigation
│   ├── PageAccueil.tsx              # Page d'accueil avec liste des salles
│   ├── Authentification.tsx         # Formulaires inscription/connexion
│   ├── InterfaceClient.tsx          # Interface client
│   ├── InterfaceProprietaire.tsx    # Interface propriétaire
│   ├── InterfaceAdmin.tsx           # Interface administrateur
│   ├── DetailsSalle.tsx             # Page détails d'une salle
│   ├── FormulaireSalle.tsx          # Formulaire ajout/modification salle
│   └── CarteSalles.tsx              # Carte interactive Leaflet
├── supabase/
│   └── functions/
│       └── server/
│           └── index.tsx            # API REST backend
├── utils/
│   ├── supabase/
│   │   └── info.tsx                 # Configuration Supabase
│   └── initialiser-donnees.tsx      # Script d'initialisation
└── styles/
    └── globals.css                  # Styles globaux Tailwind
```

## 🎨 Design et UX

- **Design moderne et responsive** adapté desktop et mobile
- **Couleurs principales** : Bleu (#2563EB) et Indigo (#4F46E5)
- **Cartes interactives** avec effets hover
- **Feedback visuel** pour toutes les actions
- **Messages de succès/erreur** clairs
- **Animations fluides** avec Tailwind

## 🌍 Localisation Algérienne

- **58 wilayas** d'Algérie disponibles
- **Prix en Dinars Algériens (DZD)**
- **Dates au format français** (fr-DZ)
- **Interface entièrement en français**
- **Coordonnées GPS** des principales villes

## 🔒 Sécurité

- **Authentification JWT** sécurisée
- **Validation des données** côté serveur
- **Gestion des rôles** et permissions
- **Protection des routes** sensibles
- **Tokens d'accès** pour toutes les requêtes protégées

## 📱 Responsive Design

L'application est entièrement responsive et s'adapte à tous les écrans :
- 📱 Mobile (320px+)
- 📱 Tablette (768px+)
- 💻 Desktop (1024px+)
- 🖥️ Large Desktop (1280px+)

## 🧪 Tests et Développement

### Tester les fonctionnalités

1. **En tant que visiteur** : Parcourir les salles sans compte
2. **En tant que client** : S'inscrire, réserver, laisser des avis
3. **En tant que propriétaire** : Ajouter des salles, gérer les réservations
4. **En tant qu'admin** : Gérer les utilisateurs et modérer

## 📈 Fonctionnalités Avancées

### Carte Interactive
- **Leaflet/OpenStreetMap** gratuit
- **Marqueurs personnalisés** pour chaque salle
- **Popups informatifs** avec détails
- **Centrage automatique** sur les résultats
- **Zoom et navigation** fluides

### Système de Filtrage
- **Recherche textuelle** (titre, description, ville)
- **Filtre par wilaya**
- **Filtre par capacité minimale**
- **Filtre par prix maximum**
- **Combinaison de filtres** possible

### Statistiques
- **Propriétaire** : Suivi détaillé de ses salles
- **Administrateur** : Vue d'ensemble de la plateforme
- **Graphiques visuels** avec icônes
- **Données en temps réel**

## 🆘 Support et Contact

Pour toute question ou problème :
- 📧 Email : support@reservesalle.dz
- 🐛 Issues : [GitHub Issues]

## 📝 Licence

Ce projet est développé dans le cadre d'un projet académique.

## 👨‍💻 Auteurs

Projet développé avec ❤️ pour l'Algérie

---

**Note** : Cette plateforme est un prototype destiné à des fins de démonstration et d'apprentissage. Pour une utilisation en production, des ajouts de sécurité et de performance supplémentaires seraient nécessaires.
