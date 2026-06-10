// تهيئة الخريطة
let map;
let markers = [];
let routeLayer = null;
let routeMarkers = [];
let detailedLayers = {};
let currentLayer = 'detailed';

// إحداثيات مركز خيبر
const KHAIBAR_CENTER = [25.6969, 39.2920];

// طبقات الخريطة المتاحة
const MAP_LAYERS = {
    osm: {
        name_ar: 'الخريطة الأساسية',
        name_en: 'Basic Map',
        url: 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
        maxZoom: 19
    },
    detailed: {
        name_ar: 'خرائط تفصيلية',
        name_en: 'Detailed Maps',
        url: 'https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png',
        attribution: '&copy; OpenStreetMap & CARTO',
        maxZoom: 20
    },
    dark: {
        name_ar: 'خريطة داكنة',
        name_en: 'Dark Map',
        url: 'https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png',
        attribution: '&copy; OpenStreetMap & CARTO',
        maxZoom: 20
    },
    satellite: {
        name_ar: 'صور الأقمار الصناعية',
        name_en: 'Satellite Imagery',
        url: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',
        attribution: 'Tiles &copy; Esri &mdash; Source: Esri, i-cubed, USDA, USGS, AEX, GeoEye, Getmapping, Aerogrid, IGN, IGP, UPR-EGP, and the GIS User Community',
        maxZoom: 19
    },
    topographic: {
        name_ar: 'خريطة طبوغرافية',
        name_en: 'Topographic Map',
        url: 'https://{s}.tile.opentopomap.org/{z}/{x}/{y}.png',
        attribution: 'Map data: &copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors, <a href="http://viewfinderpanoramas.org">SRTM</a> | Map style: &copy; <a href="https://opentopomap.org">OpenTopoMap</a> (<a href="https://creativecommons.org/licenses/by-sa/3.0/">CC-BY-SA</a>)',
        maxZoom: 17
    }
};

// نقاط الاهتمام (POIs) لخيبر
const POIS = [
    {
        id: 101,
        name_ar: "مطعم خيبر للوجبات الشعبية",
        name_en: "Khaibar Traditional Restaurant",
        type: "restaurant",
        category: "food",
        coordinates: [25.7002, 39.2951],
        description_ar: "مطعم يقدم أشهى الوجبات الشعبية السعودية",
        description_en: "Restaurant serving delicious traditional Saudi meals",
        icon: "utensils"
    },
    {
        id: 102,
        name_ar: "مقهى الواحة",
        name_en: "Al-Waha Cafe",
        type: "cafe",
        category: "food",
        coordinates: [25.6985, 39.2973],
        description_ar: "مقهى هادئ يقدم المشروبات الساخنة والباردة",
        description_en: "Quiet cafe serving hot and cold beverages",
        icon: "coffee"
    },
    {
        id: 103,
        name_ar: "مطعم قلعة خيبر",
        name_en: "Khaibar Castle Restaurant",
        type: "restaurant",
        category: "food",
        coordinates: [25.6958, 39.2902],
        description_ar: "مطعم فاخر بإطلالة على القلاع التاريخية",
        description_en: "Luxury restaurant with view of historical forts",
        icon: "utensils"
    },
    {
        id: 201,
        name_ar: "فندق خيبر الدولي",
        name_en: "Khaibar International Hotel",
        type: "hotel",
        category: "accommodation",
        coordinates: [25.7023, 39.2934],
        description_ar: "فندق 4 نجوم بمرافق متكاملة",
        description_en: "4-star hotel with complete facilities",
        icon: "hotel"
    },
    {
        id: 301,
        name_ar: "مستشفى خيبر العام",
        name_en: "Khaibar General Hospital",
        type: "hospital",
        category: "services",
        coordinates: [25.7051, 39.2876],
        description_ar: "مستشفى حكومي يقدم خدمات طبية متكاملة",
        description_en: "Government hospital providing complete medical services",
        icon: "hospital"
    },
    {
        id: 302,
        name_ar: "مركز شرطة خيبر",
        name_en: "Khaibar Police Center",
        type: "police",
        category: "services",
        coordinates: [25.6998, 39.2915],
        description_ar: "مركز الشرطة الرئيسي في المدينة",
        description_en: "Main police center in the city",
        icon: "shield-alt"
    },
    {
        id: 401,
        name_ar: "سوق خيبر الشعبي",
        name_en: "Khaibar Traditional Market",
        type: "market",
        category: "shopping",
        coordinates: [25.6976, 39.2942],
        description_ar: "سوق شعبي لبيع المنتجات التقليدية واليدوية",
        description_en: "Traditional market selling local products and handicrafts",
        icon: "shopping-basket"
    }
];

// تحميل صور الأماكن السياحية
function getDestinationImage(destinationId) {
    const destinationImages = {
        1: 'images/destinations/fort1.jpg',
        2: 'images/destinations/mountain1.jpg',
        3: 'images/destinations/fort2.jpg',
        4: 'images/destinations/park1.jpg',
        5: 'images/destinations/museum1.jpg',
        6: 'images/destinations/historical1.jpg',
        7: 'images/destinations/waterfall1.jpg',
        8: 'images/destinations/natural1.jpg'
    };
    
    return destinationImages[destinationId] || 'images/destinations/default.jpg';
}

// تحميل صور نقاط الاهتمام
function getPOIImage(poiId) {
    const poiImages = {
        101: 'images/pois/restaurant1.jpg',
        102: 'images/pois/cafe1.jpg',
        103: 'images/pois/restaurant2.jpg',
        201: 'images/pois/hotel1.jpg',
        301: 'images/pois/hospital1.jpg',
        302: 'images/pois/police1.jpg',
        401: 'images/pois/market1.jpg',
    };
    
    return poiImages[poiId] || 'images/pois/default.jpg';
}

// تهيئة الخريطة عند تحميل الصفحة
document.addEventListener('DOMContentLoaded', function() {
    console.log('جاري تهيئة الخريطة...');
    addPopupImageStyles(); // إضافة الأنماط للصور
    addGoogleMapsMarkerStyles(); // إضافة أنماط الرموز الجديدة
    initializeMap();
    
    // تهيئة الأزرار بعد تحميل الخريطة
    setTimeout(() => {
        if (typeof initializeMapGoogleMapsButtons === 'function') {
            initializeMapGoogleMapsButtons();
        }
    }, 1000);
});

