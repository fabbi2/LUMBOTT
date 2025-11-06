require('dotenv').config();
const { Client, GatewayIntentBits } = require('discord.js');

const client = new Client({
    intents: [
        GatewayIntentBits.Guilds,
        GatewayIntentBits.GuildMessages,
        GatewayIntentBits.MessageContent
    ],
});

const CHANNEL_ID = process.env.CHANNEL_ID;
const ALLOWED_WORD = "DONE!";

client.once('ready', () => {
    console.log(`✅ Logged in as ${client.user.tag}`);
});

client.on('messageCreate', async (message) => {
    if (message.author.bot) return;
    if (message.channel.id !== CHANNEL_ID) return;

    if (message.content.trim() !== ALLOWED_WORD) {
        try {
            await message.delete();
            const warning = await message.channel.send(`${message.author}, only "DONE!" is allowed here!`);
            setTimeout(() => warning.delete().catch(() => {}), 3000);
        } catch (err) {
            console.error("Error deleting message:", err);
        }
    }
});

client.login(process.env.TOKEN);
