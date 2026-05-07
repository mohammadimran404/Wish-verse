// ==================== APP STATE ====================
const APP_STATE = {
    currentPage: 'landing',
    language: 'en',
    selectedTemplate: 'birthday',
    currentWishId: null,
    adminLoggedIn: false,
    photoData: null,
    upiId: '9019123302@fam',
    supportText: 'If this website made someone smile, you can support WishVerse ❤️',
    adminPassword: 'md imran X 123',
    banner: '',
};

// ==================== LOCALE DATA ====================
const locales = {
    en: {
        langTitle: 'Choose Your Language',
        langSubtitle: 'Select your preferred language',
        navCreate: 'Create Wish',
        navSupport: 'Support',
        heroSubtitle: 'Create beautiful, animated, cinematic wish pages for every special moment. Birthdays, anniversaries, proposals & more — all wrapped in magic. ✨',
        heroCta: 'Create Your Wish',
        heroTemplates: 'View Templates',
        templatesTitle: 'Beautiful Templates',
        featuresTitle: 'Why WishVerse?',
        feat1Title: 'Cinematic Intros',
        feat1Desc: 'Stunning animated openings that captivate instantly',
        feat2Title: 'Gift Box Reveal',
        feat2Desc: 'Interactive gift box opening animations',
        feat3Title: 'Multi-Language',
        feat3Desc: 'English, Hindi, Kannada & Hinglish support',
        footerSupport: 'Support WishVerse',
        backBtn: 'Back to Home',
        createTitle: 'Create Your Wish',
        templateLabel: 'Choose Template',
        titleLabel: 'Wish Title',
        messageLabel: 'Your Message',
        photoLabel: 'Upload Photo (optional)',
        photoUploadBtn: 'Tap to Upload Photo',
        musicLabel: 'Background Music URL (optional)',
        countdownLabel: 'Countdown Date (optional)',
        generateBtn: 'Generate Wish Page',
        copyLinkBtn: 'Copy',
        previewBtn: 'Preview Wish',
        savedWishesTitle: 'Your Saved Wishes',
        noWishesMsg: 'No wishes created yet. Create your first wish! ✨',
        supportTitle: 'Support WishVerse',
        supportSubtitle: 'If this website made someone smile, you can support WishVerse ❤️',
        supportAmountLabel: 'Enter Amount (₹)',
        payBtn: 'Pay Now',
        madeWith: 'Made with WishVerse ❤️',
        shareText: 'Check out this special wish I created on WishVerse! ✨',
        celebrateBtn: 'Celebrate',
        createYoursBtn: 'Create Yours',
        templateNames: {
            birthday: 'Birthday', anniversary: 'Anniversary', friendship: 'Friendship',
            love: 'Love', festival: 'Festival', apology: 'Apology', surprise: 'Surprise'
        }
    },
    hi: {
        langTitle: 'अपनी भाषा चुनें', langSubtitle: 'अपनी पसंदीदा भाषा चुनें',
        navCreate: 'विश बनाएं', navSupport: 'सपोर्ट',
        heroSubtitle: 'हर खास पल के लिए सुंदर, एनिमेटेड, सिनेमाई विश पेज बनाएं। जन्मदिन, सालगिरह, प्रपोज़ल और बहुत कुछ — सब जादू में लिपटा हुआ। ✨',
        heroCta: 'अपनी विश बनाएं', heroTemplates: 'टेम्पलेट देखें', templatesTitle: 'खूबसूरत टेम्पलेट',
        featuresTitle: 'WishVerse क्यों?', feat1Title: 'सिनेमाई इंट्रो', feat1Desc: 'शानदार एनिमेटेड ओपनिंग जो तुरंत आकर्षित करें',
        feat2Title: 'गिफ्ट बॉक्स रिवील', feat2Desc: 'इंटरैक्टिव गिफ्ट बॉक्स ओपनिंग एनिमेशन',
        feat3Title: 'बहु-भाषा', feat3Desc: 'अंग्रेजी, हिंदी, कन्नड़ और हिंग्लिश सपोर्ट',
        footerSupport: 'WishVerse को सपोर्ट करें', backBtn: 'होम पर वापस जाएं', createTitle: 'अपनी विश बनाएं',
        templateLabel: 'टेम्पलेट चुनें', titleLabel: 'विश का शीर्षक', messageLabel: 'आपका संदेश',
        photoLabel: 'फोटो अपलोड करें (वैकल्पिक)', photoUploadBtn: 'फोटो अपलोड करने के लिए टैप करें',
        musicLabel: 'बैकग्राउंड म्यूजिक URL (वैकल्पिक)', countdownLabel: 'काउंटडाउन तारीख (वैकल्पिक)',
        generateBtn: 'विश पेज बनाएं', copyLinkBtn: 'कॉपी', previewBtn: 'प्रीव्यू',
        savedWishesTitle: 'आपकी सेव की गई विश', noWishesMsg: 'अभी तक कोई विश नहीं बनाई। अपनी पहली विश बनाएं! ✨',
        supportTitle: 'WishVerse को सपोर्ट करें',
        supportSubtitle: 'अगर इस वेबसाइट ने किसी को मुस्कुराया, तो आप WishVerse को सपोर्ट कर सकते हैं ❤️',
        supportAmountLabel: 'राशि डालें (₹)', payBtn: 'अभी भुगतान करें',
        madeWith: 'WishVerse ❤️ के साथ बनाया गया', shareText: 'देखो ये खास विश जो मैंने WishVerse पर बनाई! ✨',
        celebrateBtn: 'जश्न मनाएं', createYoursBtn: 'अपनी बनाएं',
        templateNames: {
            birthday: 'जन्मदिन', anniversary: 'सालगिरह', friendship: 'दोस्ती',
            love: 'प्यार', festival: 'त्योहार', apology: 'माफ़ी', surprise: 'सरप्राइज'
        }
    },
    kn: {
        langTitle: 'ನಿಮ್ಮ ಭಾಷೆ ಆಯ್ಕೆಮಾಡಿ', langSubtitle: 'ನಿಮ್ಮ ಆದ್ಯತೆಯ ಭಾಷೆಯನ್ನು ಆಯ್ಕೆಮಾಡಿ',
        navCreate: 'ವಿಶ್ ರಚಿಸಿ', navSupport: 'ಬೆಂಬಲ',
        heroSubtitle: 'ಪ್ರತಿ ವಿಶೇಷ ಕ್ಷಣಕ್ಕೂ ಸುಂದರ, ಅನಿಮೇಟೆಡ್, ಸಿನಿಮೀಯ ವಿಶ್ ಪುಟಗಳನ್ನು ರಚಿಸಿ. ಜನ್ಮದಿನಗಳು, ವಾರ್ಷಿಕೋತ್ಸವಗಳು, ಪ್ರಪೋಸಲ್‌ಗಳು ಮತ್ತು ಇನ್ನಷ್ಟು — ಎಲ್ಲವೂ ಮ್ಯಾಜಿಕ್‌ನಲ್ಲಿ ಸುತ್ತುವರಿದಿದೆ. ✨',
        heroCta: 'ನಿಮ್ಮ ವಿಶ್ ರಚಿಸಿ', heroTemplates: 'ಟೆಂಪ್ಲೇಟ್‌ಗಳನ್ನು ವೀಕ್ಷಿಸಿ', templatesTitle: 'ಸುಂದರ ಟೆಂಪ್ಲೇಟ್‌ಗಳು',
        featuresTitle: 'WishVerse ಏಕೆ?', feat1Title: 'ಸಿನಿಮೀಯ ಇಂಟ್ರೋಗಳು', feat1Desc: 'ತಕ್ಷಣ ಆಕರ್ಷಿಸುವ ಅದ್ಭುತ ಅನಿಮೇಟೆಡ್ ಓಪನಿಂಗ್‌ಗಳು',
        feat2Title: 'ಗಿಫ್ಟ್ ಬಾಕ್ಸ್ ರಿವೀಲ್', feat2Desc: 'ಇಂಟರ್ಯಾಕ್ಟಿವ್ ಗಿಫ್ಟ್ ಬಾಕ್ಸ್ ಓಪನಿಂಗ್ ಅನಿಮೇಷನ್‌ಗಳು',
        feat3Title: 'ಬಹು-ಭಾಷೆ', feat3Desc: 'ಇಂಗ್ಲಿಷ್, ಹಿಂದಿ, ಕನ್ನಡ ಮತ್ತು ಹಿಂಗ್ಲಿಷ್ ಬೆಂಬಲ',
        footerSupport: 'WishVerse ಗೆ ಬೆಂಬಲಿಸಿ', backBtn: 'ಮುಖಪುಟಕ್ಕೆ ಹಿಂತಿರುಗಿ', createTitle: 'ನಿಮ್ಮ ವಿಶ್ ರಚಿಸಿ',
        templateLabel: 'ಟೆಂಪ್ಲೇಟ್ ಆಯ್ಕೆಮಾಡಿ', titleLabel: 'ವಿಶ್ ಶೀರ್ಷಿಕೆ', messageLabel: 'ನಿಮ್ಮ ಸಂದೇಶ',
        photoLabel: 'ಫೋಟೋ ಅಪ್‌ಲೋಡ್ (ಐಚ್ಛಿಕ)', photoUploadBtn: 'ಫೋಟೋ ಅಪ್‌ಲೋಡ್ ಮಾಡಲು ಟ್ಯಾಪ್ ಮಾಡಿ',
        musicLabel: 'ಹಿನ್ನೆಲೆ ಸಂಗೀತ URL (ಐಚ್ಛಿಕ)', countdownLabel: 'ಕೌಂಟ್‌ಡೌನ್ ದಿನಾಂಕ (ಐಚ್ಛಿಕ)',
        generateBtn: 'ವಿಶ್ ಪುಟ ರಚಿಸಿ', copyLinkBtn: 'ನಕಲಿಸಿ', previewBtn: 'ಪೂರ್ವವೀಕ್ಷಣೆ',
        savedWishesTitle: 'ನಿಮ್ಮ ಉಳಿಸಿದ ವಿಶ್‌ಗಳು', noWishesMsg: 'ಇನ್ನೂ ಯಾವುದೇ ವಿಶ್‌ಗಳನ್ನು ರಚಿಸಿಲ್ಲ. ನಿಮ್ಮ ಮೊದಲ ವಿಶ್ ರಚಿಸಿ! ✨',
        supportTitle: 'WishVerse ಗೆ ಬೆಂಬಲಿಸಿ',
        supportSubtitle: 'ಈ ವೆಬ್‌ಸೈಟ್ ಯಾರನ್ನಾದರೂ ನಗಿಸಿದರೆ, ನೀವು WishVerse ಗೆ ಬೆಂಬಲಿಸಬಹುದು ❤️',
        supportAmountLabel: 'ಮೊತ್ತ ನಮೂದಿಸಿ (₹)', payBtn: 'ಈಗ ಪಾವತಿಸಿ',
        madeWith: 'WishVerse ❤️ ಜೊತೆಗೆ ತಯಾರಿಸಲಾಗಿದೆ', shareText: 'ನಾನು WishVerse ನಲ್ಲಿ ರಚಿಸಿದ ಈ ವಿಶೇಷ ವಿಶ್ ನೋಡಿ! ✨',
        celebrateBtn: 'ಆಚರಿಸಿ', createYoursBtn: 'ನಿಮ್ಮದು ರಚಿಸಿ',
        templateNames: {
            birthday: 'ಜನ್ಮದಿನ', anniversary: 'ವಾರ್ಷಿಕೋತ್ಸವ', friendship: 'ಸ್ನೇಹ',
            love: 'ಪ್ರೀತಿ', festival: 'ಹಬ್ಬ', apology: 'ಕ್ಷಮೆ', surprise: 'ಸರ್ಪ್ರೈಸ್'
        }
    },
    hg: {
        langTitle: 'Apni Bhasha Chuno', langSubtitle: 'Apni pasandida bhasha chuno',
        navCreate: 'Wish Banao', navSupport: 'Support Karo',
        heroSubtitle: 'Har khaas pal ke liye khoobsurat, animated, cinematic wish pages banao. Birthdays, anniversaries, proposals & more — sab magic mein wrapped. ✨',
        heroCta: 'Apni Wish Banao', heroTemplates: 'Templates Dekho', templatesTitle: 'Khoobsurat Templates',
        featuresTitle: 'WishVerse Kyun?', feat1Title: 'Cinematic Intros', feat1Desc: 'Shaandaar animated openings jo turant attract karein',
        feat2Title: 'Gift Box Reveal', feat2Desc: 'Interactive gift box opening animations',
        feat3Title: 'Multi-Language', feat3Desc: 'English, Hindi, Kannada & Hinglish support',
        footerSupport: 'WishVerse Ko Support Karo', backBtn: 'Home Par Wapas Jao', createTitle: 'Apni Wish Banao',
        templateLabel: 'Template Chuno', titleLabel: 'Wish Ka Title', messageLabel: 'Apna Message Likho',
        photoLabel: 'Photo Upload Karo (optional)', photoUploadBtn: 'Photo Upload Karne Ke Liye Tap Karo',
        musicLabel: 'Background Music URL (optional)', countdownLabel: 'Countdown Date (optional)',
        generateBtn: 'Wish Page Banao', copyLinkBtn: 'Copy Karo', previewBtn: 'Preview Dekho',
        savedWishesTitle: 'Tumhari Saved Wishes', noWishesMsg: 'Abhi tak koi wish nahi banayi. Apni pehli wish banao! ✨',
        supportTitle: 'WishVerse Ko Support Karo',
        supportSubtitle: 'Agar is website ne kisi ko muskuraya, toh aap WishVerse ko support kar sakte ho ❤️',
        supportAmountLabel: 'Amount Daalo (₹)', payBtn: 'Abhi Pay Karo',
        madeWith: 'WishVerse ❤️ Ke Saath Banaya Gaya', shareText: 'Dekho yeh special wish jo maine WishVerse par banayi! ✨',
        celebrateBtn: 'Celebrate Karo', createYoursBtn: 'Apni Banao',
        templateNames: {
            birthday: 'Birthday', anniversary: 'Anniversary', friendship: 'Dosti',
            love: 'Pyaar', festival: 'Tyohaar', apology: 'Maafi', surprise: 'Surprise'
        }
    }
};

