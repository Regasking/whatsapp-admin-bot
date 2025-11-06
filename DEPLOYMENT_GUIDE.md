# Guide de Déploiement sur Render

Ce guide vous explique comment déployer votre bot WhatsApp sur **Render**, une plateforme d'hébergement gratuite et fiable.

## 📋 Prérequis

- Un compte GitHub avec le dépôt `whatsapp-admin-bot` poussé
- Un compte Render (gratuit)
- Un numéro de téléphone secondaire avec WhatsApp

## 🚀 Étapes de Déploiement

### Étape 1 : Créer un Compte Render

1. Allez sur [Render.com](https://render.com)
2. Cliquez sur **Sign Up** (ou **Get Started**)
3. Connectez-vous avec votre compte GitHub
4. Autorisez Render à accéder à vos dépôts GitHub

### Étape 2 : Créer un Nouveau Service

1. Une fois connecté au tableau de bord Render, cliquez sur **New +** (en haut à droite)
2. Sélectionnez **Web Service**

### Étape 3 : Connecter Votre Dépôt GitHub

1. Recherchez et sélectionnez le dépôt `whatsapp-admin-bot`
2. Cliquez sur **Connect**

### Étape 4 : Configurer le Service

Remplissez les champs comme suit :

| Champ | Valeur |
|-------|--------|
| **Name** | `whatsapp-admin-bot` |
| **Environment** | `Node` |
| **Build Command** | `npm install` |
| **Start Command** | `npm start` |
| **Plan** | `Free` |
| **Region** | Choisissez la région la plus proche de vous |

### Étape 5 : Déployer

1. Cliquez sur **Create Web Service**
2. Render commencera à construire et déployer votre application
3. Attendez que le déploiement soit terminé (vous verrez un message de succès)

### Étape 6 : Scanner le QR Code

Une fois le déploiement terminé :

1. Cliquez sur l'onglet **Logs** dans le tableau de bord Render
2. Attendez de voir le QR code s'afficher dans les logs
3. Ouvrez WhatsApp sur votre téléphone
4. Allez dans **Menu > Appareils connectés > Connecter un appareil**
5. Scannez le QR code avec votre téléphone

**Important** : Le QR code n'apparaîtra qu'une seule fois. Si vous le manquez, vous devrez redéployer le service.

### Étape 7 : Vérifier le Statut

- Une fois connecté, vous verrez le message : `✅ Le bot est connecté et prêt à recevoir des commandes !`
- Votre bot est maintenant en ligne 24/7 sur Render

## 🔄 Mises à Jour et Redéploiement

Si vous modifiez votre code et souhaitez redéployer :

1. Poussez vos modifications sur GitHub :
   ```bash
   git add .
   git commit -m "Description de vos modifications"
   git push origin master
   ```

2. Render détectera automatiquement les changements et redéploiera votre application

## ⚠️ Limitations de l'Offre Gratuite Render

- **Inactivité** : Si votre service n'a pas reçu de requête pendant 15 minutes, il peut se mettre en veille. Cependant, pour un bot WhatsApp qui fonctionne continuellement, cela ne devrait pas être un problème.
- **Ressources** : Les ressources sont limitées, mais suffisantes pour un bot WhatsApp simple.
- **Stockage** : Les données stockées localement (comme `.wwebjs_auth/`) seront perdues lors d'un redéploiement. Cela signifie que vous devrez rescanner le QR code après chaque redéploiement.

## 🔐 Sécurité sur Render

- **Secrets** : Si vous avez besoin de stocker des données sensibles (comme des tokens), utilisez les **Environment Variables** de Render
- **Données Persistantes** : Render ne conserve pas les fichiers entre les redéploiements. Pour persister les données, utilisez une base de données externe (comme MongoDB Atlas gratuit)

## 🆘 Dépannage

### Le QR code n'apparaît pas dans les logs

- Attendez quelques secondes après le déploiement
- Vérifiez que le service est en état "Live" (vert)
- Essayez de redéployer le service

### Le bot se déconnecte après un redéploiement

C'est normal. Le dossier `.wwebjs_auth/` est perdu lors du redéploiement. Vous devrez rescanner le QR code.

### Le bot ne répond pas aux messages

1. Vérifiez les logs Render pour voir s'il y a des erreurs
2. Assurez-vous que le numéro d'administrateur dans `bot.js` est correct
3. Vérifiez que le bot est bien connecté (message "✅ Le bot est connecté...")

## 📞 Support

- **Documentation Render** : https://render.com/docs
- **Documentation whatsapp-web.js** : https://docs.wwebjs.dev/
- **Issues GitHub** : Ouvrez une issue sur le dépôt du projet

## 💡 Conseils

- **Sauvegardez votre session** : Envisagez de sauvegarder le dossier `.wwebjs_auth/` après la première connexion pour éviter de rescanner le QR code
- **Monitoring** : Utilisez les logs Render pour surveiller l'activité de votre bot
- **Mises à jour** : Mettez à jour régulièrement les dépendances npm pour les correctifs de sécurité
