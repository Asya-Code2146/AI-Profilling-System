/* ============================================
   AI Profiling System — JavaScript (DIPERBAIKI)
   File ini dipakai oleh index.html, profile.html,
   dan ai-features.html
   ============================================ */

// Tunggu DOM siap
document.addEventListener('DOMContentLoaded', function () {

    // Jalankan satu per satu, masing-masing dilindungi try-catch
    safeRun('Stars', initStars);
    safeRun('Navigation', initNavigation);
    safeRun('Form', initForm);
    safeRun('Profile', initProfile);
    safeRun('Features', initFeatures);
    safeRun('ScrollReveal', initScrollReveal);

});

/* ==========================================
   HELPER: Jalankan fungsi dengan aman
   ========================================== */
function safeRun(name, fn) {
    try {
        fn();
    } catch (err) {
        console.error('[AI System] Error di ' + name + ':', err);
    }
}

/* ==========================================
   DATA: Daftar Fitur AI yang Sering Dipakai
   (url ditambahkan agar kartu bisa diklik
    langsung menuju website AI bersangkutan)
   ========================================== */
var AI_FEATURES = [
    {
        name: 'ChatGPT',
        category: 'chat',
        image: 'https://picsum.photos/seed/chatgpt2024/400/300.jpg',
        url: 'https://chat.openai.com',
        description: 'Asisten AI percakapan yang mampu menjawab pertanyaan, menulis teks, menganalisis data, dan membantu berbagai tugas kognitif sehari-hari.',
        tags: ['Q&A', 'Penulisan', 'Analisis', 'Brainstorming']
    },
    {
        name: 'Midjourney',
        category: 'design',
        image: 'https://picsum.photos/seed/midjourney2024/400/300.jpg',
        url: 'https://www.midjourney.com',
        description: 'AI pembuat gambar dari deskripsi teks yang menghasilkan karya seni digital berkualitas tinggi dengan gaya yang unik dan konsisten.',
        tags: ['Illustrasi', 'Konsep Seni', 'Branding', 'Visual']
    },
    {
        name: 'GitHub Copilot',
        category: 'coding',
        image: 'https://picsum.photos/seed/copilot2024/400/300.jpg',
        url: 'https://github.com/features/copilot',
        description: 'Asisten coding yang memberikan saran kode cerdas langsung di editor, mendukung berbagai bahasa pemrograman populer.',
        tags: ['Autocomplete', 'Debugging', 'Refactoring', 'Snippets']
    },
    {
        name: 'ElevenLabs',
        category: 'voice',
        image: 'https://picsum.photos/seed/elevenlabs2024/400/300.jpg',
        url: 'https://elevenlabs.io',
        description: 'Platform AI voice cloning dan text-to-speech yang menghasilkan suara natural mendekati manusia dalam berbagai bahasa.',
        tags: ['TTS', 'Voice Clone', 'Dubbing', 'Narration']
    },
    {
        name: 'DALL-E 3',
        category: 'design',
        image: 'https://picsum.photos/seed/dalle3ai/400/300.jpg',
        url: 'https://openai.com/dall-e-3',
        description: 'Generator gambar AI dari OpenAI yang memahami konteks teks dengan presisi tinggi, menghasilkan visual yang akurat dan detail.',
        tags: ['Image Gen', 'Visual', 'Kreatif', 'Illustrasi']
    },
    {
        name: 'Notion AI',
        category: 'productivity',
        image: 'https://picsum.photos/seed/notionai2024/400/300.jpg',
        url: 'https://www.notion.so',
        description: 'AI terintegrasi dalam workspace Notion yang membantu menulis, merangkum, mengorganisir, dan menganalisis dokumen.',
        tags: ['Rangkuman', 'Penulisan', 'Organisasi', 'Notes']
    },
    {
        name: 'Runway ML',
        category: 'design',
        image: 'https://picsum.photos/seed/runwayml2024/400/300.jpg',
        url: 'https://runwayml.com',
        description: 'Suite AI kreatif untuk generasi dan editing video, termasuk fitur text-to-video dan AI-powered video editing tools.',
        tags: ['Video Gen', 'Editing', 'Motion', 'VFX']
    },
    {
        name: 'Grammarly',
        category: 'productivity',
        image: 'https://picsum.photos/seed/grammarly2024/400/300.jpg',
        url: 'https://www.grammarly.com',
        description: 'Asisten penulisan AI yang memeriksa tata bahasa, gaya penulisan, dan memberikan saran perbaikan secara real-time.',
        tags: ['Grammar', 'Tone', 'Clarity', 'Writing']
    },
    {
        name: 'Google Gemini',
        category: 'chat',
        image: 'https://picsum.photos/seed/geminiai2024/400/300.jpg',
        url: 'https://gemini.google.com',
        description: 'Model AI multimodal dari Google yang bisa memproses teks, gambar, audio, dan video secara bersamaan.',
        tags: ['Multimodal', 'Riset', 'Analisis', 'Visual']
    },
    {
        name: 'Cursor AI',
        category: 'coding',
        image: 'https://picsum.photos/seed/cursorai2024/400/300.jpg',
        url: 'https://cursor.sh',
        description: 'Editor kode berbasis AI yang memahami konteks seluruh codebase dan membantu menulis serta refactor kode secara cerdas.',
        tags: ['Editor', 'Refactoring', 'Debugging', 'Autocomplete']
    },
    {
        name: 'Suno AI',
        category: 'voice',
        image: 'https://picsum.photos/seed/sunoai2024/400/300.jpg',
        url: 'https://suno.ai',
        description: 'AI pembuat musik lengkap dari deskripsi teks, menghasilkan lagu dengan vokal, instrumen, dan struktur yang natural.',
        tags: ['Music Gen', 'Lirik', 'Komposisi', 'Audio']
    },
    {
        name: 'Canva AI',
        category: 'productivity',
        image: 'https://picsum.photos/seed/canvaai2024/400/300.jpg',
        url: 'https://www.canva.com',
        description: 'Fitur AI dalam Canva untuk auto-generate desain, menghapus background, memperbesar gambar, dan membuat presentasi.',
        tags: ['Auto Design', 'BG Remove', 'Presentasi', 'Template']
    }
];