// إضافة أنماط CSS للرموز الجديدة المشابهة لجوجل ماب
function addGoogleMapsMarkerStyles() {
    if (document.getElementById('google-maps-marker-styles')) return;
    
    const style = document.createElement('style');
    style.id = 'google-maps-marker-styles';
    style.textContent = `
        /* أنماط الرموز الحديثة المشابهة لجوجل ماب */
        .gm-marker {
            filter: drop-shadow(0 2px 4px rgba(0,0,0,0.3));
            transition: all 0.3s ease;
        }
        
        .gm-marker .marker-pin {
            position: relative;
            width: 42px;
            height: 42px;
            background: white;
            border-radius: 50% 50% 50% 0;
            transform: rotate(-45deg);
            box-shadow: 0 2px 6px rgba(0,0,0,0.3);
            display: flex;
            align-items: center;
            justify-content: center;
            border: 2px solid white;
            transition: all 0.3s ease;
        }
        
        .gm-marker .marker-icon {
            transform: rotate(45deg);
            font-size: 14px;
            color: white;
            text-shadow: 0 1px 2px rgba(0,0,0,0.3);
        }
        
        .gm-marker .marker-dot {
            position: absolute;
            width: 10px;
            height: 10px;
            background: white;
            border-radius: 50%;
            bottom: 2px;
            left: 16px;
            box-shadow: 0 1px 2px rgba(0,0,0,0.2);
        }
        
        .gm-marker.historical .marker-pin {
            background: linear-gradient(135deg, #8b5cf6, #7c3aed);
        }
        
        .gm-marker.natural .marker-pin {
            background: linear-gradient(135deg, #10b981, #059669);
        }
        
        .gm-marker.restaurant .marker-pin {
            background: linear-gradient(135deg, #ef4444, #dc2626);
        }
        
        .gm-marker.cafe .marker-pin {
            background: linear-gradient(135deg, #f59e0b, #d97706);
        }
        
        .gm-marker.hotel .marker-pin {
            background: linear-gradient(135deg, #3b82f6, #1d4ed8);
        }
        
        .gm-marker.hospital .marker-pin {
            background: linear-gradient(135deg, #10b981, #059669);
        }
        
        .gm-marker.police .marker-pin {
            background: linear-gradient(135deg, #6b7280, #4b5563);
        }
        
        .gm-marker.market .marker-pin {
            background: linear-gradient(135deg, #8b5cf6, #7c3aed);
        }
        
        .gm-marker:hover .marker-pin {
            transform: rotate(-45deg) scale(1.1);
            box-shadow: 0 4px 12px rgba(0,0,0,0.4);
        }
        
        /* علامات POI الحديثة */
        .poi-marker {
            filter: drop-shadow(0 2px 4px rgba(0,0,0,0.3));
            transition: all 0.3s ease;
        }
        
        .poi-marker .poi-circle {
            width: 36px;
            height: 36px;
            background: white;
            border-radius: 50%;
            box-shadow: 0 2px 6px rgba(0,0,0,0.3);
            display: flex;
            align-items: center;
            justify-content: center;
            border: 3px solid white;
            transition: all 0.3s ease;
        }
        
        .poi-marker .poi-icon {
            font-size: 12px;
            color: white;
        }
        
        .poi-marker .poi-tail {
            position: absolute;
            width: 8px;
            height: 8px;
            background: white;
            border-radius: 0 0 50% 50%;
            bottom: 0;
            left: 14px;
            box-shadow: 0 1px 2px rgba(0,0,0,0.2);
            clip-path: polygon(0 0, 100% 0, 50% 100%);
        }
        
        .poi-marker.food .poi-circle {
            background: linear-gradient(135deg, #ef4444, #dc2626);
        }
        
        .poi-marker.accommodation .poi-circle {
            background: linear-gradient(135deg, #3b82f6, #1d4ed8);
        }
        
        .poi-marker.services .poi-circle {
            background: linear-gradient(135deg, #10b981, #059669);
        }
        
        .poi-marker.shopping .poi-circle {
            background: linear-gradient(135deg, #8b5cf6, #7c3aed);
        }
        
        .poi-marker.transportation .poi-circle {
            background: linear-gradient(135deg, #f59e0b, #d97706);
        }
        
        .poi-marker:hover .poi-circle {
            transform: scale(1.1);
            box-shadow: 0 4px 12px rgba(0,0,0,0.4);
        }
        
        /* علامات المسار */
        .route-marker.start .marker-pin {
            background: linear-gradient(135deg, #10b981, #059669) !important;
        }
        
        .route-marker.end .marker-pin {
            background: linear-gradient(135deg, #f59e0b, #d97706) !important;
        }
        
        .route-marker.waypoint .marker-pin {
            background: linear-gradient(135deg, #3b82f6, #1d4ed8) !important;
        }
        
        .route-marker .marker-pin span {
            transform: rotate(45deg);
            color: white;
            font-size: 14px;
            font-weight: bold;
        }
        
        /* علامة المستخدم */
        .user-marker .marker-pin {
            background: linear-gradient(135deg, #4285f4, #0d47a1) !important;
            animation: pulse 2s infinite;
        }
        
        @keyframes pulse {
            0% {
                box-shadow: 0 0 0 0 rgba(66, 133, 244, 0.7);
            }
            70% {
                box-shadow: 0 0 0 10px rgba(66, 133, 244, 0);
            }
            100% {
                box-shadow: 0 0 0 0 rgba(66, 133, 244, 0);
            }
        }
        
        /* علامة التأشير */
        .pulse-marker .marker-pin {
            background: linear-gradient(135deg, #ef4444, #dc2626) !important;
            animation: bounce 0.5s ease-in-out 3;
        }
        
        @keyframes bounce {
            0%, 100% { transform: rotate(-45deg) translateY(0); }
            50% { transform: rotate(-45deg) translateY(-5px); }
        }
    `;
    document.head.appendChild(style);
}

// تحميل صور الأماكن السياحية
function getDestinationImage(destinationId) {
    const destinationImages = {
        1: 'images/destinations/fort1.jpg',
        2: 'images/destinations/mountain1.jpg',
        3: 'images/destinations/fort2.jpg',
        4: 'images/destinations/park1.jpg',
        5: 'images/destinations/museum1.jpg',
        6: 'images/destinations/historical1.jpg',
        7: 'images/destinations/waterfall1.jpg',
        8: 'images/destinations/natural1.jpg'
    };
    
    return destinationImages[destinationId] || 'images/destinations/default.jpg';
}

// تحميل صور نقاط الاهتمام
function getPOIImage(poiId) {
    const poiImages = {
        101: 'images/pois/restaurant1.jpg',
        102: 'images/pois/cafe1.jpg',
        103: 'images/pois/restaurant2.jpg',
        201: 'images/pois/hotel1.jpg',
        301: 'images/pois/hospital1.jpg',
        302: 'images/pois/police1.jpg',
        401: 'images/pois/market1.jpg',
    };
    
    return poiImages[poiId] || 'images/pois/default.jpg';
}

// تهيئة الخريطة عند تحميل الصفحة
document.addEventListener('DOMContentLoaded', function() {
    console.log('جاري تهيئة الخريطة...');
    addPopupImageStyles(); // إضافة الأنماط للصور
    addGoogleMapsMarkerStyles(); // إضافة أنماط الرموز الجديدة
    initializeMap();
    
    // تهيئة الأزرار بعد تحميل الخريطة
    setTimeout(() => {
        if (typeof initializeMapGoogleMapsButtons === 'function') {
            initializeMapGoogleMapsButtons();
        }
    }, 1000);
});

// تهيئة خريطة Leaflet
function initializeMap() {
    try {
        // تنظيف الخريطة السابقة إذا كانت موجودة
        if (map) {
            map.remove();
            map = null;
        }
        
        // إنشاء الخريطة
        map = L.map('mapView', {
            center: KHAIBAR_CENTER,
            zoom: 13,
            zoomControl: true,
            attributionControl: true
        });
        
        console.log('تم إنشاء الخريطة بنجاح');
        
        // إضافة طبقات الخريطة
        for (const [key, layerConfig] of Object.entries(MAP_LAYERS)) {
            detailedLayers[key] = L.tileLayer(layerConfig.url, {
                attribution: layerConfig.attribution,
                maxZoom: layerConfig.maxZoom
            });
        }
        
        // إضافة الطبقة الأساسية (خرائط تفصيلية)
        detailedLayers.detailed.addTo(map);
        currentLayer = 'detailed';
        
        // إضافة التحكم في المقياس
        L.control.scale({ imperial: false, metric: true }).addTo(map);
        
        // إضافة علامات الأماكن السياحية
        addDestinationMarkers();
        addPOIMarkers();
        
        // إضافة عناصر التحكم
        addMapControls();
        
        // إضافة زر فتح في جوجل ماب داخل الخريطة
        addGoogleMapsButtonToMap();
        
        // إضافة زر GPS إذا كان متاحاً
        addGPSControl();
        
    } catch (error) {
        console.error('خطأ في تهيئة الخريطة:', error);
        showMapError();
    }
}

