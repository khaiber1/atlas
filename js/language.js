// تبديل اللغة بين العربية والإنجليزية
document.addEventListener('DOMContentLoaded', function() {
    const langToggle = document.getElementById('langToggle');
    
    if (langToggle) {
        langToggle.addEventListener('click', toggleLanguage);
    }
    
    // تهيئة اللغة بناءً على تخزين المتصفح
    const savedLanguage = localStorage.getItem('khaibarLanguage');
    if (savedLanguage && savedLanguage !== 'ar') {
        setLanguage(savedLanguage);
    }
});

// تبديل اللغة
function toggleLanguage() {
    const currentLang = document.documentElement.lang;
    const newLang = currentLang === 'ar' ? 'en' : 'ar';
    
    setLanguage(newLang);
    
    // حفظ التفضيل في التخزين المحلي
    localStorage.setItem('khaibarLanguage', newLang);
}

// تعيين اللغة
function setLanguage(lang) {
    // تغيير سمة lang في العنصر html
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    
    // تبديل عرض النصوص بناءً على اللغة
    const arElements = document.querySelectorAll('[data-lang="ar"]');
    const enElements = document.querySelectorAll('[data-lang="en"]');
    
    if (lang === 'ar') {
        arElements.forEach(el => el.style.display = '');
        enElements.forEach(el => el.style.display = 'none');
        
        // تحديث زر تبديل اللغة
        const langToggle = document.getElementById('langToggle');
        if (langToggle) {
            langToggle.querySelector('.lang-flag').textContent = '🇸🇦';
            const langTexts = langToggle.querySelectorAll('.lang-text');
            langTexts[0].style.display = '';
            langTexts[1].style.display = 'none';
        }
    } else {
        arElements.forEach(el => el.style.display = 'none');
        enElements.forEach(el => el.style.display = '');
        
        // تحديث زر تبديل اللغة
        const langToggle = document.getElementById('langToggle');
        if (langToggle) {
            langToggle.querySelector('.lang-flag').textContent = '🇬🇧';
            const langTexts = langToggle.querySelectorAll('.lang-text');
            langTexts[0].style.display = 'none';
            langTexts[1].style.display = '';
        }
    }
    
    // تحديث نوع الأماكن في البطاقات
    updateDestinationTypes();
    
    // إعادة تهيئة الخريطة لتحديث النصوص
    if (typeof window.addDestinationMarkers === 'function') {
        window.addDestinationMarkers();
    }
}

// تحديث نصوص نوع الأماكن في البطاقات
function updateDestinationTypes() {
    const typeElements = document.querySelectorAll('.destination-type');
    
    typeElements.forEach(element => {
        const card = element.closest('.destination-card');
        if (card) {
            const destinationId = parseInt(card.dataset.id);
            const destination = window.touristDestinations.find(dest => dest.id === destinationId);
            
            if (destination) {
                element.textContent = getCurrentLanguage() === 'ar' ? 
                    (destination.type === 'historical' ? 'تاريخي' : 'طبيعي') :
                    (destination.type === 'historical' ? 'Historical' : 'Natural');
            }
        }
    });
}

// الحصول على اللغة الحالية
function getCurrentLanguage() {
    return document.documentElement.lang;
}