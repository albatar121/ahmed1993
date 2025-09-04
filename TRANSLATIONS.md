# دليل الترجمة - AHMED x 🌍

## 🎯 نظرة عامة

AHMED x مصمم ليكون متعدد اللغات، مع التركيز على:
- **اللغة العربية**: اللغة الأساسية
- **اللغة الإنجليزية**: اللغة الثانوية
- **لغات أخرى**: قيد التطوير
- **سهولة الترجمة**: نظام ترجمة مرن

## 🌐 اللغات المدعومة

### اللغة الأساسية
- **العربية** ✅ (مكتملة)
  - اتجاه النص: RTL
  - الخط: Cairo
  - التصميم: محسن للعربية

### اللغات المدعومة
- **الإنجليزية** 🚧 (قيد التطوير)
  - اتجاه النص: LTR
  - الخط: Roboto
  - التصميم: محسن للإنجليزية

### اللغات المخططة
- **الفرنسية** 📋
- **الإسبانية** 📋
- **الألمانية** 📋
- **الصينية** 📋
- **اليابانية** 📋

## 🔧 نظام الترجمة

### هيكل الملفات
```
AHMED-x/
├── 📁 locales/
│   ├── 📄 ar.json          # العربية
│   ├── 📄 en.json          # الإنجليزية
│   ├── 📄 fr.json          # الفرنسية
│   ├── 📄 es.json          # الإسبانية
│   └── 📄 de.json          # الألمانية
├── 📁 assets/
│   ├── 📁 fonts/
│   │   ├── 📄 cairo.woff2  # خط عربي
│   │   └── 📄 roboto.woff2 # خط إنجليزي
│   └── 📁 images/
│       ├── 📄 ar-flag.png  # علم عربي
│       └── 📄 en-flag.png  # علم إنجليزي
└── 📁 src/
    ├── 📄 i18n.js          # نظام الترجمة
    └── 📄 language-switcher.js # مبدل اللغة
```

### ملف الترجمة العربية
```json
{
    "common": {
        "loading": "جاري التحميل...",
        "error": "خطأ",
        "success": "نجح",
        "cancel": "إلغاء",
        "save": "حفظ",
        "delete": "حذف",
        "edit": "تعديل",
        "close": "إغلاق"
    },
    "header": {
        "title": "AHMED x",
        "tagline": "بريد مؤقت متقدم - خارق ومتطور",
        "nav": {
            "home": "الرئيسية",
            "about": "حول",
            "contact": "اتصل بنا"
        }
    },
    "emailGenerator": {
        "title": "إنشاء بريد مؤقت",
        "type": {
            "label": "نوع البريد:",
            "random": "عشوائي",
            "custom": "مخصص",
            "professional": "مهني",
            "funny": "مضحك"
        },
        "length": {
            "label": "طول البريد:",
            "8": "8 أحرف",
            "12": "12 أحرف",
            "16": "16 أحرف",
            "20": "20 أحرف"
        },
        "generate": "إنشاء بريد جديد",
        "copy": "نسخ",
        "copied": "تم النسخ!"
    },
    "features": {
        "secure": {
            "title": "آمن 100%",
            "description": "بريد مؤقت لا يترك أثراً"
        },
        "fast": {
            "title": "سريع",
            "description": "إنشاء فوري بدون تسجيل"
        },
        "compatible": {
            "title": "متوافق",
            "description": "يعمل مع جميع المواقع"
        },
        "unlimited": {
            "title": "غير محدود",
            "description": "إنشاء بريدات لا نهائية"
        }
    },
    "footer": {
        "copyright": "© 2024 AHMED x - جميع الحقوق محفوظة",
        "social": {
            "twitter": "تويتر",
            "facebook": "فيسبوك",
            "instagram": "إنستغرام"
        }
    }
}
```

### ملف الترجمة الإنجليزية
```json
{
    "common": {
        "loading": "Loading...",
        "error": "Error",
        "success": "Success",
        "cancel": "Cancel",
        "save": "Save",
        "delete": "Delete",
        "edit": "Edit",
        "close": "Close"
    },
    "header": {
        "title": "AHMED x",
        "tagline": "Advanced Temporary Email - Revolutionary & Advanced",
        "nav": {
            "home": "Home",
            "about": "About",
            "contact": "Contact"
        }
    },
    "emailGenerator": {
        "title": "Generate Temporary Email",
        "type": {
            "label": "Email Type:",
            "random": "Random",
            "custom": "Custom",
            "professional": "Professional",
            "funny": "Funny"
        },
        "length": {
            "label": "Email Length:",
            "8": "8 characters",
            "12": "12 characters",
            "16": "16 characters",
            "20": "20 characters"
        },
        "generate": "Generate New Email",
        "copy": "Copy",
        "copied": "Copied!"
    },
    "features": {
        "secure": {
            "title": "100% Secure",
            "description": "Temporary email leaves no trace"
        },
        "fast": {
            "title": "Fast",
            "description": "Instant generation without registration"
        },
        "compatible": {
            "title": "Compatible",
            "description": "Works with all websites"
        },
        "unlimited": {
            "title": "Unlimited",
            "description": "Generate unlimited emails"
        }
    },
    "footer": {
        "copyright": "© 2024 AHMED x - All rights reserved",
        "social": {
            "twitter": "Twitter",
            "facebook": "Facebook",
            "instagram": "Instagram"
        }
    }
}
```