// إضافة أنماط CSS للصور في النوافذ المنبثقة
function addPopupImageStyles() {
    if (document.getElementById('popup-image-styles')) return;
    
    const style = document.createElement('style');
    style.id = 'popup-image-styles';
    style.textContent = `
        .map-popup {
            min-width: 320px;
            max-width: 400px;
            padding: 0;
            border-radius: 8px;
            overflow: hidden;
            box-shadow: 0 4px 15px rgba(0,0,0,0.2);
            background: white;
        }
        
        .leaflet-popup-content-wrapper {
            padding: 0;
            border-radius: 8px;
            overflow: hidden;
        }
        
        .leaflet-popup-content {
            margin: 0;
            width: 100% !important;
        }
        
        .popup-image-container {
            width: 100%;
            height: 180px;
            overflow: hidden;
            position: relative;
        }
        
        .popup-image {
            width: 100%;
            height: 100%;
            object-fit: cover;
            transition: transform 0.3s ease;
        }
        
        .popup-image:hover {
            transform: scale(1.05);
        }
        
        .popup-content {
            padding: 15px;
        }
        
        .popup-content h3 {
            margin: 0 0 8px 0;
            color: #1f2937;
            font-size: 18px;
            font-weight: 600;
        }
        
        .popup-content p {
            margin: 0 0 15px 0;
            color: #6b7280;
            font-size: 14px;
            line-height: 1.5;
        }
        
        .popup-meta {
            display: flex;
            flex-direction: column;
            gap: 12px;
        }
        
        .popup-header {
            display: flex;
            justify-content: space-between;
            align-items: flex-start;
        }
        
        .type-badge {
            padding: 4px 12px;
            border-radius: 20px;
            color: white;
            font-size: 12px;
            font-weight: 500;
            display: inline-block;
            white-space: nowrap;
        }
        
        .popup-actions {
            display: flex;
            gap: 8px;
            flex-wrap: wrap;
        }
        
        .popup-btn {
            padding: 8px 12px;
            border: none;
            border-radius: 6px;
            background: var(--primary-color, #3b82f6);
            color: white;
            cursor: pointer;
            display: flex;
            align-items: center;
            gap: 6px;
            font-size: 13px;
            font-weight: 500;
            transition: all 0.2s ease;
            flex: 1;
            justify-content: center;
            text-decoration: none;
        }
        
        .popup-btn:hover {
            opacity: 0.9;
            transform: translateY(-1px);
            box-shadow: 0 2px 5px rgba(0,0,0,0.2);
        }
        
        .popup-btn.small {
            padding: 6px 10px;
            font-size: 12px;
            flex: 0 0 auto;
        }
        
        .popup-btn.gallery {
            background: linear-gradient(135deg, #8b5cf6, #7c3aed);
        }
        
        .popup-btn.google {
            background: linear-gradient(135deg, #4285f4, #3367d6);
        }
        
        .popup-btn.directions {
            background: linear-gradient(135deg, #10b981, #059669);
        }
        
        .popup-btn.details {
            background: linear-gradient(135deg, #f59e0b, #d97706);
        }
        
        .popup-info {
            display: flex;
            gap: 10px;
            margin-bottom: 12px;
            flex-wrap: wrap;
        }
        
        .popup-rating {
            display: flex;
            align-items: center;
            gap: 4px;
            color: #f59e0b;
            font-size: 13px;
        }
        
        .popup-hours {
            display: flex;
            align-items: center;
            gap: 4px;
            color: #10b981;
            font-size: 13px;
        }
        
        .popup-loading {
            width: 100%;
            height: 180px;
            display: flex;
            align-items: center;
            justify-content: center;
            background: #f3f4f6;
        }
        
        .popup-loading-spinner {
            width: 30px;
            height: 30px;
            border: 3px solid #e5e7eb;
            border-top-color: #3b82f6;
            border-radius: 50%;
            animation: spin 1s linear infinite;
        }
        
        @keyframes spin {
            to { transform: rotate(360deg); }
        }
        
        /* تحسين مظهر زر الإغلاق */
        .leaflet-popup-close-button {
            width: 24px;
            height: 24px;
            font-size: 20px;
            color: white;
            background: rgba(0,0,0,0.5);
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            transition: all 0.2s ease;
            z-index: 1000;
        }
        
        .leaflet-popup-close-button:hover {
            background: rgba(0,0,0,0.7);
            transform: scale(1.1);
        }
    `;
    document.head.appendChild(style);
}

// عرض رسالة خطأ إذا فشل تحميل الخريطة
function showMapError() {
    const mapView = document.getElementById('mapView');
    if (mapView) {
        mapView.innerHTML = `
            <div style="display: flex; flex-direction: column; align-items: center; justify-content: center; height: 100%; padding: 20px; text-align: center;">
                <i class="fas fa-exclamation-triangle" style="font-size: 48px; color: #f59e0b; margin-bottom: 20px;"></i>
                <h3 style="color: var(--text-primary); margin-bottom: 10px;">
                    ${getCurrentLanguage() === 'ar' ? 'عذراً، حدث خطأ في تحميل الخريطة' : 'Sorry, there was an error loading the map'}
                </h3>
                <p style="color: var(--text-secondary); margin-bottom: 20px;">
                    ${getCurrentLanguage() === 'ar' ? 'يمكنك استخدام زر جوجل ماب للوصول إلى الخريطة' : 'You can use the Google Maps button to access the map'}
                </p>
                <button onclick="window.open('https://www.google.com/maps/@25.6969,39.2920,13z', '_blank')" 
                        style="background: #4285f4; color: white; border: none; padding: 10px 20px; border-radius: 4px; cursor: pointer; font-weight: bold;">
                    <i class="fab fa-google"></i>
                    ${getCurrentLanguage() === 'ar' ? 'فتح جوجل ماب' : 'Open Google Maps'}
                </button>
            </div>
        `;
    }
}

// إضافة علامات الأماكن السياحية على الخريطة مع الصور - النسخة المعدلة
function addDestinationMarkers() {
    // التأكد من وجود بيانات الأماكن السياحية
    if (!window.touristDestinations || window.touristDestinations.length === 0) {
        console.warn('لا توجد بيانات للأماكن السياحية');
        return;
    }
    
    // إزالة العلامات السابقة إن وجدت
    markers.forEach(marker => {
        if (marker && map) {
            map.removeLayer(marker);
        }
    });
    markers = [];
    
    // إضافة علامة لكل مكان سياحي
    window.touristDestinations.forEach(destination => {
        try {
            const markerType = destination.type === 'historical' ? 'historical' : 'natural';
            const iconName = destination.type === 'historical' ? 'landmark' : 'mountain';
            
            const marker = L.marker(destination.coordinates, {
                icon: L.divIcon({
                    html: `
                        <div class="gm-marker ${markerType}">
                            <div class="marker-pin">
                                <div class="marker-icon">
                                    <i class="fas fa-${iconName}"></i>
                                </div>
                            </div>
                            <div class="marker-dot"></div>
                        </div>
                    `,
                    iconSize: [42, 42],
                    iconAnchor: [21, 42],
                    className: 'destination-marker'
                }),
                title: getCurrentLanguage() === 'ar' ? destination.name_ar : destination.name_en
            });
            
            // محتوى النافذة المنبثقة مع صورة
            const popupContent = createDestinationPopupContent(destination, markerType, iconName);
            
            marker.bindPopup(popupContent, {
                maxWidth: 400,
                className: 'destination-popup'
            });
            
            marker.addTo(map);
            markers.push(marker);
            
        } catch (error) {
            console.error('خطأ في إضافة علامة:', destination.name_ar, error);
        }
    });
    
    console.log('تم إضافة ' + markers.length + ' علامة على الخريطة');
}

// إنشاء محتوى النافذة المنبثقة للأماكن السياحية مع صورة
function createDestinationPopupContent(destination, markerType, iconName) {
    const isArabic = getCurrentLanguage() === 'ar';
    const imageUrl = getDestinationImage(destination.id);
    
    return `
        <div class="map-popup">
            <div class="popup-image-container">
                <div class="popup-loading">
                    <div class="popup-loading-spinner"></div>
                </div>
                <img src="${imageUrl}" 
                     alt="${isArabic ? destination.name_ar : destination.name_en}"
                     class="popup-image"
                     style="display: none;"
                     onload="this.style.display='block'; this.previousElementSibling.style.display='none';"
                     onerror="this.onerror=null; this.src='images/destinations/default.jpg';">
            </div>
            <div class="popup-content">
                <div class="popup-header">
                    <h3>${isArabic ? destination.name_ar : destination.name_en}</h3>
                    <span class="type-badge" style="background: linear-gradient(135deg, ${markerType === 'historical' ? '#8b5cf6' : '#10b981'}, ${markerType === 'historical' ? '#7c3aed' : '#059669'});">
                        ${destination.type === 'historical' ? 
                            (isArabic ? 'تاريخي' : 'Historical') : 
                            (isArabic ? 'طبيعي' : 'Natural')}
                    </span>
                </div>
                <p>${isArabic ? destination.description_ar : destination.description_en}</p>
                
                ${destination.rating || destination.hours ? `
                    <div class="popup-info">
                        ${destination.rating ? `
                            <div class="popup-rating">
                                <i class="fas fa-star"></i>
                                <span>${destination.rating}/5</span>
                            </div>
                        ` : ''}
                        ${destination.hours ? `
                            <div class="popup-hours">
                                <i class="fas fa-clock"></i>
                                <span>${isArabic ? 'مفتوح الآن' : 'Open now'}</span>
                            </div>
                        ` : ''}
                    </div>
                ` : ''}
                
                <div class="popup-meta">
                    <div class="popup-actions">
                        <button onclick="centerMapOnLocation(${destination.coordinates[0]}, ${destination.coordinates[1]})" 
                                class="popup-btn directions">
                            <i class="fas fa-directions"></i>
                            ${isArabic ? 'التوجه' : 'Directions'}
                        </button>
                        <button onclick="openGoogleMapsForPlace(${destination.id})" 
                                class="popup-btn google">
                            <i class="fab fa-google"></i>
                            ${isArabic ? 'جوجل ماب' : 'Google Maps'}
                        </button>
                        <button onclick="openGallery(${destination.id})" 
                                class="popup-btn gallery">
                            <i class="fas fa-images"></i>
                            ${isArabic ? 'المعرض' : 'Gallery'}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    `;
}

