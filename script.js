lucide.createIcons();

// KONFIGURASI SUPABASE (Terintegrasi)
const SUPABASE_URL = 'https://mhnvkdkndwlirdmmtkfm.supabase.co';
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im1obnZrZGtuZHdsaXJkbW10a2ZtIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTE1NTI5MzksImV4cCI6MjEwNzEyODkzOX0.lEoFrTtJ5LzRV2fELS4K-29PYPzzu5bw7JDFq35SWb0';

let supabaseClient = null;
try {
    if (window.supabase) {
        supabaseClient = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
    }
} catch (e) {
    console.warn('Gagal inisialisasi Supabase:', e);
}

// NAVIGASI MOBILE
const mobileBtn = document.getElementById('mobile-menu-btn');
const mobileMenu = document.getElementById('mobile-menu');

if (mobileBtn && mobileMenu) {
    mobileBtn.addEventListener('click', () => {
        mobileMenu.classList.toggle('hidden');
    });
}

// DATA KELAS & JADWAL
const guruMap = {
    3: "Dra. Hj. Nurul Wahyunings",
    4: "Winanti, S.Pd",
    5: "Sukarni, M.Pd",
    6: "Rosid, S.Ag., M.Pd",
    16: "Diliana Susilowati, S.P., M.Si",
    18: "Wahyu Nurhakim, S.Pd",
    20: "Andi Purwanto, S.Pd",
    22: "Lely Apriliana, S.Pd",
    25: "Evelyna Ratna Wulan, S.Pd",
    36: "Riska Ayu Safitri, S.Pd",
    37: "Purwanto, S.Pd",
    44: "Alfa Rifky Jamal, S.Pd",
    50: "Diah Harpini, S.Pd",
    51: "Riska Devi Utami, S.Pd"
};

const jadwalMapel = {
    Senin: [
        { jam: "07.25 - 09.25", mapel: "MTK (Matematika)", guruKode: 25 },
        { jam: "09.25 - 11.20", mapel: "KIM (Kimia)", guruKode: 5 },
        { jam: "11.20 - 13.35", mapel: "BIN (Bahasa Indonesia)", guruKode: 3 },
        { jam: "13.35 - 14.45", mapel: "BIG (Bahasa Inggris)", guruKode: 20 }
    ],
    Selasa: [
        { jam: "07.25 - 08.45", mapel: "BSD (Bahasa & Sastra Daerah)", guruKode: 50 },
        { jam: "08.45 - 11.20", mapel: "MTKTL (Matematika Tingkat Lanjut)", guruKode: 37 },
        { jam: "11.20 - 13.00", mapel: "BIO (Biologi)", guruKode: 16 },
        { jam: "13.00 - 13.35", mapel: "BK (Bimbingan Konseling)", guruKode: 36 },
        { jam: "13.35 - 14.45", mapel: "BIN (Bahasa Indonesia)", guruKode: 3 }
    ],
    Rabu: [
        { jam: "07.25 - 08.45", mapel: "MTK (Matematika)", guruKode: 25 },
        { jam: "08.45 - 11.20", mapel: "TIK (Informatika)", guruKode: 22 },
        { jam: "11.20 - 13.35", mapel: "BIO (Biologi)", guruKode: 16 },
        { jam: "13.35 - 14.45", mapel: "KIM (Kimia)", guruKode: 5 }
    ],
    Kamis: [
        { jam: "07.25 - 09.25", mapel: "TIK (Informatika)", guruKode: 22 },
        { jam: "09.25 - 12.00", mapel: "PJOK (Penjaskes)", guruKode: 18 },
        { jam: "12.00 - 13.35", mapel: "PP (Pendidikan Pancasila)", guruKode: 4 },
        { jam: "13.35 - 14.45", mapel: "SR (Seni Rupa)", guruKode: 44 }
    ],
    Jumat: [
        { jam: "07.30 - 09.15", mapel: "SJR (Sejarah)", guruKode: 51 },
        { jam: "09.15 - 11.30", mapel: "PAI (Pendidikan Agama Islam)", guruKode: 6 },
        { jam: "11.30 - 14.10", mapel: "MTKTL (Matematika Tingkat Lanjut)", guruKode: 37 }
    ]
};