// ==================== TEMPLATES DATA ====================
const TEMPLATES = {
    birthday: {
        id: 'birthday', icon: '🎂',
        gradient: 'from-pink-500 via-purple-500 to-orange-400',
        bgGradient: 'from-pink-900/40 via-purple-900/40 to-orange-900/30',
        accentColor: '#ec4899', emoji: '🎂🎉🎁', bgColor: 'pink'
    },
    anniversary: {
        id: 'anniversary', icon: '💑',
        gradient: 'from-rose-400 via-red-500 to-pink-500',
        bgGradient: 'from-rose-900/40 via-red-900/40 to-pink-900/30',
        accentColor: '#f43f5e', emoji: '💑💍❤️', bgColor: 'rose'
    },
    friendship: {
        id: 'friendship', icon: '🤝',
        gradient: 'from-yellow-400 via-orange-500 to-amber-500',
        bgGradient: 'from-yellow-900/40 via-orange-900/40 to-amber-900/30',
        accentColor: '#f59e0b', emoji: '🤝🌟💛', bgColor: 'yellow'
    },
    love: {
        id: 'love', icon: '❤️',
        gradient: 'from-red-500 via-pink-500 to-rose-500',
        bgGradient: 'from-red-900/40 via-pink-900/40 to-rose-900/30',
        accentColor: '#ef4444', emoji: '❤️💕💗', bgColor: 'red'
    },
    festival: {
        id: 'festival', icon: '🎪',
        gradient: 'from-orange-400 via-yellow-500 to-green-400',
        bgGradient: 'from-orange-900/40 via-yellow-900/40 to-green-900/30',
        accentColor: '#f97316', emoji: '🎪🎆✨', bgColor: 'orange'
    },
    apology: {
        id: 'apology', icon: '🙏',
        gradient: 'from-blue-400 via-indigo-500 to-violet-500',
        bgGradient: 'from-blue-900/40 via-indigo-900/40 to-violet-900/30',
        accentColor: '#6366f1', emoji: '🙏💙🌷', bgColor: 'blue'
    },
    surprise: {
        id: 'surprise', icon: '🎁',
        gradient: 'from-cyan-400 via-purple-500 to-fuchsia-500',
        bgGradient: 'from-cyan-900/40 via-purple-900/40 to-fuchsia-900/30',
        accentColor: '#06b6d4', emoji: '🎁🎊💫', bgColor: 'cyan'
    }
};

