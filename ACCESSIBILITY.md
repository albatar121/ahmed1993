# دليل إمكانية الوصول - AHMED x ♿

## 🎯 نظرة عامة

دليل شامل لتحسين إمكانية الوصول في AHMED x، يغطي:
- **إمكانية الوصول للمكفوفين**: قارئات الشاشة، التنقل بالكيبورد
- **إمكانية الوصول للمعاقين حركياً**: التنقل بالكيبورد، اختصارات لوحة المفاتيح
- **إمكانية الوصول للمعاقين سمعياً**: نصوص بديلة، تسميات
- **إمكانية الوصول للمعاقين بصرياً**: تباين الألوان، أحجام الخطوط

## ♿ إمكانية الوصول للمكفوفين

### دعم قارئات الشاشة
**المتطلبات**:
- تسميات واضحة لجميع العناصر
- نصوص بديلة للصور
- هيكل منطقي للصفحة
- رسائل حالة واضحة

**التنفيذ**:
```html
<!-- تسمية واضحة للزر -->
<button id="generateBtn" aria-label="إنشاء بريد إلكتروني مؤقت جديد">
    إنشاء بريد
</button>

<!-- نص بديل للصورة -->
<img src="icon.svg" alt="أيقونة AHMED x" aria-hidden="true">

<!-- رسالة حالة -->
<div id="status" role="status" aria-live="polite">
    تم إنشاء البريد بنجاح
</div>
```

### التنقل بالكيبورد
**المتطلبات**:
- ترتيب منطقي للتبويب
- مؤشرات بصرية للعنصر النشط
- اختصارات لوحة المفاتيح
- قفز للعناصر الرئيسية

**التنفيذ**:
```css
/* مؤشر بصري للعنصر النشط */
button:focus,
input:focus,
select:focus {
    outline: 3px solid #6366f1;
    outline-offset: 2px;
    border-radius: 4px;
}

/* مؤشر للعنصر النشط */
.focus-visible {
    box-shadow: 0 0 0 3px rgba(99, 102, 241, 0.5);
}
```

```javascript
// اختصارات لوحة المفاتيح
document.addEventListener('keydown', (e) => {
    // Ctrl/Cmd + Enter لإنشاء بريد
    if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
        generateEmail();
    }
    
    // Ctrl/Cmd + C لنسخ البريد
    if ((e.ctrlKey || e.metaKey) && e.key === 'c') {
        copyEmail();
    }
    
    // Escape لإغلاق النوافذ
    if (e.key === 'Escape') {
        closeModals();
    }
});

// ترتيب التبويب
const focusableElements = 'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])';
const firstFocusableElement = document.querySelector(focusableElements);
const focusableContent = document.querySelectorAll(focusableElements);
const lastFocusableElement = focusableContent[focusableContent.length - 1];

// قفز للعناصر الرئيسية
document.addEventListener('keydown', (e) => {
    if (e.key === 'Tab') {
        if (e.shiftKey) {
            if (document.activeElement === firstFocusableElement) {
                lastFocusableElement.focus();
                e.preventDefault();
            }
        } else {
            if (document.activeElement === lastFocusableElement) {
                firstFocusableElement.focus();
                e.preventDefault();
            }
        }
    }
});
```

## 🎨 إمكانية الوصول للمعاقين بصرياً

### تباين الألوان
**المتطلبات**:
- نسبة تباين 4.5:1 على الأقل للنص العادي
- نسبة تباين 3:1 على الأقل للنص الكبير
- مؤشرات بصرية إضافية غير الألوان

**التنفيذ**:
```css
/* متغيرات الألوان مع تباين عالي */
:root {
    --primary-color: #6366f1;
    --primary-dark: #4f46e5;
    --primary-light: #a5b4fc;
    
    --text-primary: #1f2937;
    --text-secondary: #6b7280;
    --text-muted: #9ca3af;
    
    --background-primary: #ffffff;
    --background-secondary: #f9fafb;
    --background-accent: #f3f4f6;
    
    --border-color: #d1d5db;
    --border-focus: #6366f1;
    
    --success-color: #10b981;
    --error-color: #ef4444;
    --warning-color: #f59e0b;
}

/* تباين عالي للنص */
.text-primary {
    color: var(--text-primary);
    background-color: var(--background-primary);
}

.text-secondary {
    color: var(--text-secondary);
    background-color: var(--background-primary);
}

/* مؤشرات بصرية إضافية */
.button-primary {
    background-color: var(--primary-color);
    color: white;
    border: 2px solid var(--primary-color);
    box-shadow: 0 2px 4px rgba(99, 102, 241, 0.2);
}

.button-primary:hover {
    background-color: var(--primary-dark);
    border-color: var(--primary-dark);
    box-shadow: 0 4px 8px rgba(99, 102, 241, 0.3);
}
```