/* ==========================================
   STARS: Membuat background bintang
   ========================================== */
function initStars() {
    var containers = document.querySelectorAll('.stars');
    var counts = [80, 50, 30];

    for (var ci = 0; ci < containers.length; ci++) {
        var container = containers[ci];
        if (!container) continue;
        container.innerHTML = '';
        var count = counts[ci] || 30;

        for (var j = 0; j < count; j++) {
            var star = document.createElement('span');
            star.className = 'star-dot';
            var size = ci === 2 ? 2 : (ci === 1 ? 1.5 : 1);
            star.style.width = size + 'px';
            star.style.height = size + 'px';
            star.style.left = (Math.random() * 100) + '%';
            star.style.top = (Math.random() * 100) + '%';
            star.style.setProperty('--dur', (3 + Math.random() * 5) + 's');
            star.style.setProperty('--delay', (Math.random() * 5) + 's');
            star.style.setProperty('--max-op', (0.15 + Math.random() * 0.25).toFixed(2));
            container.appendChild(star);
        }
    }
}

/* ==========================================
   NAVIGASI: Highlight link aktif
   ========================================== */
function initNavigation() {
    var links = document.querySelectorAll('.nav-link');
    var pathParts = window.location.pathname.split('/');
    var current = pathParts[pathParts.length - 1] || 'index.html';

    for (var i = 0; i < links.length; i++) {
        var href = links[i].getAttribute('href');
        if (href === current) {
            links[i].classList.add('active');
        } else {
            links[i].classList.remove('active');
        }
    }
}

/* ==========================================
   FORM: Validasi, kumpulkan data, simpan
   ========================================== */