// ==================== HELPER: TRANSLATION ====================
function t(key) {
    const lang = locales[APP_STATE.language] || locales['en'];
    return key.split('.').reduce((obj, k) => obj?.[k], lang) || locales['en'][key.split('.').pop()] || key;
}

function tTemplate(name) {
    const lang = locales[APP_STATE.language] || locales['en'];
    return lang.templateNames?.[name] || locales['en'].templateNames[name] || name;
}

// ==================== HELPER: LOCAL STORAGE ====================
function saveToStorage(key, value) {
    try { localStorage.setItem('wishverse_' + key, JSON.stringify(value)); } catch (e) {}
}

function getFromStorage(key, defaultValue = null) {
    try { const v = localStorage.getItem('wishverse_' + key); return v ? JSON.parse(v) : defaultValue; } catch (e) { return defaultValue; }
}

function saveWish(wishData) {
    const wishes = getFromStorage('wishes', []);
    wishData.id = 'wish_' + Date.now();
    wishData.createdAt = new Date().toISOString();
    wishes.unshift(wishData);
    if (wishes.length > 50) wishes.length = 50;
    saveToStorage('wishes', wishes);
    return wishData;
}

function getWishes() { return getFromStorage('wishes', []); }
function getWishById(id) { return getWishes().find(w => w.id === id) || null; }