### أحجام الخطوط
**المتطلبات**:
- حجم خط أساسي 16px على الأقل
- إمكانية تكبير النص حتى 200%
- خطوط واضحة وقابلة للقراءة

**التنفيذ**:
```css
/* أحجام الخطوط الأساسية */
html {
    font-size: 16px;
}

body {
    font-size: 1rem;
    line-height: 1.6;
    font-family: 'Cairo', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
}

/* أحجام الخطوط المختلفة */
.text-xs { font-size: 0.75rem; }
.text-sm { font-size: 0.875rem; }
.text-base { font-size: 1rem; }
.text-lg { font-size: 1.125rem; }
.text-xl { font-size: 1.25rem; }
.text-2xl { font-size: 1.5rem; }
.text-3xl { font-size: 1.875rem; }

/* إمكانية تكبير النص */
@media (max-width: 768px) {
    html {
        font-size: 18px;
    }
}

/* دعم تكبير النص */
@media (prefers-reduced-motion: no-preference) {
    .text-zoomable {
        transition: font-size 0.2s ease;
    }
}
```

### مؤشرات بصرية
**المتطلبات**:
- مؤشرات بصرية إضافية غير الألوان
- رسائل خطأ واضحة
- مؤشرات النجاح

**التنفيذ**:
```css
/* مؤشرات بصرية إضافية */
.input-error {
    border-color: var(--error-color);
    border-width: 2px;
    box-shadow: 0 0 0 3px rgba(239, 68, 68, 0.1);
}

.input-error::before {
    content: "⚠️";
    margin-right: 0.5rem;
}

.input-success {
    border-color: var(--success-color);
    border-width: 2px;
    box-shadow: 0 0 0 3px rgba(16, 185, 129, 0.1);
}

.input-success::before {
    content: "✅";
    margin-right: 0.5rem;
}

/* رسائل خطأ واضحة */
.error-message {
    color: var(--error-color);
    background-color: rgba(239, 68, 68, 0.1);
    border: 1px solid var(--error-color);
    border-radius: 4px;
    padding: 0.75rem;
    margin-top: 0.5rem;
    font-weight: 500;
}

/* مؤشرات النجاح */
.success-message {
    color: var(--success-color);
    background-color: rgba(16, 185, 129, 0.1);
    border: 1px solid var(--success-color);
    border-radius: 4px;
    padding: 0.75rem;
    margin-top: 0.5rem;
    font-weight: 500;
}
```

## 🎵 إمكانية الوصول للمعاقين سمعياً

### نصوص بديلة
**المتطلبات**:
- نصوص بديلة لجميع الصور
- تسميات للوسائط
- نصوص للرسوم المتحركة

**التنفيذ**:
```html
<!-- نصوص بديلة للصور -->
<img src="logo.svg" alt="شعار AHMED x - خدمة البريد المؤقت" />

<!-- تسميات للوسائط -->
<video controls aria-label="فيديو تعليمي لاستخدام AHMED x">
    <source src="tutorial.mp4" type="video/mp4">
    <track kind="subtitles" src="tutorial-ar.vtt" srclang="ar" label="العربية">
    <track kind="subtitles" src="tutorial-en.vtt" srclang="en" label="English">
</video>

<!-- نصوص للرسوم المتحركة -->
<div class="loading-animation" aria-label="جاري التحميل، يرجى الانتظار">
    <div class="spinner"></div>
</div>
```

### تسميات واضحة
**المتطلبات**:
- تسميات واضحة لجميع النماذج
- رسائل حالة مسموعة
- تنبيهات صوتية

**التنفيذ**:
```html
<!-- تسميات واضحة للنماذج -->
<label for="emailType" class="form-label">
    نوع البريد الإلكتروني
    <span class="required" aria-label="مطلوب">*</span>
</label>
<select id="emailType" name="emailType" aria-describedby="emailTypeHelp">
    <option value="random">عشوائي</option>
    <option value="custom">مخصص</option>
    <option value="professional">مهني</option>
    <option value="funny">مضحك</option>
</select>
<div id="emailTypeHelp" class="form-help">
    اختر نوع البريد الإلكتروني الذي تريده
</div>

<!-- رسائل حالة مسموعة -->
<div id="status" role="status" aria-live="polite" aria-atomic="true">
    تم إنشاء البريد الإلكتروني بنجاح
</div>
```

## 🖱️ إمكانية الوصول للمعاقين حركياً

