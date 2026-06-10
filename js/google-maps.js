// ملف: js/google-maps.js
// دالة لفتح Google Maps بسيطة

function openGoogleMaps() {
    // إحداثيات خيبر
    const lat = 25.6969;
    const lng = 39.2920;
    const zoom = 13;
    
    // رابط Google Maps
    const url = `https://www.google.com/maps/@${lat},${lng},${zoom}z`;
    
    // فتح في نافذة جديدة
    window.open(url, '_blank');
    console.log('فتح جوجل ماب:', url);
}

// دالة لفتح Google Maps مع البحث عن مكان محدد
function openGoogleMapsForPlace(placeName) {
    const query = encodeURIComponent(placeName + ' خيبر السعودية');
    const url = `https://www.google.com/maps/search/${query}`;
    window.open(url, '_blank');
    console.log('فتح جوجل ماب للبحث:', url);
}

// دالة لفتح Google Maps مع إحداثيات محددة
function openGoogleMapsAt(lat, lng, zoom = 15) {
    const url = `https://www.google.com/maps/@${lat},${lng},${zoom}z`;
    window.open(url, '_blank');
    console.log('فتح جوجل ماب بالإحداثيات:', url);
}

// دالة لفتح Google Maps مع مسار
function openGoogleMapsDirections(startLat, startLng, endLat, endLng) {
    const url = `https://www.google.com/maps/dir/${startLat},${startLng}/${endLat},${endLng}`;
    window.open(url, '_blank');
    console.log('فتح جوجل ماب للمسار:', url);
}

// دالة لإضافة زر Google Maps لكل مكان سياحي
function addGoogleMapsButtonsToDestinations() {
    // انتظر حتى يتم تحميل الأماكن
    setTimeout(() => {
        const destinationCards = document.querySelectorAll('.destination-card');
        
        destinationCards.forEach((card, index) => {
            // منع التكرار
            if (card.querySelector('.gmaps-btn')) return;
            
            // إنشاء الزر
            const button = document.createElement('button');
            button.className = 'gmaps-btn';
            button.innerHTML = `
                <i class="fab fa-google"></i>
                <span data-lang="ar">جوجل ماب</span>
                <span data-lang="en" style="display:none">Google Maps</span>
            `;
            
            // إضافة الحدث
            button.addEventListener('click', function(e) {
                e.stopPropagation(); // منع فتح تفاصيل البطاقة
                
                if (window.touristDestinations && window.touristDestinations[index]) {
                    const place = window.touristDestinations[index];
                    const query = encodeURIComponent(place.name_ar + ' خيبر');
                    window.open(`https://www.google.com/maps/search/${query}`, '_blank');
                } else {
                    // فتح خريطة خيبر العامة
                    openGoogleMaps();
                }
            });
            
            // إضافة الزر إلى البطاقة
            const content = card.querySelector('.destination-content');
            if (content) {
                const existingMeta = content.querySelector('.destination-meta');
                if (existingMeta) {
                    existingMeta.appendChild(button);
                }
            }
        });
    }, 1000);
}

// تهيئة الأزرار عند تحميل الصفحة
function initializeGoogleMapsButtons() {
    console.log('تهيئة أزرار جوجل ماب...');
    
    // 1. الزر الرئيسي في شريط التنقل
    const mainButton = document.getElementById('openGoogleMaps');
    if (mainButton) {
        console.log('تم العثور على الزر الرئيسي');
        mainButton.addEventListener('click', function(e) {
            e.preventDefault();
            openGoogleMaps();
        });
    } else {
        console.log('لم يتم العثور على الزر الرئيسي - تأكد من id صحيح');
    }
    
    // 2. الزر العائم للجوال
    const floatingButton = document.getElementById('floatingGoogleMaps');
    if (floatingButton) {
        console.log('تم العثور على الزر العائم');
        floatingButton.addEventListener('click', function(e) {
            e.preventDefault();
            openGoogleMaps();
        });
    }
    
    // 3. إضافة أزرار للأماكن السياحية
    addGoogleMapsButtonsToDestinations();
    
    // 4. تحديث عند تغيير اللغة
    document.addEventListener('languageChanged', function() {
        setTimeout(addGoogleMapsButtonsToDestinations, 500);
    });
    
    // 5. إضافة زر في قسم الخريطة
    addGoogleMapsButtonToMapSection();
}

// إضافة زر في قسم الخريطة
function addGoogleMapsButtonToMapSection() {
    const mapSection = document.querySelector('.map-section .container');
    if (mapSection && !document.getElementById('mapGoogleMapsBtn')) {
        const button = document.createElement('button');
        button.id = 'mapGoogleMapsBtn';
        button.className = 'google-maps-btn map-section-btn';
        button.innerHTML = `
            <i class="fab fa-google"></i>
            <span data-lang="ar">فتح في جوجل ماب</span>
            <span data-lang="en" style="display:none">Open in Google Maps</span>
        `;
        
        button.addEventListener('click', openGoogleMaps);
        
        // إضافته بعد قسم التحكم في الخريطة
        const mapControls = mapSection.querySelector('.map-controls');
        if (mapControls) {
            mapControls.appendChild(button);
        } else {
            mapSection.appendChild(button);
        }
    }
}

// تحديث تلقائي عند تغيير المحتوى
function observeDOMChanges() {
    const observer = new MutationObserver(function(mutations) {
        mutations.forEach(function(mutation) {
            if (mutation.type === 'childList') {
                addGoogleMapsButtonsToDestinations();
            }
        });
    });
    
    observer.observe(document.body, {
        childList: true,
        subtree: true
    });
}

// اختبار سريع للزر
function testGoogleMapsButton() {
    const testButton = document.createElement('button');
    testButton.textContent = 'TEST Google Maps';
    testButton.style.position = 'fixed';
    testButton.style.top = '100px';
    testButton.style.right = '10px';
    testButton.style.zIndex = '9999';
    testButton.style.background = 'red';
    testButton.style.color = 'white';
    testButton.style.padding = '10px';
    
    testButton.addEventListener('click', function() {
        alert('زر الاختبار يعمل!');
        openGoogleMaps();
    });
    
    document.body.appendChild(testButton);
    console.log('تم إضافة زر الاختبار');
}

// تشغيل كل شيء عند تحميل الصفحة
document.addEventListener('DOMContentLoaded', function() {
    console.log('جاري تحميل موديول جوجل ماب...');
    
    // انتظر قليلاً حتى يتم تحميل كل شيء
    setTimeout(() => {
        initializeGoogleMapsButtons();
        observeDOMChanges();
        
        // اختيار سريع (يمكن حذفه لاحقاً)
        // testGoogleMapsButton();
        
        console.log('تم تهيئة أزرار جوجل ماب بنجاح');
    }, 2000);
});

// تصدير الدوال للاستخدام العالمي
window.openGoogleMaps = openGoogleMaps;
window.openGoogleMapsForPlace = openGoogleMapsForPlace;
window.initializeGoogleMapsButtons = initializeGoogleMapsButtons;