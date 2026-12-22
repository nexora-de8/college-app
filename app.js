const CATEGORIES = ['Semua', 'Tenda', 'Carrier', 'Sleeping Bag', 'Masak'];

const HERO_SLIDES = [
    {
        badge: 'LIMITED DROP · -20%',
        title: 'Kuasai<br>Akhir Pekan',
        cta: 'Aktifkan WEEKEND20',
        code: 'WEEKEND20',
        pct: 0.2,
        image: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=900&q=85'
    },
    {
        badge: 'BUNDLE PROMO · -30%',
        title: 'Sewa Paket<br>Komplit Hemat',
        cta: 'Aktifkan PAKET30',
        code: 'PAKET30',
        pct: 0.3,
        image: 'https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?auto=format&fit=crop&w=900&q=85'
    },
    {
        badge: 'BANDUNG AREA',
        title: 'Gratis Antar<br>Dari Toko',
        cta: 'Pakai GASBANDUNG',
        code: 'GASBANDUNG',
        pct: 0.15,
        image: 'https://images.unsplash.com/photo-1523987355523-c7b5b0dd90a7?auto=format&fit=crop&w=900&q=85'
    }
];

const PRODUCTS = [
    { id: 1, name: 'Tenda Eiger Storm 2P', category: 'Tenda', price: 55000, rating: 4.9, vendor: 'Toko GasHiking', specs: ['2P', '1.8kg', '3000mm'], desc: 'Double-layer ultralight waterproof, tahan badai gunung dengan frame alloy.', image: 'https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?auto=format&fit=crop&w=900&q=85' },
    { id: 2, name: 'Carrier Osprey Atmos 65L', category: 'Carrier', price: 45000, rating: 4.9, vendor: 'Toko GasHiking', specs: ['65L', '2.1kg', 'AG-Fit'], desc: 'Sistem punggung Anti-Gravity super stabil untuk pendakian multi-hari.', image: 'https://images.unsplash.com/photo-1622260614153-03223fb72052?auto=format&fit=crop&w=900&q=85' },
    { id: 3, name: 'Sleeping Bag Ultralight', category: 'Sleeping Bag', price: 25000, rating: 4.8, vendor: 'Toko GasHiking', specs: ['-5°C', '850g', 'Down'], desc: 'Hangat maksimal di suhu ekstrem puncak, higienis & disterilkan setiap trip.', image: 'https://images.unsplash.com/photo-1510312305653-8ed496efae75?auto=format&fit=crop&w=900&q=85' },
    { id: 4, name: 'Kompor Camping Titanium', category: 'Masak', price: 20000, rating: 4.8, vendor: 'Toko GasHiking', specs: ['520g', 'Windproof'], desc: 'Kompor lipat anti-angin lengkap dengan nesting set titanium ringan.', image: 'https://images.unsplash.com/photo-1504851149312-7a075b496cc7?auto=format&fit=crop&w=900&q=85' },
    { id: 5, name: 'Headlamp Petzl Actik Core', category: 'Masak', price: 18000, rating: 4.9, vendor: 'Toko GasHiking', specs: ['600lm', 'USB-C'], desc: 'Pencahayaan jarak jauh untuk summit attack dini hari.', image: 'https://images.unsplash.com/photo-1478131143081-80f7f84ca84d?auto=format&fit=crop&w=600&q=85' },
    { id: 6, name: 'Tenda CloudUp 3P Pro', category: 'Tenda', price: 70000, rating: 4.9, vendor: 'Toko GasHiking', specs: ['3P', '2.2kg'], desc: 'Kapasitas luas dengan vestibul besar untuk menyimpan carrier.', image: 'https://images.unsplash.com/photo-1523987355523-c7b5b0dd90a7?auto=format&fit=crop&w=800&q=85' }
];

const FEATURED_PRODUCTS = PRODUCTS.slice(0, 4);

const ALBUM_PHOTOS = [
    { id: 1, title: 'Sunrise Gunung Prau', date: '12 Nov 2026', gear: 'Tenda Eiger Storm 2P', tall: true, image: 'https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?auto=format&fit=crop&w=700&q=85' },
    { id: 2, title: 'Ranca Upas Mist', date: '03 Okt 2026', gear: 'Kompor Titanium', tall: false, image: 'https://images.unsplash.com/photo-1523987355523-c7b5b0dd90a7?auto=format&fit=crop&w=700&q=85' },
    { id: 3, title: 'Papandayan Night', date: '18 Agu 2026', gear: 'Headlamp Petzl', tall: false, image: 'https://images.unsplash.com/photo-1478131143081-80f7f84ca84d?auto=format&fit=crop&w=700&q=85' },
    { id: 4, title: 'Summit Pangrango', date: '05 Jul 2026', gear: 'Sleeping Bag Ultralight', tall: true, image: 'https://images.unsplash.com/photo-1510312305653-8ed496efae75?auto=format&fit=crop&w=700&q=85' }
];

let state = {
    slide: 0,
    heroIdx: 0,
    featuredIdx: 0,
    category: 'Semua',
    favorites: new Set([1]),
    cart: [{ ...PRODUCTS[0], qty: 1, days: 2 }],
    promo: null,
    delivery: 'store',
    payment: 'QRIS Instant',
    historyTab: 'album',
    profileName: 'Raka Pratama',
    profileBio: 'Weekend hiker · Bandung, ID',
    profilePhoto: null,
    orders: [
        { id: '#GH-88412', date: '12 Nov 2026', items: 'Tenda Eiger Storm 2P (2 Hari)', total: 120000, status: 'Selesai' }
    ],
    activeVendor: 'Admin GasHiking',
    chats: {
        'Admin GasHiking': [{ from: 'vendor', text: 'Halo Raka! Semua gear di Toko GasHiking ready untuk weekend ini.', time: '09:30' }]
    },
    activeProduct: null,
    sheetQty: 1,
    sheetDays: 2
};

const formatRp = (n) => 'Rp ' + n.toLocaleString('id-ID');