function initForm() {
    var form = document.getElementById('aiForm');
    if (!form) return;

    // Saat reset: hapus semua error
    form.addEventListener('reset', function () {
        setTimeout(function () {
            var errorFields = form.querySelectorAll('.field-group.error');
            for (var i = 0; i < errorFields.length; i++) {
                errorFields[i].classList.remove('error');
            }
        }, 10);
    });

    // Saat submit: validasi lalu proses
    form.addEventListener('submit', function (e) {
        e.preventDefault();

        var errors = validateForm(form);
        if (errors.length > 0) {
            for (var i = 0; i < errors.length; i++) {
                showToast(errors[i], 'error');
            }
            return;
        }

        var data = getFormData(form);
        localStorage.setItem('aiProfile', JSON.stringify(data));
        showLoading();
    });
}

function validateForm(form) {
    var errors = [];

    // Validasi nama
    var nama = form.querySelector('#nama');
    var namaGroup = nama ? nama.closest('.field-group') : null;
    if (!nama || !nama.value.trim() || nama.value.trim().length < 3) {
        errors.push('Nama minimal 3 karakter');
        if (namaGroup) namaGroup.classList.add('error');
    } else {
        if (namaGroup) namaGroup.classList.remove('error');
    }

    // Validasi email
    var email = form.querySelector('#email');
    var emailGroup = email ? email.closest('.field-group') : null;
    var emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email || !email.value.trim() || !emailRegex.test(email.value)) {
        errors.push('Format email tidak valid');
        if (emailGroup) emailGroup.classList.add('error');
    } else {
        if (emailGroup) emailGroup.classList.remove('error');
    }

    // Validasi password
    var password = form.querySelector('#password');
    var passwordGroup = password ? password.closest('.field-group') : null;
    if (!password || !password.value || password.value.length < 6) {
        errors.push('Password minimal 6 karakter');
        if (passwordGroup) passwordGroup.classList.add('error');
    } else {
        if (passwordGroup) passwordGroup.classList.remove('error');
    }

    // Validasi textarea pesan
    var pesan = form.querySelector('#pesan');
    var pesanGroup = pesan ? pesan.closest('.field-group') : null;
    if (!pesan || !pesan.value.trim()) {
        errors.push('Tujuan penggunaan AI harus diisi');
        if (pesanGroup) pesanGroup.classList.add('error');
    } else {
        if (pesanGroup) pesanGroup.classList.remove('error');
    }

    return errors;
}

function getFormData(form) {
    var modeRadio = form.querySelector('input[name="mode"]:checked');
    var fiturChecked = form.querySelectorAll('input[name="fitur"]:checked');
    var fiturValues = [];
    for (var i = 0; i < fiturChecked.length; i++) {
        fiturValues.push(fiturChecked[i].value);
    }

    return {
        nama: form.querySelector('#nama').value.trim(),
        email: form.querySelector('#email').value.trim(),
        tanggal: form.querySelector('#tanggal').value,
        jadwal: form.querySelector('#jadwal').value,
        waktu: form.querySelector('#waktu').value,
        umur: form.querySelector('#umur').value ? parseInt(form.querySelector('#umur').value) : null,
        telp: form.querySelector('#telp').value.trim(),
        mode: modeRadio ? modeRadio.value : null,
        fitur: fiturValues,
        bidang: form.querySelector('#bidang').value,
        pesan: form.querySelector('#pesan').value.trim(),
        idSistem: form.querySelector('#readonly').value,
        kode: form.querySelector('input[name="kode"]').value
    };
}

/* ==========================================
   LOADING: Animasi mengetik lalu redirect
   ========================================== */
function showLoading() {
    var form = document.getElementById('aiForm');
    var loading = document.getElementById('loadingAi');
    var typingText = document.getElementById('typingText');
    var dotsText = document.getElementById('dotsText');

    if (!form || !loading || !typingText || !dotsText) return;

    form.style.display = 'none';
    loading.classList.add('active');
    dotsText.style.display = 'none';

    var fullText = 'AI sedang menganalisis data pengguna';
    typeText(typingText, fullText, 45, function () {
        dotsText.style.display = 'block';
        animateDots(dotsText);
        setTimeout(function () {
            window.location.href = 'profile.html';
        }, 2000);
    });
}

