
# SansGluten+ — App Next.js + Firebase

**Thème** : vert d'eau, feuilles/fleurs.  
**Pages** : Accueil (texte explicite), Aliments (autorisés/interdits), Recettes (images), Ma boutique (placeholder), Communauté (posts + likes), Profil, Connexion.

## Lancer en local

1. Installer les dépendances
```bash
npm install
```
2. Créer un projet **Firebase** (gratuit) et activer **Authentication (Email/Password)**, **Cloud Firestore**, **Storage**.
3. Créer **.env.local** à la racine :
```
NEXT_PUBLIC_FIREBASE_API_KEY=XXX
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=XXX.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=XXX
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=XXX.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=...
NEXT_PUBLIC_FIREBASE_APP_ID=...
```
4. Démarrer
```bash
npm run dev
```

## Collections Firestore (schéma simple)
- `posts`: { text, imageUrl, authorId, authorName, createdAt, likes }
- (à ajouter) `comments`, `follows`, `stories`, `products`

## Règles (exemple minimal)
```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /posts/{postId} {
      allow read: if true;
      allow create: if request.auth != null;
      allow update, delete: if request.auth != null && request.auth.uid == resource.data.authorId;
    }
  }
}
```

## Déploiement gratuit
- **Vercel** (Next.js) — ajouter les variables d'env Firebase.