function showToast(msg) {
    const t = document.getElementById('toast');
    document.getElementById('toastText').textContent = msg;
    t.classList.add('show');
    setTimeout(() => t.classList.remove('show'), 2200);
}

function copyVA() {
    const el = document.createElement('textarea');
    el.value = '880108129904221';
    document.body.appendChild(el);
    el.select();
    document.execCommand('copy');
    document.body.removeChild(el);
    showToast('Nomor VA disalin!');
}

function handleProfilePhotoUpload(event) {
    const file = event.target.files && event.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = function (e) {
        state.profilePhoto = e.target.result;
        document.getElementById('profileAvatarBox').innerHTML = `<img src="${state.profilePhoto}" class="w-full h-full object-cover" alt="Foto Profil">`;
        showToast('Foto profil berhasil diunggah!');
    };
    reader.readAsDataURL(file);
}

function handleAlbumPhotoUpload(event) {
    const file = event.target.files && event.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = function (e) {
        ALBUM_PHOTOS.unshift({
            id: Date.now(),
            title: 'Momen Baru Gas Hiking',
            date: 'Hari ini',
            gear: 'Gear Sewa Gas Hiking',
            tall: true,
            image: e.target.result
        });
        state.historyTab = 'album';
        renderHistory();
        showToast('Foto kenangan berhasil disimpan!');
    };
    reader.readAsDataURL(file);
}

function openEditProfileSheet() {
    document.getElementById('sheetBody').innerHTML = `
        <h3 class="font-display text-lg font-bold text-white mb-4">Edit Profil</h3>
        <div class="space-y-3">
            <div>
                <label class="block text-[10px] font-bold uppercase tracking-wider text-white/50 mb-1.5">Nama Lengkap</label>
                <input id="editNameInput" type="text" value="${state.profileName}" class="w-full px-4 py-3 rounded-2xl glass-card text-white text-sm focus:outline-none focus:border-volt/60">
            </div>
            <div>
                <label class="block text-[10px] font-bold uppercase tracking-wider text-white/50 mb-1.5">Bio Singkat</label>
                <input id="editBioInput" type="text" value="${state.profileBio}" class="w-full px-4 py-3 rounded-2xl glass-card text-white text-sm focus:outline-none focus:border-volt/60">
            </div>
        </div>
    `;
    document.getElementById('sheetFooter').innerHTML = `
        <button type="button" onclick="saveProfileEdit()" class="volt-btn press w-full py-3.5 rounded-2xl font-display font-bold text-sm">Simpan Perubahan</button>
    `;
    openSheet();
}

function saveProfileEdit() {
    const n = document.getElementById('editNameInput').value.trim();
    const b = document.getElementById('editBioInput').value.trim();
    if (n) {
        state.profileName = n;
        document.getElementById('profileDisplayName').textContent = n;
        document.getElementById('homeGreetingName').textContent = n;
    }
    if (b) {
        state.profileBio = b;
        document.getElementById('profileDisplayBio').textContent = b;
    }
    closeSheet();
    showToast('Perubahan profil tersimpan!');
}

let heroAutoTimer = null;
function initHeroSlider() {
    const track = document.getElementById('heroSliderTrack');
    track.style.width = `${HERO_SLIDES.length * 100}%`;
    track.innerHTML = HERO_SLIDES.map(s => `
        <div onclick="applyPromo('${s.code}', ${s.pct})" style="width:${100 / HERO_SLIDES.length}%" class="relative h-full shrink-0 cursor-pointer group">
            <img src="${s.image}" class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" alt="${s.title}">
            <div class="absolute inset-0 bg-gradient-to-r from-obsidian/95 via-obsidian/65 to-transparent"></div>
            <div class="absolute inset-0 p-5 flex flex-col justify-between">
                <span class="glass-card w-fit px-2.5 py-1 rounded-full text-[9.5px] font-bold tracking-widest text-volt border-volt/30 uppercase">${s.badge}</span>
                <div>
                    <h3 class="font-display text-[25px] font-bold text-white leading-[1.06] tracking-tight">${s.title}</h3>
                    <button type="button" class="volt-btn mt-3 px-4 py-1.5 rounded-full font-display font-bold text-[11px] flex items-center gap-1.5 w-fit">
                        ${s.cta} <i data-lucide="zap" class="w-3 h-3 fill-obsidian"></i>
                    </button>
                </div>
            </div>
        </div>
    `).join('');

    renderHeroDots();
    attachSwipe('heroSliderContainer', () => nextHero(), () => prevHero(), pauseHeroAuto, startHeroAuto);
    startHeroAuto();
    lucide.createIcons();
}
function renderHeroDots() {
    document.getElementById('heroDots').innerHTML = HERO_SLIDES.map((_, i) =>
        `<div class="slider-dot ${i === state.heroIdx ? 'active' : ''}" onclick="event.stopPropagation();goToHero(${i})"></div>`
    ).join('');
}
function goToHero(i) {
    state.heroIdx = (i + HERO_SLIDES.length) % HERO_SLIDES.length;
    document.getElementById('heroSliderTrack').style.transform = `translateX(-${state.heroIdx * (100 / HERO_SLIDES.length)}%)`;
    renderHeroDots();
}
function nextHero() { goToHero(state.heroIdx + 1); }
function prevHero() { goToHero(state.heroIdx - 1); }
function startHeroAuto() { clearInterval(heroAutoTimer); heroAutoTimer = setInterval(nextHero, 4000); }
function pauseHeroAuto() { clearInterval(heroAutoTimer); }

