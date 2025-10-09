# 🚀 Déploiement Vercel - SquashNet Widget

## 📋 Résumé des modifications

Le fichier `squashnet-tournois.js` est maintenant accessible via Vercel grâce aux routes spécifiques ajoutées dans `server.js`.

## 🔧 Routes disponibles sur Vercel

### Fichiers statiques
- **`/squashnet-tournois.js`** - Widget JavaScript principal
- **`/index.html`** - Page d'accueil
- **`/exemple.html`** - Page d'exemple
- **`/test-vercel.html`** - Page de test

### API
- **`/api/squashnet/tournois`** - Proxy vers l'API SquashNet (format local)
- **`/api/squashnet-tournois`** - Proxy vers l'API SquashNet (format Vercel)

## 📝 Comment utiliser le widget sur Vercel

### 1. Intégration basique
```html
<!DOCTYPE html>
<html>
<head>
    <title>Mon site avec SquashNet</title>
</head>
<body>
    <div id="squashnet_tournoi"></div>
    
    <!-- Charger le widget depuis Vercel -->
    <script src="https://votre-domaine.vercel.app/squashnet-tournois.js"></script>
</body>
</html>
```

### 2. Configuration avancée
```html
<script src="https://votre-domaine.vercel.app/squashnet-tournois.js"></script>
<script>
    // Configuration personnalisée
    window.squashnetUpdateConfig({
        asso: 11,  // ID de l'association
        useProxy: true  // Utiliser le proxy Vercel
    });
    
    // Charger les tournois
    window.squashnetLoadTournois();
</script>
```

## 🧪 Tests

### Test local
1. Démarrer le serveur : `npm run dev`
2. Ouvrir : `http://localhost:3000/test-vercel.html`

### Test Vercel
1. Déployer sur Vercel
2. Ouvrir : `https://votre-domaine.vercel.app/test-vercel.html`

## 🔍 URLs de test

- **Widget JS** : `https://votre-domaine.vercel.app/squashnet-tournois.js`
- **API Proxy (local)** : `https://votre-domaine.vercel.app/api/squashnet/tournois`
- **API Proxy (Vercel)** : `https://votre-domaine.vercel.app/api/squashnet-tournois`
- **Page d'exemple** : `https://votre-domaine.vercel.app/exemple.html`

## ⚙️ Configuration Vercel

Le fichier `vercel.json` redirige toutes les requêtes vers `server.js`, qui gère maintenant :
- Les fichiers statiques (HTML, JS, CSS)
- L'API proxy SquashNet
- Les en-têtes CORS appropriés

## 🎯 Avantages

1. **Fichier JS accessible** : Plus de problème avec les fichiers statiques
2. **Cache optimisé** : Le fichier JS est mis en cache pendant 1 heure
3. **CORS géré** : Tous les en-têtes CORS sont correctement configurés
4. **Logs détaillés** : Suivi des requêtes dans les logs Vercel

## 🚨 Points d'attention

- Le fichier `squashnet-tournois.js` doit être présent à la racine du projet
- Les routes sont gérées par `server.js`, pas par Vercel directement
- Les logs sont visibles dans le dashboard Vercel