// ==================== PARTICLES ====================
function createParticles(count = 35) {
    const container = document.getElementById('particles-bg');
    if (!container) return;
    container.innerHTML = '';
    const colors = ['#ec4899', '#a855f7', '#6366f1', '#06b6d4', '#f59e0b', '#ef4444', '#10b981'];
    for (let i = 0; i < count; i++) {
        const particle = document.createElement('div');
        particle.className = 'floating-particle';
        const size = Math.random() * 6 + 2;
        particle.style.cssText = `
            width:${size}px; height:${size}px;
            background:${colors[Math.floor(Math.random()*colors.length)]};
            left:${Math.random()*100}%; top:${Math.random()*100}%;
            --duration:${Math.random()*8+6}s;
            --delay:${Math.random()*5}s;
            opacity:${Math.random()*0.5+0.1};
            filter:blur(${Math.random()*2}px);
        `;
        container.appendChild(particle);
    }
}

// ==================== CONFETTI ====================
function triggerConfetti(count = 60) {
    const container = document.getElementById('confetti-container');
    if (!container) return;
    const colors = ['#ec4899','#a855f7','#f59e0b','#06b6d4','#ef4444','#10b981','#f97316','#6366f1'];
    for (let i = 0; i < count; i++) {
        const piece = document.createElement('div');
        piece.className = 'confetti-piece';
        piece.style.cssText = `
            left:${Math.random()*100}%;
            width:${Math.random()*12+4}px; height:${Math.random()*12+4}px;
            background:${colors[Math.floor(Math.random()*colors.length)]};
            --fall-duration:${Math.random()*2+2.5}s;
            --fall-delay:${Math.random()*1.5}s;
            --rotation:${Math.random()*720-360}deg;
            border-radius:${Math.random()>0.5?'50%':'2px'};
        `;
        container.appendChild(piece);
        setTimeout(() => piece.remove(), 4000);
    }
}