function typeText(element, text, speed, callback) {
    element.textContent = '';
    var i = 0;

    function type() {
        if (i < text.length) {
            element.textContent += text.charAt(i);
            i++;
            setTimeout(type, speed);
        } else {
            if (callback) callback();
        }
    }
    type();
}

function animateDots(element) {
    var count = 0;
    var baseText = 'Memproses';
    setInterval(function () {
        count = (count + 1) % 4;
        element.textContent = baseText + '.'.repeat(count);
    }, 400);
}

/* ==========================================
   PROFILE: Render dashboard dari data form
   ========================================== */
function initProfile() {
    var dashboard = document.getElementById('profileDashboard');
    var noData = document.getElementById('noData');
    if (!dashboard || !noData) return;

    var raw = null;
    try {
        raw = localStorage.getItem('aiProfile');
    } catch (e) {
        console.error('[AI System] Gagal akses localStorage:', e);
    }

    if (!raw) {
        noData.style.display = 'block';
        dashboard.style.display = 'none';
        return;
    }

    var data = null;
    try {
        data = JSON.parse(raw);
    } catch (e) {
        console.error('[AI System] Gagal parse data:', e);
        noData.style.display = 'block';
        dashboard.style.display = 'none';
        return;
    }

    noData.style.display = 'none';
    renderProfile(data, dashboard);
}

