// بيانات السور (عينة - يمكن إكمال القائمة لتشمل 114 سورة)
const surahsData = [
    "الفاتحة", "البقرة", "آل عمران", "النساء", "المائدة", "الأنعام", "الأعراف", "الأنفال", "التوبة", "يونس",
    "هود", "يوسف", "الرعد", "إبراهيم", "الحجر", "النحل", "الإسراء", "الكهف", "مريم", "طه",
    "الأنبياء", "الحج", "المؤمنون", "النور", "الفرقان", "الشعراء", "النمل", "القصص", "العنكبوت", "الروم",
    "لقمان", "السجدة", "الأحزاب", "سبأ", "فاطر", "يس", "الصافات", "ص", "الزمر", "غافر",
    "فصلت", "الشورى", "الزخرف", "الدخان", "الجاثية", "الأحقاف", "محمد", "الفتح", "الحجرات", "ق",
    "الذاريات", "الطور", "النجم", "القمر", "الرحمن", "الواقعة", "الحديد", "المجادلة", "الحشر", "الممتحنة",
    "الصف", "الجمعة", "المنافقون", "التغابن", "الطلاق", "التحريم", "الملك", "القلم", "الحاقة", "المعارج",
    "نوح", "الجن", "المزمل", "المدثر", "القيامة", "الإنسان", "المرسلات", "النبأ", "النازعات", "عبس",
    "التكوير", "الإنفطار", "المطففين", "الإنشقاق", "البروج", "الطارق", "الأعلى", "الغاشية", "الفجر", "البلد",
    "الشمس", "الليل", "الضحى", "الشرح", "التين", "العلق", "القدر", "البينة", "الزلزلة", "العاديات",
    "القارعة", "التكاثر", "العصر", "الهمزة", "الفيل", "قريش", "الماعون", "الكوثر", "الكافرون", "النصر",
    "المسد", "الإخلاص", "الفلق", "الناس"
];

// المتغيرات العامة
let currentTab = 'surahs';
const contentArea = document.getElementById('content-area');
const progressBar = document.getElementById('progress-fill');
const progressText = document.getElementById('total-progress');

// عند تحميل الصفحة
document.addEventListener('DOMContentLoaded', () => {
    renderContent();
    updateProgress();
});

// دالة التبديل بين التبويبات
function switchTab(tabName) {
    currentTab = tabName;
    
    // تحديث أزرار التنقل
    document.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));
    event.target.classList.add('active');

    renderContent();
}

// دالة عرض المحتوى بناءً على التبويب الحالي
function renderContent() {
    contentArea.innerHTML = ''; // تنظيف المحتوى السابق

    if (currentTab === 'surahs') {
        surahsData.forEach((name, index) => {
            createCard(`surah-${index + 1}`, `${index + 1}. سورة ${name}`);
        });
    } 
    else if (currentTab === 'ajza') {
        for (let i = 1; i <= 30; i++) {
            createCard(`juz-${i}`, `الجزء ${i}`);
        }
    } 
    else if (currentTab === 'pages') {
        // مصحف المدينة 604 صفحة
        for (let i = 1; i <= 604; i++) {
            createCard(`page-${i}`, `صفحة ${i}`);
        }
    }
}

// دالة إنشاء البطاقة (Card)
function createCard(id, title) {
    const card = document.createElement('div');
    card.className = 'card';
    
    // التحقق مما إذا كان العنصر محفوظاً في LocalStorage
    const isCompleted = localStorage.getItem(id) === 'true';
    if (isCompleted) {
        card.classList.add('completed');
    }

    card.innerHTML = `
        <h3>${title}</h3>
        <div class="status">${isCompleted ? 'مكتمل' : 'غير مكتمل'}</div>
    `;

    // إضافة حدث النقر للحفظ/إلغاء الحفظ
    card.addEventListener('click', () => {
        toggleStatus(card, id);
    });

    contentArea.appendChild(card);
}

// دالة تغيير الحالة (حفظ / غير حفظ)
function toggleStatus(cardElement, id) {
    const wasCompleted = cardElement.classList.contains('completed');
    
    if (wasCompleted) {
        cardElement.classList.remove('completed');
        cardElement.querySelector('.status').innerText = 'غير مكتمل';
        localStorage.removeItem(id);
    } else {
        cardElement.classList.add('completed');
        cardElement.querySelector('.status').innerText = 'مكتمل';
        localStorage.setItem(id, 'true');
    }
    
    updateProgress(); // تحديث شريط التقدم عند كل تغيير
}

// دالة حساب وتحديث شريط التقدم
function updateProgress() {
    let totalItems = 0;
    let completedItems = 0;
    
    // نحن نحسب التقدم بناءً على عدد الصفحات (أدق معيار للحفظ)
    // أو يمكنك تغييره ليحسب بناءً على التبويب المفتوح حالياً
    
    // سنقوم هنا بحساب إجمالي العناصر المحفوظة في LocalStorage مقارنة بكل العناصر الممكنة
    // للتبسيط، سنحسب نسبة الإنجاز للتبويب الحالي فقط
    
    let prefix = '';
    if(currentTab === 'surahs') { totalItems = 114; prefix = 'surah-'; }
    else if(currentTab === 'ajza') { totalItems = 30; prefix = 'juz-'; }
    else if(currentTab === 'pages') { totalItems = 604; prefix = 'page-'; }

    for(let i=1; i<=totalItems; i++) {
        if(localStorage.getItem(`${prefix}${i}`) === 'true') {
            completedItems++;
        }
    }

    const percentage = totalItems === 0 ? 0 : Math.round((completedItems / totalItems) * 100);
    
    progressBar.style.width = `${percentage}%`;
    progressText.innerText = `${percentage}% (${currentTab === 'surahs' ? 'من السور' : currentTab === 'ajza' ? 'من الأجزاء' : 'من الصفحات'})`;
}
