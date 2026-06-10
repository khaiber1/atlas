// بيانات الأماكن السياحية الحقيقية في خيبر
const touristDestinations = [
    {
        id: 1,
        name_ar: "قلاع خيبر التاريخية",
        name_en: "Historical Khaibar Forts",
        description_ar: "مجموعة من القلاع والحصون التاريخية التي تعود إلى أكثر من 1400 عام، وتشمل قلعة الصعب بن معاذ وقلعة النطاة وقلعة السلَم، وتتميز بتصاميمها المعمارية الفريدة.",
        description_en: "A group of historical forts dating back more than 1400 years, including Al-Sa'ab bin Mu'adh Fort, Al-Natat Fort, and Al-Sullam Fort, featuring unique architectural designs.",
        type: "historical",
        coordinates: [25.6842, 39.2965],
        image:  "images/1.jpg",
        address_ar: "شمال غرب مدينة خيبر",
        address_en: "Northwest of Khaibar city",
        opening_hours_ar: "طوال اليوم",
        opening_hours_en: "24/7",
        ticket_price: "مجاني"
    },
    {
        id: 2,
        name_ar: "جبل الرجلة",
        name_en: "Al-Rajlah Mountain",
        description_ar: "جبل أسود يقع في وسط خيبر، يتميز بصخوره البركانية السوداء وإطلالة بانورامية على واحة خيبر الخضراء. كان موقعًا استراتيجيًا في التاريخ الإسلامي.",
        description_en: "A black mountain located in the center of Khaibar, characterized by its black volcanic rocks and panoramic view over the green Khaibar oasis. It was a strategic location in Islamic history.",
        type: "natural",
        coordinates: [25.6594, 39.3127],
        image:  "images/2.jpg",
        address_ar: "وسط مدينة خيبر",
        address_en: "Center of Khaibar city",
        opening_hours_ar: "طوال اليوم",
        opening_hours_en: "24/7",
        ticket_price: "مجاني"
    },
    {
        id: 3,
        name_ar: "سدود خيبر الأثرية",
        name_en: "Historical Khaibar Dams",
        description_ar: "مجموعة من السدود القديمة أشهرها سد البنت وسد أثلة، بنيت لتجميع مياه الأمطار وري المزارع، وتعود للعصور الإسلامية الأولى.",
        description_en: "A group of ancient dams, the most famous being Al-Bint Dam and Athlah Dam, built to collect rainwater and irrigate farms, dating back to the early Islamic eras.",
        type: "historical",
        coordinates: [25.6690, 39.3045],
        image:  "images/3.jpg",
        address_ar: "شرق خيبر",
        address_en: "East of Khaibar",
        opening_hours_ar: "طوال اليوم",
        opening_hours_en: "24/7",
        ticket_price: "مجاني"
    },
    {
        id: 4,
        name_ar: "واحة خيبر",
        name_en: "Khaibar Oasis",
        description_ar: "واحة خضراء شاسعة تمتد على مساحة كبيرة، تشتهر بمزارع النخيل والحمضيات، وتعتبر من أكبر الواحات في الجزيرة العربية.",
        description_en: "A vast green oasis extending over a large area, famous for palm and citrus farms, considered one of the largest oases in the Arabian Peninsula.",
        type: "natural",
        coordinates: [25.6750, 39.2850],
        image:  "images/4.jpg",
        address_ar: "وسط وادي خيبر",
        address_en: "Center of Khaibar Valley",
        opening_hours_ar: "طوال اليوم",
        opening_hours_en: "24/7",
        ticket_price: "مجاني"
    },
    {
        id: 5,
        name_ar: "عين علي",
        name_en: "Ain Ali",
        description_ar: "عين ماء تاريخية تتدفق منها المياه العذبة بشكل دائم، محاطة بأشجار النخيل والبساتين، وتستخدم للزراعة والشرب.",
        description_en: "A historical water spring with permanent fresh water flow, surrounded by palm trees and orchards, used for agriculture and drinking.",
        type: "natural",
        coordinates: [25.6400, 39.3200],
        image:  "images/5.jpg",
        address_ar: "شمال خيبر",
        address_en: "North of Khaibar",
        opening_hours_ar: "طوال اليوم",
        opening_hours_en: "24/7",
        ticket_price: "مجاني"
    },
    {
        id: 6,
        name_ar: "مركز خيبر للفنون والتراث",
        name_en: "Khaibar Arts and Heritage Center",
        description_ar: "مركز ثقافي يعرض التراث التاريخي والحرف اليدوية التقليدية لمنطقة خيبر، ويحتوي على متحف صغير يعرض القطع الأثرية.",
        description_en: "A cultural center displaying the historical heritage and traditional handicrafts of the Khaibar region, containing a small museum displaying archaeological pieces.",
        type: "historical",
        coordinates: [25.6950, 39.2800],
        image:  "images/6.jpg",
        address_ar: "شارع الملك عبدالعزيز، وسط المدينة",
        address_en: "King Abdulaziz Street, city center",
        opening_hours_ar: "9:00 ص - 2:00 م، 5:00 م - 9:00 م",
        opening_hours_en: "9:00 AM - 2:00 PM, 5:00 PM - 9:00 PM",
        ticket_price: "مجاني"
    },
    {
        id: 7,
        name_ar: "منتزه الأمير محمد بن سعود",
        name_en: "Prince Mohammed bin Saud Park",
        description_ar: "منتزه حديث يحتوي على مسطحات خضراء وألعاب أطفال ومسار للمشي، يعد من أهم أماكن الترفيه العائلي في خيبر.",
        description_en: "A modern park containing green areas, children's playgrounds, and walking paths, considered one of the most important family entertainment places in Khaibar.",
        type: "natural",
        coordinates: [25.6890, 39.2750],
        image:  "images/7.jpg",
        address_ar: "حي الملك فهد، خيبر",
        address_en: "King Fahd District, Khaibar",
        opening_hours_ar: "4:00 م - 12:00 ص",
        opening_hours_en: "4:00 PM - 12:00 AM",
        ticket_price: "مجاني"
    },
    {
        id: 8,
        name_ar: "متحف خيبر الإقليمي",
        name_en: "Khaibar Regional Museum",
        description_ar: "متحف يوثق تاريخ خيبر منذ العصور القديمة وحتى العصر الحديث، ويعرض القطع الأثرية المكتشفة في المنطقة.",
        description_en: "A museum documenting the history of Khaibar from ancient times to the modern era, displaying archaeological artifacts discovered in the region.",
        type: "historical",
        coordinates: [25.6980, 39.2820],
        image:  "images/8.jpg",
        address_ar: "مبنى الإمارة، خيبر",
        address_en: "Emirate Building, Khaibar",
        opening_hours_ar: "8:00 ص - 2:00 م",
        opening_hours_en: "8:00 AM - 2:00 PM",
        ticket_price: "10 ريال"
    },
    {
        id: 9,
        name_ar: "حصن خيبر",
        name_en: "Khaibar Fort",
        description_ar: "من الحصون العريقة التي قاومت الانهيار على الرغم من تداعي سقفه، وهو لا يزال صامدا في معماره الهندسي العربي المميز، ويطل على واحة نخيل يعتبرها البعض أكبر واحة نخيل في جزيرة العرب",
        description_en: "One of the ancient forts that resisted collapse despite its deteriorating ceiling, still standing with its distinctive Arab architectural style, overlooking a palm oasis considered by some to be the largest palm oasis in the Arabian Peninsula.",
        type: "historical",
        coordinates: [25.6980, 39.2820],
        image:  "images/9.jpg",
        address_ar: "مبنى الإمارة، خيبر",
        address_en: "Emirate Building, Khaibar",
        opening_hours_ar: "8:00 ص - 2:00 م",
        opening_hours_en: "8:00 AM - 2:00 PM",
        ticket_price: "10 ريال"
    }
];