let featAutoTimer = null;
function initFeaturedSlider() {
    const track = document.getElementById('featuredSliderTrack');
    track.style.width = `${FEATURED_PRODUCTS.length * 100}%`;
    track.innerHTML = FEATURED_PRODUCTS.map(p => `
        <div onclick="openProductSheet(${p.id})" style="width:${100 / FEATURED_PRODUCTS.length}%" class="relative h-full shrink-0 cursor-pointer group">
            <img src="${p.image}" class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" alt="${p.name}">
            <div class="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/35 to-obsidian/10"></div>
            <div class="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between">
                <span class="glass-card px-2.5 py-1 rounded-full text-[9.5px] font-bold text-volt flex items-center gap-1.5 border-volt/30">
                    <span class="w-1.5 h-1.5 rounded-full bg-volt animate-pulse"></span> READY
                </span>
                <div class="flex gap-1.5">
                    ${p.specs.map(sp => `<span class="glass-card px-2 py-0.5 rounded-full text-[9.5px] font-semibold text-white/90">${sp}</span>`).join('')}
                </div>
            </div>
            <div class="absolute bottom-4 left-4 right-4 flex items-end justify-between">
                <div>
                    <h4 class="font-display text-xl font-bold text-white leading-tight">${p.name}</h4>
                    <p class="font-display text-lg font-bold text-volt mt-0.5">${formatRp(p.price)}<span class="text-white/55 text-[11px] font-sans font-normal">/hari</span></p>
                </div>
                <button type="button" onclick="event.stopPropagation();addItemById(${p.id},1,2)" class="press w-11 h-11 rounded-full bg-volt text-obsidian flex items-center justify-center shadow-[0_0_20px_rgba(200,255,62,0.45)] shrink-0">
                    <i data-lucide="plus" class="w-5 h-5 stroke-[2.5]"></i>
                </button>
            </div>
        </div>
    `).join('');

    renderFeaturedDots();
    attachSwipe('featuredSliderContainer', () => nextFeatured(), () => prevFeatured(), pauseFeatAuto, startFeatAuto);
    startFeatAuto();
    lucide.createIcons();
}
function renderFeaturedDots() {
    document.getElementById('featuredCounter').textContent = `${state.featuredIdx + 1}/${FEATURED_PRODUCTS.length}`;
    document.getElementById('featuredDotsBar').innerHTML = FEATURED_PRODUCTS.map((_, i) =>
        `<div class="slider-dot ${i === state.featuredIdx ? 'active' : ''}" onclick="goToFeatured(${i})"></div>`
    ).join('');
}
function goToFeatured(i) {
    state.featuredIdx = (i + FEATURED_PRODUCTS.length) % FEATURED_PRODUCTS.length;
    document.getElementById('featuredSliderTrack').style.transform = `translateX(-${state.featuredIdx * (100 / FEATURED_PRODUCTS.length)}%)`;
    renderFeaturedDots();
}
function nextFeatured() { goToFeatured(state.featuredIdx + 1); }
function prevFeatured() { goToFeatured(state.featuredIdx - 1); }
function startFeatAuto() { clearInterval(featAutoTimer); featAutoTimer = setInterval(nextFeatured, 4500); }
function pauseFeatAuto() { clearInterval(featAutoTimer); }

function attachSwipe(id, onLeft, onRight, onStart, onEnd) {
    const el = document.getElementById(id);
    if (!el) return;
    let sx = 0, drag = false;
    el.addEventListener('touchstart', e => { sx = e.touches[0].clientX; drag = true; onStart && onStart(); }, { passive: true });
    el.addEventListener('touchend', e => {
        if (!drag) return; drag = false;
        const d = e.changedTouches[0].clientX - sx;
        if (d < -36) onLeft(); else if (d > 36) onRight();
        onEnd && onEnd();
    });
    el.addEventListener('mousedown', e => { sx = e.clientX; drag = true; onStart && onStart(); });
    el.addEventListener('mouseup', e => {
        if (!drag) return; drag = false;
        const d = e.clientX - sx;
        if (d < -36) onLeft(); else if (d > 36) onRight();
        onEnd && onEnd();
    });
}

function goToSlide(idx) {
    state.slide = Math.max(0, Math.min(2, idx));
    document.getElementById('onboardingTrack').style.transform = `translateX(-${state.slide * 33.3333}%)`;
    document.querySelectorAll('.onb-dot').forEach((d, i) => d.classList.toggle('active', i === state.slide));
    document.getElementById('onbNextText').textContent = state.slide === 2 ? 'Mulai Petualangan' : 'Lanjut';
}
function nextSlide() { if (state.slide < 2) goToSlide(state.slide + 1); else navigateTo('auth'); }
attachSwipe('onboardingArea', () => goToSlide(state.slide + 1), () => goToSlide(state.slide - 1));

let payTimerInterval = null;
function startPayTimer() {
    clearInterval(payTimerInterval);
    let sec = 14 * 60 + 59;
    payTimerInterval = setInterval(() => {
        sec = Math.max(0, sec - 1);
        const m = String(Math.floor(sec / 60)).padStart(2, '0');
        const s = String(sec % 60).padStart(2, '0');
        const el = document.getElementById('payTimer');
        if (el) el.textContent = `${m}:${s}`;
    }, 1000);
}

function navigateTo(viewId) {
    document.querySelectorAll('.app-view').forEach(v => v.classList.remove('active'));
    const el = document.getElementById(`view-${viewId}`);
    if (el) el.classList.add('active');

    const navViews = ['home', 'explore', 'history', 'profile'];
    const nav = document.getElementById('bottomNav');
    if (navViews.includes(viewId)) {
        nav.classList.remove('hidden');
        document.querySelectorAll('.nav-btn').forEach(btn => {
            const active = btn.dataset.nav === viewId;
            btn.classList.toggle('text-volt', active);
            btn.classList.toggle('bg-volt/10', active);
            btn.classList.toggle('text-white/45', !active);
        });
    } else {
        nav.classList.add('hidden');
    }

    if (viewId === 'home') { renderCategories(); renderHomeGrid(); updateBadges(); }
    if (viewId === 'explore') renderExplore();
    if (viewId === 'chat-list') renderChatList();
    if (viewId === 'history') renderHistory();
    if (viewId === 'cart') renderCart();
    if (viewId === 'checkout') updateCheckoutSummary();
    if (viewId === 'pay-confirm') {
        const t = calcTotals();
        document.getElementById('payConfirmTotal').textContent = formatRp(t.total);
        document.getElementById('payConfirmMethod').textContent = `Metode: ${state.payment}`;
        startPayTimer();
    }
    lucide.createIcons();
}

