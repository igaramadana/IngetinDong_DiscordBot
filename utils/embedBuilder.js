const { EmbedBuilder } = require('discord.js');
const { formatDate, getTimeRemaining } = require('./dateParser');

function createTaskAddedEmbed(task) {
    return new EmbedBuilder()
        .setColor('#00FF00')
        .setTitle('✅ Tugas Berhasil Ditambahkan!')
        .addFields(
            { name: '🆔 ID', value: `${task.id}`, inline: true },
            { name: '📚 Mata Kuliah', value: task.matakuliah, inline: true },
            { name: '📝 Judul', value: task.judul },
            { name: '📋 Deskripsi', value: task.deskripsi },
            { name: '⏰ Deadline', value: formatDate(task.deadline) }
        )
        .setTimestamp();
}

function createTaskListEmbed(tasks) {
    const embed = new EmbedBuilder()
        .setColor('#0099FF')
        .setTitle('📚 Daftar Tugas Kuliah')
        .setDescription(`Total ${tasks.length} tugas aktif`)
        .setTimestamp();

    tasks.sort((a, b) => new Date(a.deadline) - new Date(b.deadline));

    tasks.forEach(task => {
        const { days, hours } = getTimeRemaining(task.deadline);
        
        let urgency = '🟢';
        if (days < 1) urgency = '🔴';
        else if (days < 3) urgency = '🟡';

        embed.addFields({
            name: `${urgency} [ID: ${task.id}] ${task.matakuliah} - ${task.judul}`,
            value: `📋 ${task.deskripsi}\n⏰ Deadline: ${formatDate(task.deadline)}\n⏳ Tersisa: ${days} hari ${hours} jam`
        });
    });

    return embed;
}

function createTaskUpdatedEmbed(task) {
    return new EmbedBuilder()
        .setColor('#FFA500')
        .setTitle('✏️ Tugas Berhasil Diupdate!')
        .addFields(
            { name: '🆔 ID', value: `${task.id}`, inline: true },
            { name: '📚 Mata Kuliah', value: task.matakuliah, inline: true },
            { name: '📝 Judul', value: task.judul },
            { name: '📋 Deskripsi', value: task.deskripsi },
            { name: '⏰ Deadline', value: formatDate(task.deadline) }
        )
        .setTimestamp();
}

function createTaskDeletedEmbed(task) {
    return new EmbedBuilder()
        .setColor('#FF0000')
        .setTitle('🗑️ Tugas Berhasil Dihapus!')
        .addFields(
            { name: '📚 Mata Kuliah', value: task.matakuliah },
            { name: '📝 Judul', value: task.judul }
        )
        .setTimestamp();
}

function createTaskCompletedEmbed(task) {
    return new EmbedBuilder()
        .setColor('#00FF00')
        .setTitle('🎉 Selamat! Tugas Selesai!')
        .addFields(
            { name: '📚 Mata Kuliah', value: task.matakuliah },
            { name: '📝 Judul', value: task.judul }
        )
        .setDescription('Tugas telah ditandai sebagai selesai dan tidak akan muncul di daftar tugas aktif.')
        .setTimestamp();
}

function createReminderEmbed(task, hoursLeft) {
    const isUrgent = hoursLeft <= 1;
    
    return new EmbedBuilder()
        .setColor(isUrgent ? '#FF0000' : '#FFA500')
        .setTitle(isUrgent ? '🚨 URGENT: 1 Jam Sebelum Deadline!' : '⏰ REMINDER: 24 Jam Sebelum Deadline!')
        .addFields(
            { name: '📚 Mata Kuliah', value: task.matakuliah },
            { name: '📝 Judul', value: task.judul },
            { name: '📋 Deskripsi', value: task.deskripsi },
            { name: '⏰ Deadline', value: formatDate(task.deadline) }
        )
        // PERUBAHAN DI SINI
        .setDescription(`@everyone ${isUrgent ? '⚠️ SEGERA!' : ''} Tugas ini akan tenggat dalam ${hoursLeft} jam!`)
        .setTimestamp();
}

function createExpiredEmbed(task) {
    return new EmbedBuilder()
        .setColor('#8B0000')
        .setTitle('❌ Tugas Tenggat - Auto Deleted')
        .addFields(
            { name: '📚 Mata Kuliah', value: task.matakuliah },
            { name: '📝 Judul', value: task.judul },
            { name: '⏰ Deadline', value: formatDate(task.deadline) }
        )
        // PERUBAHAN DI SINI
        .setDescription(`@everyone Tugas ini telah melewati deadline dan otomatis dihapus.`)
        .setTimestamp();
}

module.exports = {
    createTaskAddedEmbed,
    createTaskListEmbed,
    createTaskUpdatedEmbed,
    createTaskDeletedEmbed,
    createTaskCompletedEmbed,
    createReminderEmbed,
    createExpiredEmbed
};