## 🚀 تنفيذ نظام الترجمة

### ملف i18n.js
```javascript
class I18n {
    constructor() {
        this.currentLocale = 'ar';
        this.fallbackLocale = 'ar';
        this.translations = {};
        this.loadedLocales = new Set();
    }
    
    // تحميل ملف الترجمة
    async loadLocale(locale) {
        if (this.loadedLocales.has(locale)) {
            return;
        }
        
        try {
            const response = await fetch(`/locales/${locale}.json`);
            const translations = await response.json();
            this.translations[locale] = translations;
            this.loadedLocales.add(locale);
        } catch (error) {
            console.error(`Failed to load locale: ${locale}`, error);
        }
    }
    
    // تغيير اللغة
    async setLocale(locale) {
        await this.loadLocale(locale);
        this.currentLocale = locale;
        
        // تحديث اتجاه النص
        document.documentElement.dir = this.getTextDirection(locale);
        document.documentElement.lang = locale;
        
        // تحديث الخط
        this.updateFont(locale);
        
        // تحديث النصوص
        this.updateTexts();
        
        // حفظ اللغة المفضلة
        localStorage.setItem('preferredLocale', locale);
        
        // إطلاق حدث تغيير اللغة
        window.dispatchEvent(new CustomEvent('localeChanged', { detail: locale }));
    }
    
    // الحصول على اتجاه النص
    getTextDirection(locale) {
        const rtlLocales = ['ar', 'he', 'fa', 'ur'];
        return rtlLocales.includes(locale) ? 'rtl' : 'ltr';
    }
    
    // تحديث الخط
    updateFont(locale) {
        const fonts = {
            ar: 'Cairo',
            en: 'Roboto',
            fr: 'Open Sans',
            es: 'Lato',
            de: 'Source Sans Pro'
        };
        
        document.documentElement.style.setProperty('--font-family', fonts[locale] || 'Cairo');
    }
    
    // الحصول على ترجمة
    t(key, params = {}) {
        const keys = key.split('.');
        let value = this.translations[this.currentLocale];
        
        for (const k of keys) {
            if (value && value[k]) {
                value = value[k];
            } else {
                // استخدام اللغة الاحتياطية
                value = this.getFallbackValue(keys);
                break;
            }
        }
        
        if (typeof value === 'string') {
            return this.interpolate(value, params);
        }
        
        return key;
    }
    
    // الحصول على قيمة احتياطية
    getFallbackValue(keys) {
        let value = this.translations[this.fallbackLocale];
        
        for (const k of keys) {
            if (value && value[k]) {
                value = value[k];
            } else {
                return null;
            }
        }
        
        return value;
    }
    
    // استبدال المتغيرات
    interpolate(text, params) {
        return text.replace(/\{(\w+)\}/g, (match, key) => {
            return params[key] || match;
        });
    }
    
    // تحديث النصوص
    updateTexts() {
        document.querySelectorAll('[data-i18n]').forEach(element => {
            const key = element.getAttribute('data-i18n');
            const params = this.parseParams(element);
            element.textContent = this.t(key, params);
        });
        
        document.querySelectorAll('[data-i18n-placeholder]').forEach(element => {
            const key = element.getAttribute('data-i18n-placeholder');
            element.placeholder = this.t(key);
        });
        
        document.querySelectorAll('[data-i18n-title]').forEach(element => {
            const key = element.getAttribute('data-i18n-title');
            element.title = this.t(key);
        });
    }
    
    // تحليل المعاملات
    parseParams(element) {
        const params = {};
        const dataAttributes = element.dataset;
        
        Object.keys(dataAttributes).forEach(key => {
            if (key.startsWith('i18nParam')) {
                const paramKey = key.replace('i18nParam', '').toLowerCase();
                params[paramKey] = dataAttributes[key];
            }
        });
        
        return params;
    }
    
    // الحصول على اللغة الحالية
    getCurrentLocale() {
        return this.currentLocale;
    }
    
    // الحصول على اللغات المتاحة
    getAvailableLocales() {
        return Array.from(this.loadedLocales);
    }
}

// إنشاء مثيل عالمي
window.i18n = new I18n();
```