let authMode = 'login';
function getInitials(name) {
    return name.split(/\s+/).filter(Boolean).map(w => w[0]).join('').toUpperCase().slice(0, 2) || 'GH';
}
function formatNameFromEmail(email) {
    const raw = (email.split('@')[0] || 'Petualang').replace(/[._-]+/g, ' ').trim();
    return raw.split(/\s+/).map(w => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase()).join(' ');
}
function syncUserProfile(name) {
    const cleanName = name.trim() || 'Petualang';
    state.profileName = cleanName;
    const greetEl = document.getElementById('homeGreetingName');
    const profNameEl = document.getElementById('profileDisplayName');
    if (greetEl) greetEl.textContent = cleanName;
    if (profNameEl) profNameEl.textContent = cleanName;
    if (!state.profilePhoto) {
        const avatarBox = document.getElementById('profileAvatarBox');
        if (avatarBox) avatarBox.textContent = getInitials(cleanName);
    }
    state.chats['Admin GasHiking'] = [
        { from: 'vendor', text: `Halo ${cleanName}! Semua gear di Toko GasHiking ready untuk weekend ini.`, time: '09:30' }
    ];
}
function switchAuthMode(mode) {
    authMode = mode;
    const seg = document.getElementById('authSegment');
    const nameWrap = document.getElementById('wrapFullName');
    const nameInput = document.getElementById('inputName');
    const sub = document.getElementById('authSubtitle');
    if (mode === 'register') {
        seg.style.transform = 'translateX(100%)';
        nameWrap.classList.remove('hidden');
        nameInput.required = true;
        document.getElementById('segRegister').classList.replace('text-white/70', 'text-obsidian');
        document.getElementById('segLogin').classList.replace('text-obsidian', 'text-white/70');
        document.getElementById('authTitle').textContent = 'Buat Akun Baru';
        if (sub) sub.textContent = 'Lengkapi data singkat untuk membuat akun Gas Hiking.';
        document.getElementById('authBtnText').textContent = 'Daftar & Masuk';
    } else {
        seg.style.transform = 'translateX(0)';
        nameWrap.classList.add('hidden');
        nameInput.required = false;
        document.getElementById('segLogin').classList.replace('text-white/70', 'text-obsidian');
        document.getElementById('segRegister').classList.replace('text-obsidian', 'text-white/70');
        document.getElementById('authTitle').textContent = 'Selamat Datang';
        if (sub) sub.textContent = 'Masukkan email dan kata sandi untuk mulai menyewa gear.';
        document.getElementById('authBtnText').textContent = 'Masuk Sekarang';
    }
}
function togglePassword() { const inp = document.getElementById('inputPassword'); inp.type = inp.type === 'password' ? 'text' : 'password'; }
function submitAuth(e) {
    e.preventDefault();
    const enteredName = (document.getElementById('inputName')?.value || '').trim();
    const enteredEmail = (document.getElementById('inputEmail')?.value || '').trim();
    const finalName = (authMode === 'register' && enteredName) ? enteredName : formatNameFromEmail(enteredEmail);
    syncUserProfile(finalName);
    showToast(`Halo, ${finalName}!`);
    setTimeout(() => navigateTo('home'), 420);
}
function quickSocialLogin(p) {
    const enteredName = (document.getElementById('inputName')?.value || '').trim();
    const enteredEmail = (document.getElementById('inputEmail')?.value || '').trim();
    const finalName = enteredName || (enteredEmail ? formatNameFromEmail(enteredEmail) : `Pengguna ${p}`);
    syncUserProfile(finalName);
    showToast(`Masuk via ${p}...`);
    setTimeout(() => navigateTo('home'), 420);
}

function renderCategories() {
    document.getElementById('categoryPills').innerHTML = CATEGORIES.map(cat => {
        const active = state.category === cat;
        return `<button type="button" onclick="state.category='${cat}';renderCategories();renderHomeGrid()" class="press shrink-0 px-4 py-2 rounded-full text-xs font-bold transition-all ${active ? 'bg-volt text-obsidian shadow-[0_0_18px_rgba(200,255,62,0.35)]' : 'glass-card text-white/70'}">${cat}</button>`;
    }).join('');
}

function renderHomeGrid() {
    const list = PRODUCTS.filter(p => state.category === 'Semua' || p.category === state.category);
    document.getElementById('catalogCount').textContent = `${list.length} gear`;
    document.getElementById('homeGrid').innerHTML = list.map(p => `
        <div onclick="openProductSheet(${p.id})" class="press relative h-48 rounded-[24px] overflow-hidden border border-white/12 cursor-pointer group">
            <img src="${p.image}" class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" alt="${p.name}">
            <div class="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/30 to-transparent"></div>
            <div class="absolute top-2.5 left-2.5 right-2.5 flex items-center justify-between">
                <span class="glass-card px-2 py-0.5 rounded-full text-[9.5px] font-bold text-white">★ ${p.rating}</span>
                <button type="button" onclick="event.stopPropagation();toggleFav(${p.id})" class="w-7 h-7 rounded-full glass-card flex items-center justify-center">
                    <i data-lucide="heart" class="w-3.5 h-3.5 ${state.favorites.has(p.id) ? 'fill-volt text-volt' : 'text-white'}"></i>
                </button>
            </div>
            <div class="absolute bottom-3 left-3 right-3 flex items-end justify-between gap-1">
                <div class="min-w-0">
                    <h4 class="font-display text-xs font-bold text-white leading-tight line-clamp-2">${p.name}</h4>
                    <p class="font-display text-xs font-bold text-volt mt-1">${formatRp(p.price)}</p>
                </div>
                <button type="button" onclick="event.stopPropagation();addItemById(${p.id},1,2)" class="press w-8 h-8 rounded-full bg-volt text-obsidian flex items-center justify-center shrink-0">
                    <i data-lucide="plus" class="w-4 h-4 stroke-[2.5]"></i>
                </button>
            </div>
        </div>
    `).join('');
    lucide.createIcons();
}

