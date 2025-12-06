// --- KONFIGURASI APLIKASI (WAJIB DIUBAH!) ---
const CONFIG = {
    ADMIN_WA: '628123456789', // Ganti dengan nomor WhatsApp admin Anda (format: 62xxxxxx)
    ADMIN_EMAIL: 'admin@premiumstore.com', // Ganti dengan email admin Anda
    ADMIN_TELEGRAM: 'https://t.me/adminpremiumstore', // Ganti dengan link Telegram admin
    WA_TESTIMONI_CHANNEL: 'https://whatsapp.com/channel/0000000000', // Ganti dengan URL Channel Testimoni
    QRIS_IMAGE_URL: 'https://i.imgur.com/your-qris-image.png', // Ganti dengan URL gambar QRIS Anda
    
    // URL Gambar Tambahan (Dapat diubah)
    ABOUT_IMAGE_URL: 'https://via.placeholder.com/600x300/1E90FF/FFFFFF?text=PREMIUM+STORE+Visi', 
    SK_IMAGE_URL: 'https://via.placeholder.com/600x300/FF4500/FFFFFF?text=Syarat+Ketentuan+Resmi', 
    
    PRODUCTS: {
        'bbc': [
            { name: 'Paket BOT', desc: '1.000 BBC', price: '5.000', id: 'BBC1' },
            { name: 'Paket New User', desc: '5.000 BBC', price: '25.000', id: 'BBC2' },
            { name: 'Paket Penguber Event', desc: '10.000 BBC', price: '50.000', id: 'BBC3' },
            { name: 'Paket Anak Emak', desc: '20.000 BBC', price: '100.000', id: 'BBC4' },
            { name: 'Paket Anak Montoon', desc: '100.000 BBC', price: '500.000', id: 'BBC5' },
        ],
        'advance-server': [
            { name: 'Akun Baru', desc: 'Level 1', price: '2.000', id: 'AS1', hero: false },
            { name: 'Akun Leveling', desc: 'Level 3', price: '5.000', id: 'AS2', hero: true },
            { name: 'Akun Siap Tempur', desc: 'Level 20', price: '15.000', id: 'AS3', hero: true },
        ]
    },
    HERO_LIST: [
        { value: '', text: '--- Pilih Minimal 1 Hero ---' },
        { value: 'Balmond', text: 'Balmond' },
        { value: 'Miya', text: 'Miya' },
        { value: 'Layla', text: 'Layla' },
        { value: 'Zilong', text: 'Zilong' },
        { value: 'Eudora', text: 'Eudora' },
        { value: 'Tigreal', text: 'Tigreal' },
        { value: 'Lainnya', text: 'Lainnya (Tulis Manual)' },
    ]
};

let currentCategory = 'bbc';
let selectedProduct = null;

// --- DOM ELEMENTS ---
const productList = document.getElementById('product-list');
const categoryBtns = document.querySelectorAll('.category-btn');
const orderModal = document.getElementById('order-modal');
const qrisModal = document.getElementById('qris-modal');
const modalCloseBtns = document.querySelectorAll('.close-btn');
const qrisCloseBtn = document.querySelector('.qris-close-btn');
const orderForm = document.getElementById('order-form');
const qrisImage = document.getElementById('qris-image');
const qrisAmount = document.getElementById('qris-amount');
const confirmPaymentBtn = document.getElementById('confirm-payment-btn');
const adminWaNumberSpan = document.getElementById('admin-wa-number');

// Elemen Sidebar & Halaman
const menuToggle = document.getElementById('menu-toggle');
const sidebarMenu = document.getElementById('sidebar-menu');
const closeSidebarBtn = document.querySelector('.close-sidebar-btn');
const sidebarItems = document.querySelectorAll('.sidebar-item');
const pageSections = document.querySelectorAll('#page-content section');


// --- INITIAL SETUP ---
adminWaNumberSpan.textContent = CONFIG.ADMIN_WA;
qrisImage.src = CONFIG.QRIS_IMAGE_URL; 
document.getElementById('about-image').src = CONFIG.ABOUT_IMAGE_URL;
document.getElementById('sk-image').src = CONFIG.SK_IMAGE_URL;

// Set Link Halaman Bantuan
document.getElementById('wa-admin-link').href = `https://wa.me/${CONFIG.ADMIN_WA}`;
document.getElementById('gmail-admin-link').href = `mailto:${CONFIG.ADMIN_EMAIL}?subject=Pertanyaan%20dari%20Website%20Premium%20Store`;
document.getElementById('telegram-admin-link').href = CONFIG.ADMIN_TELEGRAM;

// Set Link Halaman Review
document.getElementById('testimoni-channel-link').href = CONFIG.WA_TESTIMONI_CHANNEL;


// --- FUNGSI NAVIGASI DAN SIDEBAR ---
menuToggle.addEventListener('click', () => {
    sidebarMenu.classList.add('open');
});

closeSidebarBtn.addEventListener('click', () => {
    sidebarMenu.classList.remove('open');
});