### التنقل بالكيبورد
**المتطلبات**:
- تنقل كامل بالكيبورد
- اختصارات لوحة المفاتيح
- مؤشرات بصرية للعنصر النشط

**التنفيذ**:
```javascript
// اختصارات لوحة المفاتيح
const shortcuts = {
    'Ctrl+Enter': 'إنشاء بريد جديد',
    'Ctrl+C': 'نسخ البريد',
    'Escape': 'إغلاق النوافذ',
    'Tab': 'التنقل بين العناصر',
    'Shift+Tab': 'التنقل العكسي',
    'Enter': 'تفعيل العنصر النشط',
    'Space': 'تفعيل الأزرار'
};

// عرض الاختصارات
function showShortcuts() {
    const shortcutsList = Object.entries(shortcuts)
        .map(([key, description]) => `<li><kbd>${key}</kbd>: ${description}</li>`)
        .join('');
    
    return `<ul>${shortcutsList}</ul>`;
}

// تسجيل الاختصارات
document.addEventListener('keydown', (e) => {
    // منع الاختصارات في حقول النص
    if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') {
        return;
    }
    
    // Ctrl+Enter لإنشاء بريد
    if (e.ctrlKey && e.key === 'Enter') {
        e.preventDefault();
        generateEmail();
    }
    
    // Ctrl+C لنسخ البريد
    if (e.ctrlKey && e.key === 'c') {
        e.preventDefault();
        copyEmail();
    }
    
    // Escape لإغلاق النوافذ
    if (e.key === 'Escape') {
        closeModals();
    }
});
```

### تحسين النقر
**المتطلبات**:
- مناطق نقر كبيرة بما يكفي
- مسافات كافية بين العناصر
- مؤشرات بصرية واضحة

**التنفيذ**:
```css
/* مناطق نقر كبيرة */
button,
.button,
.clickable {
    min-height: 44px;
    min-width: 44px;
    padding: 0.75rem 1rem;
    cursor: pointer;
    user-select: none;
}

/* مسافات كافية */
.form-group {
    margin-bottom: 1.5rem;
}

.form-control {
    margin-bottom: 0.75rem;
}

/* مؤشرات بصرية */
button:hover,
.button:hover,
.clickable:hover {
    transform: translateY(-1px);
    box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
}

button:active,
.button:active,
.clickable:active {
    transform: translateY(0);
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}
```

## 🧠 إمكانية الوصول المعرفية

### وضوح المحتوى
**المتطلبات**:
- لغة بسيطة وواضحة
- هيكل منطقي
- تعليمات واضحة

**التنفيذ**:
```html
<!-- لغة بسيطة وواضحة -->
<div class="instructions">
    <h3>كيفية الاستخدام:</h3>
    <ol>
        <li>اختر نوع البريد الإلكتروني</li>
        <li>اضبط الطول إذا أردت</li>
        <li>اضغط "إنشاء بريد"</li>
        <li>انسخ البريد الناتج</li>
    </ol>
</div>

<!-- تعليمات واضحة -->
<div class="form-help">
    <p>اختر نوع البريد الإلكتروني الذي يناسب احتياجاتك:</p>
    <ul>
        <li><strong>عشوائي:</strong> بريد عشوائي سريع</li>
        <li><strong>مخصص:</strong> بريد بكلمة مخصصة</li>
        <li><strong>مهني:</strong> بريد مناسب للعمل</li>
        <li><strong>مضحك:</strong> بريد بأسماء مضحكة</li>
    </ul>
</div>
```

### تقليل التشتيت
**المتطلبات**:
- تقليل الحركة
- إيقاف الرسوم المتحركة
- تركيز واضح

**التنفيذ**:
```css
/* تقليل الحركة */
@media (prefers-reduced-motion: reduce) {
    *,
    *::before,
    *::after {
        animation-duration: 0.01ms !important;
        animation-iteration-count: 1 !important;
        transition-duration: 0.01ms !important;
        scroll-behavior: auto !important;
    }
    
    .particle {
        display: none !important;
    }
    
    .floating-icon {
        animation: none !important;
    }
}

/* تركيز واضح */
.focus-visible {
    outline: 3px solid var(--primary-color);
    outline-offset: 2px;
    border-radius: 4px;
    box-shadow: 0 0 0 3px rgba(99, 102, 241, 0.3);
}

/* إيقاف الرسوم المتحركة */
.no-animation * {
    animation: none !important;
    transition: none !important;
}
```

## 🔧 أدوات اختبار إمكانية الوصول