### مبدل اللغة
```javascript
class LanguageSwitcher {
    constructor() {
        this.currentLocale = 'ar';
        this.availableLocales = [
            { code: 'ar', name: 'العربية', flag: '🇸🇦' },
            { code: 'en', name: 'English', flag: '🇺🇸' },
            { code: 'fr', name: 'Français', flag: '🇫🇷' },
            { code: 'es', name: 'Español', flag: '🇪🇸' },
            { code: 'de', name: 'Deutsch', flag: '🇩🇪' }
        ];
        
        this.init();
    }
    
    init() {
        this.createLanguageSelector();
        this.loadPreferredLocale();
        this.bindEvents();
    }
    
    // إنشاء مبدل اللغة
    createLanguageSelector() {
        const header = document.querySelector('.header');
        const languageSelector = document.createElement('div');
        languageSelector.className = 'language-selector';
        
        languageSelector.innerHTML = `
            <button class="language-btn" aria-label="تغيير اللغة">
                <span class="current-flag">🇸🇦</span>
                <span class="current-lang">العربية</span>
                <i class="fas fa-chevron-down"></i>
            </button>
            <div class="language-dropdown">
                ${this.availableLocales.map(locale => `
                    <button class="language-option" data-locale="${locale.code}">
                        <span class="flag">${locale.flag}</span>
                        <span class="name">${locale.name}</span>
                    </button>
                `).join('')}
            </div>
        `;
        
        header.appendChild(languageSelector);
    }
    
    // تحميل اللغة المفضلة
    loadPreferredLocale() {
        const preferredLocale = localStorage.getItem('preferredLocale') || 'ar';
        const browserLocale = navigator.language.split('-')[0];
        
        // اختيار اللغة المناسبة
        let locale = preferredLocale;
        if (!this.availableLocales.find(l => l.code === preferredLocale)) {
            locale = this.availableLocales.find(l => l.code === browserLocale)?.code || 'ar';
        }
        
        this.switchLanguage(locale);
    }
    
    // ربط الأحداث
    bindEvents() {
        const languageBtn = document.querySelector('.language-btn');
        const languageDropdown = document.querySelector('.language-dropdown');
        
        // فتح/إغلاق القائمة
        languageBtn.addEventListener('click', () => {
            languageDropdown.classList.toggle('show');
        });
        
        // إغلاق القائمة عند النقر خارجها
        document.addEventListener('click', (e) => {
            if (!e.target.closest('.language-selector')) {
                languageDropdown.classList.remove('show');
            }
        });
        
        // تغيير اللغة
        document.querySelectorAll('.language-option').forEach(option => {
            option.addEventListener('click', () => {
                const locale = option.dataset.locale;
                this.switchLanguage(locale);
                languageDropdown.classList.remove('show');
            });
        });
    }
    
    // تغيير اللغة
    async switchLanguage(locale) {
        if (locale === this.currentLocale) {
            return;
        }
        
        try {
            // تحديث اللغة
            await window.i18n.setLocale(locale);
            this.currentLocale = locale;
            
            // تحديث واجهة مبدل اللغة
            this.updateLanguageSelector();
            
            // تحديث النصوص
            this.updateTexts();
            
            // إعادة تهيئة التأثيرات
            this.reinitializeEffects();
            
        } catch (error) {
            console.error('Failed to switch language:', error);
        }
    }
    
    // تحديث مبدل اللغة
    updateLanguageSelector() {
        const currentLocale = this.availableLocales.find(l => l.code === this.currentLocale);
        const currentFlag = document.querySelector('.current-flag');
        const currentLang = document.querySelector('.current-lang');
        
        if (currentFlag && currentLang && currentLocale) {
            currentFlag.textContent = currentLocale.flag;
            currentLang.textContent = currentLocale.name;
        }
    }
    
    // تحديث النصوص
    updateTexts() {
        // تحديث النصوص الأساسية
        document.querySelectorAll('[data-i18n]').forEach(element => {
            const key = element.getAttribute('data-i18n');
            element.textContent = window.i18n.t(key);
        });
        
        // تحديث النصوص الديناميكية
        this.updateDynamicTexts();
    }
    
    // تحديث النصوص الديناميكية
    updateDynamicTexts() {
        // تحديث رسائل الترحيب
        const welcomeMessages = {
            ar: 'مرحباً بك في AHMED x! 🚀',
            en: 'Welcome to AHMED x! 🚀',
            fr: 'Bienvenue sur AHMED x! 🚀',
            es: '¡Bienvenido a AHMED x! 🚀',
            de: 'Willkommen bei AHMED x! 🚀'
        };
        
        // تحديث رسائل الخطأ
        const errorMessages = {
            ar: 'عذراً! الصفحة غير موجودة',
            en: 'Sorry! Page not found',
            fr: 'Désolé! Page non trouvée',
            es: '¡Lo siento! Página no encontrada',
            de: 'Entschuldigung! Seite nicht gefunden'
        };
    }
    
    // إعادة تهيئة التأثيرات
    reinitializeEffects() {
        // إعادة تهيئة تأثير الجزيئات
        if (window.pJSDom && window.pJSDom[0]) {
            window.pJSDom[0].pJS.fn.particlesRefresh();
        }
        
        // إعادة تهيئة الرسوم المتحركة
        this.reinitializeAnimations();
    }
    
    // إعادة تهيئة الرسوم المتحركة
    reinitializeAnimations() {
        // إزالة الرسوم المتحركة القديمة
        document.querySelectorAll('.animated').forEach(element => {
            element.classList.remove('animated');
        });
        
        // إعادة تشغيل الرسوم المتحركة
        setTimeout(() => {
            this.initializeAnimations();
        }, 100);
    }
    
    // تهيئة الرسوم المتحركة
    initializeAnimations() {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('animated');
                }
            });
        });
        
        document.querySelectorAll('.feature-card, .generator-card, .info-section').forEach(card => {
            observer.observe(card);
        });
    }
}

// إنشاء مبدل اللغة عند تحميل الصفحة
document.addEventListener('DOMContentLoaded', () => {
    new LanguageSwitcher();
});
```