sidebarItems.forEach(item => {
    item.addEventListener('click', function(e) {
        e.preventDefault();
        const targetPage = this.getAttribute('data-page');
        showPage(targetPage);
        sidebarMenu.classList.remove('open');
        
        sidebarItems.forEach(i => i.classList.remove('active'));
        this.classList.add('active');
    });
});

function showPage(pageId) {
    pageSections.forEach(section => {
        section.style.display = 'none';
    });
    
    if (pageId === 'home') {
        document.getElementById('home-section').style.display = 'block';
        window.scrollTo({ top: 0, behavior: 'smooth' }); 
    } else {
        document.getElementById(`${pageId}-page`).style.display = 'block';
    }
}


// --- FUNGSI PRODUK & MODAL ---

function renderProducts(category) {
    productList.innerHTML = '';
    const products = CONFIG.PRODUCTS[category];

    products.forEach(product => {
        const card = document.createElement('div');
        card.className = 'product-card';
        card.innerHTML = `
            <h4>${product.name}</h4>
            <p>${product.desc}</p>
            <p class="price">Rp ${product.price}</p>
            <button class="buy-btn" data-id="${product.id}">Beli Sekarang</button>
        `;
        productList.appendChild(card);
    });

    document.querySelectorAll('.product-card .buy-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            const productId = this.getAttribute('data-id');
            selectedProduct = products.find(p => p.id === productId);
            if (selectedProduct) {
                openOrderModal(category, selectedProduct);
            }
        });
    });
}

categoryBtns.forEach(btn => {
    btn.addEventListener('click', function() {
        categoryBtns.forEach(b => b.classList.remove('active'));
        this.classList.add('active');
        currentCategory = this.getAttribute('data-category');
        renderProducts(currentCategory);
        document.getElementById('products').scrollIntoView({ behavior: 'smooth' });
    });
});

function openOrderModal(category, product) {
    const modalTitle = document.getElementById('modal-title');
    modalTitle.textContent = `${category === 'bbc' ? 'Topup BBC' : 'Jasa Akun'} - ${product.desc}`;
    orderForm.innerHTML = ''; 

    let formHTML = '';

    if (category === 'bbc') {
        formHTML = `
            <div class="form-group">
                <label for="userid">User ID (Angka Saja):</label>
                <input type="number" id="userid" name="userid" required placeholder="Contoh: 12345678">
            </div>
            <div class="form-group">
                <label for="serverid">Server ID (Angka Saja):</label>
                <input type="number" id="serverid" name="serverid" required placeholder="Contoh: 2004">
            </div>
            <div class="form-group">
                <label for="nickname">Nickname Mobile Legends:</label>
                <input type="text" id="nickname" name="nickname" required placeholder="Contoh: AnakMontoon">
            </div>
            <div class="form-group">
                <label for="whatsapp">Nomor Whatsapp (Aktif):</label>
                <input type="tel" id="whatsapp" name="whatsapp" required placeholder="Contoh: 62812xxxxxx">
            </div>
            <input type="hidden" name="product" value="${product.desc}">
            <button type="submit" class="buy-btn">Bayar Sekarang Melalui QRIS</button>
        `;
    } else if (category === 'advance-server') {
        let heroSelection = '';
        if (product.hero) {
            const optionsHTML = CONFIG.HERO_LIST.map(hero => 
                `<option value="${hero.value}">${hero.text}</option>`
            ).join('');

            heroSelection = `
                <div class="form-group">
                    <label for="hero-select">Pilihan Hero untuk Leveling (Min. 1):</label>
                    <select id="hero-select" name="hero-select" required>
                        ${optionsHTML}
                    </select>
                </div>
                <div class="form-group" id="hero-manual-group" style="display:none;">
                    <label for="hero-manual">Nama Hero Manual (Pisahkan dengan koma jika lebih dari 1):</label>
                    <input type="text" id="hero-manual" name="hero-manual" placeholder="Contoh: Chou, Fanny, Lancelot">
                </div>
            `;
        }

        formHTML = `
            <div class="form-group">
                <label for="nickname-acc">Nickname Akun:</label>
                <input type="text" id="nickname-acc" name="nickname-acc" required placeholder="Contoh: AkunBaruML">
            </div>
            <div class="form-group">
                <label for="gmail">Gmail:</label>
                <input type="email" id="gmail" name="gmail" required placeholder="Contoh: emailanda@gmail.com">
            </div>
            ${heroSelection}
            <div class="form-group">
                <label for="whatsapp-acc">Nomor Whatsapp (Aktif):</label>
                <input type="tel" id="whatsapp-acc" name="whatsapp-acc" required placeholder="Contoh: 62812xxxxxx">
            </div>
            <input type="hidden" name="product" value="${product.desc}">
            <button type="submit" class="buy-btn">Bayar Sekarang Melalui QRIS</button>
        `;
    }

    orderForm.innerHTML = formHTML;
    orderModal.style.display = 'block';

    if (product.hero) {
        document.getElementById('hero-select').addEventListener('change', handleHeroSelection);
    }
}

