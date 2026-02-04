# 📊 Schéma de Base de Données - 

## Architecture Générale

La plateforme utilise une base de données **clé-valeur (KV Store)** fournie par Supabase. Chaque entité est stockée avec une clé préfixée et une valeur JSON.

## 🗂️ Entités et Relations

```
┌─────────────────┐
│   UTILISATEUR   │
└────────┬────────┘
         │
         │ 1:N
         ▼
┌─────────────────┐       ┌─────────────────┐
│      SALLE      │◄──────│  RESERVATION    │
└────────┬────────┘  N:M  └────────┬────────┘
         │                          │
         │ 1:N                      │ N:1
         ▼                          ▼
┌─────────────────┐         ┌─────────────────┐
│      AVIS       │         │     CLIENT      │
└─────────────────┘         └─────────────────┘
```

## 📋 Tables Détaillées

### 1. UTILISATEURS (`utilisateur:{uuid}`)

**Clé** : `utilisateur:${uuid}`

| Champ            | Type      | Description                          | Obligatoire |
|------------------|-----------|--------------------------------------|-------------|
| id               | string    | Identifiant unique (UUID)            | ✅          |
| email            | string    | Email de l'utilisateur               | ✅          |
| nom              | string    | Nom complet                          | ✅          |
| role             | enum      | client, proprietaire, admin          | ✅          |
| dateInscription  | ISO8601   | Date d'inscription                   | ✅          |
| actif            | boolean   | Compte actif ou désactivé            | ✅          |

**Relations** :
- Un utilisateur peut avoir plusieurs salles (si propriétaire)
- Un utilisateur peut avoir plusieurs réservations (si client)
- Un utilisateur peut avoir plusieurs avis (si client)

---

### 2. SALLES (`salle:{uuid}`)

**Clé** : `salle:${uuid}`