function renderProfile(data, container) {
    var scores = calculateScores(data);
    var analysis = generateAnalysis(data);
    var recommendations = getRecommendations(data);

    // Format tanggal
    var tanggalFormatted = '-';
    if (data.tanggal) {
        try {
            var d = new Date(data.tanggal);
            tanggalFormatted = d.toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' });
        } catch (e) { /* tetap '-' */ }
    }

    // Format jadwal
    var jadwalFormatted = '-';
    if (data.jadwal) {
        try {
            var j = new Date(data.jadwal);
            jadwalFormatted = j.toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' }) + ', ' + j.toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' });
        } catch (e) { /* tetap '-' */ }
    }

    // Label mode
    var modeLabels = { cerdas: 'Cerdas', kreatif: 'Kreatif', analitik: 'Analitik', otomatis: 'Otomatis' };
    var modeDisplay = data.mode ? (modeLabels[data.mode] || data.mode) : 'Belum dipilih';

    // Label fitur
    var fiturLabels = { chat: 'Chat AI', design: 'Design AI', coding: 'Coding AI', voice: 'Voice AI' };
    var fiturDisplay = [];
    if (data.fitur && data.fitur.length) {
        for (var fi = 0; fi < data.fitur.length; fi++) {
            fiturDisplay.push(fiturLabels[data.fitur[fi]] || data.fitur[fi]);
        }
    }

    // Score bar HTML
    var scoreBarsHTML = '';
    for (var si = 0; si < scores.length; si++) {
        var s = scores[si];
        scoreBarsHTML += '<div class="score-row">' +
            '<span class="score-label">' + s.label + '</span>' +
            '<div class="score-bar"><div class="score-fill" style="width:0%" data-width="' + s.value + '%"></div></div>' +
            '<span class="score-value">' + s.value + '%</span>' +
            '</div>';
    }

    // Fitur badges HTML
    var fiturBadgesHTML = '';
    if (fiturDisplay.length > 0) {
        for (var bi = 0; bi < fiturDisplay.length; bi++) {
            fiturBadgesHTML += '<span class="badge badge-fitur">' + fiturDisplay[bi] + '</span>';
        }
    } else {
        fiturBadgesHTML = '<span class="no-feature">Tidak ada fitur yang dipilih</span>';
    }

    // Recommendations HTML
    var recsHTML = '';
    for (var ri = 0; ri < recommendations.length; ri++) {
        var r = recommendations[ri];
        recsHTML += '<div class="recommendation-item">' +
            '<span class="rec-icon">&#9670;</span>' +
            '<div><strong>' + r.title + '</strong><p>' + r.desc + '</p></div>' +
            '</div>';
    }

    // Gabungkan semua HTML
    container.innerHTML =
        /* Hero */
        '<section class="profile-section profile-hero">' +
        '<div class="profile-avatar">' +
        '<img src="https://picsum.photos/seed/' + encodeURIComponent(data.nama || 'user') + '/200/200.jpg" alt="' + (data.nama || 'User') + '">' +
        '</div>' +
        '<div class="profile-info">' +
        '<h2>' + (data.nama || 'Pengguna') + '</h2>' +
        '<div class="profile-badges">' +
        '<span class="badge badge-mode">Mode: ' + modeDisplay + '</span>' +
        '<span class="badge badge-bidang">' + (data.bidang || '-') + '</span>' +
        '</div>' +
        '<div class="profile-meta">' +
        '<span>ID: ' + (data.idSistem || '-') + '</span>' +
        '<span>Status: Aktif</span>' +
        '</div>' +
        '</div>' +
        '</section>' +

        /* Stats */
        '<section class="profile-section profile-stats">' +
        '<div class="stat-card"><span class="stat-label">Email</span><span class="stat-value">' + (data.email || '-') + '</span></div>' +
        '<div class="stat-card"><span class="stat-label">No Telepon</span><span class="stat-value">' + (data.telp || '-') + '</span></div>' +
        '<div class="stat-card"><span class="stat-label">Tanggal Lahir</span><span class="stat-value">' + tanggalFormatted + '</span></div>' +
        '<div class="stat-card"><span class="stat-label">Umur</span><span class="stat-value">' + (data.umur ? data.umur + ' tahun' : '-') + '</span></div>' +
        '<div class="stat-card"><span class="stat-label">Jadwal Aktivitas</span><span class="stat-value">' + jadwalFormatted + '</span></div>' +
        '<div class="stat-card"><span class="stat-label">Waktu Aktif</span><span class="stat-value">' + (data.waktu || '-') + '</span></div>' +
        '</section>' +

        /* Fitur */
        '<section class="profile-section profile-card">' +
        '<h3>Fitur AI yang Dipilih</h3>' +
        '<div class="feature-badges">' + fiturBadgesHTML + '</div>' +
        '</section>' +

        /* Analisis */
        '<section class="profile-section profile-card">' +
        '<h3>Analisis AI</h3>' +
        '<p>' + analysis + '</p>' +
        '</section>' +

        /* Skor */
        '<section class="profile-section profile-card">' +
        '<h3>Skor Kompatibilitas</h3>' +
        '<div class="score-bars">' + scoreBarsHTML + '</div>' +
        '</section>' +

        /* Rekomendasi */
        '<section class="profile-section profile-card">' +
        '<h3>Rekomendasi AI</h3>' +
        '<div class="recommendation-list">' + recsHTML + '</div>' +
        '</section>';

    container.style.display = 'block';

    // Animasi muncul bertahap
    var sections = container.querySelectorAll('.profile-section');
    for (var a = 0; a < sections.length; a++) {
        (function (section, delay) {
            setTimeout(function () {
                section.classList.add('visible');
            }, delay);
        })(sections[a], 150 + a * 180);
    }

    // Animasi score bars
    var totalDelay = 150 + (sections.length - 1) * 180 + 400;
    setTimeout(function () {
        var fills = container.querySelectorAll('.score-fill');
        for (var f = 0; f < fills.length; f++) {
            fills[f].style.width = fills[f].getAttribute('data-width');
        }
    }, totalDelay);
}

/* ==========================================
   SCORE: Hitung skor berdasarkan pilihan
   ========================================== */