// إضافة علامات نقاط الاهتمام (POIs) مع الصور - النسخة المعدلة
function addPOIMarkers() {
    POIS.forEach(poi => {
        try {
            const category = poi.category;
            const iconName = poi.icon || getIconByType(poi.type);
            
            const marker = L.marker(poi.coordinates, {
                icon: L.divIcon({
                    html: `
                        <div class="poi-marker ${category}">
                            <div class="poi-circle">
                                <div class="poi-icon">
                                    <i class="fas fa-${iconName}"></i>
                                </div>
                            </div>
                            <div class="poi-tail"></div>
                        </div>
                    `,
                    iconSize: [36, 36],
                    iconAnchor: [18, 36],
                    className: 'poi-marker-container'
                }),
                title: getCurrentLanguage() === 'ar' ? poi.name_ar : poi.name_en
            });
            
            // محتوى النافذة المنبثقة مع صورة
            const popupContent = createPOIPopupContent(poi, category);
            
            marker.bindPopup(popupContent, {
                maxWidth: 400,
                className: 'poi-popup'
            });
            
            marker.addTo(map);
            markers.push(marker);
            
        } catch (error) {
            console.error('خطأ في إضافة POI:', poi.name_ar, error);
        }
    });
}

// إنشاء محتوى النافذة المنبثقة لـ POIs مع صورة
function createPOIPopupContent(poi, category) {
    const isArabic = getCurrentLanguage() === 'ar';
    const imageUrl = getPOIImage(poi.id);
    
    // تحديد لون الخلفية بناءً على الفئة
    let bgColor;
    switch(category) {
        case 'food': bgColor = 'linear-gradient(135deg, #ef4444, #dc2626)'; break;
        case 'accommodation': bgColor = 'linear-gradient(135deg, #3b82f6, #1d4ed8)'; break;
        case 'services': bgColor = 'linear-gradient(135deg, #10b981, #059669)'; break;
        case 'shopping': bgColor = 'linear-gradient(135deg, #8b5cf6, #7c3aed)'; break;
        default: bgColor = 'linear-gradient(135deg, #6b7280, #4b5563)';
    }
    
    return `
        <div class="map-popup">
            <div class="popup-image-container">
                <div class="popup-loading">
                    <div class="popup-loading-spinner"></div>
                </div>
                <img src="${imageUrl}" 
                     alt="${isArabic ? poi.name_ar : poi.name_en}"
                     class="popup-image"
                     style="display: none;"
                     onload="this.style.display='block'; this.previousElementSibling.style.display='none';"
                     onerror="this.onerror=null; this.src='images/pois/default.jpg';">
            </div>
            <div class="popup-content">
                <div class="popup-header">
                    <h3>${isArabic ? poi.name_ar : poi.name_en}</h3>
                    <span class="type-badge" style="background: ${bgColor};">
                        ${getCategoryName(category)}
                    </span>
                </div>
                <p>${isArabic ? poi.description_ar : poi.description_en}</p>
                
                <div class="popup-info">
                    <div class="popup-rating">
                        <i class="fas fa-star"></i>
                        <span>4.2/5</span>
                    </div>
                    <div class="popup-hours">
                        <i class="fas fa-clock"></i>
                        <span>${isArabic ? 'مفتوح الآن' : 'Open now'}</span>
                    </div>
                </div>
                
                <div class="popup-meta">
                    <div class="popup-actions">
                        <button onclick="centerMapOnLocation(${poi.coordinates[0]}, ${poi.coordinates[1]})" 
                                class="popup-btn directions small">
                            <i class="fas fa-directions"></i>
                        </button>
                        <button onclick="openGoogleMapsForPOI(${poi.id})" 
                                class="popup-btn google small">
                            <i class="fab fa-google"></i>
                        </button>
                        <button onclick="showPOIDetails(${poi.id})" 
                                class="popup-btn details small">
                            <i class="fas fa-info"></i>
                        </button>
                        <button onclick="showContactInfo(${poi.id})" 
                                class="popup-btn" style="background: #8b5cf6;">
                            <i class="fas fa-phone"></i>
                            ${isArabic ? 'اتصال' : 'Contact'}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    `;
}

// إضافة عناصر التحكم في الخريطة
function addMapControls() {
    if (!map) return;
    
    try {
        // التحكم في طبقات الخريطة
        const baseLayers = {};
        Object.entries(MAP_LAYERS).forEach(([key, config]) => {
            const name = getCurrentLanguage() === 'ar' ? config.name_ar : config.name_en;
            baseLayers[name] = detailedLayers[key];
        });
        
        // طبقات نقاط الاهتمام
        const overlayLayers = {
            [getCurrentLanguage() === 'ar' ? 'الأماكن السياحية' : 'Tourist Destinations']: L.layerGroup(markers.filter(m => m.options.icon?.options?.className === 'destination-marker')),
            [getCurrentLanguage() === 'ar' ? 'نقاط الاهتمام' : 'Points of Interest']: L.layerGroup(markers.filter(m => m.options.icon?.options?.className === 'poi-marker-container'))
        };
        
        // إضافة عنصر التحكم في الطبقات
        L.control.layers(baseLayers, overlayLayers, {
            collapsed: false,
            position: 'topright'
        }).addTo(map);
        
        // إضافة زر البحث
        addSearchControl();
        
    } catch (error) {
        console.error('خطأ في إضافة عناصر التحكم:', error);
    }
}

// إضافة عنصر تحكم البحث
function addSearchControl() {
    const searchControl = L.control({ position: 'topleft' });
    
    searchControl.onAdd = function(map) {
        const div = L.DomUtil.create('div', 'search-control');
        div.innerHTML = `
            <div class="search-container">
                <input type="text" 
                       id="mapSearchInput" 
                       placeholder="${getCurrentLanguage() === 'ar' ? 'ابحث عن مكان...' : 'Search for a place...'}"
                       onkeypress="if(event.key === 'Enter') searchOnMap()">
                <button onclick="searchOnMap()">
                    <i class="fas fa-search"></i>
                </button>
            </div>
            <div id="searchResults" class="search-results"></div>
        `;
        return div;
    };
    
    searchControl.addTo(map);
}

// البحث على الخريطة
function searchOnMap() {
    const searchInput = document.getElementById('mapSearchInput');
    const searchResults = document.getElementById('searchResults');
    
    if (!searchInput || !searchResults) return;
    
    const query = searchInput.value.trim();
    if (!query) {
        searchResults.innerHTML = '';
        searchResults.style.display = 'none';
        return;
    }
    
    const isArabic = getCurrentLanguage() === 'ar';
    const results = [];
    
    // البحث في الأماكن السياحية
    if (window.touristDestinations) {
        window.touristDestinations.forEach(dest => {
            if (dest.name_ar.includes(query) || dest.name_en.toLowerCase().includes(query.toLowerCase())) {
                results.push({
                    type: 'destination',
                    data: dest,
                    name: isArabic ? dest.name_ar : dest.name_en,
                    description: isArabic ? dest.description_ar : dest.description_en,
                    coordinates: dest.coordinates
                });
            }
        });
    }
    
    // البحث في نقاط الاهتمام
    POIS.forEach(poi => {
        if (poi.name_ar.includes(query) || poi.name_en.toLowerCase().includes(query.toLowerCase())) {
            results.push({
                type: 'poi',
                data: poi,
                name: isArabic ? poi.name_ar : poi.name_en,
                description: isArabic ? poi.description_ar : poi.description_en,
                coordinates: poi.coordinates
            });
        }
    });
    
    // عرض النتائج
    if (results.length > 0) {
        let resultsHtml = '<div class="results-list">';
        results.forEach((result, index) => {
            const icon = result.type === 'destination' ? 
                (result.data.type === 'historical' ? 'landmark' : 'mountain') : 
                (result.data.icon || 'map-marker-alt');
            const color = result.type === 'destination' ? 
                (result.data.type === 'historical' ? '#8b5cf6' : '#10b981') : 
                getColorByCategory(result.data.category);
            
            resultsHtml += `
                <div class="result-item" onclick="zoomToSearchResult(${result.coordinates[0]}, ${result.coordinates[1]}, ${result.type === 'destination' ? result.data.id : result.data.id}, '${result.type}')">
                    <div class="result-icon" style="background-color: ${color};">
                        <i class="fas fa-${icon}"></i>
                    </div>
                    <div class="result-info">
                        <strong>${result.name}</strong>
                        <p>${result.description.substring(0, 60)}...</p>
                    </div>
                    <i class="fas fa-chevron-left"></i>
                </div>
            `;
        });
        resultsHtml += '</div>';
        
        searchResults.innerHTML = resultsHtml;
        searchResults.style.display = 'block';
    } else {
        searchResults.innerHTML = `
            <div class="no-results">
                <i class="fas fa-search"></i>
                <p>${isArabic ? 'لم يتم العثور على نتائج' : 'No results found'}</p>
            </div>
        `;
        searchResults.style.display = 'block';
    }
}

