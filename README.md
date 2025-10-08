# SquashNet Tournois Widget

## 🚨 Résolution du problème "Failed to fetch"

Si vous rencontrez l'erreur "Failed to fetch", c'est probablement dû à une restriction CORS. Voici les solutions :

### Solution 1 : Serveur local (Recommandée)

1. **Installez Node.js** (si pas déjà fait) : https://nodejs.org/
2. **Ouvrez un terminal** dans le dossier du projet
3. **Lancez le serveur** :
   ```bash
   npm start
   # ou
   node server.js
   ```
4. **Ouvrez votre navigateur** sur : http://localhost:3000/exemple.html

### Solution 2 : Extension Live Server (VS Code)

1. Installez l'extension "Live Server" dans VS Code
2. Clic droit sur `exemple.html` → "Open with Live Server"

### Solution 3 : Données de démonstration

Si l'API n'est pas accessible, utilisez le bouton "Afficher des données de démonstration" pour voir le widget en action.

## 📋 Description

Ce projet fournit un widget JavaScript pour afficher automatiquement les tournois SquashNet sur votre site web. Le script récupère les données depuis l'API SquashNet et les affiche dans un élément HTML spécifique.

## 🚀 Utilisation

### 1. Structure des fichiers

```
widget-squashnet/
├── squashnet-tournois.js    # Script principal
├── exemple.html            # Exemple d'utilisation
└── README.md              # Documentation
```

### 2. Intégration dans votre site

#### Étape 1 : Inclure le script
Ajoutez le script dans votre page HTML :

```html
<script src="squashnet-tournois.js"></script>
```

#### Étape 2 : Créer l'élément de destination
Ajoutez un élément avec l'ID `squashnet_tournoi` où vous voulez afficher les tournois :

```html
<div id="squashnet_tournoi"></div>
```

#### Étape 3 : Exemple complet
```html
<!DOCTYPE html>
<html>
<head>
    <title>Mon site avec les tournois SquashNet</title>
</head>
<body>
    <h1>Tournois SquashNet</h1>
    
    <!-- Les tournois apparaîtront ici automatiquement -->
    <div id="squashnet_tournoi"></div>
    
    <!-- Script SquashNet -->
    <script src="squashnet-tournois.js"></script>
</body>
</html>
```

## ⚙️ Configuration

### API SquashNet
- **URL** : `https://www.squashnet.fr/papi/events?asso=11`
- **Méthode** : GET
- **Token** : `d_p=59M6=CzD` (déjà configuré dans le script)

### Fonctionnalités

✅ **Chargement automatique** : Les tournois se chargent automatiquement au chargement de la page  
✅ **Gestion d'erreurs** : Affichage d'un message d'erreur en cas de problème  
✅ **Bouton de rechargement** : Possibilité de recharger manuellement les tournois  
✅ **Styles CSS intégrés** : Design responsive et moderne  
✅ **Formatage des dates** : Dates affichées en français  

## 🎨 Personnalisation

Le script inclut des styles CSS de base. Vous pouvez les personnaliser en ajoutant vos propres règles CSS qui surchargeront les styles par défaut.

### Classes CSS disponibles :
- `.squashnet-tournois-container` : Conteneur principal
- `.squashnet-tournoi-item` : Élément de tournoi individuel
- `.squashnet-loading` : Indicateur de chargement
- `.squashnet-error` : Message d'erreur

## 🔧 API JavaScript

### Fonction globale disponible :
```javascript
// Recharger manuellement les tournois
window.squashnetLoadTournois();
```

## 🐛 Dépannage

### Problèmes courants :

1. **L'élément `squashnet_tournoi` n'existe pas**
   - Vérifiez que l'ID est correct
   - Assurez-vous que l'élément existe avant le chargement du script

2. **Erreur CORS**
   - L'API doit autoriser les requêtes depuis votre domaine
   - Vérifiez la configuration du serveur

3. **Token d'authentification invalide**
   - Vérifiez que le token est correct
   - Contactez l'administrateur de l'API si nécessaire

## 📱 Responsive

Le widget est entièrement responsive et s'adapte à tous les écrans (desktop, tablette, mobile).

## 🔄 Mise à jour

Pour mettre à jour le widget, remplacez simplement le fichier `squashnet-tournois.js` par la nouvelle version.

---

**Développé avec ❤️ pour la communauté SquashNet**