// العناصر المختارة (ملغاة ولكن نحتفظ بها لتجنب الأخطاء)
let selectedDestinations = [];

// تهيئة التطبيق
document.addEventListener('DOMContentLoaded', function() {
    console.log('جاري تهيئة تطبيق خيبر السياحي...');
    
    initializeDestinations();
    initializeEventListeners();
    
    // تهيئة أزرار جوجل ماب بعد تحميل الخريطة
    setTimeout(function() {
        if (typeof initializeMapGoogleMapsButtons === 'function') {
            initializeMapGoogleMapsButtons();
        }
    }, 2000);
});

// تهيئة عرض الأماكن السياحية
function initializeDestinations() {
    const destinationsGrid = document.getElementById('destinationsGrid');
    if (!destinationsGrid) {
        console.error('لم يتم العثور على عنصر destinationsGrid');
        return;
    }
    
    destinationsGrid.innerHTML = '';
    
    touristDestinations.forEach(destination => {
        const destinationCard = createDestinationCard(destination);
        destinationsGrid.appendChild(destinationCard);
    });
    
    console.log('تم تهيئة ' + touristDestinations.length + ' مكان سياحي');
}

// إنشاء بطاقة مكان سياحي (بدون مربع اختيار وبدون زر جوجل ماب)
function createDestinationCard(destination) {
    const card = document.createElement('div');
    card.className = 'destination-card';
    card.dataset.id = destination.id;
    
    const typeText = getCurrentLanguage() === 'ar' ? 
        (destination.type === 'historical' ? 'تاريخي' : 'طبيعي') :
        (destination.type === 'historical' ? 'Historical' : 'Natural');
    
    card.innerHTML = `
        <img src="${destination.image}" alt="${destination.name_ar}" class="destination-img">
        <div class="destination-content">
            <h3 class="destination-title">
                <span data-lang="ar">${destination.name_ar}</span>
                <span data-lang="en" style="display:none;">${destination.name_en}</span>
            </h3>
            <p class="destination-description">
                <span data-lang="ar">${destination.description_ar.substring(0, 100)}...</span>
                <span data-lang="en" style="display:none;">${destination.description_en.substring(0, 100)}...</span>
            </p>
            <div class="destination-meta">
                <span class="destination-type">${typeText}</span>
            </div>
        </div>
    `;
    
    return card;
}