// التكبير إلى نتيجة البحث
function zoomToSearchResult(lat, lng, id, type) {
    centerMapOnLocation(lat, lng);
    
    // فتح النافذة المنبثقة المناسبة
    setTimeout(() => {
        markers.forEach(marker => {
            const latLng = marker.getLatLng();
            if (Math.abs(latLng.lat - lat) < 0.0001 && Math.abs(latLng.lng - lng) < 0.0001) {
                marker.openPopup();
            }
        });
    }, 500);
    
    // إخفاء نتائج البحث
    const searchResults = document.getElementById('searchResults');
    if (searchResults) {
        searchResults.style.display = 'none';
    }
}

// إضافة زر جوجل ماب داخل الخريطة
function addGoogleMapsButtonToMap() {
    if (!map) return;
    
    try {
        // إنشاء زر فتح الخريطة الحالية في جوجل ماب
        const openInGmapsBtn = L.control({ position: 'bottomright' });
        
        openInGmapsBtn.onAdd = function(map) {
            const div = L.DomUtil.create('div', 'open-current-in-gmaps');
            div.innerHTML = `
                <i class="fab fa-google"></i>
                <span data-lang="ar">فتح في جوجل ماب</span>
                <span data-lang="en" style="display:none">Open in Google Maps</span>
            `;
            
            L.DomEvent.on(div, 'click', function(e) {
                L.DomEvent.stopPropagation(e);
                openGoogleMapsWithCurrentView();
            });
            
            // تحديث النص عند تغيير اللغة
            const updateButtonText = function() {
                const isArabic = getCurrentLanguage() === 'ar';
                div.querySelector('[data-lang="ar"]').style.display = isArabic ? 'inline' : 'none';
                div.querySelector('[data-lang="en"]').style.display = isArabic ? 'none' : 'inline';
            };
            
            // مراقبة تغيير اللغة
            const langObserver = new MutationObserver(function(mutations) {
                mutations.forEach(function(mutation) {
                    if (mutation.attributeName === 'lang') {
                        updateButtonText();
                    }
                });
            });
            
            langObserver.observe(document.documentElement, { attributes: true });
            
            // التحديث الأولي
            updateButtonText();
            
            return div;
        };
        
        openInGmapsBtn.addTo(map);
        console.log('تم إضافة زر جوجل ماب داخل الخريطة');
        
    } catch (error) {
        console.error('خطأ في إضافة زر جوجل ماب:', error);
    }
}

// فتح معرض الصور للمكان
function openGallery(destinationId) {
    const place = window.touristDestinations?.find(d => d.id === destinationId);
    if (!place) return;
    
    const isArabic = getCurrentLanguage() === 'ar';
    const mainImage = getDestinationImage(destinationId);
    
    // إنشاء معرض بسيط
    const galleryHtml = `
        <div class="gallery-modal">
            <div class="gallery-header">
                <h3>${isArabic ? place.name_ar : place.name_en}</h3>
                <button onclick="closeModal()" class="close-btn">&times;</button>
            </div>
            <div class="gallery-main">
                <img src="${mainImage}" alt="${isArabic ? place.name_ar : place.name_en}" class="gallery-current-image">
            </div>
            <div class="gallery-controls">
                <button onclick="prevImage()" class="gallery-btn">
                    <i class="fas fa-chevron-right"></i>
                </button>
                <button onclick="nextImage()" class="gallery-btn">
                    <i class="fas fa-chevron-left"></i>
                </button>
            </div>
            <div class="gallery-footer">
                <p>${isArabic ? 'معرض الصور' : 'Photo Gallery'}</p>
            </div>
        </div>
    `;
    
    showModal(galleryHtml, 'gallery');
}

// عرض تفاصيل POI
function showPOIDetails(poiId) {
    const poi = POIS.find(p => p.id === poiId);
    if (!poi) return;
    
    const isArabic = getCurrentLanguage() === 'ar';
    const detailsHtml = `
        <div class="details-modal">
            <div class="details-header">
                <h3>${isArabic ? poi.name_ar : poi.name_en}</h3>
                <button onclick="closeModal()" class="close-btn">&times;</button>
            </div>
            <div class="details-body">
                <img src="${getPOIImage(poiId)}" alt="${isArabic ? poi.name_ar : poi.name_en}" class="details-image">
                <div class="details-content">
                    <p><strong>${isArabic ? 'الوصف:' : 'Description:'}</strong> ${isArabic ? poi.description_ar : poi.description_en}</p>
                    <p><strong>${isArabic ? 'الفئة:' : 'Category:'}</strong> ${getCategoryName(poi.category)}</p>
                    <p><strong>${isArabic ? 'الإحداثيات:' : 'Coordinates:'}</strong> ${poi.coordinates[0].toFixed(4)}, ${poi.coordinates[1].toFixed(4)}</p>
                </div>
            </div>
            <div class="details-footer">
                <button onclick="centerMapOnLocation(${poi.coordinates[0]}, ${poi.coordinates[1]})" class="details-btn">
                    <i class="fas fa-directions"></i>
                    ${isArabic ? 'التوجه إلى هنا' : 'Get Directions'}
                </button>
                <button onclick="openGoogleMapsForPOI(${poiId})" class="details-btn" style="background: #4285f4;">
                    <i class="fab fa-google"></i>
                    ${isArabic ? 'فتح في جوجل ماب' : 'Open in Google Maps'}
                </button>
            </div>
        </div>
    `;
    
    showModal(detailsHtml, 'details');
}

// عرض معلومات الاتصال
function showContactInfo(poiId) {
    const poi = POIS.find(p => p.id === poiId);
    if (!poi) return;
    
    const isArabic = getCurrentLanguage() === 'ar';
    const contactHtml = `
        <div class="contact-modal">
            <div class="contact-header">
                <h3>${isArabic ? 'معلومات الاتصال' : 'Contact Information'}</h3>
                <button onclick="closeModal()" class="close-btn">&times;</button>
            </div>
            <div class="contact-body">
                <div class="contact-item">
                    <i class="fas fa-phone"></i>
                    <div>
                        <strong>${isArabic ? 'الهاتف:' : 'Phone:'}</strong>
                        <p>+966 55 123 4567</p>
                    </div>
                </div>
                <div class="contact-item">
                    <i class="fas fa-clock"></i>
                    <div>
                        <strong>${isArabic ? 'ساعات العمل:' : 'Working Hours:'}</strong>
                        <p>${isArabic ? '8:00 ص - 11:00 م' : '8:00 AM - 11:00 PM'}</p>
                    </div>
                </div>
                <div class="contact-item">
                    <i class="fas fa-map-marker-alt"></i>
                    <div>
                        <strong>${isArabic ? 'العنوان:' : 'Address:'}</strong>
                        <p>${isArabic ? 'خيبر، منطقة المدينة المنورة' : 'Khaibar, Al Madinah Region'}</p>
                    </div>
                </div>
            </div>
        </div>
    `;
    
    showModal(contactHtml, 'contact');
}