function toggleFav(id) {
    if (state.favorites.has(id)) state.favorites.delete(id);
    else state.favorites.add(id);
    renderHomeGrid();
}

function applyPromo(code, pct) {
    state.promo = { code, pct };
    showToast(`${code} aktif! Diskon ${Math.round(pct * 100)}%`);
}

function renderExplore() {
    const q = (document.getElementById('exploreSearchInput')?.value || '').toLowerCase();
    const sort = document.getElementById('exploreSortSelect')?.value || 'popular';
    const catBox = document.getElementById('exploreCategoryPills');
    if (catBox) {
        catBox.innerHTML = CATEGORIES.map(cat => {
            const active = state.category === cat;
            return `<button type="button" onclick="state.category='${cat}';renderExplore()" class="press shrink-0 px-3 py-1.5 rounded-full text-[10.5px] font-bold transition-all ${active ? 'bg-volt text-obsidian' : 'glass-card text-white/65'}">${cat}</button>`;
        }).join('');
    }
    let list = PRODUCTS.filter(p =>
        (state.category === 'Semua' || p.category === state.category) &&
        (p.name.toLowerCase().includes(q) || p.category.toLowerCase().includes(q) || p.vendor.toLowerCase().includes(q))
    );
    if (sort === 'price-asc') list = [...list].sort((a, b) => a.price - b.price);
    if (sort === 'rating') list = [...list].sort((a, b) => b.rating - a.rating);
    document.getElementById('exploreList').innerHTML = list.length ? list.map(p => `
        <div onclick="openProductSheet(${p.id})" class="press glass-card rounded-[24px] p-3 flex gap-3.5 items-center cursor-pointer">
            <img src="${p.image}" class="w-20 h-20 rounded-2xl object-cover shrink-0 border border-white/10" alt="${p.name}">
            <div class="flex-1 min-w-0">
                <div class="flex items-center justify-between gap-2">
                    <span class="text-[9.5px] font-bold uppercase tracking-wider text-volt">${p.category}</span>
                    <button type="button" onclick="event.stopPropagation();toggleFav(${p.id});renderExplore()" class="text-white/70">
                        <i data-lucide="heart" class="w-3.5 h-3.5 ${state.favorites.has(p.id) ? 'fill-volt text-volt' : ''}"></i>
                    </button>
                </div>
                <h4 class="font-display text-sm font-bold text-white truncate mt-0.5">${p.name}</h4>
                <p class="text-[11px] text-white/50">${p.vendor} · ★ ${p.rating}</p>
                <p class="font-display text-xs font-bold text-volt mt-1">${formatRp(p.price)}<span class="text-[10px] font-sans font-normal text-white/45">/hari</span></p>
            </div>
            <button type="button" onclick="event.stopPropagation();addItemById(${p.id},1,2)" class="press w-9 h-9 rounded-full bg-volt text-obsidian flex items-center justify-center shrink-0"><i data-lucide="plus" class="w-4 h-4 stroke-[2.5]"></i></button>
        </div>
    `).join('') : `<div class="text-center py-16 text-white/45 text-xs">Tidak ada gear yang cocok dengan pencarian Anda.</div>`;
    updateBadges();
    lucide.createIcons();
}

function openSheet() { document.getElementById('sheetBackdrop').classList.add('open'); document.getElementById('bottomSheet').classList.add('open'); lucide.createIcons(); }
function closeSheet() { document.getElementById('sheetBackdrop').classList.remove('open'); document.getElementById('bottomSheet').classList.remove('open'); }

function openNotifications() {
    document.getElementById('sheetBody').innerHTML = `
        <h3 class="font-display text-lg font-bold text-white mb-3">Notifikasi</h3>
        <div class="space-y-2.5 text-xs">
            <div class="p-3.5 rounded-2xl glass-card border-volt/25"><p class="font-bold text-volt">Drop Promo -20%</p><p class="text-white/60 mt-0.5">Kode WEEKEND20 siap dipakai di keranjang Anda.</p></div>
            <div class="p-3.5 rounded-2xl glass-card"><p class="font-bold text-white">Admin GasHiking</p><p class="text-white/60 mt-0.5">Tenda Eiger Storm 2P ready & sudah disterilkan di Toko GasHiking.</p></div>
        </div>
    `;
    document.getElementById('sheetFooter').innerHTML = `<button type="button" onclick="closeSheet()" class="volt-btn press w-full py-3 rounded-2xl font-display font-bold text-xs">Mengerti</button>`;
    openSheet();
}