## 🎨 تصميم متعدد اللغات

### CSS للغات المختلفة
```css
/* اتجاه النص */
[dir="rtl"] {
    text-align: right;
}

[dir="ltr"] {
    text-align: left;
}

/* الخطوط */
:root {
    --font-family: 'Cairo', sans-serif;
}

[lang="en"] {
    --font-family: 'Roboto', sans-serif;
}

[lang="fr"] {
    --font-family: 'Open Sans', sans-serif;
}

[lang="es"] {
    --font-family: 'Lato', sans-serif;
}

[lang="de"] {
    --font-family: 'Source Sans Pro', sans-serif;
}

/* مبدل اللغة */
.language-selector {
    position: relative;
    margin-left: 2rem;
}

.language-btn {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    padding: 0.5rem 1rem;
    background: rgba(255, 255, 255, 0.1);
    border: 1px solid rgba(255, 255, 255, 0.2);
    border-radius: 25px;
    color: white;
    cursor: pointer;
    transition: all 0.3s ease;
}

.language-btn:hover {
    background: rgba(255, 255, 255, 0.2);
}

.language-dropdown {
    position: absolute;
    top: 100%;
    right: 0;
    background: white;
    border-radius: 10px;
    box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
    padding: 0.5rem;
    min-width: 200px;
    opacity: 0;
    visibility: hidden;
    transform: translateY(-10px);
    transition: all 0.3s ease;
}

.language-dropdown.show {
    opacity: 1;
    visibility: visible;
    transform: translateY(0);
}

.language-option {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    width: 100%;
    padding: 0.75rem 1rem;
    border: none;
    background: none;
    cursor: pointer;
    border-radius: 5px;
    transition: background 0.3s ease;
}

.language-option:hover {
    background: #f8f9fa;
}

.flag {
    font-size: 1.2rem;
}

.name {
    font-weight: 500;
    color: #333;
}

/* اتجاه RTL */
[dir="rtl"] .language-selector {
    margin-left: 0;
    margin-right: 2rem;
}

[dir="rtl"] .language-dropdown {
    right: auto;
    left: 0;
}
```

## 📱 تحديث HTML

### إضافة data attributes
```html
<!-- النصوص الأساسية -->
<h1 data-i18n="header.title">AHMED x</h1>
<p data-i18n="header.tagline">بريد مؤقت متقدم - خارق ومتطور</p>

<!-- النصوص الديناميكية -->
<button data-i18n="emailGenerator.generate">إنشاء بريد جديد</button>
<span data-i18n="emailGenerator.copy">نسخ</span>

<!-- النصوص مع معاملات -->
<span data-i18n="common.welcome" data-i18n-param-name="أحمد">مرحباً {name}!</span>
```