const jadwalPiket = {
    Senin: ["ELLEN", "HANIF", "NAILAH", "AMIRA", "AZZAM", "RASYAH", "AKMAL"],
    Selasa: ["ADITA", "VIPPY", "RIZKY", "HANNAN", "SYFHA", "LUTFIANA", "IZHAM"],
    Rabu: ["MARIO", "FRIYANKA", "RIDO", "ADAM", "RISHELIN", "FAAZA", "FADILLAH"],
    Kamis: ["ASTI", "NAZWA", "ALYA", "DAMARA", "SARIFATUL", "AUNNA", "NAHIRA"],
    Jumat: ["HASBY", "SAFIRA", "MUTIA", "WAHID", "RADINKA", "YUDA", "YUSUF", "JALIESVIO"]
};

const daftarSiswa = [
    { no: 1, nama: "ADAM MARVEL PRASETYO", gender: "L" },
    { no: 2, nama: "ADITA NANDA PRASTITI", gender: "P" },
    { no: 3, nama: "AKMAL SANIK", gender: "L" },
    { no: 4, nama: "AMIRA ZAHRA KANA'AH", gender: "P" },
    { no: 5, nama: "ASTI DWI FAUZIAH", gender: "P" },
    { no: 6, nama: "AUNNA FADHILA UZMA", gender: "P" },
    { no: 7, nama: "AZHAR ALYA ATHIRAH", gender: "P" },
    { no: 8, nama: "DAMARA SABIYA MEIAZKA", gender: "P" },
    { no: 9, nama: "ELLEN RAYA ANJANA BARUS", gender: "P" },
    { no: 10, nama: "FADILLAH NURHALIZAH", gender: "P" },
    { no: 11, nama: "FRIYANKA STEFANNY LUMBAN GAOL", gender: "P" },
    { no: 12, nama: "HANIF ALHAKIM RAMADHAN", gender: "L" },
    { no: 13, nama: "HASBY SHODIKIN", gender: "L" },
    { no: 14, nama: "IZHAM HAFIZD KARAMI", gender: "L" },
    { no: 15, nama: "JALIESVIO RIZKY BRILLIANTORO", gender: "L" },
    { no: 16, nama: "KHOIRUL AZZAM SYARIPUDIN", gender: "L" },
    { no: 17, nama: "LUTFIANA FAUZIAH", gender: "P" },
    { no: 18, nama: "MARIO ADI WIBOWO", gender: "L" },
    { no: 19, nama: "MUHAMMAD FAAZA FAUZAN ADZIIMA", gender: "L" },
    { no: 20, nama: "MUHAMMAD HANNAN SETYANTO", gender: "L" },
    { no: 21, nama: "MUHAMMAD RASYAH ABBAS", gender: "L" },
    { no: 22, nama: "MUHAMMAD YUSUF RIVALDI", gender: "L" },
    { no: 23, nama: "MUTIA SRI WULAN DIAN KORO", gender: "P" },
    { no: 24, nama: "NAHIRA CELLIYA HUTAMI", gender: "P" },
    { no: 25, nama: "NAILAH AGUSTIN", gender: "P" },
    { no: 26, nama: "NAZWA DWI HARIJATI", gender: "P" },
    { no: 27, nama: "RADINKA ALLESYA FORTUNA", gender: "P" },
    { no: 28, nama: "RIDOARTHA SUMARNA", gender: "L" },
    { no: 29, nama: "RISHELIN PUTRI SYAWALUNA", gender: "P" },
    { no: 30, nama: "RIZKI ABDUL MUSTAJAB", gender: "L" },
    { no: 31, nama: "SAFIRA AULIA", gender: "P" },
    { no: 32, nama: "SARIFAHTUL AULIA", gender: "P" },
    { no: 33, nama: "SYFHA NOVIANTI", gender: "P" },
    { no: 34, nama: "VIPPY SEPTAVIA RUBIANTI", gender: "P" },
    { no: 35, nama: "WAHID FAHRIANSYAH MUBARAK", gender: "L" },
    { no: 36, nama: "YUDA ANDRIAN", gender: "L" }
];

// JAM REALTIME
function updateClock() {
    const clockEl = document.getElementById('realtime-clock');
    if (!clockEl) return;
    const now = new Date();
    const days = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];
    const dayName = days[now.getDay()];
    const timeStr = now.toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
    clockEl.innerText = `${dayName}, ${timeStr} WIB`;
}
setInterval(updateClock, 1000);

// MANAJEMEN JADWAL & TAB HARI
let activeDay = 'Senin';

function initScheduleDay() {
    const days = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];
    const today = days[new Date().getDay()];
    
    // Set tab aktif berdasarkan hari di HP/perangkat
    if (['Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu', 'Minggu'].includes(today)) {
        activeDay = today;
        const badge = document.getElementById(`badge-${today}`);
        if (badge) badge.classList.remove('hidden');
    }
    switchDay(activeDay);
}