function openProductSheet(id) {
    state.activeProduct = PRODUCTS.find(p => p.id === id);
    state.sheetQty = 1; state.sheetDays = 2;
    renderProductSheet();
    openSheet();
}
function renderProductSheet() {
    const p = state.activeProduct;
    const sub = p.price * state.sheetQty * state.sheetDays;
    document.getElementById('sheetBody').innerHTML = `
        <div class="relative h-44 w-full rounded-[26px] overflow-hidden mb-3.5 border border-white/10">
            <img src="${p.image}" class="w-full h-full object-cover" alt="${p.name}">
            <button type="button" onclick="closeSheet()" class="press absolute top-3 right-3 w-8 h-8 rounded-full glass-card flex items-center justify-center text-white"><i data-lucide="x" class="w-4 h-4"></i></button>
        </div>
        <span class="text-[10px] font-bold uppercase tracking-widest text-volt">${p.category} · ${p.specs.join(' · ')}</span>
        <h3 class="font-display text-2xl font-bold text-white mt-1">${p.name}</h3>
        <p class="text-xs text-white/60 mt-1.5 leading-relaxed">${p.desc}</p>
        <div class="flex items-center justify-between glass-card rounded-2xl p-3 my-3.5">
            <div><p class="text-[10px] text-white/45">Toko</p><p class="text-xs font-bold text-white">Toko GasHiking</p></div>
            <button type="button" onclick="closeSheet();openChatRoom('Admin GasHiking', '${p.name.replace(/'/g, "\\'")}')" class="press px-3 py-2 rounded-xl bg-white/10 text-volt text-xs font-bold flex items-center gap-1.5">
                <i data-lucide="message-circle" class="w-3.5 h-3.5"></i> Tanya Admin
            </button>
        </div>
        <div class="space-y-2">
            <div class="flex items-center justify-between glass-card p-3 rounded-2xl">
                <span class="text-xs font-semibold text-white">Durasi Sewa</span>
                <div class="flex items-center gap-3">
                    <button type="button" onclick="state.sheetDays=Math.max(1,state.sheetDays-1);renderProductSheet()" class="w-7 h-7 rounded-full glass-card text-white font-bold">-</button>
                    <span class="font-display text-xs font-bold text-volt w-12 text-center">${state.sheetDays} Hari</span>
                    <button type="button" onclick="state.sheetDays=Math.min(14,state.sheetDays+1);renderProductSheet()" class="w-7 h-7 rounded-full bg-volt text-obsidian font-bold">+</button>
                </div>
            </div>
            <div class="flex items-center justify-between glass-card p-3 rounded-2xl">
                <span class="text-xs font-semibold text-white">Jumlah Unit</span>
                <div class="flex items-center gap-3">
                    <button type="button" onclick="state.sheetQty=Math.max(1,state.sheetQty-1);renderProductSheet()" class="w-7 h-7 rounded-full glass-card text-white font-bold">-</button>
                    <span class="font-display text-xs font-bold text-volt w-12 text-center">${state.sheetQty} Unit</span>
                    <button type="button" onclick="state.sheetQty=Math.min(10,state.sheetQty+1);renderProductSheet()" class="w-7 h-7 rounded-full bg-volt text-obsidian font-bold">+</button>
                </div>
            </div>
        </div>
    `;
    document.getElementById('sheetFooter').innerHTML = `
        <button type="button" onclick="addItemById(${p.id},state.sheetQty,state.sheetDays);closeSheet()" class="volt-btn press w-full font-display font-bold py-4 rounded-2xl flex items-center justify-between px-5 text-sm">
            <span>Tambah ke Keranjang</span>
            <span>${formatRp(sub)}</span>
        </button>
    `;
    lucide.createIcons();
}