// عرض نافذة منبثقة مخصصة
function showModal(content, type = 'default') {
    // إغلاق أي نافذة مفتوحة
    closeModal();
    
    // إنشاء عنصر modal
    const modal = document.createElement('div');
    modal.className = 'custom-modal';
    modal.innerHTML = content;
    
    // إضافة أنماط إذا لزم الأمر
    if (!document.getElementById('modal-styles')) {
        const styles = document.createElement('style');
        styles.id = 'modal-styles';
        styles.textContent = `
            .custom-modal {
                position: fixed;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                background: rgba(0,0,0,0.7);
                display: flex;
                justify-content: center;
                align-items: center;
                z-index: 10000;
                backdrop-filter: blur(5px);
            }
            
            .details-modal, .gallery-modal, .contact-modal {
                background: white;
                border-radius: 12px;
                width: 90%;
                max-width: 500px;
                box-shadow: 0 10px 30px rgba(0,0,0,0.3);
                overflow: hidden;
                animation: modalSlideIn 0.3s ease;
            }
            
            @keyframes modalSlideIn {
                from {
                    opacity: 0;
                    transform: translateY(-20px);
                }
                to {
                    opacity: 1;
                    transform: translateY(0);
                }
            }
            
            .details-header, .gallery-header, .contact-header {
                padding: 20px;
                border-bottom: 1px solid #e5e7eb;
                display: flex;
                justify-content: space-between;
                align-items: center;
                background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
                color: white;
            }
            
            .details-header h3, .gallery-header h3, .contact-header h3 {
                margin: 0;
                font-size: 18px;
            }
            
            .close-btn {
                background: none;
                border: none;
                font-size: 28px;
                cursor: pointer;
                color: white;
                width: 30px;
                height: 30px;
                display: flex;
                align-items: center;
                justify-content: center;
                border-radius: 50%;
                transition: background 0.2s;
            }
            
            .close-btn:hover {
                background: rgba(255,255,255,0.2);
            }
            
            .details-body, .contact-body {
                padding: 20px;
            }
            
            .details-image {
                width: 100%;
                height: 200px;
                object-fit: cover;
                border-radius: 8px;
                margin-bottom: 20px;
                box-shadow: 0 4px 10px rgba(0,0,0,0.1);
            }
            
            .details-content p, .contact-item {
                margin: 15px 0;
                color: #4b5563;
                line-height: 1.6;
            }
            
            .details-footer, .gallery-footer {
                padding: 20px;
                border-top: 1px solid #e5e7eb;
                display: flex;
                gap: 10px;
            }
            
            .details-btn {
                flex: 1;
                padding: 12px;
                border: none;
                border-radius: 8px;
                background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
                color: white;
                cursor: pointer;
                display: flex;
                align-items: center;
                justify-content: center;
                gap: 8px;
                font-weight: 500;
                transition: transform 0.2s, box-shadow 0.2s;
            }
            
            .details-btn:hover {
                transform: translateY(-2px);
                box-shadow: 0 5px 15px rgba(102, 126, 234, 0.4);
            }
            
            .gallery-main {
                padding: 20px;
                display: flex;
                justify-content: center;
                align-items: center;
                background: #000;
            }
            
            .gallery-current-image {
                max-width: 100%;
                max-height: 400px;
                object-fit: contain;
            }
            
            .gallery-controls {
                position: absolute;
                top: 50%;
                left: 0;
                right: 0;
                display: flex;
                justify-content: space-between;
                padding: 0 20px;
                transform: translateY(-50%);
            }
            
            .gallery-btn {
                background: rgba(255,255,255,0.2);
                border: none;
                width: 50px;
                height: 50px;
                border-radius: 50%;
                color: white;
                cursor: pointer;
                display: flex;
                align-items: center;
                justify-content: center;
                font-size: 20px;
                backdrop-filter: blur(10px);
                transition: background 0.2s;
            }
            
            .gallery-btn:hover {
                background: rgba(255,255,255,0.3);
            }
            
            .contact-item {
                display: flex;
                align-items: center;
                gap: 15px;
                padding: 15px;
                background: #f9fafb;
                border-radius: 8px;
                margin-bottom: 10px;
            }
            
            .contact-item i {
                font-size: 20px;
                color: #667eea;
                width: 30px;
            }
            
            .contact-item strong {
                display: block;
                color: #374151;
                margin-bottom: 5px;
                font-size: 14px;
            }
            
            .contact-item p {
                margin: 0;
                color: #6b7280;
                font-size: 14px;
            }
        `;
        document.head.appendChild(styles);
    }
    
    // إضافة إلى الجسم
    document.body.appendChild(modal);
    
    // إغلاق عند النقر خارج المحتوى
    modal.addEventListener('click', function(e) {
        if (e.target === modal) {
            closeModal();
        }
    });
    
    // إغلاق بمفتاح ESC
    document.addEventListener('keydown', function closeOnEsc(e) {
        if (e.key === 'Escape') {
            closeModal();
            document.removeEventListener('keydown', closeOnEsc);
        }
    });
}

// إغلاق النافذة المنبثقة
function closeModal() {
    const modal = document.querySelector('.custom-modal');
    if (modal) {
        modal.remove();
    }
}

// نظام المسار البسيط
function generateRouteOnMap(selectedDestinations) {
    try {
        // تنظيف المسار القديم
        clearRoute();
        
        if (!selectedDestinations || selectedDestinations.length === 0) {
            alert(getCurrentLanguage() === 'ar' ? 
                'يرجى اختيار أماكن لزيارتها أولاً' : 
                'Please select places to visit first');
            return false;
        }
        
        // إحداثيات الأماكن المختارة
        const coordinates = selectedDestinations.map(dest => dest.coordinates);
        
        // إضافة نقطة البداية (مركز خيبر)
        coordinates.unshift(KHAIBAR_CENTER);
        
        // إضافة علامات للمسار مع التصميم الجديد
        coordinates.forEach((coord, index) => {
            let iconHtml, className, markerType;
            
            if (index === 0) {
                // نقطة البداية
                iconHtml = '<i class="fas fa-play"></i>';
                className = 'route-marker start';
                markerType = 'start';
            } else if (index === coordinates.length - 1) {
                // نقطة النهاية
                iconHtml = '<i class="fas fa-flag-checkered"></i>';
                className = 'route-marker end';
                markerType = 'end';
            } else {
                // نقاط وسيطة
                iconHtml = `<span>${index}</span>`;
                className = 'route-marker waypoint';
                markerType = 'waypoint';
            }
            
            const marker = L.marker(coord, {
                icon: L.divIcon({
                    html: `
                        <div class="gm-marker ${markerType}">
                            <div class="marker-pin">
                                <div class="marker-icon">
                                    ${iconHtml}
                                </div>
                            </div>
                            <div class="marker-dot"></div>
                        </div>
                    `,
                    iconSize: [42, 42],
                    iconAnchor: [21, 42],
                    className: className
                })
            }).addTo(map);
            
            routeMarkers.push(marker);
            
            // إضافة نافذة منبثقة
            if (index === 0) {
                marker.bindPopup(getCurrentLanguage() === 'ar' ? 'نقطة البداية' : 'Starting Point');
            } else if (index === coordinates.length - 1) {
                marker.bindPopup(getCurrentLanguage() === 'ar' ? 'نقطة النهاية' : 'End Point');
            } else {
                const place = selectedDestinations[index - 1];
                marker.bindPopup(`
                    <div class="map-popup">
                        <h4>${getCurrentLanguage() === 'ar' ? place.name_ar : place.name_en}</h4>
                        <p>${getCurrentLanguage() === 'ar' ? 'محطة في المسار' : 'Route Stop'}</p>
                    </div>
                `);
            }
        });
        
        // رسم خط المسار
        routeLayer = L.polyline(coordinates, {
            color: '#f59e0b',
            weight: 5,
            opacity: 0.7,
            dashArray: '10, 10',
            lineJoin: 'round'
        }).addTo(map);
        
        // حساب المسافة والوقت
        const totalDistance = calculateTotalDistance(coordinates);
        const estimatedTime = Math.round((totalDistance / 40) * 60);
        
        // تحديث المعلومات
        updateRouteInfo(totalDistance, estimatedTime);
        
        // تكبير الخريطة لتناسب المسار
        const bounds = L.latLngBounds(coordinates);
        map.fitBounds(bounds.pad(0.1));
        
        console.log('تم إنشاء مسار لـ ' + selectedDestinations.length + ' أمكنة سياحية');
        return true;
        
    } catch (error) {
        console.error('خطأ في إنشاء المسار:', error);
        alert(getCurrentLanguage() === 'ar' ? 
            'حدث خطأ في إنشاء المسار' : 
            'Error generating route');
        return false;
    }
}

// حساب المسافة الإجمالية
function calculateTotalDistance(coordinates) {
    let totalDistance = 0;
    
    for (let i = 0; i < coordinates.length - 1; i++) {
        const lat1 = coordinates[i][0];
        const lon1 = coordinates[i][1];
        const lat2 = coordinates[i + 1][0];
        const lon2 = coordinates[i + 1][1];
        
        const distance = calculateHaversineDistance(lat1, lon1, lat2, lon2);
        totalDistance += distance;
    }
    
    return Math.round(totalDistance * 10) / 10;
}

