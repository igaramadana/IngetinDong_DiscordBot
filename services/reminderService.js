const taskManager = require('../utils/taskManager');
const { createReminderEmbed } = require('../utils/embedBuilder');
const config = require('../config/config');

function startReminderSystem(client) {
    console.log('⏰ Reminder system started');
    
    setInterval(async () => {
        const tasks = taskManager.getAllTasks();
        const now = new Date();
        
        for (let task of tasks) {
            if (task.selesai) continue;
            
            const deadline = new Date(task.deadline);
            const timeLeft = deadline - now;
            const hoursLeft = timeLeft / (1000 * 60 * 60);

            if (!task.reminded24h && hoursLeft <= 24 && hoursLeft > 23) {
                await sendReminder(client, task, 24);
                taskManager.updateTask(task.id, { reminded24h: true });
            }

            if (!task.reminded1h && hoursLeft <= 1 && hoursLeft > 0) {
                await sendReminder(client, task, 1);
                taskManager.updateTask(task.id, { reminded1h: true });
            }
        }
    }, config.checkInterval.reminder);
}

async function sendReminder(client, task, hoursLeft) {
    try {
        const channel = await client.channels.fetch(config.responseChannelId); 
        const embed = createReminderEmbed(task, hoursLeft);

        await channel.send({ content: '@everyone', embeds: [embed] });

        console.log(`✅ Reminder sent for task ID ${task.id} (${hoursLeft}h) to channel ${channel.id}`);
    } catch (err) {
        console.error(`❌ Error sending reminder for task ${task.id}:`, err);
    }
}

module.exports = { startReminderSystem };