/**
 * Mengubah string tanggal dengan format "DD/MM/YYYY HH:MM" menjadi objek Date.
 * @param {string} dateStr - String tanggal yang akan di-parse.
 * @returns {Date|null} Objek Date jika valid, atau null jika tidak.
 */
function parseDate(dateStr) {
    // Format: DD/MM/YYYY HH:MM
    const parts = dateStr.trim().split(' ');
    if (parts.length !== 2) return null;

    const dateParts = parts[0].split('/');
    const timeParts = parts[1].split(':');

    if (dateParts.length !== 3 || timeParts.length !== 2) return null;

    const day = parseInt(dateParts[0], 10);
    const month = parseInt(dateParts[1], 10) - 1;
    const year = parseInt(dateParts[2], 10);
    const hour = parseInt(timeParts[0], 10);
    const minute = parseInt(timeParts[1], 10);

    const date = new Date(year, month, day, hour, minute);
    
    // Validasi tambahan untuk memastikan tanggal yang diinput benar (misal: 31/02/2025 tidak valid)
    if (isNaN(date.getTime()) || date.getDate() !== day || date.getMonth() !== month || date.getFullYear() !== year) {
        return null;
    }

    return date;
}

/**
 * Memformat objek Date atau ISO string menjadi format yang lebih mudah dibaca.
 * @param {string|Date} dateInput - Tanggal yang akan diformat.
 * @returns {string} Tanggal yang sudah diformat.
 */
function formatDate(dateInput) {
    const date = new Date(dateInput);
    return date.toLocaleString('id-ID', {
        weekday: 'long',
        day: 'numeric',
        month: 'long',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
        timeZone: 'Asia/Jakarta'
    }) + ' WIB';
}

/**
 * Menghitung sisa waktu dari sekarang hingga tanggal deadline.
 * @param {string|Date} deadline - Waktu deadline.
 * @returns {{days: number, hours: number}} Objek berisi sisa hari dan jam.
 */
function getTimeRemaining(deadline) {
    const total = Date.parse(deadline) - Date.now();
    const days = Math.floor(total / (1000 * 60 * 60 * 24));
    const hours = Math.floor((total / (1000 * 60 * 60)) % 24);
    return { days, hours };
}

module.exports = {
    parseDate,
    formatDate,
    getTimeRemaining
};