function addItemById(id, qty, days) {
    const p = PRODUCTS.find(x => x.id === id);
    const ex = state.cart.find(i => i.id === id);
    if (ex) { ex.qty += qty; ex.days = days; } else state.cart.push({ ...p, qty, days });
    updateBadges();
    showToast(`${p.name} ditambahkan`);
}
function updateBadges() {
    const c = state.cart.reduce((s, i) => s + i.qty, 0);
    ['headerCartBadge', 'exploreCartBadge'].forEach(id => {
        const b = document.getElementById(id);
        if (!b) return;
        b.classList.toggle('hidden', c === 0);
        b.textContent = c;
    });
}
function updateCheckoutSummary() {
    const t = calcTotals();
    document.getElementById('chkSubtotal').textContent = formatRp(t.subtotal);
    document.getElementById('chkDelivery').textContent = t.delivery ? formatRp(t.delivery) : 'Gratis';
    document.getElementById('chkDiscountRow').style.display = t.discount ? 'flex' : 'none';
    document.getElementById('chkDiscount').textContent = `-${formatRp(t.discount)}`;
    document.getElementById('chkTotal').textContent = formatRp(t.total);
}
function calcTotals() {
    const subtotal = state.cart.reduce((s, i) => s + i.price * i.qty * i.days, 0);
    const service = state.cart.length > 0 ? 10000 : 0;
    const delivery = (state.cart.length > 0 && state.delivery === 'courier') ? 20000 : 0;
    const discount = state.promo ? Math.round(subtotal * state.promo.pct) : 0;
    return { subtotal, service, delivery, discount, total: Math.max(0, subtotal + service + delivery - discount) };
}
function selectPromoChip(code, pct) {
    state.promo = { code, pct };
    showToast(`Promo ${code} aktif!`);
    renderCart();
}
function renderCart() {
    const count = state.cart.reduce((s, i) => s + i.qty, 0);
    document.getElementById('cartCountChip').textContent = `${count} item`;
    const body = document.getElementById('cartBody');
    if (state.cart.length === 0) {
        body.innerHTML = `<div class="text-center py-20"><p class="font-display text-base font-bold text-white">Keranjang Kosong</p><button type="button" onclick="navigateTo('home')" class="volt-btn mt-4 px-5 py-3 rounded-2xl font-display text-xs font-bold">Jelajah Gear</button></div>`;
        return;
    }
    const t = calcTotals();
    body.innerHTML = `
        <div class="space-y-3 mb-4">${state.cart.map(item => `
            <div class="glass-card rounded-[24px] p-3 flex gap-3">
                <img src="${item.image}" class="w-20 h-20 rounded-2xl object-cover shrink-0" alt="${item.name}">
                <div class="flex-1 min-w-0 flex flex-col justify-between">
                    <div class="flex justify-between items-start gap-2">
                        <div><h4 class="font-display text-xs font-bold text-white truncate">${item.name}</h4><p class="text-[11px] text-white/50">${item.days} hari × ${formatRp(item.price)}</p></div>
                        <button type="button" onclick="state.cart=state.cart.filter(x=>x.id!==${item.id});updateBadges();renderCart()" class="text-white/40 hover:text-volt"><i data-lucide="trash-2" class="w-4 h-4"></i></button>
                    </div>
                    <div class="flex items-center justify-between mt-2">
                        <span class="font-display text-xs font-bold text-volt">${formatRp(item.price * item.qty * item.days)}</span>
                        <div class="flex items-center gap-2 glass-card rounded-full p-1">
                            <button type="button" onclick="const x=state.cart.find(z=>z.id===${item.id});x.qty=Math.max(1,x.qty-1);updateBadges();renderCart()" class="w-6 h-6 rounded-full text-white text-xs font-bold">-</button>
                            <span class="text-xs font-bold w-4 text-center">${item.qty}</span>
                            <button type="button" onclick="const x=state.cart.find(z=>z.id===${item.id});x.qty++;updateBadges();renderCart()" class="w-6 h-6 rounded-full bg-volt text-obsidian text-xs font-bold">+</button>
                        </div>
                    </div>
                </div>
            </div>`).join('')}
        </div>
        <div class="mb-4">
            <p class="text-[10px] font-bold uppercase tracking-widest text-white/45 mb-2">Promo Sekali Klik</p>
            <div class="flex gap-2">
                <button type="button" onclick="selectPromoChip('RIMBA10', 0.1)" class="press px-3.5 py-2 rounded-full text-xs font-bold ${state.promo?.code==='RIMBA10' ? 'bg-volt text-obsidian' : 'glass-card text-volt'}">RIMBA10 (-10%)</button>
                <button type="button" onclick="selectPromoChip('WEEKEND20', 0.2)" class="press px-3.5 py-2 rounded-full text-xs font-bold ${state.promo?.code==='WEEKEND20' ? 'bg-volt text-obsidian' : 'glass-card text-volt'}">WEEKEND20 (-20%)</button>
            </div>
        </div>
        <div class="glass-card rounded-3xl p-4 space-y-2 text-xs mb-5">
            <div class="flex justify-between text-white/60"><span>Subtotal</span><span class="font-semibold text-white">${formatRp(t.subtotal)}</span></div>
            <div class="flex justify-between text-white/60"><span>Deposit (Refund)</span><span class="font-semibold text-white">${formatRp(t.service)}</span></div>
            ${t.discount > 0 ? `<div class="flex justify-between text-volt"><span>Diskon ${state.promo.code}</span><span class="font-bold">-${formatRp(t.discount)}</span></div>` : ''}
            <div class="h-px bg-white/10 my-1"></div>
            <div class="flex justify-between text-base font-display font-bold text-white"><span>Total</span><span class="text-volt">${formatRp(t.total - t.delivery)}</span></div>
        </div>
        <button type="button" onclick="navigateTo('checkout')" class="volt-btn press w-full font-display font-bold py-4 rounded-2xl text-sm">Lanjut ke Pembayaran</button>
    `;
    lucide.createIcons();
}
function setDelivery(type) {
    state.delivery = type;
    document.getElementById('delivStore').className = type === 'store' ? 'press p-3.5 rounded-2xl border border-volt bg-volt/10 text-left' : 'press p-3.5 rounded-2xl glass-card text-left';
    document.getElementById('delivCourier').className = type === 'courier' ? 'press p-3.5 rounded-2xl border border-volt bg-volt/10 text-left' : 'press p-3.5 rounded-2xl glass-card text-left';
    updateCheckoutSummary();
}
function setPayment(m) {
    state.payment = m;
    document.querySelectorAll('.pay-card').forEach(c => {
        const a = c.dataset.pay === m;
        c.classList.toggle('border-volt', a);
        c.querySelector('.pay-radio').innerHTML = a ? '<div class="w-2.5 h-2.5 rounded-full bg-volt"></div>' : '';
    });
}
function completePayment() {
    clearInterval(payTimerInterval);
    const t = calcTotals();
    const oid = '#GH-' + Math.floor(10000 + Math.random() * 90000);
    const names = state.cart.map(i => `${i.name} (${i.days} Hari)`).join(', ');
    state.orders.unshift({ id: oid, date: '22 Des 2026', items: names, total: t.total, status: 'Aktif' });
    document.getElementById('sucOrderId').textContent = oid;
    document.getElementById('sucPayment').textContent = state.payment;
    document.getElementById('sucTotal').textContent = formatRp(t.total);
    state.cart = []; state.promo = null; updateBadges();
    navigateTo('success');
    fireConfetti();
}
function fireConfetti() {
    const box = document.getElementById('confettiBox'); box.innerHTML = '';
    const colors = ['#C8FF3E', '#FFFFFF', '#10B981', '#A6DB2A'];
    for (let i = 0; i < 32; i++) {
        const p = document.createElement('div'); p.className = 'confetti-piece';
        p.style.left = Math.random() * 100 + '%'; p.style.top = '-10px';
        p.style.backgroundColor = colors[i % colors.length];
        p.style.animationDelay = (Math.random() * 0.4) + 's';
        box.appendChild(p);
    }
}

