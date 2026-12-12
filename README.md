## Auteurs

* **Nahla CHAARA**
* **Abdelhakim MENINA**


# API REST - Réservation de Créneaux Horaires

API REST développée avec **Node.js** et **Express** permettant à des utilisateurs de créer un compte, de se connecter via un système de jeton simplifié, de consulter des créneaux horaires prédéfinis et de réserver un créneau disponible.

Les données (utilisateurs et créneaux) sont stockées **exclusivement en mémoire** (aucune base de données requise).

---

## Architecture du Projet

Le projet respecte la séparation des responsabilités en 4 couches :

```text
tp_api_creneaux/
├── index.js                  # Point d'entrée et configuration du serveur Express
├── models/                   # Données en mémoire et manipulation des tableaux
│   ├── user.model.js         # Stockage et recherche des utilisateurs
│   └── slot.model.js         # Créneaux prédéfinis et logique de réservation
├── controllers/              # Logique métier et gestion des réponses HTTP
│   ├── auth.controller.js    # Inscription et connexion
│   └── slot.controller.js    # Consultation et réservation des créneaux
├── routes/                   # Définition des endpoints de l'API
│   ├── auth.routes.js        # Routes /auth
│   └── slot.routes.js        # Routes /slots
└── middlewares/              # Fonctions intermédiaires de contrôle
    └── auth.middleware.js    # Vérification du jeton d'authentification (x-token)
```

---

## Installation et Démarrage

1. **Cloner le dépôt et installer les dépendances :**
   ```bash
   git clone git@github.com:menina-abdelhakim/tp_api_creneaux.git
   cd tp_api_creneaux
   npm install
   ```

2. **Lancer le serveur :**
   ```bash
   node index.js
   ```
   *(Ou avec rechargement automatique : `nodemon index.js`)*

Le serveur démarre sur `http://localhost:3000`.

---

## Récapitulatif des Endpoints

| Méthode | Endpoint | Authentification | Description |
| :--- | :--- | :--- | :--- |
| `POST` | `/auth/register` | Non | Créer un nouveau compte utilisateur |
| `POST` | `/auth/login` | Non | Se connecter et récupérer un jeton (`token`) |
| `GET` | `/slots` | Oui (`x-token`) | Consulter la liste des créneaux et leur disponibilité |
| `POST` | `/slots/:id/reserve` | Oui (`x-token`) | Réserver un créneau disponible |

---

## Scénario de Tests (Postman)

> **Note :** Les données étant en mémoire, chaque redémarrage du serveur réinitialise la liste des utilisateurs et des créneaux.

---

### 1. Création d'un compte (`POST /auth/register`)

* **URL :** `POST http://localhost:3000/auth/register`
* **Headers :** `Content-Type: application/json`

#### Cas de succès
* **201 Created** — Compte créé avec succès :
  * **Body envoyé :**
    ```json
    {
      "email": "test@test.com",
      "password": "test"
    }
    ```
  * **Réponse reçue :**
    ```json
    {
      "id": "xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx",
      "email": "test@test.com",
      "password": "test"
    }
    ```

####  Cas d'erreur gérés
* **400 Bad Request** — Champ `email` ou `password` manquant :
  * **Body envoyé :** `{"email": "test@test.com"}`
  * **Réponse reçue :** `{"message": "Email et mot de passe obligatoire"}`
* **409 Conflict** — L'adresse e-mail existe déjà :
  * **Body envoyé :** `{"email": "test@test.com", "password": "test"}` (envoyé une 2ème fois)
  * **Réponse reçue :** `{"message": "Cet email est déjà utilisé"}`

---

### 2. Connexion (`POST /auth/login`)

* **URL :** `POST http://localhost:3000/auth/login`
* **Headers :** `Content-Type: application/json`

