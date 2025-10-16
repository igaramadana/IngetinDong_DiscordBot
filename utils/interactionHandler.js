// utils/interactionHandler.js

const taskManager = require('./taskManager');
const { parseDate } = require('./dateParser');
const config = require('../config/config');
const {
    createTaskAddedEmbed,
    createTaskListEmbed,
    createTaskUpdatedEmbed,
    createTaskDeletedEmbed,
    createTaskCompletedEmbed
} = require('./embedBuilder');

async function handleInteraction(interaction, client) {
    if (!interaction.isChatInputCommand()) return;

    let responseChannel;
    try {
        responseChannel = await client.channels.fetch(config.responseChannelId);
    } catch (error) {
        console.error("Error: Tidak dapat menemukan responseChannelId. Periksa config.js dan ID channel.", error);
        return interaction.reply({
            content: '❌ Konfigurasi channel bot salah! Harap hubungi admin.',
            ephemeral: true
        });
    }

    const { commandName } = interaction;

    try {
        switch (commandName) {
            case 'tambah-tugas':
                await handleAddTask(interaction, responseChannel);
                break;
            case 'lihat-tugas':
                await handleViewTasks(interaction, responseChannel);
                break;
            case 'edit-tugas':
                await handleEditTask(interaction, responseChannel);
                break;
            case 'hapus-tugas':
                await handleDeleteTask(interaction, responseChannel);
                break;
            case 'tugas-selesai':
                await handleCompleteTask(interaction, responseChannel);
                break;
        }
    } catch (err) {
        console.error('Error handling command:', err);
        await interaction.reply({
            content: '❌ Terjadi error saat memproses command!',
            ephemeral: true
        });
    }
}

async function handleAddTask(interaction, responseChannel) {
    const matakuliah = interaction.options.getString('matakuliah');
    const judul = interaction.options.getString('judul');
    const deskripsi = interaction.options.getString('deskripsi');
    const deadlineStr = interaction.options.getString('deadline');

    const deadline = parseDate(deadlineStr);
    if (!deadline) {
        return interaction.reply({
            content: '❌ Format deadline salah! Gunakan format: DD/MM/YYYY HH:MM (contoh: 25/12/2025 23:59)',
            ephemeral: true
        });
    }

    if (deadline < new Date()) {
        return interaction.reply({
            content: '❌ Deadline tidak boleh di masa lalu!',
            ephemeral: true
        });
    }

    const newTask = taskManager.addTask({
        matakuliah,
        judul,
        deskripsi,
        deadline: deadline.toISOString(),
        channelId: interaction.channelId,
        userId: interaction.user.id
    });

    await responseChannel.send({ embeds: [createTaskAddedEmbed(newTask)] });
    await interaction.reply({ content: `✅ Tugas berhasil ditambahkan! Silakan cek channel ${responseChannel}.`, ephemeral: true });
}

async function handleViewTasks(interaction, responseChannel) {
    const activeTasks = taskManager.getActiveTasks();
    if (activeTasks.length === 0) {
        return interaction.reply({
            content: '📭 Tidak ada tugas yang aktif saat ini!',
            ephemeral: true
        });
    }

    await responseChannel.send({ embeds: [createTaskListEmbed(activeTasks)] });
    await interaction.reply({ content: `✅ Daftar tugas ditampilkan di channel ${responseChannel}.`, ephemeral: true });
}

async function handleEditTask(interaction, responseChannel) {
    const id = interaction.options.getInteger('id');
    const task = taskManager.getTaskById(id);
    if (!task) {
        return interaction.reply({ content: `❌ Tugas dengan ID ${id} tidak ditemukan!`, ephemeral: true });
    }

    const updates = {};
    const matakuliah = interaction.options.getString('matakuliah');
    const judul = interaction.options.getString('judul');
    const deskripsi = interaction.options.getString('deskripsi');
    const deadlineStr = interaction.options.getString('deadline');

    if (matakuliah) updates.matakuliah = matakuliah;
    if (judul) updates.judul = judul;
    if (deskripsi) updates.deskripsi = deskripsi;
    if (deadlineStr) {
        const deadline = parseDate(deadlineStr);
        if (!deadline) {
            return interaction.reply({ content: '❌ Format deadline salah! Gunakan format: DD/MM/YYYY HH:MM', ephemeral: true });
        }
        updates.deadline = deadline.toISOString();
    }

    const updatedTask = taskManager.updateTask(id, updates);
    await responseChannel.send({ embeds: [createTaskUpdatedEmbed(updatedTask)] });
    await interaction.reply({ content: `✅ Tugas ID ${id} berhasil diupdate! Silakan cek channel ${responseChannel}.`, ephemeral: true });
}

async function handleDeleteTask(interaction, responseChannel) {
    const id = interaction.options.getInteger('id');
    const deletedTask = taskManager.deleteTask(id);
    if (!deletedTask) {
        return interaction.reply({ content: `❌ Tugas dengan ID ${id} tidak ditemukan!`, ephemeral: true });
    }

    await responseChannel.send({ embeds: [createTaskDeletedEmbed(deletedTask)] });
    await interaction.reply({ content: `✅ Tugas ID ${id} berhasil dihapus! Silakan cek channel ${responseChannel}.`, ephemeral: true });
}

async function handleCompleteTask(interaction, responseChannel) {
    const id = interaction.options.getInteger('id');
    const task = taskManager.markAsCompleted(id);
    if (!task) {
        return interaction.reply({ content: `❌ Tugas dengan ID ${id} tidak ditemukan!`, ephemeral: true });
    }

    await responseChannel.send({ embeds: [createTaskCompletedEmbed(task)] });
    await interaction.reply({ content: `🎉 Selamat! Tugas ID ${id} telah selesai. Info dikirim ke channel ${responseChannel}.`, ephemeral: true });
}

module.exports = { handleInteraction };