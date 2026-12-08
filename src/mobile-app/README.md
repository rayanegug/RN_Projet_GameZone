# 🎮 GameZone — Application Mobile E-Commerce (React Native + Expo)

Application mobile e-commerce regroupant **les jeux vidéo et les jouets**, développée dans le cadre du module *Développement Mobile* (4IR — EMSI).

## ✨ Fonctionnalités

| Fonctionnalité | Détails |
|---|---|
| **Authentification** | Inscription, connexion, déconnexion (session conservée avec AsyncStorage) |
| **Home** | Barre de recherche, bannière promotions, catégories, produits populaires |
| **Catégories** | Jeux vidéo, consoles, accessoires gaming, construction, figurines, jouets |
| **Détail produit** | Photo, prix, description, note, quantité, ajouter au panier, favori |
| **Panier** | Produits sélectionnés, quantités (+/−), sous-total, total, commande |
| **Mes commandes** | Liste des commandes, statut (pending/confirmed/shipped/delivered), historique |
| **Profil** | Informations personnelles, modification, favoris, déconnexion |

**54 produits** avec vraies photos, répartis sur 6 catégories.

## 🛠️ Technologies (cahier des charges)

- **React Native + Expo** — JavaScript (aucune classe, uniquement composants fonctionnels avec Hooks)
- **React Navigation** — Stack Navigator + Bottom Tabs Navigator + passage de paramètres
- **useState / useEffect** — gestion d'état locale et effets
- **useContext** — `AuthContext` (session) et `CartContext` (panier + favoris)
- **AsyncStorage** — stockage local : session, panier, favoris
- **API REST** — appels avec `fetch`, ActivityIndicator, messages d'erreur clairs (l'application ne ferme jamais brutalement)

## 🏗️ Architecture

```
RN_Projet_GameZone/
├── (racine)                    → API REST backend (Next.js + PostgreSQL + Drizzle)
│   npm run dev                 → http://localhost:3000/api
│
└── mobile-app/                 → APPLICATION MOBILE (React Native + Expo)
    ├── App.js                  → point d'entrée + providers (contexts)
    ├── app.json                → configuration Expo
    ├── babel.config.js
    └── src/
        ├── components/
        │   └── ProductCard.js  → carte produit réutilisable
        ├── context/
        │   ├── AuthContext.js  → session utilisateur (AsyncStorage + API)
        │   └── CartContext.js  → panier + favoris (AsyncStorage)
        ├── data/
        │   └── categories.js   → les 6 catégories
        ├── navigation/
        │   └── AppNavigator.js → Stack + Bottom Tabs (React Navigation)
        ├── screens/
        │   ├── LoginScreen.js
        │   ├── RegisterScreen.js
        │   ├── HomeScreen.js
        │   ├── CategoriesScreen.js
        │   ├── CategoryProductsScreen.js
        │   ├── ProductDetailScreen.js
        │   ├── CartScreen.js
        │   ├── OrdersScreen.js
        │   └── ProfileScreen.js
        ├── services/
        │   └── api.js          → tous les appels API REST (fetch)
        └── theme/
            └── colors.js       → palette noir & mauve
```

## 📋 Prérequis

1. **Node.js** 18+ → https://nodejs.org
2. **PostgreSQL** installé et démarré → https://www.postgresql.org/download/
3. **Expo Go** installé sur ton téléphone (Play Store / App Store)
4. **Téléphone et PC sur le même réseau WiFi**

## 🚀 Installation & Lancement

### 1️⃣ Base de données

Crée la base `app_db` (SQL Shell / pgAdmin) :

```sql
CREATE DATABASE app_db;
```

### 2️⃣ Configure les mots de passe

Dans **`.env`** et **`drizzle.config.json`** (à la racine du repo), remplace par ton mot de passe PostgreSQL :

```
DATABASE_URL=postgresql://postgres:TON_MOT_DE_PASSE@127.0.0.1:5432/app_db
```

### 3️⃣ Lance l'API (Terminal 1 — à la racine du repo)

```bash
npm install
npx drizzle-kit push
npm run dev
```

⚠️ Si Windows demande l'autorisation du pare-feu pour Node.js → clique **"Autoriser"** (réseaux privés). Sans ça, le téléphone ne pourra pas joindre l'API.

### 4️⃣ Lance l'application mobile (Terminal 2)

```bash
cd mobile-app
npm install
npx expo install --fix     # aligne les versions des packages Expo
npx expo start
```

### 5️⃣ Ouvre sur ton téléphone

- Scanne le **QR code** avec **Expo Go** (Android) ou l'appareil photo (iOS)
- L'application se lance avec le thème **noir & mauve** 🟣⚫

> 💡 L'IP du PC est détectée automatiquement via Expo. Si la connexion échoue, ouvre `src/services/api.js` et remplace `FALLBACK_IP` par l'IP de ton PC (commande `ipconfig` sur Windows).

## 🧪 Scénario de test (soutenance)

1. **Inscription** : crée un compte (nom, email, mot de passe)
2. **Home** : cherche "LEGO", regarde les promotions et les produits populaires
3. **Catégories** : ouvre "Consoles" → clique sur "PlayStation 5"
4. **Détail** : change la quantité, ajoute au panier, mets en favori ❤️
5. **Panier** : modifie les quantités, valide la commande
6. **Commandes** : la commande apparaît avec son statut
7. **Profil** : modifie tes infos, consulte tes favoris, déconnecte-toi
8. **Stockage local** : ferme complètement l'app et rouvre → panier, favoris et session sont conservés (AsyncStorage) ✅

## 🎨 Design

- Thème **noir & mauve** (`#0A0A0F`, `#161622`, `#8B5CF6`, `#D946EF`)
- Interface **responsive** (toutes tailles d'écrans, mode portrait)
- Icônes : Ionicons (@expo/vector-icons)

## 👥 Membres du groupe

- Rayane Wakil (@rayanegug) — responsable de groupe
- *(ajoute les autres membres ici)*