### اختبار قارئات الشاشة
**الأدوات**:
- **NVDA** (Windows): قارئ شاشة مجاني
- **JAWS** (Windows): قارئ شاشة احترافي
- **VoiceOver** (macOS): قارئ شاشة مدمج
- **TalkBack** (Android): قارئ شاشة مدمج

**الاختبار**:
```javascript
// اختبار دعم قارئات الشاشة
function testScreenReader() {
    // اختبار ARIA labels
    const elements = document.querySelectorAll('[aria-label]');
    console.log('Elements with ARIA labels:', elements.length);
    
    // اختبار ARIA live regions
    const liveRegions = document.querySelectorAll('[aria-live]');
    console.log('ARIA live regions:', liveRegions.length);
    
    // اختبار ARIA describedby
    const describedElements = document.querySelectorAll('[aria-describedby]');
    console.log('Elements with descriptions:', describedElements.length);
}
```

### اختبار التباين
**الأدوات**:
- **WebAIM Contrast Checker**: فحص تباين الألوان
- **Colour Contrast Analyser**: تحليل التباين
- **Chrome DevTools**: فحص التباين المدمج

**الاختبار**:
```css
/* اختبار التباين */
.test-contrast {
    /* تباين عالي */
    color: #1f2937;
    background-color: #ffffff;
    
    /* تباين متوسط */
    color: #6b7280;
    background-color: #f9fafb;
    
    /* تباين منخفض */
    color: #9ca3af;
    background-color: #f3f4f6;
}
```

### اختبار التنقل بالكيبورد
**الاختبار**:
1. اضغط Tab للتنقل
2. اضغط Shift+Tab للتنقل العكسي
3. اضغط Enter لتفعيل العناصر
4. اضغط Escape لإغلاق النوافذ
5. تأكد من ترتيب منطقي

## 📱 إمكانية الوصول على الأجهزة المحمولة

### دعم اللمس
**المتطلبات**:
- مناطق لمس كبيرة
- مسافات كافية
- استجابة سريعة

**التنفيذ**:
```css
/* مناطق لمس كبيرة */
@media (max-width: 768px) {
    button,
    .button,
    .clickable {
        min-height: 48px;
        min-width: 48px;
        padding: 1rem;
        font-size: 1.1rem;
    }
    
    .form-control {
        min-height: 48px;
        font-size: 1rem;
    }
    
    .nav-item {
        padding: 1rem;
        margin: 0.25rem 0;
    }
}
```

### دعم الشاشات الصغيرة
**المتطلبات**:
- تصميم متجاوب
- أحجام خطوط مناسبة
- تنظيم منطقي

**التنفيذ**:
```css
/* تصميم متجاوب */
@media (max-width: 480px) {
    .container {
        padding: 1rem;
    }
    
    .hero-title {
        font-size: 1.5rem;
        line-height: 1.3;
    }
    
    .form-group {
        margin-bottom: 1rem;
    }
    
    .button-group {
        flex-direction: column;
        gap: 0.75rem;
    }
    
    .button {
        width: 100%;
        justify-content: center;
    }
}
```

## 🌐 دعم اللغات والثقافات

### دعم RTL
**المتطلبات**:
- دعم اللغة العربية
- اتجاه النص من اليمين لليسار
- تخطيط مناسب

**التنفيذ**:
```css
/* دعم RTL */
[dir="rtl"] {
    text-align: right;
}

[dir="rtl"] .form-group {
    direction: rtl;
}

[dir="rtl"] .button-icon {
    margin-left: 0;
    margin-right: 0.5rem;
}

[dir="rtl"] .floating-icon {
    animation-direction: reverse;
}
```

### دعم الثقافات المختلفة
**المتطلبات**:
- ألوان مناسبة
- رموز مفهومة
- تسميات واضحة

**التنفيذ**:
```css
/* ألوان مناسبة للثقافات المختلفة */
.theme-arabic {
    --primary-color: #6366f1;
    --accent-color: #f59e0b;
    --success-color: #10b981;
}

.theme-western {
    --primary-color: #3b82f6;
    --accent-color: #f97316;
    --success-color: #059669;
}

.theme-asian {
    --primary-color: #dc2626;
    --accent-color: #ea580c;
    --success-color: #16a34a;
}
```

## 📊 قياس إمكانية الوصول

### مقاييس الأداء
**المؤشرات**:
- نسبة العناصر القابلة للوصول
- وقت التنقل بالكيبورد
- دقة قارئات الشاشة
- رضا المستخدمين