function calculateScores(data) {
    var chat = 35, design = 35, coding = 35, voice = 35;

    // Adjust berdasarkan mode AI
    if (data.mode === 'cerdas') { chat += 28; coding += 22; design += 5; }
    else if (data.mode === 'kreatif') { design += 28; voice += 22; chat += 5; }
    else if (data.mode === 'analitik') { coding += 28; chat += 18; design += 8; }
    else if (data.mode === 'otomatis') { chat += 12; design += 12; coding += 12; voice += 12; }

    // Adjust berdasarkan fitur yang dicentang
    var fitur = data.fitur || [];
    if (indexOfArray(fitur, 'chat') !== -1) chat += 18;
    if (indexOfArray(fitur, 'design') !== -1) design += 18;
    if (indexOfArray(fitur, 'coding') !== -1) coding += 18;
    if (indexOfArray(fitur, 'voice') !== -1) voice += 18;

    // Adjust berdasarkan bidang
    if (indexOfArray(['Machine Learning', 'Artificial Intelligence', 'Data Science'], data.bidang) !== -1) {
        coding += 8; chat += 8;
    }
    if (indexOfArray(['UI/UX', 'Grafis', 'Animasi'], data.bidang) !== -1) {
        design += 12; voice += 5;
    }

    // Adjust berdasarkan umur
    if (data.umur) {
        if (data.umur < 25) { design += 8; voice += 5; }
        else if (data.umur < 40) { coding += 8; chat += 5; }
        else { chat += 8; coding += 4; }
    }

    // Clamp ke rentang 15-97
    chat = clamp(chat, 15, 97);
    design = clamp(design, 15, 97);
    coding = clamp(coding, 15, 97);
    voice = clamp(voice, 15, 97);

    return [
        { label: 'Chat AI', value: chat },
        { label: 'Design AI', value: design },
        { label: 'Coding AI', value: coding },
        { label: 'Voice AI', value: voice }
    ];
}

/* ==========================================
   ANALISIS: Generate teks analisis
   ========================================== */
function generateAnalysis(data) {
    var modeLabels = { cerdas: 'Cerdas', kreatif: 'Kreatif', analitik: 'Analitik', otomatis: 'Otomatis' };
    var modeDisplay = data.mode ? (modeLabels[data.mode] || data.mode) : 'belum ditentukan';

    var fiturLabels = { chat: 'Chat AI', design: 'Design AI', coding: 'Coding AI', voice: 'Voice AI' };
    var fiturDisplay = [];
    var fitur = data.fitur || [];
    for (var i = 0; i < fitur.length; i++) {
        fiturDisplay.push(fiturLabels[fitur[i]] || fitur[i]);
    }
    var fiturText = fiturDisplay.length > 0 ? fiturDisplay.join(', ') : 'belum ada yang dipilih';

    var texts = [];
    texts.push('Berdasarkan profil yang dikumpulkan, pengguna dengan nama ' + (data.nama || 'tidak diketahui') + ' menunjukkan preferensi mode AI ' + modeDisplay + ' dengan fokus bidang ' + (data.bidang || '-') + '.');
    texts.push('Fitur AI yang dipilih meliputi ' + fiturText + ', yang mengindikasikan kebutuhan akan pendekatan ' + (fiturDisplay.length > 2 ? 'multidisiplin' : 'terfokus') + ' dalam pemanfaatan kecerdasan buatan.');
    texts.push('Tujuan utama penggunaan AI yang dinyatakan adalah: "' + (data.pesan || '-') + '". Hal ini sejalan dengan profil mode ' + modeDisplay + ' yang dipilih.');

    if (data.umur) {
        if (data.umur < 25) {
            texts.push('Dengan usia ' + data.umur + ' tahun, profil ini termasuk generasi digital native yang cenderung adaptif terhadap teknologi AI baru dan lebih eksploratif dalam penggunaannya.');
        } else if (data.umur < 40) {
            texts.push('Pada usia ' + data.umur + ' tahun, pengguna berada di fase produktif yang ideal untuk integrasi AI secara strategis dalam workflow profesional.');
        } else {
            texts.push('Pengguna usia ' + data.umur + ' tahun menunjukkan ketertarikan yang progresif terhadap AI, yang menandakan kesadaran digital yang tinggi.');
        }
    }

    if (data.waktu) {
        texts.push('Waktu aktif yang dipilih yaitu ' + data.waktu + ' akan digunakan untuk mengoptimalkan jadwal respons AI personal.');
    }

    return texts.join(' ');
}