function switchDay(day) {
    activeDay = day;
    const days = ['Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu', 'Minggu'];
    days.forEach(d => {
        const btn = document.getElementById(`tab-${d}`);
        if (btn) {
            if (d === day) {
                btn.className = "px-6 py-3 rounded-xl font-semibold text-sm transition-all flex items-center gap-2 bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-lg shadow-blue-500/25";
            } else {
                btn.className = "px-6 py-3 rounded-xl font-semibold text-sm transition-all flex items-center gap-2 glass-card text-slate-300 hover:text-white";
            }
        }
    });

    const jadwalContainer = document.getElementById('jadwal-container');
    const liburContainer = document.getElementById('libur-container');
    const dayTitle = document.getElementById('current-day-title');

    // Jika Hari Sabtu atau Minggu -> Tampilkan "LIBUR BOS"
    if (day === 'Sabtu' || day === 'Minggu') {
        if (jadwalContainer) jadwalContainer.classList.add('hidden');
        if (liburContainer) liburContainer.classList.remove('hidden');
    } else {
        // Jika Hari Kerja (Senin - Jumat) -> Tampilkan Mapel dan Piket
        if (liburContainer) liburContainer.classList.add('hidden');
        if (jadwalContainer) jadwalContainer.classList.remove('hidden');
        
        if (dayTitle) dayTitle.innerText = day;
        
        const mapelContainer = document.getElementById('mapel-list');
        if (mapelContainer && jadwalMapel[day]) {
            mapelContainer.innerHTML = '';
            jadwalMapel[day].forEach(item => {
                const namaGuru = guruMap[item.guruKode] || "Guru Pengajar";
                mapelContainer.innerHTML += `
                    <div class="p-4 rounded-2xl bg-white/5 border border-white/5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 hover:bg-white/10 transition-all">
                        <div class="flex items-center gap-3">
                            <span class="w-8 h-8 rounded-lg bg-blue-500/20 text-blue-400 font-bold text-xs flex items-center justify-center shrink-0">
                                ${item.guruKode}
                            </span>
                            <div>
                                <h4 class="font-semibold text-white text-sm">${item.mapel}</h4>
                                <p class="text-xs text-slate-400">${namaGuru}</p>
                            </div>
                        </div>
                        <div class="text-xs text-slate-300 font-medium bg-slate-800/80 px-3 py-1.5 rounded-lg border border-white/5 self-start sm:self-auto">
                            ${item.jam}
                        </div>
                    </div>
                `;
            });
        }

        const piketContainer = document.getElementById('piket-list');
        if (piketContainer && jadwalPiket[day]) {
            piketContainer.innerHTML = '';
            jadwalPiket[day].forEach((nama, idx) => {
                piketContainer.innerHTML += `
                    <div class="p-3 rounded-xl bg-white/5 border border-white/5 flex items-center justify-between">
                        <span class="text-xs font-medium text-slate-300">${idx + 1}. ${nama}</span>
                        <i data-lucide="check-circle-2" class="w-4 h-4 text-emerald-400"></i>
                    </div>
                `;
            });
        }
    }
    if (window.lucide) lucide.createIcons();
}

// RENDER DAFTAR GURU & SISWA
function renderGuruList() {
    const container = document.getElementById('guru-list');
    if (!container) return;
    container.innerHTML = '';
    for (const [kode, nama] of Object.entries(guruMap)) {
        container.innerHTML += `
            <div class="p-2.5 rounded-xl bg-white/5 border border-white/5 flex items-center gap-3">
                <span class="w-7 h-7 rounded-lg bg-amber-500/20 text-amber-300 font-bold text-xs flex items-center justify-center shrink-0">${kode}</span>
                <span class="text-slate-300 font-medium truncate">${nama}</span>
            </div>
        `;
    }
}

function renderStudents(data = daftarSiswa) {
    const container = document.getElementById('student-grid');
    const countEl = document.getElementById('total-siswa-count');
    if (countEl) countEl.innerText = daftarSiswa.length;
    if (!container) return;
    container.innerHTML = '';
    data.forEach((siswa) => {
        const avatarBg = siswa.gender === 'L' ? 'from-blue-600 to-indigo-600' : 'from-pink-500 to-rose-500';
        container.innerHTML += `
            <div class="glass-card p-4 rounded-2xl border border-white/10 hover:border-blue-500/50 hover:-translate-y-1 transition-all group flex items-center gap-3">
                <div class="w-10 h-10 rounded-full bg-gradient-to-tr ${avatarBg} text-white font-bold text-xs shrink-0 flex items-center justify-center shadow-md">
                    ${siswa.no}
                </div>
                <div class="overflow-hidden">
                    <h4 class="font-semibold text-white text-xs group-hover:text-blue-400 transition-colors truncate">${siswa.nama}</h4>
                    <span class="text-[9px] px-2 py-0.5 rounded-full ${siswa.gender === 'L' ? 'bg-blue-500/20 text-blue-300' : 'bg-pink-500/20 text-pink-300'} inline-block mt-0.5 font-semibold">
                        ${siswa.gender === 'L' ? 'Laki-laki' : 'Perempuan'}
                    </span>
                </div>
            </div>
        `;
    });
}