// ==================== NAVIGATION ====================
function navigateTo(page) {
    document.querySelectorAll('.page-section').forEach(s => s.classList.add('hidden'));
    const pageEl = document.getElementById('page-' + page);
    if (pageEl) pageEl.classList.remove('hidden');
    APP_STATE.currentPage = page;
    window.scrollTo({ top: 0, behavior: 'smooth' });
    
    if (page === 'create') renderCreatePage();
    if (page === 'landing') renderTemplateGrid();
    if (page === 'wish' && APP_STATE.currentWishId) renderWishPage(APP_STATE.currentWishId);
    if (page === 'admin') renderAdminPage();
    
    window.history.pushState({}, '', page === 'landing' ? '/' : '/' + (page === 'admin' ? 'admin-secret' : page));
}

function scrollToTemplates() {
    document.getElementById('templates-section')?.scrollIntoView({ behavior: 'smooth' });
}

// ==================== LANGUAGE ====================
function setLanguage(lang) {
    if (!locales[lang]) return;
    APP_STATE.language = lang;
    saveToStorage('language', lang);
    closeLanguagePopup();
    updateAllTexts();
    renderTemplateGrid();
    if (APP_STATE.currentPage === 'create') renderCreatePage();
}

function showLanguagePopup() { document.getElementById('language-popup')?.classList.remove('hidden'); }
function closeLanguagePopup() { 
    document.getElementById('language-popup')?.classList.add('hidden'); 
    saveToStorage('languagePopupShown', true);
}

function updateAllTexts() {
    const ids = [
        'hero-subtitle','hero-cta','hero-templates','templates-title','features-title',
        'feat1-title','feat1-desc','feat2-title','feat2-desc','feat3-title','feat3-desc',
        'footer-support','create-title','generate-btn','saved-wishes-title','no-wishes-msg',
        'support-title','support-subtitle','support-amount-label','pay-btn'
    ];
    ids.forEach(id => { const el = document.getElementById(id); if (el) el.textContent = t(id); });
    document.getElementById('nav-create')?.setAttribute('title', t('navCreate'));
    document.getElementById('nav-support')?.setAttribute('title', t('navSupport'));
}

// ==================== SUPPORT POPUP ====================
function openSupportPopup() {
    document.getElementById('support-popup')?.classList.remove('hidden');
    document.getElementById('thank-you-msg')?.classList.add('hidden');
    document.getElementById('qr-placeholder')?.classList.remove('hidden');
    document.getElementById('support-amount') && (document.getElementById('support-amount').value = '99');
    updateAllTexts();
}

function closeSupportPopup() { document.getElementById('support-popup')?.classList.add('hidden'); }

function generateSupportQR() {
    const amount = document.getElementById('support-amount')?.value || '99';
    const upiLink = `upi://pay?pa=${APP_STATE.upiId}&pn=WishVerse&am=${amount}&cu=INR`;
    const qrUrl = `https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(upiLink)}&bgcolor=ffffff&color=000000`;
    const qrContainer = document.getElementById('qr-container');
    if (qrContainer) {
        qrContainer.innerHTML = `<img src="${qrUrl}" alt="QR Code" class="mx-auto rounded-xl w-48 h-48" onload="document.getElementById('qr-placeholder').style.display='none'">`;
    }
    setTimeout(() => {
        document.getElementById('thank-you-msg')?.classList.remove('hidden');
        triggerConfetti(40);
    }, 2000);
}

// ==================== PHOTO UPLOAD ====================
function handlePhotoUpload(event) {
    const file = event.target.files[0];
    if (!file) return;
    if (file.size > 5 * 1024 * 1024) { alert('Photo too large. Max 5MB allowed.'); return; }
    const reader = new FileReader();
    reader.onload = function(e) {
        APP_STATE.photoData = e.target.result;
        const preview = document.getElementById('photo-preview');
        const removeBtn = document.getElementById('photo-remove-btn');
        if (preview) { preview.src = e.target.result; preview.classList.remove('hidden'); }
        if (removeBtn) removeBtn.classList.remove('hidden');
    };
    reader.readAsDataURL(file);
}

function removePhoto() {
    APP_STATE.photoData = null;
    document.getElementById('photo-preview')?.classList.add('hidden');
    document.getElementById('photo-remove-btn')?.classList.add('hidden');
    document.getElementById('photo-upload').value = '';
}