/* ==========================================
   REKOMENDASI: Saran berdasarkan profil
   ========================================== */
function getRecommendations(data) {
    var recs = [];
    var fitur = data.fitur || [];

    if (data.mode === 'cerdas') {
        recs.push({ title: 'Integrasi ChatGPT atau Google Gemini', desc: 'Mode Cerdas sangat cocok dengan asisten AI percakapan untuk tugas analisis, brainstorming, dan pengambilan keputusan.' });
    }
    if (data.mode === 'kreatif') {
        recs.push({ title: 'Eksplorasi Midjourney dan DALL-E 3', desc: 'Mode Kreatif mendapat manfaat maksimal dari generator gambar AI untuk konsep visual, ilustrasi, dan desain eksperimental.' });
    }
    if (data.mode === 'analitik') {
        recs.push({ title: 'Gunakan GitHub Copilot atau Cursor AI', desc: 'Mode Analitik sangat sesuai dengan asisten coding AI yang bisa membantu analisis data, otomasi, dan pengembangan sistem.' });
    }
    if (data.mode === 'otomatis') {
        recs.push({ title: 'Setup Notion AI untuk Workflow Otomatis', desc: 'Mode Otomatis bisa dioptimalkan dengan AI produktivitas yang mengotomatiskan tugas rutin, rangkuman, dan organisasi dokumen.' });
    }

    if (indexOfArray(fitur, 'voice') !== -1) {
        recs.push({ title: 'Coba ElevenLabs atau Suno AI', desc: 'Ketertarikan pada Voice AI membuka peluang untuk voice cloning, narasi otomatis, hingga pembuatan musik berbasis AI.' });
    }
    if (indexOfArray(fitur, 'design') !== -1) {
        recs.push({ title: 'Kombinasikan Canva AI dengan Runway ML', desc: 'Untuk kebutuhan desain komprehensif, gunakan Canva AI untuk desain statis dan Runway ML untuk konten video berbasis AI.' });
    }

    if (indexOfArray(['Machine Learning', 'Artificial Intelligence', 'Data Science'], data.bidang) !== -1) {
        recs.push({ title: 'Pelajari Fundamental AI/ML', desc: 'Bidang ' + data.bidang + ' membutuhkan pemahaman konsep supervised learning, neural networks, dan data pipeline untuk penggunaan AI yang optimal.' });
    }

    if (fitur.length === 0) {
        recs.push({ title: 'Pilih Minimal Satu Fitur AI', desc: 'Untuk mendapatkan rekomendasi yang lebih personal, pilih setidaknya satu fitur AI yang ingin dieksplorasi.' });
    }

    recs.push({ title: 'Kunjungi Halaman Fitur AI', desc: 'Jelajahi berbagai fitur AI populer yang sering digunakan sehari-hari untuk menemukan tools yang paling sesuai dengan kebutuhan Anda.' });

    return recs;
}

/* ==========================================
   FEATURES: Render kartu AI di ai-features
   (kartu dibungkus <a> agar klik langsung
    ke website AI bersangkutan di tab baru)
   ========================================== */