### إضافة مبدل اللغة
```html
<!-- إضافة في header -->
<div class="language-selector">
    <button class="language-btn" aria-label="تغيير اللغة">
        <span class="current-flag">🇸🇦</span>
        <span class="current-lang">العربية</span>
        <i class="fas fa-chevron-down"></i>
    </button>
    <div class="language-dropdown">
        <button class="language-option" data-locale="ar">
            <span class="flag">🇸🇦</span>
            <span class="name">العربية</span>
        </button>
        <button class="language-option" data-locale="en">
            <span class="flag">🇺🇸</span>
            <span class="name">English</span>
        </button>
        <!-- المزيد من اللغات -->
    </div>
</div>
```

## 🔧 إعداد الخادم

### إعدادات Apache
```apache
# .htaccess
RewriteEngine On

# إعادة توجيه اللغات
RewriteRule ^(ar|en|fr|es|de)/?$ /?lang=$1 [L,QSA]

# إعادة توجيه الملفات الثابتة
RewriteCond %{REQUEST_FILENAME} !-f
RewriteCond %{REQUEST_FILENAME} !-d
RewriteRule ^(ar|en|fr|es|de)/(.*)$ /$2?lang=$1 [L,QSA]
```

### إعدادات Nginx
```nginx
# nginx.conf
location / {
    try_files $uri $uri/ /index.html;
}

location ~ ^/(ar|en|fr|es|de)/ {
    try_files $uri $uri/ /index.html;
}
```

## 📊 إحصائيات الترجمة

### حالة الترجمة
- **العربية**: 100% ✅
- **الإنجليزية**: 90% 🚧
- **الفرنسية**: 0% 📋
- **الإسبانية**: 0% 📋
- **الألمانية**: 0% 📋

### الكلمات المترجمة
- **العربية**: 150+ كلمة
- **الإنجليزية**: 135+ كلمة
- **الفرنسية**: 0 كلمة
- **الإسبانية**: 0 كلمة
- **الألمانية**: 0 كلمة

## 🤝 المساهمة في الترجمة

### كيفية المساهمة
1. **اختر اللغة**: اختر اللغة التي تريد ترجمتها
2. **انسخ الملف**: انسخ ملف الترجمة العربية
3. **ترجم النصوص**: ترجم جميع النصوص
4. **اختبر الترجمة**: تأكد من صحة الترجمة
5. **أرسل الترجمة**: أرسل الترجمة عبر Pull Request

### معايير الترجمة
- **الدقة**: تأكد من صحة الترجمة
- **الوضوح**: استخدم لغة واضحة ومفهومة
- **التناسق**: حافظ على تناسق المصطلحات
- **السياق**: تأكد من ملاءمة الترجمة للسياق

### أدوات الترجمة
- **Google Translate**: للترجمة الأولية
- **DeepL**: لترجمة أكثر دقة
- **Linguee**: للترجمة السياقية
- **Reverso**: للترجمة مع الأمثلة

## 📅 جدول التطوير

### المرحلة الأولى ✅
- [x] نظام الترجمة الأساسي
- [x] اللغة العربية
- [x] مبدل اللغة
- [x] التصميم المتجاوب

### المرحلة الثانية 🚧
- [ ] اللغة الإنجليزية
- [ ] اختبار الترجمة
- [ ] تحسين النظام
- [ ] إضافة لغات جديدة

### المرحلة الثالثة 📋
- [ ] الفرنسية
- [ ] الإسبانية
- [ ] الألمانية
- [ ] الصينية
- [ ] اليابانية

## 🎯 أفضل الممارسات

### عام
1. استخدم مفاتيح واضحة ومنظمة
2. حافظ على تناسق المصطلحات
3. اختبر الترجمة على أجهزة مختلفة
4. استخدم أدوات الترجمة الاحترافية
5. راجع الترجمة مع متحدثي اللغة الأصليين

### التقنية
1. استخدم نظام ترجمة مرن
2. حافظ على الأداء
3. استخدم التخزين المؤقت
4. اختبر التوافق
5. راقب الأخطاء

### التصميم
1. تأكد من ملاءمة النصوص
2. اختبر على أحجام شاشات مختلفة
3. تأكد من قراءة النصوص
4. استخدم خطوط مناسبة
5. اختبر اتجاه النص

---

## 📞 المساعدة

إذا كنت بحاجة إلى مساعدة في الترجمة:
- راجع ملف [CONTRIBUTING.md](CONTRIBUTING.md)
- اطرح سؤالاً في [Discussions](https://github.com/yourusername/ahmed-x-temp-mail/discussions)
- تواصل معنا عبر [Discord](https://discord.gg/your-server)

---

**الترجمة تجعل العالم أصغر! 🌍** 