function openChatRoom(vendor = 'Admin GasHiking', productContext = null) {
    state.activeVendor = 'Admin GasHiking';
    if (!state.chats['Admin GasHiking']) {
        state.chats['Admin GasHiking'] = [{ from: 'vendor', text: `Halo ${state.profileName}! Ada yang bisa kami bantu di Toko GasHiking?`, time: 'Now' }];
    }
    document.getElementById('chatRoomName').textContent = 'Admin GasHiking';
    document.getElementById('chatRoomAvatar').textContent = 'GH';
    renderMessages();
    navigateTo('chat-room');
    if (productContext) {
        sendChatMsg(`Halo Admin, apakah "${productContext}" masih ready untuk disewa di Toko GasHiking?`);
    }
}
function renderChatList() {
    const msgs = state.chats['Admin GasHiking'] || [];
    const last = msgs[msgs.length - 1] || { text: 'Mulai obrolan dengan Admin GasHiking', time: 'Now' };
    document.getElementById('chatListContainer').innerHTML = `
        <div onclick="openChatRoom('Admin GasHiking')" class="press glass-card rounded-[24px] p-3.5 flex items-center gap-3 cursor-pointer">
            <div class="w-12 h-12 rounded-2xl bg-volt text-obsidian font-display font-bold text-sm flex items-center justify-center shrink-0">GH</div>
            <div class="flex-1 min-w-0">
                <div class="flex justify-between items-center"><h4 class="font-display text-xs font-bold text-white truncate">Admin GasHiking</h4><span class="text-[10px] text-white/40">${last.time}</span></div>
                <p class="text-[11.5px] text-white/55 truncate mt-0.5">${last.text}</p>
            </div>
        </div>
    `;
}
function renderMessages(isTyping = false) {
    const box = document.getElementById('chatMessages');
    const msgs = state.chats['Admin GasHiking'] || [];
    box.innerHTML = msgs.map(m => `
        <div class="flex ${m.from === 'user' ? 'justify-end' : 'justify-start'}">
            <div class="max-w-[78%] px-3.5 py-2.5 rounded-2xl text-xs leading-relaxed ${m.from === 'user' ? 'bg-volt text-obsidian font-semibold rounded-br-sm' : 'glass-card text-white rounded-bl-sm'}">
                <p>${m.text}</p>
                <p class="text-[9px] mt-1 ${m.from === 'user' ? 'text-obsidian/60 text-right' : 'text-white/40'}">${m.time}</p>
            </div>
        </div>
    `).join('') + (isTyping ? `<div class="flex justify-start"><div class="glass-card px-3.5 py-2.5 rounded-2xl rounded-bl-sm flex gap-1"><div class="typing-dot"></div><div class="typing-dot"></div><div class="typing-dot"></div></div></div>` : '');
    box.scrollTop = box.scrollHeight;
}
function handleChatSubmit(e) { e.preventDefault(); const inp = document.getElementById('chatInput'); const txt = inp.value.trim(); if (!txt) return; inp.value = ''; sendChatMsg(txt); }
function sendChatMsg(txt) {
    state.chats['Admin GasHiking'].push({ from: 'user', text: txt, time: 'Now' });
    renderMessages(true);
    setTimeout(() => {
        state.chats['Admin GasHiking'].push({ from: 'vendor', text: 'Siap Kak! Gear ready & steril di Toko GasHiking. Langsung checkout atau mampir ke toko kami di Bandung ya!', time: 'Now' });
        renderMessages(false);
    }, 850);
}

function switchHistoryTab(tab) {
    state.historyTab = tab;
    document.getElementById('tabAlbum').className = tab === 'album' ? 'w-1/2 py-2 rounded-xl text-xs font-bold bg-volt text-obsidian transition-all' : 'w-1/2 py-2 rounded-xl text-xs font-semibold text-white/60 transition-all';
    document.getElementById('tabOrders').className = tab === 'orders' ? 'w-1/2 py-2 rounded-xl text-xs font-bold bg-volt text-obsidian transition-all' : 'w-1/2 py-2 rounded-xl text-xs font-semibold text-white/60 transition-all';
    renderHistory();
}
function renderHistory() {
    const box = document.getElementById('historyContent');
    if (state.historyTab === 'album') {
        box.innerHTML = `
            <div class="flex items-center justify-between mb-3">
                <p class="text-xs font-semibold text-white/55">${ALBUM_PHOTOS.length} Momen Tersimpan</p>
                <button type="button" onclick="document.getElementById('albumPhotoInput').click()" class="press px-3 py-1.5 rounded-full bg-volt/15 text-volt text-[11px] font-bold flex items-center gap-1"><i data-lucide="plus" class="w-3.5 h-3.5"></i> Tambah Foto</button>
            </div>
            <div class="columns-2 gap-3 space-y-3">${ALBUM_PHOTOS.map(p => `
                <div onclick="openLightbox(${p.id})" class="press break-inside-avoid glass-card rounded-[24px] overflow-hidden cursor-pointer relative group">
                    <img src="${p.image}" class="${p.tall ? 'h-48' : 'h-32'} w-full object-cover" alt="${p.title}">
                    <div class="p-2.5"><h4 class="font-display text-[11px] font-bold text-white truncate">${p.title}</h4><p class="text-[9.5px] text-white/45 mt-0.5">${p.date}</p></div>
                </div>`).join('')}
            </div>
        `;
    } else {
        box.innerHTML = `<div class="space-y-3">${state.orders.map(o => `
            <div class="glass-card rounded-[24px] p-4 space-y-2">
                <div class="flex justify-between items-center"><span class="font-display text-xs font-bold text-white">${o.id}</span><span class="px-2.5 py-0.5 rounded-full bg-volt/15 text-volt text-[10px] font-bold">${o.status}</span></div>
                <p class="text-xs text-white/60">${o.items}</p>
                <div class="h-px bg-white/10"></div>
                <div class="flex justify-between items-center">
                    <span class="font-display text-xs font-bold text-volt">${formatRp(o.total)}</span>
                    <button type="button" onclick="openChatRoom('Admin GasHiking')" class="press px-3 py-1.5 rounded-full glass-card text-[10px] font-bold text-white">Chat Admin</button>
                </div>
            </div>`).join('')}</div>`;
    }
    lucide.createIcons();
}
function openLightbox(id) {
    const p = ALBUM_PHOTOS.find(x => x.id === id);
    document.getElementById('sheetBody').innerHTML = `
        <img src="${p.image}" class="w-full h-56 object-cover rounded-[24px] mb-3 border border-white/10" alt="${p.title}">
        <h3 class="font-display text-xl font-bold text-white">${p.title}</h3>
        <p class="text-xs text-white/60 mt-1">${p.date} · Menggunakan <strong class="text-volt">${p.gear}</strong></p>
    `;
    document.getElementById('sheetFooter').innerHTML = `<button type="button" onclick="closeSheet();navigateTo('home')" class="volt-btn press w-full py-3.5 rounded-2xl font-display font-bold text-xs">Sewa Gear Ini Lagi</button>`;
    openSheet();
}

window.onload = function () {
    initHeroSlider();
    initFeaturedSlider();
    lucide.createIcons();
};