**القياس**:
```javascript
// قياس إمكانية الوصول
function measureAccessibility() {
    const metrics = {
        totalElements: 0,
        accessibleElements: 0,
        keyboardNavigable: 0,
        screenReaderFriendly: 0
    };
    
    // حساب العناصر القابلة للوصول
    const allElements = document.querySelectorAll('*');
    metrics.totalElements = allElements.length;
    
    // حساب العناصر مع ARIA
    const ariaElements = document.querySelectorAll('[aria-label], [aria-describedby], [role]');
    metrics.accessibleElements = ariaElements.length;
    
    // حساب العناصر القابلة للتنقل بالكيبورد
    const keyboardElements = document.querySelectorAll('button, [href], input, select, textarea, [tabindex]');
    metrics.keyboardNavigable = keyboardElements.length;
    
    // حساب العناصر الصديقة لقارئات الشاشة
    const screenReaderElements = document.querySelectorAll('[aria-label], [aria-describedby], [role], label');
    metrics.screenReaderFriendly = screenReaderElements.length;
    
    return metrics;
}
```

### تقارير إمكانية الوصول
**التقارير**:
- تقرير يومي
- تقرير أسبوعي
- تقرير شهري
- تقرير سنوي

**المحتوى**:
```javascript
// إنشاء تقرير إمكانية الوصول
function generateAccessibilityReport() {
    const metrics = measureAccessibility();
    const report = {
        date: new Date().toISOString(),
        metrics: metrics,
        score: calculateScore(metrics),
        recommendations: generateRecommendations(metrics)
    };
    
    return report;
}

// حساب النتيجة
function calculateScore(metrics) {
    const accessibilityScore = (metrics.accessibleElements / metrics.totalElements) * 100;
    const keyboardScore = (metrics.keyboardNavigable / metrics.totalElements) * 100;
    const screenReaderScore = (metrics.screenReaderFriendly / metrics.totalElements) * 100;
    
    return {
        overall: Math.round((accessibilityScore + keyboardScore + screenReaderScore) / 3),
        accessibility: Math.round(accessibilityScore),
        keyboard: Math.round(keyboardScore),
        screenReader: Math.round(screenReaderScore)
    };
}
```

## 🚀 تحسينات مستقبلية

### ميزات متقدمة
**المخطط**:
- دعم الأوامر الصوتية
- تحكم بالعين
- واجهة دماغية
- واقع معزز

**التنفيذ**:
```javascript
// دعم الأوامر الصوتية
if ('webkitSpeechRecognition' in window) {
    const recognition = new webkitSpeechRecognition();
    recognition.lang = 'ar-SA';
    recognition.continuous = false;
    recognition.interimResults = false;
    
    recognition.onresult = (event) => {
        const command = event.results[0][0].transcript;
        executeVoiceCommand(command);
    };
    
    recognition.start();
}

// تنفيذ الأوامر الصوتية
function executeVoiceCommand(command) {
    const lowerCommand = command.toLowerCase();
    
    if (lowerCommand.includes('إنشاء') || lowerCommand.includes('بريد')) {
        generateEmail();
    } else if (lowerCommand.includes('نسخ') || lowerCommand.includes('كوبي')) {
        copyEmail();
    } else if (lowerCommand.includes('مساعدة') || lowerCommand.includes('help')) {
        showHelp();
    }
}
```

### اختبارات تلقائية
**المخطط**:
- اختبارات تلقائية لإمكانية الوصول
- تقارير تلقائية
- تنبيهات فورية
- تحسينات تلقائية

**التنفيذ**:
```javascript
// اختبار تلقائي لإمكانية الوصول
setInterval(() => {
    const report = generateAccessibilityReport();
    
    if (report.score.overall < 80) {
        console.warn('تحذير: انخفاض في إمكانية الوصول', report);
        notifyTeam(report);
    }
    
    // حفظ التقرير
    saveReport(report);
}, 60000); // كل دقيقة
```

---

## 📋 قائمة التحقق

### إمكانية الوصول الأساسية
- [ ] جميع الصور لها نصوص بديلة
- [ ] جميع النماذج لها تسميات
- [ ] جميع الأزرار لها نصوص وصفية
- [ ] التنقل يعمل بالكيبورد
- [ ] التباين يلبي المعايير

### إمكانية الوصول المتقدمة
- [ ] دعم قارئات الشاشة
- [ ] رسائل حالة واضحة
- [ ] اختصارات لوحة المفاتيح
- [ ] دعم الأجهزة المحمولة
- [ ] دعم اللغات المختلفة

### اختبار إمكانية الوصول
- [ ] اختبار بالكيبورد
- [ ] اختبار بقارئ الشاشة
- [ ] اختبار التباين
- [ ] اختبار على الأجهزة المحمولة
- [ ] اختبار اللغات المختلفة

---

**إمكانية الوصول حق للجميع! ♿** 