// حساب المسافة باستخدام صيغة Haversine
function calculateHaversineDistance(lat1, lon1, lat2, lon2) {
    const R = 6371; // نصف قطر الأرض بالكيلومتر
    const dLat = toRad(lat2 - lat1);
    const dLon = toRad(lon2 - lon1);
    
    const a = Math.sin(dLat / 2) * Math.sin(dLat / 2) +
              Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) *
              Math.sin(dLon / 2) * Math.sin(dLon / 2);
    
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    const distance = R * c;
    
    return distance;
}

// تحويل الدرجات إلى راديان
function toRad(degrees) {
    return degrees * (Math.PI / 180);
}

// تحديث معلومات المسار
function updateRouteInfo(distance, time) {
    const routeInfoDiv = document.getElementById('routeInfo');
    if (routeInfoDiv) {
        const isArabic = getCurrentLanguage() === 'ar';
        
        routeInfoDiv.innerHTML = `
            <div class="route-info-card">
                <h3>${isArabic ? 'معلومات المسار' : 'Route Information'}</h3>
                <div class="route-stats">
                    <div class="route-stat">
                        <i class="fas fa-route"></i>
                        <div>
                            <span class="stat-value">${distance} كم</span>
                            <span class="stat-label">${isArabic ? 'المسافة الإجمالية' : 'Total Distance'}</span>
                        </div>
                    </div>
                    <div class="route-stat">
                        <i class="fas fa-clock"></i>
                        <div>
                            <span class="stat-value">${time} ${isArabic ? 'دقيقة' : 'min'}</span>
                            <span class="stat-label">${isArabic ? 'الوقت المقدر' : 'Estimated Time'}</span>
                        </div>
                    </div>
                </div>
                <button onclick="saveRouteToLocalStorage()" class="route-action-btn">
                    <i class="fas fa-save"></i>
                    ${isArabic ? 'حفظ المسار' : 'Save Route'}
                </button>
                <button onclick="shareRoute()" class="route-action-btn" style="background: #3b82f6;">
                    <i class="fas fa-share-alt"></i>
                    ${isArabic ? 'مشاركة' : 'Share'}
                </button>
                <button onclick="clearRoute()" class="route-action-btn" style="background: #ef4444;">
                    <i class="fas fa-trash"></i>
                    ${isArabic ? 'مسح المسار' : 'Clear Route'}
                </button>
            </div>
        `;
        
        routeInfoDiv.style.display = 'block';
    }
}

// حذف المسار الحالي
function clearRoute() {
    try {
        // إزالة خط المسار
        if (routeLayer && map) {
            map.removeLayer(routeLayer);
            routeLayer = null;
        }
        
        // إزالة علامات المسار
        routeMarkers.forEach(marker => {
            if (marker && map) {
                map.removeLayer(marker);
            }
        });
        routeMarkers = [];
        
        // إخفاء معلومات المسار
        const routeInfoDiv = document.getElementById('routeInfo');
        if (routeInfoDiv) {
            routeInfoDiv.style.display = 'none';
        }
        
        console.log('تم مسح المسار الحالي');
    } catch (error) {
        console.error('خطأ في مسح المسار:', error);
    }
}

// حفظ المسار في LocalStorage
function saveRouteToLocalStorage() {
    try {
        const savedRoutes = JSON.parse(localStorage.getItem('khaibar_saved_routes') || '[]');
        const currentRoute = getCurrentRouteData();
        
        if (currentRoute && currentRoute.stops.length > 0) {
            currentRoute.id = Date.now();
            currentRoute.date = new Date().toISOString();
            savedRoutes.push(currentRoute);
            
            localStorage.setItem('khaibar_saved_routes', JSON.stringify(savedRoutes));
            
            alert(getCurrentLanguage() === 'ar' ? 
                'تم حفظ المسار بنجاح' : 
                'Route saved successfully');
        }
    } catch (error) {
        console.error('خطأ في حفظ المسار:', error);
        alert(getCurrentLanguage() === 'ar' ? 
            'حدث خطأ في حفظ المسار' : 
            'Error saving route');
    }
}

// الحصول على بيانات المسار الحالي
function getCurrentRouteData() {
    if (routeMarkers.length < 2) return null;
    
    const stops = routeMarkers.slice(1, -1).map((marker, index) => {
        const latLng = marker.getLatLng();
        return {
            order: index + 1,
            coordinates: [latLng.lat, latLng.lng]
        };
    });
    
    return {
        stops: stops,
        distance: calculateRouteDistance(),
        createdAt: new Date().toISOString()
    };
}

// حساب مسافة المسار
function calculateRouteDistance() {
    if (routeMarkers.length < 2) return 0;
    
    let totalDistance = 0;
    for (let i = 0; i < routeMarkers.length - 1; i++) {
        const point1 = routeMarkers[i].getLatLng();
        const point2 = routeMarkers[i + 1].getLatLng();
        
        totalDistance += calculateHaversineDistance(
            point1.lat, point1.lng,
            point2.lat, point2.lng
        );
    }
    
    return Math.round(totalDistance * 10) / 10;
}

// مشاركة المسار
function shareRoute() {
    try {
        const routeData = getCurrentRouteData();
        if (!routeData) return;
        
        const shareText = getCurrentLanguage() === 'ar' ? 
            `مسار سياحي في خيبر - ${routeData.stops.length} محطات - ${routeData.distance} كم` :
            `Tourist route in Khaibar - ${routeData.stops.length} stops - ${routeData.distance} km`;
        
        const shareUrl = window.location.href.split('?')[0];
        
        // محاولة استخدام Web Share API إذا كان متاحاً
        if (navigator.share) {
            navigator.share({
                title: 'Khaibar Tourist Route',
                text: shareText,
                url: shareUrl
            });
        } else {
            // نسخ إلى الحافظة
            const textToCopy = `${shareText}\n${shareUrl}`;
            navigator.clipboard.writeText(textToCopy)
                .then(() => {
                    alert(getCurrentLanguage() === 'ar' ? 
                        'تم نسخ رابط المسار إلى الحافظة' : 
                        'Route link copied to clipboard');
                })
                .catch(err => {
                    console.error('Error copying to clipboard:', err);
                });
        }
    } catch (error) {
        console.error('خطأ في مشاركة المسار:', error);
    }
}

// مركزة الخريطة على موقع معين - النسخة المعدلة
function centerMapOnLocation(lat, lng) {
    try {
        if (map) {
            map.setView([lat, lng], 16);
            
            // إضافة علامة بتأثير الاهتزاز
            const marker = L.marker([lat, lng], {
                icon: L.divIcon({
                    html: `
                        <div class="gm-marker pulse-marker">
                            <div class="marker-pin">
                                <div class="marker-icon">
                                    <i class="fas fa-map-marker-alt"></i>
                                </div>
                            </div>
                            <div class="marker-dot"></div>
                        </div>
                    `,
                    iconSize: [42, 42],
                    iconAnchor: [21, 42]
                }),
                zIndexOffset: 1000
            }).addTo(map);
            
            // إزالة العلامة بعد 3 ثوان
            setTimeout(() => {
                if (marker && map) {
                    map.removeLayer(marker);
                }
            }, 3000);
        }
    } catch (error) {
        console.error('خطأ في مركزة الخريطة:', error);
    }
}

// فتح جوجل مابس للوجهة
function openGoogleMapsForPlace(id) {
    try {
        const place = window.touristDestinations?.find(d => d.id === id);
        if (place) {
            const url = `https://www.google.com/maps/search/?api=1&query=${place.coordinates[0]},${place.coordinates[1]}`;
            window.open(url, '_blank');
        }
    } catch (error) {
        console.error('خطأ في فتح جوجل مابس:', error);
    }
}

// فتح جوجل مابس لـ POI
function openGoogleMapsForPOI(id) {
    try {
        const poi = POIS.find(p => p.id === id);
        if (poi) {
            const url = `https://www.google.com/maps/search/?api=1&query=${poi.coordinates[0]},${poi.coordinates[1]}`;
            window.open(url, '_blank');
        }
    } catch (error) {
        console.error('خطأ في فتح جوجل مابس:', error);
    }
}

// فتح جوجل مابس مع العرض الحالي للخريطة
function openGoogleMapsWithCurrentView() {
    try {
        if (!map) return;
        
        const center = map.getCenter();
        const zoom = map.getZoom();
        
        const url = `https://www.google.com/maps/@${center.lat},${center.lng},${zoom}z`;
        window.open(url, '_blank');
    } catch (error) {
        console.error('خطأ في فتح جوجل مابس:', error);
    }
}

