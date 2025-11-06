# WhatsApp Admin Bot

Un bot WhatsApp non officiel pour administrateur de groupe avec une commande spéciale restreinte (+18) accessible uniquement à l'administrateur désigné.

## ⚠️ Avertissement Important

**L'utilisation de bibliothèques non officielles comme `whatsapp-web.js` viole les conditions d'utilisation de WhatsApp.** Cela peut entraîner :
- Le bannissement du numéro de téléphone associé au bot
- La suspension du compte WhatsApp
- Des problèmes légaux potentiels

**Recommandation** : Utilisez un numéro de téléphone secondaire que vous n'avez pas peur de perdre.

## 📋 Prérequis

- **Node.js** (version 14 ou supérieure) - [Télécharger](https://nodejs.org/)
- **npm** (généralement inclus avec Node.js)
- Un numéro de téléphone secondaire avec WhatsApp activé

## 🚀 Installation et Utilisation Locale

### 1. Cloner le dépôt

```bash
git clone https://github.com/VOTRE_NOM_UTILISATEUR/whatsapp-admin-bot.git
cd whatsapp-admin-bot
```

### 2. Installer les dépendances

```bash
npm install
```

### 3. Configurer le numéro d'administrateur

Ouvrez le fichier `bot.js` et modifiez la ligne suivante avec le numéro de téléphone de l'administrateur autorisé :

```javascript
const ADMIN_PHONE_NUMBER = '33612345678@c.us'; // Remplacez par votre numéro
```

**Format du numéro** :
- Indicatif pays + numéro sans le 0 initial + `@c.us`
- Exemple : Pour un numéro français `06 12 34 56 78`, utilisez `33612345678@c.us`

### 4. Lancer le bot

```bash
npm start
```

### 5. Scanner le QR Code

- Un QR code s'affichera dans le terminal
- Ouvrez WhatsApp sur votre téléphone
- Allez dans **Menu > Appareils connectés > Connecter un appareil**
- Scannez le QR code avec votre téléphone

Une fois connecté, vous verrez le message : `✅ Le bot est connecté et prêt à recevoir des commandes !`

## 📝 Commandes Disponibles

| Commande | Description | Accès |
|----------|-------------|-------|
| `+18` | Contenu spécial réservé à l'administrateur | Admin uniquement |
| `!ping` | Teste la connexion du bot | Tous les utilisateurs |

## 🔧 Déploiement sur Render (Gratuit)

### 1. Pousser le code sur GitHub

```bash
git add .
git commit -m "Initial commit: WhatsApp Admin Bot"
git push origin main
```

### 2. Créer un compte Render

- Allez sur [Render.com](https://render.com)
- Inscrivez-vous avec votre compte GitHub

### 3. Créer un nouveau Web Service

1. Cliquez sur **New +** → **Web Service**
2. Connectez votre dépôt GitHub `whatsapp-admin-bot`
3. Configurez comme suit :
   - **Name** : `whatsapp-admin-bot`
   - **Environment** : `Node`
   - **Build Command** : `npm install`
   - **Start Command** : `npm start`
   - **Plan** : Free

### 4. Scanner le QR Code sur Render

Une fois le service déployé, accédez aux **Logs** pour voir le QR code. Scannez-le avec WhatsApp.

## 📁 Structure du Projet

```
whatsapp-admin-bot/
├── bot.js              # Code principal du bot
├── package.json        # Dépendances et scripts
├── .gitignore          # Fichiers à ignorer par Git
├── README.md           # Ce fichier
└── .wwebjs_auth/       # Dossier de session (créé automatiquement)
```

## 🔐 Sécurité

- **Ne partagez jamais votre numéro de téléphone** dans le code ou sur GitHub
- **Le dossier `.wwebjs_auth/` contient des données sensibles** et est ignoré par Git
- **Utilisez un numéro secondaire** pour éviter de perdre votre compte principal

## 🛠️ Personnalisation

### Ajouter une nouvelle commande

Modifiez le fichier `bot.js` et ajoutez une nouvelle logique dans l'événement `message` :

```javascript
if (text === '!votre_commande') {
    await message.reply('Réponse du bot');
}
```

### Modifier le contenu de la commande +18

Remplacez le texte dans la variable `specialContent` du fichier `bot.js`.

## 📞 Support

Pour des questions ou des problèmes :
1. Consultez la [documentation de whatsapp-web.js](https://docs.wwebjs.dev/)
2. Ouvrez une issue sur ce dépôt GitHub

## 📄 Licence

Ce projet est sous licence ISC.

## 🙏 Remerciements

Merci à la communauté [whatsapp-web.js](https://github.com/pedroslopez/whatsapp-web.js) pour cette excellente bibliothèque.
