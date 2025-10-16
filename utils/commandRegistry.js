const { REST, Routes, SlashCommandBuilder } = require('discord.js');
const config = require('../config/config');

const commands = [
    new SlashCommandBuilder()
        .setName('tambah-tugas')
        .setDescription('Tambah tugas kuliah baru')
        .addStringOption(opt => 
            opt.setName('matakuliah')
                .setDescription('Nama mata kuliah')
                .setRequired(true))
        .addStringOption(opt =>
            opt.setName('judul')
                .setDescription('Judul tugas')
                .setRequired(true))
        .addStringOption(opt =>
            opt.setName('deskripsi')
                .setDescription('Deskripsi tugas')
                .setRequired(true))
        .addStringOption(opt =>
            opt.setName('deadline')
                .setDescription('Deadline (Format: DD/MM/YYYY HH:MM)')
                .setRequired(true)),
    
    new SlashCommandBuilder()
        .setName('lihat-tugas')
        .setDescription('Lihat semua tugas kuliah'),
    
    new SlashCommandBuilder()
        .setName('edit-tugas')
        .setDescription('Edit tugas kuliah')
        .addIntegerOption(opt =>
            opt.setName('id')
                .setDescription('ID tugas yang akan diedit')
                .setRequired(true))
        .addStringOption(opt =>
            opt.setName('matakuliah')
                .setDescription('Nama mata kuliah baru'))
        .addStringOption(opt =>
            opt.setName('judul')
                .setDescription('Judul tugas baru'))
        .addStringOption(opt =>
            opt.setName('deskripsi')
                .setDescription('Deskripsi tugas baru'))
        .addStringOption(opt =>
            opt.setName('deadline')
                .setDescription('Deadline baru (Format: DD/MM/YYYY HH:MM)')),
    
    new SlashCommandBuilder()
        .setName('hapus-tugas')
        .setDescription('Hapus tugas kuliah')
        .addIntegerOption(opt =>
            opt.setName('id')
                .setDescription('ID tugas yang akan dihapus')
                .setRequired(true)),
    
    new SlashCommandBuilder()
        .setName('tugas-selesai')
        .setDescription('Tandai tugas sebagai selesai')
        .addIntegerOption(opt =>
            opt.setName('id')
                .setDescription('ID tugas yang selesai')
                .setRequired(true))
].map(cmd => cmd.toJSON());

async function registerCommands() {
    const rest = new REST({ version: '10' }).setToken(config.token);
    
    try {
        console.log('📝 Mendaftarkan slash commands...');
        await rest.put(
            Routes.applicationCommands(config.clientId),
            { body: commands }
        );
        console.log('✅ Slash commands berhasil didaftarkan!');
    } catch (err) {
        console.error('❌ Error mendaftarkan commands:', err);
    }
}

module.exports = { registerCommands };