// وظائف المساعدة
function getColorByCategory(category) {
    const colors = {
        food: '#ef4444',
        accommodation: '#3b82f6',
        services: '#10b981',
        shopping: '#8b5cf6',
        transportation: '#f59e0b'
    };
    return colors[category] || '#6b7280';
}

function getIconByType(type) {
    const icons = {
        restaurant: 'utensils',
        cafe: 'coffee',
        hotel: 'hotel',
        hospital: 'hospital',
        police: 'shield-alt',
        market: 'shopping-basket',
        bank: 'university',
        mosque: 'mosque',
        parking: 'parking',
        gas: 'gas-pump'
    };
    return icons[type] || 'map-marker-alt';
}

function getCategoryName(category) {
    const isArabic = getCurrentLanguage() === 'ar';
    const categories = {
        food: isArabic ? 'طعام' : 'Food',
        accommodation: isArabic ? 'إقامة' : 'Accommodation',
        services: isArabic ? 'خدمات' : 'Services',
        shopping: isArabic ? 'تسوق' : 'Shopping',
        transportation: isArabic ? 'مواصلات' : 'Transportation'
    };
    return categories[category] || (isArabic ? 'أخرى' : 'Other');
}

// الحصول على اللغة الحالية
function getCurrentLanguage() {
    const langAttr = document.documentElement.getAttribute('lang');
    return langAttr || 'ar';
}

// تحديث الخريطة عند تغيير اللغة
document.addEventListener('languageChanged', function() {
    console.log('جاري تحديث الخريطة للغة الجديدة...');
    
    // إعادة إنشاء العلامات بتسميات اللغة الجديدة
    setTimeout(() => {
        // إزالة العلامات الحالية
        markers.forEach(marker => {
            if (marker && map) {
                map.removeLayer(marker);
            }
        });
        markers = [];
        
        // إضافة العلامات باللغة الجديدة
        addDestinationMarkers();
        addPOIMarkers();
        
        // تحديث أزرار التحكم
        addMapControls();
        
        console.log('تم تحديث الخريطة للغة: ' + getCurrentLanguage());
    }, 500);
});

// إظهار/إخفاء قائمة نقاط الاهتمام
function togglePOIList() {
    const poiList = document.getElementById('poiList');
    if (poiList) {
        const isVisible = poiList.style.display === 'block';
        poiList.style.display = isVisible ? 'none' : 'block';
        
        if (!isVisible) {
            renderPOIList();
        }
    }
}

// عرض قائمة نقاط الاهتمام
function renderPOIList() {
    const poiList = document.getElementById('poiList');
    if (!poiList) return;
    
    const isArabic = getCurrentLanguage() === 'ar';
    const groupedPOIs = {};
    
    // تجميع نقاط الاهتمام حسب الفئة
    POIS.forEach(poi => {
        if (!groupedPOIs[poi.category]) {
            groupedPOIs[poi.category] = [];
        }
        groupedPOIs[poi.category].push(poi);
    });
    
    let html = '<div class="poi-list-container">';
    html += '<h3>' + (isArabic ? 'نقاط الاهتمام' : 'Points of Interest') + '</h3>';
    
    for (const [category, pois] of Object.entries(groupedPOIs)) {
        const categoryName = getCategoryName(category);
        html += `
            <div class="poi-category">
                <h4>
                    <i class="fas fa-${getIconByType(category)}" style="color: ${getColorByCategory(category)};"></i>
                    ${categoryName}
                </h4>
        `;
        
        pois.forEach(poi => {
            html += `
                <div class="poi-item" onclick="centerMapOnLocation(${poi.coordinates[0]}, ${poi.coordinates[1]})">
                    <div class="poi-icon" style="background-color: ${getColorByCategory(category)};">
                        <i class="fas fa-${poi.icon}"></i>
                    </div>
                    <div class="poi-info">
                        <strong>${isArabic ? poi.name_ar : poi.name_en}</strong>
                        <small>${isArabic ? poi.description_ar : poi.description_en}</small>
                    </div>
                </div>
            `;
        });
        
        html += '</div>';
    }
    
    html += '</div>';
    poiList.innerHTML = html;
}

// تصدير الخريطة كصورة
function exportMapAsImage() {
    try {
        if (!map) return;
        
        html2canvas(document.getElementById('mapView'), {
            useCORS: true,
            allowTaint: true,
            backgroundColor: '#ffffff'
        }).then(canvas => {
            const link = document.createElement('a');
            link.download = `khaibar-map-${new Date().getTime()}.png`;
            link.href = canvas.toDataURL('image/png');
            link.click();
        });
    } catch (error) {
        console.error('خطأ في تصدير الخريطة:', error);
        alert(getCurrentLanguage() === 'ar' ? 
            'حدث خطأ في تصدير الخريطة' : 
            'Error exporting map');
    }
}

// إضافة مؤشر GPS (إذا كان متاحاً) - النسخة المعدلة
function addGPSControl() {
    if (!map) return;
    
    if (navigator.geolocation) {
        const gpsButton = L.control({ position: 'topleft' });
        
        gpsButton.onAdd = function(map) {
            const div = L.DomUtil.create('div', 'gps-control');
            div.innerHTML = `
                <button title="${getCurrentLanguage() === 'ar' ? 'موقعي الحالي' : 'My Location'}" 
                        onclick="locateUser()">
                    <i class="fas fa-location-crosshairs"></i>
                </button>
            `;
            return div;
        };
        
        gpsButton.addTo(map);
    }
}

// تحديد موقع المستخدم - النسخة المعدلة
function locateUser() {
    if (!navigator.geolocation) {
        alert(getCurrentLanguage() === 'ar' ? 
            'متصفحك لا يدعم خدمة الموقع' : 
            'Your browser does not support geolocation');
        return;
    }
    
    const isArabic = getCurrentLanguage() === 'ar';
    
    navigator.geolocation.getCurrentPosition(
        function(position) {
            const userLat = position.coords.latitude;
            const userLng = position.coords.longitude;
            
            // مركزة الخريطة على موقع المستخدم
            centerMapOnLocation(userLat, userLng);
            
            // إضافة علامة موقع المستخدم
            const userMarker = L.marker([userLat, userLng], {
                icon: L.divIcon({
                    html: `
                        <div class="gm-marker user-marker">
                            <div class="marker-pin">
                                <div class="marker-icon">
                                    <i class="fas fa-user"></i>
                                </div>
                            </div>
                            <div class="marker-dot"></div>
                        </div>
                    `,
                    iconSize: [42, 42],
                    iconAnchor: [21, 42],
                    className: 'user-marker-container'
                })
            }).addTo(map);
            
            userMarker.bindPopup(isArabic ? 'موقعك الحالي' : 'Your Current Location');
            markers.push(userMarker);
        },
        function(error) {
            console.error('خطأ في الحصول على الموقع:', error);
            alert(isArabic ? 
                'تعذر الحصول على موقعك. تأكد من تفعيل خدمات الموقع.' : 
                'Unable to get your location. Make sure location services are enabled.');
        },
        {
            enableHighAccuracy: true,
            timeout: 10000,
            maximumAge: 0
        }
    );
}

// تحديث حجم الخريطة عند تغيير حجم النافذة
window.addEventListener('resize', function() {
    if (map) {
        setTimeout(() => {
            map.invalidateSize();
        }, 200);
    }
});

// إضافة صور افتراضية في حال عدم وجودها
function addDefaultImages() {
    // إنشاء صور افتراضية (يمكن استبدالها بصور حقيقية)
    const defaultImages = [
        'images/destinations/default.jpg',
        'images/pois/default.jpg'
    ];
    
    defaultImages.forEach(imageUrl => {
        const img = new Image();
        img.src = imageUrl;
        img.onerror = function() {
            // إذا فشل تحميل الصورة الافتراضية، أنشئ صورة بديلة
            console.log('إنشاء صورة بديلة لـ:', imageUrl);
        };
    });
}

// تشغيل إضافة الصور الافتراضية
setTimeout(addDefaultImages, 1000);

// تصدير الوظائف العامة
window.MapFunctions = {
    initializeMap,
    generateRouteOnMap,
    clearRoute,
    centerMapOnLocation,
    searchOnMap,
    togglePOIList,
    exportMapAsImage,
    locateUser,
    addGPSControl,
    openGoogleMapsForPlace,
    openGoogleMapsForPOI,
    openGoogleMapsWithCurrentView,
    openGallery,
    showPOIDetails,
    showContactInfo,
    closeModal
};

console.log('تم تحميل نظام الخريطة بنجاح مع رموز جديدة مشابهة لجوجل ماب');