#### Cas de succès
* **200 OK** — Connexion réussie et génération d'un jeton UUID :
  * **Body envoyé :**
    ```json
    {
      "email": "test@test.com",
      "password": "test"
    }
    ```
  * **Réponse reçue :**
    ```json
    {
      "message": "Connexion réussie",
      "token": "yyyyyyyy-yyyy-yyyy-yyyy-yyyyyyyyyyyy"
    }
    ```
    *(Copier la valeur du `token` pour les requêtes suivantes).*

#### Cas d'erreur gérés
* **400 Bad Request** — Champ `email` ou `password` manquant :
  * **Body envoyé :** `{"email": "test@test.com"}`
  * **Réponse reçue :** `{"message": "Email et mot de passe obligatoire"}`
* **401 Unauthorized** — E-mail inconnu ou mauvais mot de passe :
  * **Body envoyé :** `{"email": "test@test.com", "password": "mauvais_mot_de_passe"}`
  * **Réponse reçue :** `{"message": "Email ou mot de passe incorrect"}`

---

### 3. Consulter les créneaux (`GET /slots`)

* **URL :** `GET http://localhost:3000/slots`

#### Cas de succès
* **200 OK** — Liste des créneaux renvoyée :
  * **Headers :** `x-token: <COLLER_LE_TOKEN_ICI>`
  * **Réponse reçue :**
    ```json
    [
      {
        "id": "zzzzzzzz-zzzz-zzzz-zzzz-zzzzzzzzzzzz",
        "timeSlot": "09h00 - 10h00",
        "available": true
      },
      {
        "id": "aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa",
        "timeSlot": "10h00 - 11h00",
        "available": true
      },
      {
        "id": "bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb",
        "timeSlot": "14h00 - 15h00",
        "available": false
      }
    ]
    ```

#### Cas d'erreur gérés
* **401 Unauthorized** — En-tête `x-token` absent de la requête :
  * **Headers :** *(Aucun)*
  * **Réponse reçue :** `{"message": "Jeton manquant"}`
* **403 Forbidden** — Le jeton fourni ne correspond à aucun utilisateur connecté :
  * **Headers :** `x-token: faux-token-123`
  * **Réponse reçue :** `{"message": "Accès non autorisé : jeton invalide"}`

---

### 4. Réserver un créneau (`POST /slots/:id/reserve`)

* **URL :** `POST http://localhost:3000/slots/<ID_DU_CRENEAU>/reserve`

#### Cas de succès
* **200 OK** — Créneau réservé avec succès (passe à `"available": false`) :
  * **Headers :** `x-token: <COLLER_LE_TOKEN_ICI>`
  * **Réponse reçue :**
    ```json
    {
      "message": "Réservation effectuée avec succès",
      "slot": {
        "id": "zzzzzzzz-zzzz-zzzz-zzzz-zzzzzzzzzzzz",
        "timeSlot": "09h00 - 10h00",
        "available": false
      }
    }
    ```

#### Cas d'erreur gérés
* **401 Unauthorized** — En-tête `x-token` manquant :
  * **Réponse reçue :** `{"message": "Jeton manquant"}`
* **403 Forbidden** — Jeton invalide :
  * **Réponse reçue :** `{"message": "Accès non autorisé : jeton invalide"}`
* **400 Bad Request** — L'identifiant dans l'URL ne fait pas 36 caractères (format UUID invalide) :
  * **URL testée :** `POST http://localhost:3000/slots/123/reserve`
  * **Réponse reçue :** `{"message": "Identifiant invalide"}`
* **404 Not Found** — UUID au bon format (36 caractères) mais inexistant dans la liste :
  * **URL testée :** `POST http://localhost:3000/slots/00000000-0000-0000-0000-000000000000/reserve`
  * **Réponse reçue :** `{"message": "Créneau introuvable"}`
* **409 Conflict** — Tentative de réservation d'un créneau déjà pris (ex. celui de `14h00 - 15h00` ou un créneau que l'on vient déjà de réserver) :
  * **Réponse reçue :** `{"message": "Ce créneau est déjà réservé"}`