// تهيئة مستمعي الأحداث
function initializeEventListeners() {
    console.log('جاري تهيئة مستمعي الأحداث...');
    
    // تبديل قائمة التنقل على الأجهزة الصغيرة
    const menuToggle = document.getElementById('menuToggle');
    const navMenu = document.querySelector('.nav-menu');
    
    if (menuToggle && navMenu) {
        menuToggle.addEventListener('click', function() {
            navMenu.classList.toggle('active');
        });
    }
    
    // إغلاق القائمة عند النقر على رابط
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            if (navMenu) {
                navMenu.classList.remove('active');
            }
            
            // تحديث الروابط النشطة
            navLinks.forEach(l => l.classList.remove('active'));
            this.classList.add('active');
        });
    });
    
    // تحديث النصوص عند تغيير اللغة
    document.addEventListener('languageChanged', function() {
        setTimeout(() => {
            updateDestinationCardsText();
        }, 100);
    });
}

// تحديث نصوص البطاقات عند تغيير اللغة
function updateDestinationCardsText() {
    const cards = document.querySelectorAll('.destination-card');
    cards.forEach(card => {
        const id = parseInt(card.dataset.id);
        const destination = touristDestinations.find(d => d.id === id);
        
        if (destination) {
            const title = card.querySelector('.destination-title');
            const description = card.querySelector('.destination-description');
            const typeBadge = card.querySelector('.destination-type');
            
            if (title) {
                title.querySelector('[data-lang="ar"]').style.display = getCurrentLanguage() === 'ar' ? 'inline' : 'none';
                title.querySelector('[data-lang="en"]').style.display = getCurrentLanguage() === 'ar' ? 'none' : 'inline';
            }
            
            if (description) {
                const descText = getCurrentLanguage() === 'ar' ? 
                    destination.description_ar.substring(0, 100) + '...' : 
                    destination.description_en.substring(0, 100) + '...';
                
                description.querySelector('[data-lang="ar"]').textContent = descText;
                description.querySelector('[data-lang="en"]').textContent = descText;
                description.querySelector('[data-lang="ar"]').style.display = getCurrentLanguage() === 'ar' ? 'inline' : 'none';
                description.querySelector('[data-lang="en"]').style.display = getCurrentLanguage() === 'ar' ? 'none' : 'inline';
            }
            
            if (typeBadge) {
                typeBadge.textContent = getCurrentLanguage() === 'ar' ? 
                    (destination.type === 'historical' ? 'تاريخي' : 'طبيعي') :
                    (destination.type === 'historical' ? 'Historical' : 'Natural');
            }
        }
    });
}

// الحصول على اللغة الحالية
function getCurrentLanguage() {
    return document.documentElement.lang || 'ar';
}

// دالة لتحديث جميع النصوص بناءً على اللغة
function updateLanguageTexts() {
    console.log('تحديث النصوص للغة: ' + getCurrentLanguage());
    
    // تحديث عنوان الصفحة
    document.title = getCurrentLanguage() === 'ar' ? 
        'دليل خيبر السياحي' : 
        'Khaibar Tourist Guide';
    
    // تحديث البطاقات
    updateDestinationCardsText();
}

// تصدير الدوال لاستخدامها في ملفات أخرى
window.touristDestinations = touristDestinations;
window.getCurrentLanguage = getCurrentLanguage;
window.updateLanguageTexts = updateLanguageTexts;