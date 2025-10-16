require('dotenv').config();
const { Client, GatewayIntentBits } = require('discord.js');
const { registerCommands } = require('./utils/commandRegistry');
const { handleInteraction } = require('./utils/interactionHandler');
const { startReminderSystem } = require('./services/reminderService');
const { startAutoDeleteSystem } = require('./services/autoDeleteService');

const client = new Client({
    intents: [
        GatewayIntentBits.Guilds,
        GatewayIntentBits.GuildMessages
    ]
});

client.once('ready', async () => {
    console.log(`✅ Bot ${client.user.tag} siap digunakan!`);
    console.log(`📊 Terhubung ke ${client.guilds.cache.size} server`);
    
    await registerCommands();
    startReminderSystem(client);
    startAutoDeleteSystem(client);
});

client.on('interactionCreate', async interaction => {
    await handleInteraction(interaction, client);
});

client.login(process.env.DISCORD_TOKEN);