function handleHeroSelection() {
    const heroSelect = document.getElementById('hero-select');
    const heroManualGroup = document.getElementById('hero-manual-group');
    const heroManualInput = document.getElementById('hero-manual');

    if (heroSelect.value === 'Lainnya') {
        heroManualGroup.style.display = 'block';
        heroManualInput.setAttribute('required', 'required');
        heroSelect.removeAttribute('required');
    } else if (heroSelect.value !== '') {
        heroManualGroup.style.display = 'none';
        heroManualInput.removeAttribute('required');
        heroManualInput.value = '';
        heroSelect.setAttribute('required', 'required');
    } else {
        heroManualGroup.style.display = 'none';
        heroManualInput.removeAttribute('required');
        heroManualInput.value = '';
        heroSelect.setAttribute('required', 'required');
    }
}


modalCloseBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        orderModal.style.display = 'none';
    });
});
qrisCloseBtn.addEventListener('click', () => {
    qrisModal.style.display = 'none';
});

window.onclick = function(event) {
    if (event.target == orderModal || event.target == qrisModal) {
        event.target.style.display = "none";
    }
    if (event.target == sidebarMenu) {
        sidebarMenu.classList.remove('open');
    }
}

orderForm.addEventListener('submit', function(e) {
    e.preventDefault();
    orderModal.style.display = 'none';

    qrisAmount.textContent = `Rp ${selectedProduct.price.toLocaleString('id-ID')}`;

    const formData = new FormData(orderForm);
    let orderDetails = {};
    formData.forEach((value, key) => { orderDetails[key] = value; });

    qrisModal.style.display = 'block';

    confirmPaymentBtn.onclick = function() {
        redirectToWhatsApp(currentCategory, selectedProduct, orderDetails);
    };
});

function redirectToWhatsApp(category, product, orderDetails) {
    let message = '';

    if (category === 'bbc') {
        message = `Halo Admin, saya sudah melakukan pembayaran untuk Topup BBC. Berikut detail pesanan saya:\n\n` +
            `*Produk:* ${product.desc} (Rp ${product.price})\n` +
            `*User ID:* ${orderDetails.userid}\n` +
            `*Server ID:* ${orderDetails.serverid}\n` +
            `*Nickname:* ${orderDetails.nickname}\n` +
            `*Nomor WA:* ${orderDetails.whatsapp}\n\n` +
            `Mohon diproses segera. Terima kasih.`;
    } else if (category === 'advance-server') {
        let selectedHero = '';
        if (product.hero) {
            if (orderDetails['hero-select'] === 'Lainnya') {
                selectedHero = orderDetails['hero-manual'] || 'Tidak Disebutkan (Manual)';
            } else {
                selectedHero = orderDetails['hero-select'] || 'Tidak Ada Pilihan Hero';
            }
        } else {
            selectedHero = 'Tidak Ada Pilihan Hero (Level 1)';
        }

        message = `Halo Admin, saya sudah melakukan pembayaran untuk Jasa Akun Advanced Server. Berikut detail pesanan saya:\n\n` +
            `*Produk:* ${product.desc} (Rp ${product.price})\n` +
            `*Nickname Akun:* ${orderDetails['nickname-acc']}\n` +
            `*Gmail:* ${orderDetails.gmail}\n` +
            `*Hero Leveling:* ${selectedHero}\n` +
            `*Nomor WA:* ${orderDetails['whatsapp-acc']}\n\n` +
            `Mohon diproses segera. Terima kasih.`;
    }

    const waLink = `https://wa.me/${CONFIG.ADMIN_WA}?text=${encodeURIComponent(message)}`;
    window.open(waLink, '_blank');
    qrisModal.style.display = 'none';
}


// --- SLIDER LOGIC ---
let slideIndex = 0;
const sliderItems = document.querySelectorAll('.slider-item');
const sliderDotsContainer = document.querySelector('.slider-dots');

function createDots() {
    sliderItems.forEach((_, index) => {
        const dot = document.createElement('span');
        dot.className = 'dot';
        dot.addEventListener('click', () => {
            currentSlide(index);
        });
        sliderDotsContainer.appendChild(dot);
    });
}

function showSlides() {
    sliderItems.forEach(item => item.classList.remove('active'));
    document.querySelectorAll('.dot').forEach(dot => dot.classList.remove('active'));

    slideIndex++;
    if (slideIndex > sliderItems.length) { slideIndex = 1 }

    sliderItems[slideIndex - 1].classList.add('active');
    document.querySelectorAll('.dot')[slideIndex - 1].classList.add('active');

    setTimeout(showSlides, 5000); 
}

function currentSlide(n) {
    slideIndex = n;
    showSlides();
    clearTimeout(); 
}

// --- INITIALIZATION ---
document.addEventListener('DOMContentLoaded', () => {
    // Render produk default
    renderProducts(currentCategory);

    // Inisialisasi Slider
    createDots();
    showSlides();
    
    // Tampilkan halaman Beranda (default)
    showPage('home');
});