require('dotenv').config();
const { Telegraf } = require('telegraf');
const fs = require('fs');
const path = require('path');

const TELEGRAM_TOKEN = process.env.TELEGRAM_TOKEN;
const bot = new Telegraf(TELEGRAM_TOKEN);
const FILE_PATH = path.join(__dirname, 'photos.json');

// Ambil data dari file photos.json lokal
function getPhotos() {
    if (!fs.existsSync(FILE_PATH)) {
        fs.writeFileSync(FILE_PATH, '[]', 'utf-8');
        return [];
    }
    try {
        const raw = fs.readFileSync(FILE_PATH, 'utf-8');
        return JSON.parse(raw);
    } catch {
        return [];
    }
}

// Simpan data ke file photos.json lokal
function savePhotos(photos) {
    try {
        fs.writeFileSync(FILE_PATH, JSON.stringify(photos, null, 2), 'utf-8');
        return true;
    } catch {
        return false;
    }
}

// 1. Fitur Upload Foto
bot.on('photo', async (ctx) => {
    const caption = ctx.message.caption || 'Momen Kelas XII.D';
    const photos = ctx.message.photo;
    const photoId = photos[photos.length - 1].file_id;

    try {
        const telegramFileLink = await ctx.telegram.getFileLink(photoId);
        const publicUrl = `https://wsrv.nl/?url=${encodeURIComponent(telegramFileLink.href)}`;

        const currentPhotos = getPhotos();
        const newPhoto = {
            id: Date.now().toString(),
            url: publicUrl,
            caption: caption
        };

        currentPhotos.unshift(newPhoto);
        savePhotos(currentPhotos);

        ctx.reply(`✅ Foto berhasil ditambahkan ke Galeri Website!\n\nID Foto: \`${newPhoto.id}\`\nCaption: ${caption}`, { parse_mode: 'Markdown' });
    } catch (err) {
        ctx.reply('❌ Terjadi kesalahan saat memproses foto.');
    }
});

// 2. Fitur List Foto
bot.command('list', (ctx) => {
    const photos = getPhotos();
    if (photos.length === 0) return ctx.reply('Belum ada foto di galeri website.');

    let text = '📸 *Daftar Foto Galeri Website:*\n\n';
    photos.forEach((p, index) => {
        text += `${index + 1}. *ID:* \`${p.id}\`\n   Caption: ${p.caption}\n\n`;
    });
    text += 'Ketik `/hapus ID_FOTO` untuk menghapus foto.';
    ctx.reply(text, { parse_mode: 'Markdown' });
});

// 3. Fitur Hapus Foto
bot.hears(/^\/hapus (.+)/, (ctx) => {
    const targetId = ctx.match[1].trim();
    let photos = getPhotos();
    const initialCount = photos.length;

    photos = photos.filter(p => p.id !== targetId);

    if (photos.length === initialCount) {
        return ctx.reply(`❌ Foto dengan ID \`${targetId}\` tidak ditemukan.`, { parse_mode: 'Markdown' });
    }

    savePhotos(photos);
    ctx.reply(`🗑️ Foto dengan ID \`${targetId}\` berhasil dihapus dari website!`, { parse_mode: 'Markdown' });
});

bot.launch().then(() => console.log('Bot Telegram berhasil aktif (Mode Lokal)!'));

process.once('SIGINT', () => bot.stop('SIGINT'));
process.once('SIGTERM', () => bot.stop('SIGTERM'));