// ==================== CREATE PAGE ====================
function renderCreatePage() {
    const selector = document.getElementById('template-selector');
    if (selector) {
        selector.innerHTML = Object.values(TEMPLATES).map(tmpl => `
            <div class="glass-card p-3 text-center cursor-pointer transition-all ${APP_STATE.selectedTemplate===tmpl.id?'ring-2 ring-pink-400 scale-105':''}"
                 onclick="selectTemplate('${tmpl.id}')">
                <div class="text-3xl mb-1">${tmpl.icon}</div>
                <div class="text-xs font-medium">${tTemplate(tmpl.id)}</div>
            </div>
        `).join('');
    }
    renderSavedWishes();
    updateAllTexts();
}

function selectTemplate(id) { APP_STATE.selectedTemplate = id; renderCreatePage(); }

function renderSavedWishes() {
    const wishes = getWishes();
    const list = document.getElementById('saved-wishes-list');
    const noMsg = document.getElementById('no-wishes-msg');
    if (!list || !noMsg) return;
    
    if (wishes.length === 0) {
        list.innerHTML = '';
        noMsg.classList.remove('hidden');
        return;
    }
    noMsg.classList.add('hidden');
    list.innerHTML = wishes.map(w => {
        const tmpl = TEMPLATES[w.template] || TEMPLATES['birthday'];
        return `
        <div class="glass-card p-4 flex items-center gap-4 cursor-pointer hover:bg-white/8 transition-all" onclick="viewWishById('${w.id}')">
            <div class="text-3xl">${tmpl.icon}</div>
            <div class="flex-1 min-w-0">
                <div class="font-semibold truncate">${escapeHtml(w.title||'Untitled Wish')}</div>
                <div class="text-xs text-gray-400">${tTemplate(w.template)}</div>
            </div>
            <button onclick="event.stopPropagation();deleteWish('${w.id}')" class="text-red-400 hover:text-red-300 text-xl">🗑️</button>
        </div>`;
    }).join('');
}
function escapeHtml(str) { const div = document.createElement('div'); div.textContent = str || ''; return div.innerHTML; }
function deleteWish(id) { saveToStorage('wishes', getWishes().filter(w => w.id !== id)); renderSavedWishes(); }
function viewWishById(id) { APP_STATE.currentWishId = id; navigateTo('wish'); renderWishPage(id); }

function generateWish() {
    const title = document.getElementById('wish-title')?.value?.trim();
    const message = document.getElementById('wish-message')?.value?.trim();
    if (!title && !message) { alert('Please enter a title or message!'); return; }
    
    const wishData = {
        title: title || 'A Special Wish',
        message: message || '',
        template: APP_STATE.selectedTemplate,
        musicUrl: document.getElementById('music-url')?.value?.trim() || '',
        countdownDate: document.getElementById('countdown-date')?.value || '',
        photoData: APP_STATE.photoData || null,
    };
    
    const saved = saveWish(wishData);
    APP_STATE.currentWishId = saved.id;
    
    const link = window.location.origin + window.location.pathname + '#/wish/' + saved.id;
    const linkInput = document.getElementById('generated-link');
    if (linkInput) linkInput.value = link;
    document.getElementById('generated-link-section')?.classList.remove('hidden');
    document.getElementById('generated-link-section')?.scrollIntoView({ behavior: 'smooth' });
    
    triggerConfetti(50);
    renderSavedWishes();
    removePhoto();
    ['wish-title','wish-message','music-url','countdown-date'].forEach(id => {
        const el = document.getElementById(id); if (el) el.value = '';
    });
}

function copyWishLink() {
    const input = document.getElementById('generated-link');
    if (!input) return;
    input.select(); document.execCommand('copy');
    const btn = document.getElementById('copy-link-btn');
    if (btn) { const orig = btn.textContent; btn.textContent = '✅ Copied!'; setTimeout(() => btn.textContent = orig, 2000); }
}

function previewWish() { if (APP_STATE.currentWishId) { navigateTo('wish'); renderWishPage(APP_STATE.currentWishId); } }
function shareWish(platform) {
    const link = document.getElementById('generated-link')?.value || '';
    if (platform === 'whatsapp') window.open(`https://wa.me/?text=${encodeURIComponent(t('shareText')+' '+link)}`, '_blank');
    else { navigator.clipboard.writeText(link); alert('Link copied! 🔗'); }
}