function filterStudents() {
    const searchInput = document.getElementById('search-student');
    const genderSelect = document.getElementById('gender-filter');
    if (!searchInput || !genderSelect) return;
    const keyword = searchInput.value.toLowerCase();
    const gender = genderSelect.value;
    const filtered = daftarSiswa.filter(siswa => {
        const matchName = siswa.nama.toLowerCase().includes(keyword);
        const matchGender = gender === 'ALL' || siswa.gender === gender;
        return matchName && matchGender;
    });
    renderStudents(filtered);
}

// AMBIL DATA GALERI DARI DATABASE SUPABASE (MENDUKUNG FOTO & VIDEO)
async function renderGallery() {
    const container = document.getElementById('gallery-grid');
    if (!container) return;

    if (!supabaseClient) {
        container.innerHTML = '<p class="text-slate-500 text-sm col-span-full text-center py-8">Gagal terhubung ke Supabase SDK.</p>';
        return;
    }

    try {
        const { data: moments, error } = await supabaseClient
            .from('gallery')
            .select('*')
            .order('created_at', { ascending: false });

        if (error) throw error;

        container.innerHTML = '';
        if (!moments || moments.length === 0) {
            container.innerHTML = '<p class="text-slate-500 text-sm col-span-full text-center py-8">Belum ada foto/video momen di galeri.</p>';
            return;
        }

        moments.forEach(media => {
            // Deteksi jenis berkas berdasarkan ekstensi tautan (Foto / Video)
            const isVideo = media.url.match(/\.(mp4|webm|ogg|mov|mkv)(\?.*)?$/i);

            let mediaHTML = '';
            if (isVideo) {
                mediaHTML = `
                    <video controls class="w-full h-full object-cover">
                        <source src="${media.url}">
                        Browser Anda tidak mendukung tag video.
                    </video>
                `;
            } else {
                mediaHTML = `
                    <img src="${media.url}" alt="${media.caption}" class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500 cursor-pointer" onclick="openPreview('${media.url}', '${media.caption}', false)">
                `;
            }

            container.innerHTML += `
                <div class="glass-card rounded-2xl overflow-hidden border border-white/10 group relative hover:border-blue-500/50 transition-all">
                    <div class="aspect-video w-full overflow-hidden relative bg-slate-800 flex items-center justify-center">
                        ${mediaHTML}
                    </div>
                    <div class="p-4">
                        <p class="text-sm font-semibold text-white truncate">${media.caption}</p>
                    </div>
                </div>
            `;
        });
        if (window.lucide) lucide.createIcons();
    } catch (err) {
        console.error('Error fetching gallery:', err);
        container.innerHTML = '<p class="text-slate-500 text-sm col-span-full text-center py-8">Gagal memuat galeri dari Supabase.</p>';
    }
}

// MODAL PREVIEW FOTO/VIDEO
function openPreview(url, caption, isVideo = false) {
    const modal = document.getElementById('preview-modal');
    const content = document.getElementById('preview-content');
    const cap = document.getElementById('preview-caption');
    if (modal && content && cap) {
        if (isVideo) {
            content.innerHTML = `<video controls autoplay class="w-full max-h-[80vh] rounded-2xl shadow-2xl"><source src="${url}"></video>`;
        } else {
            content.innerHTML = `<img src="${url}" class="w-full max-h-[80vh] object-contain rounded-2xl shadow-2xl" alt="Preview">`;
        }
        cap.innerText = caption;
        modal.classList.remove('hidden');
    }
}

function closePreviewModal() {
    const modal = document.getElementById('preview-modal');
    const content = document.getElementById('preview-content');
    if (modal) modal.classList.add('hidden');
    if (content) content.innerHTML = '';
}

// INISIALISASI HALAMAN
document.addEventListener('DOMContentLoaded', () => {
    updateClock();
    initScheduleDay();
    renderGuruList();
    renderStudents();
    renderGallery();
});