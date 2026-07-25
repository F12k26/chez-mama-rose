# 📘 GUIDE COMPLET DE DÉPLOIEMENT
## Mettre le site "Chez Mama Rose" en ligne GRATUITEMENT

Ce guide est écrit pour une personne qui n'a **jamais utilisé GitHub**.  
Suivez chaque étape dans l'ordre et votre site sera en ligne en moins de 30 minutes.

---

## 📋 SOMMAIRE

1. [Créer un compte GitHub](#1--créer-un-compte-github)
2. [Installer Git sur votre ordinateur](#2--installer-git-sur-votre-ordinateur)
3. [Préparer le projet](#3--préparer-le-projet)
4. [Créer le dépôt sur GitHub](#4--créer-le-dépôt-sur-github)
5. [Envoyer le code sur GitHub](#5--envoyer-le-code-sur-github)
6. [Activer GitHub Pages](#6--activer-github-pages)
7. [Obtenir le lien public](#7--obtenir-le-lien-public)
8. [Partager le site avec vos clients](#8--partager-le-site-avec-vos-clients)
9. [Mettre le site à jour](#9--mettre-le-site-à-jour)
10. [Personnaliser le site](#10--personnaliser-le-site)

---

## 1. 🆕 Créer un compte GitHub

GitHub est un site gratuit qui permet d'héberger votre site web.

### Étapes :

1. Ouvrez votre navigateur (Chrome, Firefox, Safari…)
2. Allez sur : **https://github.com**
3. Cliquez sur le bouton **"Sign up"** (S'inscrire)
4. Remplissez le formulaire :
   - **Email** : votre adresse email
   - **Password** : choisissez un mot de passe sécurisé
   - **Username** : choisissez un nom d'utilisateur (exemple : `mamarose-restaurant`)
5. Suivez les étapes de vérification (puzzle, email…)
6. Confirmez votre email en cliquant sur le lien reçu par mail

✅ **Votre compte GitHub est créé !**

---

## 2. 💻 Installer Git sur votre ordinateur

Git est un logiciel gratuit qui permet d'envoyer vos fichiers sur GitHub.

### Sur Windows :

1. Allez sur : **https://git-scm.com/download/win**
2. Le téléchargement démarre automatiquement
3. Ouvrez le fichier téléchargé
4. Cliquez **"Next"** à chaque étape (gardez les options par défaut)
5. Cliquez **"Install"** puis **"Finish"**

### Sur Mac :

1. Ouvrez le **Terminal** (cherchez "Terminal" dans Spotlight)
2. Tapez cette commande et appuyez sur Entrée :
```
git --version
```
3. Si Git n'est pas installé, votre Mac vous proposera de l'installer. Acceptez.

### Vérifier que Git est installé :

1. Ouvrez l'**Invite de commandes** (Windows) ou le **Terminal** (Mac)
2. Tapez :
```
git --version
```
3. Si un numéro de version apparaît (exemple : `git version 2.42.0`), Git est installé ✅

---

## 3. 📁 Préparer le projet

### Avant d'envoyer le code, vous devez :

#### A. Modifier le numéro WhatsApp

1. Ouvrez le fichier `index.html` avec un éditeur de texte (Bloc-notes sur Windows, TextEdit sur Mac)
2. Utilisez **Ctrl+H** (Windows) ou **Cmd+H** (Mac) pour "Rechercher et Remplacer"
3. Cherchez : `33XXXXXXXXX`
4. Remplacez par votre vrai numéro WhatsApp au format international
   - Exemple pour la France : `33612345678` (sans le 0, sans le +)
5. Cliquez sur **"Remplacer tout"**
6. Sauvegardez le fichier (**Ctrl+S** ou **Cmd+S**)

#### B. Modifier le numéro de téléphone

1. Dans le même fichier `index.html`
2. Cherchez : `01 XX XX XX XX`
3. Remplacez par votre vrai numéro de téléphone
4. Sauvegardez

#### C. Modifier la carte Google Maps (optionnel)

1. Allez sur **https://maps.google.com**
2. Cherchez votre adresse exacte
3. Cliquez sur **"Partager"**
4. Cliquez sur **"Intégrer une carte"**
5. Copiez le code qui commence par `<iframe src="...`
6. Dans `index.html`, trouvez l'iframe existant (cherchez "google.com/maps")
7. Remplacez l'ancien lien `src="..."` par le nouveau

#### D. Remplacer les images (optionnel)

Pour remplacer une photo de plat par une vraie photo :
1. Prenez une belle photo du plat
2. Renommez-la exactement comme le fichier à remplacer (ex: `thieb.jpg`)
3. Copiez-la dans le dossier `images/` en remplaçant l'ancienne

---

## 4. 📦 Créer le dépôt sur GitHub

Un "dépôt" (repository) est un espace sur GitHub qui contient votre site.

### Étapes :

1. Connectez-vous sur **https://github.com**
2. Cliquez sur le bouton **"+"** en haut à droite
3. Cliquez sur **"New repository"**
4. Remplissez :
   - **Repository name** : `chez-mama-rose` (ou le nom que vous voulez)
   - **Description** : `Site web du restaurant Chez Mama Rose`
   - Cochez **"Public"** (obligatoire pour GitHub Pages gratuit)
   - ⚠️ Ne cochez **RIEN d'autre** (pas de README, pas de .gitignore)
5. Cliquez sur **"Create repository"**

✅ **Votre dépôt est créé !**

> Gardez cette page ouverte, vous en aurez besoin juste après.

---

## 5. 📤 Envoyer le code sur GitHub

### Étapes :

1. Ouvrez l'**Invite de commandes** (Windows) ou le **Terminal** (Mac)

2. Naviguez vers le dossier du projet. Tapez :
```
cd chemin/vers/chez-mama-rose
```
> **Astuce Windows** : Ouvrez le dossier dans l'Explorateur de fichiers, cliquez dans la barre d'adresse, tapez `cmd` et appuyez sur Entrée.

> **Astuce Mac** : Faites glisser le dossier dans le Terminal après avoir tapé `cd `.

3. Configurez votre identité Git (une seule fois) :
```
git config --global user.name "Votre Nom"
git config --global user.email "votre@email.com"
```

4. Initialisez Git dans le projet :
```
git init
```

5. Ajoutez tous les fichiers :
```
git add .
```

6. Créez votre premier "commit" (sauvegarde) :
```
git commit -m "Premier envoi du site Chez Mama Rose"
```

7. Connectez votre projet à GitHub (copiez l'URL depuis la page GitHub) :
```
git branch -M main
git remote add origin https://github.com/VOTRE-USERNAME/chez-mama-rose.git
```
> ⚠️ Remplacez `VOTRE-USERNAME` par votre nom d'utilisateur GitHub

8. Envoyez le code :
```
git push -u origin main
```

9. GitHub vous demandera de vous connecter :
   - Entrez votre nom d'utilisateur GitHub
   - Entrez votre mot de passe (ou token)

> **Note** : Si GitHub demande un "token" au lieu du mot de passe :
> 1. Allez sur GitHub → Settings → Developer settings → Personal access tokens → Tokens (classic)
> 2. Cliquez "Generate new token (classic)"
> 3. Donnez un nom, cochez "repo", cliquez "Generate token"
> 4. Copiez le token et utilisez-le comme mot de passe

✅ **Votre code est maintenant sur GitHub !**

Rafraîchissez la page GitHub pour vérifier que vos fichiers sont bien là.

---

## 6. 🌐 Activer GitHub Pages

GitHub Pages transforme votre code en site web public gratuitement.

### Étapes :

1. Sur GitHub, allez dans votre dépôt `chez-mama-rose`
2. Cliquez sur **"Settings"** (⚙️ roue dentée, en haut)
3. Dans le menu à gauche, cliquez sur **"Pages"**
4. Dans la section **"Branch"** :
   - Sélectionnez **"main"** dans le menu déroulant
   - Laissez **"/ (root)"** comme dossier
5. Cliquez sur **"Save"**

⏳ **Attendez 2 à 5 minutes** — GitHub prépare votre site.

6. Rafraîchissez la page. Un message vert apparaîtra :
   > "Your site is live at https://votre-username.github.io/chez-mama-rose/"

✅ **Votre site est en ligne !**

---

## 7. 🔗 Obtenir le lien public

Votre site est accessible à l'adresse :

```
https://VOTRE-USERNAME.github.io/chez-mama-rose/
```

> Remplacez `VOTRE-USERNAME` par votre nom d'utilisateur GitHub.

### Vérifiez que tout fonctionne :

1. Ouvrez le lien dans votre navigateur
2. Vérifiez que les images s'affichent
3. Vérifiez que les boutons WhatsApp fonctionnent
4. Testez sur votre téléphone

---

## 8. 📱 Partager le site avec vos clients

### Méthodes pour partager votre lien :

1. **WhatsApp** : Envoyez le lien directement dans une conversation
2. **Instagram** : Ajoutez le lien dans votre bio
3. **Facebook** : Partagez le lien dans un post ou dans "À propos"
4. **Google My Business** : Ajoutez le lien dans la fiche de votre restaurant
5. **Cartes de visite** : Imprimez le lien ou un QR code
6. **Flyers / Affiches** : Ajoutez un QR code qui mène au site

### Créer un QR code gratuit :

1. Allez sur **https://www.qr-code-generator.com/**
2. Collez votre lien
3. Téléchargez le QR code
4. Imprimez-le sur vos supports

### Obtenir un nom de domaine personnalisé (optionnel) :

Si vous voulez une adresse comme `www.chezmama rose.com` :
1. Achetez un nom de domaine sur **https://www.namecheap.com** (~10€/an)
2. Dans les paramètres GitHub Pages, ajoutez votre domaine personnalisé
3. Configurez les DNS comme indiqué par GitHub

---

## 9. 🔄 Mettre le site à jour

Quand vous modifiez un fichier (texte, prix, photo…) :

### Étapes :

1. Faites vos modifications dans les fichiers
2. Ouvrez l'Invite de commandes / Terminal
3. Naviguez vers le dossier du projet :
```
cd chemin/vers/chez-mama-rose
```
4. Tapez ces 3 commandes :
```
git add .
git commit -m "Mise à jour du site"
git push
```

✅ **Le site sera mis à jour en 1-2 minutes automatiquement !**

---

## 10. ✏️ Personnaliser le site

### Changer les textes

1. Ouvrez `index.html` avec un éditeur de texte
2. Cherchez le texte à modifier
3. Modifiez-le
4. Sauvegardez
5. Suivez les étapes de mise à jour (section 9)

### Changer les prix

1. Dans `index.html`, cherchez le prix à modifier (ex: `16 €`)
2. Modifiez le montant
3. Sauvegardez et mettez à jour

### Changer les photos

1. Prenez une belle photo (bonne lumière, plan rapproché)
2. Renommez-la avec le même nom que la photo à remplacer
3. Copiez-la dans le dossier `images/`
4. Sauvegardez et mettez à jour

### Changer les couleurs

1. Ouvrez `css/style.css`
2. Tout en haut, trouvez la section `:root`
3. Modifiez les codes couleurs :
   - `--color-primary` : couleur principale (orange)
   - `--color-secondary` : couleur secondaire (vert)
   - `--color-bg-warm` : couleur de fond chaude (crème)
4. Sauvegardez et mettez à jour

### Ajouter les liens des réseaux sociaux

1. Dans `index.html`, cherchez `href="#"` près des icônes Instagram, Facebook, TikTok
2. Remplacez `#` par le lien de votre profil
3. Sauvegardez et mettez à jour

---

## ❓ Problèmes fréquents

### "Les images ne s'affichent pas"
- Vérifiez que les noms de fichiers sont identiques (majuscules/minuscules comptent)
- Vérifiez que les images sont dans le dossier `images/`

### "Le site ne se met pas à jour"
- Attendez 2-5 minutes après le `git push`
- Videz le cache de votre navigateur (Ctrl+Maj+Suppr)

### "Git me demande un token"
- Suivez les instructions de la section 5, note sur les tokens

### "Je ne trouve pas le Terminal"
- **Windows** : Tapez "cmd" dans la barre de recherche
- **Mac** : Tapez "Terminal" dans Spotlight (Cmd+Espace)

---

## 📞 Besoin d'aide ?

Si vous rencontrez un problème, n'hésitez pas à demander de l'aide.  
Ce guide a été conçu pour être aussi simple que possible.

Bonne mise en ligne ! 🚀