// ==================== WISH VIEW PAGE ====================
function renderWishPage(id) {
    const wish = getWishById(id);
    const container = document.getElementById('wish-content');
    if (!container) return;
    
    if (!wish) {
        container.innerHTML = `<div class="flex items-center justify-center min-h-screen"><div class="text-center glass-card p-10"><p class="text-2xl mb-4">😢</p><p>Wish not found</p><button onclick="navigateTo('landing')" class="neon-btn mt-4">Go Home</button></div></div>`;
        return;
    }
    
    const tmpl = TEMPLATES[wish.template] || TEMPLATES['birthday'];
    const hasCountdown = wish.countdownDate && new Date(wish.countdownDate) > new Date();
    
    container.innerHTML = `
    <div class="min-h-screen bg-gradient-to-br ${tmpl.bgGradient} flex flex-col items-center justify-center px-4 py-12 relative overflow-hidden">
        <div class="absolute inset-0 pointer-events-none" id="wish-particles"></div>
        <div class="text-center relative z-10 animate-fade-in mb-8">
            <div class="text-7xl sm:text-8xl mb-6 animate-float">${tmpl.icon}</div>
            <h1 class="text-4xl sm:text-5xl md:text-6xl font-display font-black bg-gradient-to-r ${tmpl.gradient} bg-clip-text text-transparent mb-4 typewriter-text inline-block max-w-full">${escapeHtml(wish.title)}</h1>
        </div>
        <div class="reveal-box cursor-pointer relative z-10 mb-8" onclick="this.classList.toggle('open');triggerConfetti(30);">
            <div class="text-8xl sm:text-9xl select-none">🎁</div>
            <p class="text-center text-sm text-gray-400 mt-2 animate-bounce-gentle">Tap to open! ✨</p>
        </div>
        <div class="glass-card p-8 max-w-lg w-full text-center relative z-10 animate-slide-up mb-6">
            <p class="text-lg sm:text-xl leading-relaxed whitespace-pre-wrap">${escapeHtml(wish.message)}</p>
            ${wish.photoData ? `<img src="${wish.photoData}" alt="Photo" class="mt-4 rounded-xl max-h-64 object-cover mx-auto">` : ''}
            <div class="mt-4 text-3xl">${tmpl.emoji}</div>
        </div>
        ${hasCountdown ? `<div class="glass-card p-6 text-center relative z-10 animate-slide-up mb-6"><div class="text-2xl font-bold" id="countdown-timer">Loading...</div><p class="text-sm text-gray-400 mt-1">Countdown</p></div>` : ''}
        ${wish.musicUrl ? `<div class="glass-card p-4 text-center relative z-10 animate-slide-up mb-6 max-w-sm w-full"><audio controls src="${escapeHtml(wish.musicUrl)}" class="w-full h-10"></audio></div>` : ''}
        <div class="text-center relative z-10 mt-4 animate-fade-in">
            <p class="text-gray-400 text-sm">${t('madeWith')}</p>
            <div class="flex gap-3 justify-center mt-3 flex-wrap">
                <button onclick="triggerConfetti(40)" class="px-4 py-2 rounded-full bg-white/10 hover:bg-white/20 transition-all text-sm">${t('celebrateBtn')}</button>
                <button onclick="openSupportPopup()" class="px-4 py-2 rounded-full bg-pink-500/20 hover:bg-pink-500/30 transition-all text-sm">❤️ Support</button>
                <button onclick="navigateTo('create')" class="px-4 py-2 rounded-full bg-white/10 hover:bg-white/20 transition-all text-sm">${t('createYoursBtn')}</button>
            </div>
        </div>
    </div>`;
    
    spawnWishParticles(tmpl.accentColor);
    if (hasCountdown) startCountdown(wish.countdownDate);
    setTimeout(() => triggerConfetti(25), 1500);
}

function spawnWishParticles(color) {
    const container = document.getElementById('wish-particles');
    if (!container) return;
    for (let i = 0; i < 20; i++) {
        const p = document.createElement('div');
        p.className = 'floating-particle';
        p.style.cssText = `position:absolute;width:${Math.random()*6+2}px;height:${Math.random()*6+2}px;background:${color};border-radius:50%;left:${Math.random()*100}%;top:${Math.random()*100}%;--duration:${Math.random()*6+4}s;--delay:${Math.random()*3}s;opacity:${Math.random()*0.4+0.1};`;
        container.appendChild(p);
    }
}

function startCountdown(targetDate) {
    const timerEl = document.getElementById('countdown-timer');
    if (!timerEl) return;
    const target = new Date(targetDate);
    function update() {
        const diff = target - new Date();
        if (diff <= 0) { timerEl.textContent = '🎉 The moment has arrived!'; triggerConfetti(60); return; }
        const d = Math.floor(diff/86400000), h = Math.floor((diff%86400000)/3600000), m = Math.floor((diff%3600000)/60000), s = Math.floor((diff%60000)/1000);
        timerEl.textContent = `${d}d ${h}h ${m}m ${s}s`;
    }
    update();
    setInterval(update, 1000);
}

// ==================== TEMPLATE GRID ====================
function renderTemplateGrid() {
    const grid = document.getElementById('template-grid');
    if (!grid) return;
    grid.innerHTML = Object.values(TEMPLATES).map(tmpl => `
        <div class="template-card glass-card overflow-hidden" onclick="APP_STATE.selectedTemplate='${tmpl.id}';navigateTo('create');">
            <div class="p-6 text-center relative z-10">
                <div class="text-5xl mb-3">${tmpl.icon}</div>
                <div class="font-bold text-lg bg-gradient-to-r ${tmpl.gradient} bg-clip-text text-transparent">${tTemplate(tmpl.id)}</div>
                <div class="text-xs text-gray-400 mt-1">${tmpl.emoji}</div>
            </div>
            <div class="absolute inset-0 bg-gradient-to-br ${tmpl.bgGradient} opacity-30"></div>
        </div>
    `).join('');
}