function initFeatures() {
    var grid = document.getElementById('featuresGrid');
    if (!grid) return;

    // Bangun HTML untuk setiap kartu — dibungkus anchor
    var html = '';
    for (var i = 0; i < AI_FEATURES.length; i++) {
        var feat = AI_FEATURES[i];
        var tagsHTML = '';
        for (var t = 0; t < feat.tags.length; t++) {
            tagsHTML += '<span class="feature-tag">' + feat.tags[t] + '</span>';
        }

        // Seluruh kartu dibungkus <a> yang mengarah ke url AI
        html += '<a href="' + (feat.url || '#') + '" target="_blank" rel="noopener noreferrer" class="feature-card-link" data-category="' + feat.category + '">' +
            '<article class="feature-card">' +
            '<div class="feature-card-img-wrapper">' +
            '<img src="' + feat.image + '" alt="' + feat.name + '" class="feature-card-img" loading="lazy">' +
            '<span class="feature-card-category">' + feat.category + '</span>' +
            '<span class="feature-card-visit">&#8599; Kunjungi</span>' +
            '</div>' +
            '<div class="feature-card-body">' +
            '<h3>' + feat.name + '</h3>' +
            '<p>' + feat.description + '</p>' +
            '<div class="feature-card-use">' + tagsHTML + '</div>' +
            '</div>' +
            '</article>' +
            '</a>';
    }

    // Masukkan ke grid
    grid.innerHTML = html;

    // Pasang event filter
    var filterBtns = document.querySelectorAll('.filter-btn');
    for (var b = 0; b < filterBtns.length; b++) {
        (function (btn) {
            btn.addEventListener('click', function () {
                var filter = btn.getAttribute('data-filter');

                // Update tombol aktif
                for (var x = 0; x < filterBtns.length; x++) {
                    filterBtns[x].classList.remove('active');
                }
                btn.classList.add('active');

                // Tampilkan/sembunyikan kartu
                var cards = grid.querySelectorAll('.feature-card-link');
                for (var c = 0; c < cards.length; c++) {
                    var cat = cards[c].getAttribute('data-category');
                    if (filter === 'all' || cat === filter) {
                        cards[c].classList.remove('hidden');
                        cards[c].style.animation = 'fadeIn 0.4s ease';
                    } else {
                        cards[c].classList.add('hidden');
                    }
                }
            });
        })(filterBtns[b]);
    }
}

/* ==========================================
   SCROLL REVEAL: Animasi saat scroll
   ========================================== */
function initScrollReveal() {
    var reveals = document.querySelectorAll('.reveal');
    if (reveals.length === 0) return;

    if (typeof IntersectionObserver === 'undefined') {
        for (var i = 0; i < reveals.length; i++) {
            reveals[i].classList.add('revealed');
        }
        return;
    }

    var observer = new IntersectionObserver(function (entries) {
        for (var i = 0; i < entries.length; i++) {
            if (entries[i].isIntersecting) {
                entries[i].target.classList.add('revealed');
                observer.unobserve(entries[i].target);
            }
        }
    }, { threshold: 0.15 });

    for (var j = 0; j < reveals.length; j++) {
        reveals[j].style.transitionDelay = (j * 0.1) + 's';
        observer.observe(reveals[j]);
    }
}

/* ==========================================
   TOAST: Notifikasi popup
   ========================================== */
function showToast(message, type) {
    var container = document.getElementById('toastContainer');
    if (!container) {
        alert(message);
        return;
    }

    var toast = document.createElement('div');
    toast.className = 'toast toast-' + (type || 'success');
    toast.textContent = message;
    container.appendChild(toast);

    setTimeout(function () {
        toast.classList.add('toast-out');
        setTimeout(function () {
            if (toast.parentNode) {
                toast.parentNode.removeChild(toast);
            }
        }, 300);
    }, 3500);
}

/* ==========================================
   HELPER: indexOf untuk array (kompatibel)
   ========================================== */
function indexOfArray(arr, item) {
    if (!arr) return -1;
    for (var i = 0; i < arr.length; i++) {
        if (arr[i] === item) return i;
    }
    return -1;
}

/* ==========================================
   HELPER: Clamp nilai ke rentang min-max
   ========================================== */
function clamp(val, min, max) {
    if (val < min) return min;
    if (val > max) return max;
    return val;
}

document.getElementById("year").textContent = new Date().getFullYear();