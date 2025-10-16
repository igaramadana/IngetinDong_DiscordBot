module.exports = {
    token: process.env.DISCORD_TOKEN,
    clientId: process.env.CLIENT_ID,
    responseChannelId: process.env.CHANNEL_ID,
    tasksFile: './data/tasks.json',
    checkInterval: {
        reminder: 60000,      // 1 menit
        autoDelete: 300000    // 5 menit
    },
    reminderTimes: {
        hours24: 24,
        hours1: 1
    }
};