// ==================== ADMIN PANEL ====================
function renderAdminPage() {
    if (APP_STATE.adminLoggedIn) {
        document.getElementById('admin-login')?.classList.add('hidden');
        document.getElementById('admin-dashboard')?.classList.remove('hidden');
        document.getElementById('admin-upi') && (document.getElementById('admin-upi').value = APP_STATE.upiId);
        document.getElementById('admin-support-text') && (document.getElementById('admin-support-text').value = APP_STATE.supportText);
        const templateToggles = document.getElementById('admin-templates');
        if (templateToggles) {
            templateToggles.innerHTML = Object.values(TEMPLATES).map(tmpl => `
                <label class="flex items-center gap-3 p-2 hover:bg-white/5 rounded-lg">
                    <span class="text-2xl">${tmpl.icon}</span>
                    <span>${tmpl.id}</span>
                    <input type="checkbox" checked class="ml-auto w-5 h-5 accent-pink-500">
                </label>
            `).join('');
        }
    } else {
        document.getElementById('admin-login')?.classList.remove('hidden');
        document.getElementById('admin-dashboard')?.classList.add('hidden');
    }
}

function adminLogin() {
    if (document.getElementById('admin-password')?.value === APP_STATE.adminPassword) {
        APP_STATE.adminLoggedIn = true;
        document.getElementById('admin-error')?.classList.add('hidden');
        renderAdminPage();
    } else {
        document.getElementById('admin-error')?.classList.remove('hidden');
    }
}

function adminLogout() {
    APP_STATE.adminLoggedIn = false;
    document.getElementById('admin-login')?.classList.remove('hidden');
    document.getElementById('admin-dashboard')?.classList.add('hidden');
}

function saveAdminSettings() {
    APP_STATE.upiId = document.getElementById('admin-upi')?.value || APP_STATE.upiId;
    APP_STATE.supportText = document.getElementById('admin-support-text')?.value || APP_STATE.supportText;
    APP_STATE.banner = document.getElementById('admin-banner')?.value || '';
    saveToStorage('upiId', APP_STATE.upiId);
    saveToStorage('supportText', APP_STATE.supportText);
    saveToStorage('banner', APP_STATE.banner);
    const msg = document.getElementById('admin-saved');
    if (msg) { msg.classList.remove('hidden'); setTimeout(() => msg.classList.add('hidden'), 2500); }
    triggerConfetti(20);
}

// ==================== INITIALIZATION ====================
function init() {
    const savedLang = getFromStorage('language', null);
    if (savedLang && locales[savedLang]) APP_STATE.language = savedLang;
    APP_STATE.upiId = getFromStorage('upiId', '9019123302@fam');
    APP_STATE.supportText = getFromStorage('supportText', 'If this website made someone smile, you can support WishVerse ❤️');
    APP_STATE.banner = getFromStorage('banner', '');
    
    if (!getFromStorage('languagePopupShown', false) && !savedLang) setTimeout(showLanguagePopup, 1000);
    
    createParticles();
    updateAllTexts();
    renderTemplateGrid();
    
    document.getElementById('wish-message')?.addEventListener('input', function() {
        const counter = document.getElementById('char-count');
        if (counter) counter.textContent = this.value.length;
    });
    
    document.getElementById('language-popup')?.addEventListener('click', function(e) { if (e.target === this) closeLanguagePopup(); });
    document.getElementById('support-popup')?.addEventListener('click', function(e) { if (e.target === this) closeSupportPopup(); });
    
    document.addEventListener('keydown', function(e) { if (e.ctrlKey && e.shiftKey && e.key === 'A') { e.preventDefault(); navigateTo('admin'); } });
    
    const hash = window.location.hash;
    if (hash.includes('/wish/')) {
        const match = hash.match(/\/wish\/([^?]+)/);
        if (match) { APP_STATE.currentWishId = match[1]; navigateTo('wish'); renderWishPage(match[1]); }
    } else if (hash.includes('/create')) { navigateTo('create'); }
    else if (hash.includes('/admin-secret')) { navigateTo('admin'); }
    
    console.log('✨ WishVerse initialized! By Imran');
    console.log('💡 Ctrl+Shift+A for Admin Panel');
}

window.addEventListener('hashchange', () => {
    const hash = window.location.hash;
    if (hash.includes('/wish/')) {
        const match = hash.match(/\/wish\/([^?]+)/);
        if (match) { APP_STATE.currentWishId = match[1]; navigateTo('wish'); }
    } else if (hash.includes('/create')) navigateTo('create');
    else if (hash.includes('/admin-secret')) navigateTo('admin');
});


document.addEventListener('DOMContentLoaded', init);