| Champ            | Type       | Description                          | Obligatoire |
|------------------|------------|--------------------------------------|-------------|
| id               | string     | Identifiant unique (UUID)            | ✅          |
| idProprietaire   | string     | ID du propriétaire (FK)              | ✅          |
| nomProprietaire  | string     | Nom du propriétaire (dénormalisé)    | ✅          |
| titre            | string     | Titre de la salle                    | ✅          |
| description      | string     | Description détaillée                | ✅          |
| capacite         | number     | Nombre de personnes max              | ✅          |
| prix             | number     | Prix par jour en DZD                 | ✅          |
| adresse          | string     | Adresse complète                     | ✅          |
| ville            | string     | Ville                                | ✅          |
| wilaya           | string     | Wilaya (58 wilayas d'Algérie)        | ✅          |
| latitude         | number     | Coordonnée GPS (latitude)            | ✅          |
| longitude        | number     | Coordonnée GPS (longitude)           | ✅          |
| equipements      | string[]   | Liste des équipements                | ❌          |
| photos           | string[]   | URLs des photos                      | ❌          |
| dateCreation     | ISO8601    | Date de création                     | ✅          |
| actif            | boolean    | Salle active ou désactivée           | ✅          |


**Relations** :
- Une salle appartient à un propriétaire (N:1)
- Une salle peut avoir plusieurs réservations (1:N)
- Une salle peut avoir plusieurs avis (1:N)

---

### 3. RÉSERVATIONS (`reservation:{uuid}`)

**Clé** : `reservation:${uuid}`

| Champ            | Type       | Description                          | Obligatoire |
|------------------|------------|--------------------------------------|-------------|
| id               | string     | Identifiant unique (UUID)            | ✅          |
| idSalle          | string     | ID de la salle (FK)                  | ✅          |
| titreSalle       | string     | Titre de la salle (dénormalisé)      | ✅          |
| idClient         | string     | ID du client (FK)                    | ✅          |
| nomClient        | string     | Nom du client (dénormalisé)          | ✅          |
| emailClient      | string     | Email du client (dénormalisé)        | ✅          |
| idProprietaire   | string     | ID du propriétaire (dénormalisé)     | ✅          |
| dateDebut        | ISO8601    | Date de début de réservation         | ✅          |
| dateFin          | ISO8601    | Date de fin de réservation           | ✅          |
| nombrePersonnes  | number     | Nombre de personnes                  | ✅          |
| prixTotal        | number     | Prix total en DZD                    | ✅          |
| message          | string     | Message du client au propriétaire    | ❌          |
| statut           | enum       | en_attente, confirmee, annulee       | ✅          |
| dateReservation  | ISO8601    | Date de la demande de réservation    | ✅          |



**Relations** :
- Une réservation appartient à une salle (N:1)
- Une réservation appartient à un client (N:1)
- Une réservation est liée à un propriétaire (N:1)

---

### 4. AVIS (`avis:{uuid}`)

**Clé** : `avis:${uuid}`

| Champ            | Type       | Description                          | Obligatoire |
|------------------|------------|--------------------------------------|-------------|
| id               | string     | Identifiant unique (UUID)            | ✅          |
| idSalle          | string     | ID de la salle (FK)                  | ✅          |
| titreSalle       | string     | Titre de la salle (dénormalisé)      | ✅          |
| idClient         | string     | ID du client (FK)                    | ✅          |
| nomClient        | string     | Nom du client (dénormalisé)          | ✅          |
| note             | number     | Note de 1 à 5 étoiles                | ✅          |
| commentaire      | string     | Commentaire du client                | ❌          |
| dateAvis         | ISO8601    | Date de l'avis                       | ✅          |
| modere           | boolean    | Avis modéré par l'admin              | ✅          |


**Relations** :
- Un avis appartient à une salle (N:1)
- Un avis appartient à un client (N:1)

---

## 🔑 Clés et Index

### Préfixes de Clés
- `utilisateur:` - Tous les utilisateurs
- `salle:` - Toutes les salles
- `reservation:` - Toutes les réservations
- `avis:` - Tous les avis

### Recherche par Préfixe
Le système KV permet de récupérer toutes les entités d'un type via `getByPrefix()`:
```typescript
// Récupérer toutes les salles
const salles = await kv.getByPrefix('salle:');

// Récupérer tous les utilisateurs
const utilisateurs = await kv.getByPrefix('utilisateur:');
```

---

## 🔄 Flux de Données

### 1. Inscription d'un Utilisateur
```
Client → API /auth/inscription → Supabase Auth → KV Store
```

### 2. Ajout d'une Salle
```
Propriétaire → API /salles (POST) → Validation → KV Store
```

### 3. Réservation d'une Salle
```
Client → API /reservations (POST) → Validation → KV Store → Notification Propriétaire
```

### 4. Confirmation de Réservation
```
Propriétaire → API /reservations/{id}/statut (PUT) → KV Store → Notification Client
```

### 5. Ajout d'un Avis
```
Client → API /avis (POST) → Validation → KV Store → Calcul Note Moyenne
```

---

## 📊 Dénormalisation

Pour optimiser les performances, certaines données sont **dénormalisées** :

| Champ Dénormalisé    | Entité       | Raison                                      |
|----------------------|--------------|---------------------------------------------|
| nomProprietaire      | Salle        | Éviter jointure pour affichage liste        |
| titreSalle           | Réservation  | Éviter jointure pour historique             |
| nomClient            | Réservation  | Faciliter gestion propriétaire              |
| emailClient          | Réservation  | Contact rapide                              |
| titreSalle           | Avis         | Affichage rapide des avis                   |
| nomClient            | Avis         | Attribution claire de l'avis                |

---

## 🔒 Règles de Sécurité

### Permissions par Rôle

| Action                    | Visiteur | Client | Propriétaire | Admin |
|---------------------------|----------|--------|--------------|-------|
| Lire salles               | ✅       | ✅     | ✅           | ✅    |
| Lire avis                 | ✅       | ✅     | ✅           | ✅    |
| Créer réservation         | ❌       | ✅     | ❌           | ✅    |
| Lire ses réservations     | ❌       | ✅     | ✅           | ✅    |
| Créer avis                | ❌       | ✅     | ❌           | ✅    |
| Créer salle               | ❌       | ❌     | ✅           | ✅    |
| Modifier ses salles       | ❌       | ❌     | ✅           | ✅    |
| Supprimer ses salles      | ❌       | ❌     | ✅           | ✅    |
| Confirmer réservations    | ❌       | ❌     | ✅           | ✅    |
| Gérer utilisateurs        | ❌       | ❌     | ❌           | ✅    |
| Supprimer toutes salles   | ❌       | ❌     | ❌           | ✅    |
| Supprimer avis            | ❌       | ❌     | ❌           | ✅    |





