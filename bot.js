// --- bot.js ---

// 1. Importation des modules nécessaires
const { Client, LocalAuth } = require('whatsapp-web.js');
const qrcode = require('qrcode-terminal');

// --- CONFIGURATION ---
// ATTENTION: Remplacez cette valeur par le numéro de téléphone de l'administrateur autorisé.
// Format : [indicatif pays][numéro sans le 0 initial]@c.us
// Exemple pour un numéro français 06 12 34 56 78 -> '33612345678@c.us'
// J'utilise un placeholder, l'utilisateur devra le remplacer.
const ADMIN_PHONE_NUMBER = '33612345678@c.us'; 
// --------------------


// 2. Initialisation du client WhatsApp
// 'LocalAuth' permet de sauvegarder la session dans le dossier '.wwebjs_auth'
const client = new Client({
    authStrategy: new LocalAuth()
});

console.log('Démarrage du bot...');

// 3. Événement 'qr' : Affichage du QR code pour la connexion
client.on('qr', (qr) => {
    console.log('SCANNEZ CE QR CODE AVEC VOTRE TÉLÉPHONE WHATSAPP:');
    qrcode.generate(qr, { small: true });
});

// 4. Événement 'ready' : Le bot est connecté et prêt
client.on('ready', () => {
    console.log('✅ Le bot est connecté et prêt à recevoir des commandes !');
});

// 5. Événement 'message' : Le cœur du bot, réagit aux messages
client.on('message', async (message) => {
    const sender = message.from; // Numéro de l'expéditeur
    const text = message.body.trim(); // Contenu du message

    // Logique pour la commande "+18"
    if (text === '+18') {
        // Vérification : l'expéditeur est-il l'administrateur autorisé ?
        if (sender === ADMIN_PHONE_NUMBER) {
            
            // --- Contenu de la commande +18 ---
            // ATTENTION: La diffusion de contenu pour adultes est interdite par les conditions d'utilisation de WhatsApp.
            // Ce contenu est un exemple de blague pour illustrer la fonctionnalité.
            const specialContent = 
                "🔞 *Contenu Spécial Admin* 🔞\n\n" +
                "Pourquoi les plongeurs plongent-ils toujours en arrière et jamais en avant ?\n\n" +
                "Parce que sinon, ils tombent dans le bateau ! 😉\n\n" +
                "*(Remplacez ce contenu par l'API de votre choix)*";
            
            await message.reply(specialContent);

        } else {
            // Si ce n'est pas l'admin, on envoie un message de refus.
            await message.reply('⛔ Accès refusé. Seul l\'administrateur désigné peut utiliser cette commande.');
        }
    }
    
    // Logique pour une commande de test simple
    if (text === '!ping') {
        await message.reply('Pong!');
    }
});

// 6. Démarrage du client
client.initialize();

// Gestion des erreurs pour éviter que le bot ne plante
process.on('unhandledRejection', (err) => {
    console.error('Erreur non gérée !', err);
});
