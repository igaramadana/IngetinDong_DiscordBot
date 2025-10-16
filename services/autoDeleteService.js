const taskManager = require('../utils/taskManager');
const { createExpiredEmbed } = require('../utils/embedBuilder');
const config = require('../config/config');

function startAutoDeleteSystem(client) {
    console.log('🗑️ Auto-delete system started');
    
    setInterval(async () => {
        const expiredTasks = taskManager.getExpiredTasks();
        
        for (let task of expiredTasks) {
            try {
                const channel = await client.channels.fetch(config.responseChannelId); 
                const embed = createExpiredEmbed(task);

                await channel.send({ content: '@everyone', embeds: [embed] });
                
                taskManager.deleteTask(task.id);
                console.log(`✅ Auto-deleted expired task ID ${task.id}`);
            } catch (err) {
                console.error(`❌ Error auto-deleting task ${task.id}:`, err);
            }
        }
        
    }, config.checkInterval.autoDelete);
}

module.exports = { startAutoDeleteSystem };