# دليل التوثيق - AHMED x 📚

## 🎯 نظرة عامة

دليل شامل لتحسين التوثيق في AHMED x، يغطي:
- **توثيق الكود**: تعليقات، JSDoc، README
- **توثيق API**: وصف الواجهات، أمثلة الاستخدام
- **توثيق المستخدم**: دليل المستخدم، FAQ، فيديوهات
- **توثيق المطور**: دليل التطوير، أمثلة الكود

## 📝 توثيق الكود

### تعليقات JavaScript
**JSDoc Standards**:
```javascript
/**
 * إنشاء بريد إلكتروني مؤقت
 * @description ينشئ بريد إلكتروني مؤقت بناءً على النوع والطول المحددين
 * @param {string} type - نوع البريد الإلكتروني
 * @param {number} length - طول اسم المستخدم
 * @returns {string} البريد الإلكتروني المولد
 * @throws {Error} عندما يكون النوع أو الطول غير صحيح
 * @example
 * // إنشاء بريد عشوائي
 * const email = generateEmail('random', 8);
 * console.log(email); // "abc123xy@temp-mail.org"
 * 
 * // إنشاء بريد مهني
 * const professionalEmail = generateEmail('professional', 10);
 * console.log(professionalEmail); // "johnsmith@temp-mail.org"
 * @since 1.0.0
 * @author AHMED x Team
 */
function generateEmail(type = 'random', length = 8) {
    // التحقق من صحة المعاملات
    if (!['random', 'custom', 'professional', 'funny'].includes(type)) {
        throw new Error(`نوع البريد غير صحيح: ${type}`);
    }
    
    if (length < 3 || length > 20) {
        throw new Error(`الطول يجب أن يكون بين 3 و 20، القيمة الحالية: ${length}`);
    }
    
    // إنشاء اسم المستخدم
    const username = generateUsername(type, length);
    
    // اختيار نطاق عشوائي
    const domain = selectRandomDomain();
    
    return `${username}@${domain}`;
}

/**
 * إنشاء اسم مستخدم بناءً على النوع
 * @private
 * @param {string} type - نوع البريد
 * @param {number} length - الطول المطلوب
 * @returns {string} اسم المستخدم
 * @see {@link generateEmail}
 */
function generateUsername(type, length) {
    switch (type) {
        case 'random':
            return generateRandomUsername(length);
        case 'custom':
            return generateCustomUsername(length);
        case 'professional':
            return generateProfessionalUsername(length);
        case 'funny':
            return generateFunnyUsername(length);
        default:
            return generateRandomUsername(length);
    }
}

/**
 * إنشاء اسم مستخدم عشوائي
 * @private
 * @param {number} length - طول الاسم
 * @returns {string} اسم المستخدم العشوائي
 */
function generateRandomUsername(length) {
    const chars = 'abcdefghijklmnopqrstuvwxyz0123456789';
    let result = '';
    
    for (let i = 0; i < length; i++) {
        result += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    
    return result;
}
```

**Inline Comments**:
```javascript
// التحقق من دعم Service Worker
if ('serviceWorker' in navigator) {
    // تسجيل Service Worker عند تحميل الصفحة
    window.addEventListener('load', async () => {
        try {
            const registration = await navigator.serviceWorker.register('/service-worker.js');
            console.log('تم تسجيل Service Worker بنجاح:', registration.scope);
        } catch (error) {
            console.error('فشل في تسجيل Service Worker:', error);
        }
    });
}

// تهيئة التأثيرات البصرية
function initParticleEffects() {
    // تحميل مكتبة particles.js
    if (typeof particlesJS !== 'undefined') {
        particlesJS('particles-js', {
            particles: {
                number: { value: 80 }, // عدد الجزيئات
                color: { value: '#ffffff' }, // لون الجزيئات
                shape: { type: 'circle' }, // شكل الجزيئات
                opacity: { value: 0.5 }, // شفافية الجزيئات
                size: { value: 3 }, // حجم الجزيئات
                move: {
                    enable: true,
                    speed: 2, // سرعة الحركة
                    direction: 'none', // اتجاه الحركة
                    random: true, // حركة عشوائية
                    straight: false, // حركة مستقيمة
                    out_mode: 'out', // سلوك عند الخروج من الشاشة
                    bounce: false // ارتداد من الحدود
                }
            },
            interactivity: {
                detect_on: 'canvas', // اكتشاف التفاعل
                events: {
                    onhover: {
                        enable: true,
                        mode: 'repulse' // تأثير عند التمرير
                    },
                    onclick: {
                        enable: true,
                        mode: 'push' // تأثير عند النقر
                    },
                    resize: true // إعادة الحجم
                }
            },
            retina_detect: true // اكتشاف الشاشات عالية الدقة
        });
    }
}
```

### تعليقات CSS
**CSS Documentation**:
```css
/* ==========================================================================
   Layout Components
   ========================================================================== */

/**
 * Header Component
 * 
 * يحتوي على شريط التنقل الرئيسي واللوجو
 * يستخدم Flexbox للتخطيط
 * 
 * @example
 * <header class="site-header">
 *   <nav class="main-navigation">...</nav>
 * </header>
 */

.site-header {
  position: sticky; /* يبقى في الأعلى عند التمرير */
  top: 0;
  z-index: 100; /* أعلى من باقي العناصر */
  background-color: var(--background-primary);
  border-bottom: 1px solid var(--border-color);
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1); /* ظل خفيف */
}

/**
 * Main Navigation
 * 
 * قائمة التنقل الرئيسية
 * تستجيب للشاشات الصغيرة
 */

.main-navigation {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 1rem 0;
  max-width: 1200px;
  margin: 0 auto;
}

/* ==========================================================================
   Form Components
   ========================================================================== */

/**
 * Form Group
 * 
 * مجموعة من حقول النموذج
 * يحتوي على التسمية وحقل الإدخال
 * 
 * @example
 * <div class="form-group">
 *   <label class="form-label">البريد الإلكتروني</label>
 *   <input type="email" class="form-control">
 * </div>
 */

.form-group {
  margin-bottom: 1.5rem; /* مسافة بين المجموعات */
}

.form-label {
  display: block;
  margin-bottom: 0.5rem;
  font-weight: 600;
  color: var(--text-primary);
  font-size: 0.875rem; /* 14px */
  text-transform: capitalize; /* أول حرف كبير */
}

.form-control {
  width: 100%;
  padding: 0.75rem; /* 12px */
  border: 1px solid var(--border-color);
  border-radius: var(--border-radius);
  font-size: 1rem; /* 16px */
  transition: all 0.2s ease; /* انتقال سلس */
  background-color: var(--background-primary);
}

.form-control:focus {
  outline: none;
  border-color: var(--primary-color);
  box-shadow: 0 0 0 3px rgba(99, 102, 241, 0.1); /* حلقة تركيز */
}

/* ==========================================================================
   Button Components
   ========================================================================== */

/**
 * Button Base
 * 
 * النمط الأساسي للأزرار
 * يستخدم CSS Variables للألوان
 */

.button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 0.75rem 1.5rem;
  border: none;
  border-radius: var(--border-radius);
  font-weight: 600;
  font-size: 1rem;
  cursor: pointer;
  transition: all 0.2s ease;
  text-decoration: none;
  user-select: none; /* منع تحديد النص */
}

/**
 * Button Variants
 * 
 * أنواع مختلفة من الأزرار
 * كل نوع له لون ووظيفة مختلفة
 */

.button--primary {
  background-color: var(--primary-color);
  color: white;
}

.button--primary:hover {
  background-color: var(--primary-dark);
  transform: translateY(-1px); /* حركة صغيرة للأعلى */
  box-shadow: 0 4px 8px rgba(99, 102, 241, 0.3);
}

.button--secondary {
  background-color: var(--secondary-color);
  color: white;
}

.button--outline {
  background-color: transparent;
  color: var(--primary-color);
  border: 2px solid var(--primary-color);
}

.button--outline:hover {
  background-color: var(--primary-color);
  color: white;
}

/* ==========================================================================
   Responsive Design
   ========================================================================== */

/**
 * Mobile First Approach
 * 
 * التصميم يبدأ من الشاشات الصغيرة
 * ثم يتم تحسينه للشاشات الكبيرة
 */

/* الشاشات الصغيرة (الهواتف) */
@media (max-width: 480px) {
  .container {
    padding: 0 1rem; /* مسافة أقل للشاشات الصغيرة */
  }
  
  .hero-title {
    font-size: 1.5rem; /* خط أصغر للشاشات الصغيرة */
    line-height: 1.3;
  }
  
  .button {
    width: 100%; /* أزرار بعرض كامل */
    justify-content: center;
  }
}

/* الشاشات المتوسطة (الأجهزة اللوحية) */
@media (min-width: 481px) and (max-width: 768px) {
  .hero-title {
    font-size: 2rem;
  }
  
  .form-group {
    margin-bottom: 1.5rem;
  }
}

/* الشاشات الكبيرة (الحواسيب) */
@media (min-width: 769px) {
  .hero-title {
    font-size: 3rem;
  }
  
  .container {
    max-width: 1200px;
    margin: 0 auto;
  }
}
```

### تعليقات HTML
**HTML Documentation**:
```html
<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
    <!-- Meta Tags الأساسية -->
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="description" content="أفضل موقع بريد مؤقت مجاني وآمن">
    <meta name="keywords" content="بريد مؤقت, بريد مهمل, temp mail, disposable email">
    <meta name="author" content="AHMED x Team">
    
    <!-- Open Graph Tags للشبكات الاجتماعية -->
    <meta property="og:title" content="AHMED x - أفضل موقع بريد مؤقت">
    <meta property="og:description" content="أنشئ بريد إلكتروني مؤقت مجاني وآمن في ثوان">
    <meta property="og:type" content="website">
    <meta property="og:url" content="https://yourdomain.com">
    <meta property="og:image" content="https://yourdomain.com/og-image.jpg">
    
    <!-- Twitter Card Tags -->
    <meta name="twitter:card" content="summary_large_image">
    <meta name="twitter:title" content="AHMED x - أفضل موقع بريد مؤقت">
    <meta name="twitter:description" content="أنشئ بريد إلكتروني مؤقت مجاني وآمن في ثوان">
    
    <!-- PWA Meta Tags -->
    <meta name="theme-color" content="#6366f1">
    <meta name="apple-mobile-web-app-capable" content="yes">
    <meta name="apple-mobile-web-app-status-bar-style" content="default">
    <meta name="apple-mobile-web-app-title" content="AHMED x">
    
    <!-- Title -->
    <title>AHMED x - أفضل موقع بريد مؤقت مجاني وآمن</title>
    
    <!-- Favicon -->
    <link rel="icon" type="image/x-icon" href="/favicon.ico">
    
    <!-- Stylesheets -->
    <link rel="stylesheet" href="/style.css">
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Cairo:wght@300;400;600;700&display=swap" rel="stylesheet">
    
    <!-- PWA Manifest -->
    <link rel="manifest" href="/manifest.json">
</head>
<body>
    <!-- Header Section -->
    <header class="site-header" role="banner">
        <nav class="main-navigation" role="navigation" aria-label="التنقل الرئيسي">
            <div class="container">
                <!-- Logo -->
                <div class="logo">
                    <a href="/" aria-label="الرئيسية - AHMED x">
                        <h1 class="logo-text">AHMED x</h1>
                    </a>
                </div>
                
                <!-- Navigation Menu -->
                <ul class="nav-list" role="menubar">
                    <li class="nav-item" role="none">
                        <a href="/" class="nav-link" role="menuitem">الرئيسية</a>
                    </li>
                    <li class="nav-item" role="none">
                        <a href="/about" class="nav-link" role="menuitem">حول الموقع</a>
                    </li>
                    <li class="nav-item" role="none">
                        <a href="/contact" class="nav-link" role="menuitem">اتصل بنا</a>
                    </li>
                </ul>
            </div>
        </nav>
    </header>

    <!-- Main Content -->
    <main class="main-content" role="main">
        <!-- Hero Section -->
        <section class="hero-section" aria-labelledby="hero-title">
            <div class="container">
                <h1 id="hero-title" class="hero-title">
                    AHMED x
                </h1>
                <p class="hero-description">
                    أفضل موقع بريد مؤقت مجاني وآمن
                </p>
                
                <!-- Email Generator Form -->
                <div class="email-generator" role="form" aria-labelledby="generator-title">
                    <h2 id="generator-title" class="generator-title">
                        أنشئ بريدك المؤقت الآن
                    </h2>
                    
                    <form class="generator-form" id="emailForm">
                        <!-- Email Type Selection -->
                        <div class="form-group">
                            <label for="emailType" class="form-label">
                                نوع البريد الإلكتروني
                                <span class="required" aria-label="مطلوب">*</span>
                            </label>
                            <select id="emailType" name="emailType" class="form-control" required>
                                <option value="random">عشوائي</option>
                                <option value="custom">مخصص</option>
                                <option value="professional">مهني</option>
                                <option value="funny">مضحك</option>
                            </select>
                            <div class="form-help">
                                اختر نوع البريد الإلكتروني الذي يناسب احتياجاتك
                            </div>
                        </div>
                        
                        <!-- Username Length -->
                        <div class="form-group">
                            <label for="usernameLength" class="form-label">
                                طول اسم المستخدم
                            </label>
                            <input 
                                type="range" 
                                id="usernameLength" 
                                name="usernameLength" 
                                min="3" 
                                max="20" 
                                value="8" 
                                class="form-range"
                                aria-describedby="length-help"
                            >
                            <div class="form-help" id="length-help">
                                الطول الحالي: <span id="lengthValue">8</span> أحرف
                            </div>
                        </div>
                        
                        <!-- Generate Button -->
                        <button type="submit" class="button button--primary" id="generateBtn">
                            <i class="fas fa-magic button__icon" aria-hidden="true"></i>
                            إنشاء بريد
                        </button>
                    </form>
                    
                    <!-- Generated Email Display -->
                    <div class="email-result" id="emailResult" aria-live="polite" hidden>
                        <h3 class="result-title">البريد المولد:</h3>
                        <div class="email-display">
                            <span class="email-text" id="generatedEmail"></span>
                            <button class="button button--secondary copy-btn" id="copyBtn" aria-label="نسخ البريد">
                                <i class="fas fa-copy" aria-hidden="true"></i>
                                نسخ
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </section>
        
        <!-- Features Section -->
        <section class="features-section" aria-labelledby="features-title">
            <div class="container">
                <h2 id="features-title" class="section-title">مميزات AHMED x</h2>
                <div class="features-grid">
                    <article class="feature-card">
                        <div class="feature-icon">
                            <i class="fas fa-bolt" aria-hidden="true"></i>
                        </div>
                        <h3 class="feature-title">إنشاء فوري</h3>
                        <p class="feature-description">
                            أنشئ بريد مؤقت في أقل من 3 ثوان
                        </p>
                    </article>
                    
                    <article class="feature-card">
                        <div class="feature-icon">
                            <i class="fas fa-globe" aria-hidden="true"></i>
                        </div>
                        <h3 class="feature-title">مقبول عالمياً</h3>
                        <p class="feature-description">
                            مقبول في جميع المواقع والتطبيقات
                        </p>
                    </article>
                    
                    <article class="feature-card">
                        <div class="feature-icon">
                            <i class="fas fa-shield-alt" aria-hidden="true"></i>
                        </div>
                        <h3 class="feature-title">آمن 100%</h3>
                        <p class="feature-description">
                            لا تتبع ولا تخزن بياناتك
                        </p>
                    </article>
                </div>
            </div>
        </section>
    </main>

    <!-- Footer -->
    <footer class="site-footer" role="contentinfo">
        <div class="container">
            <div class="footer-content">
                <div class="footer-section">
                    <h3 class="footer-title">AHMED x</h3>
                    <p class="footer-description">
                        أفضل موقع بريد مؤقت مجاني وآمن
                    </p>
                </div>
                
                <div class="footer-section">
                    <h4 class="footer-subtitle">روابط سريعة</h4>
                    <ul class="footer-links">
                        <li><a href="/privacy">سياسة الخصوصية</a></li>
                        <li><a href="/terms">شروط الاستخدام</a></li>
                        <li><a href="/support">الدعم</a></li>
                    </ul>
                </div>
                
                <div class="footer-section">
                    <h4 class="footer-subtitle">تواصل معنا</h4>
                    <ul class="footer-links">
                        <li><a href="mailto:info@yourdomain.com">info@yourdomain.com</a></li>
                        <li><a href="/contact">اتصل بنا</a></li>
                    </ul>
                </div>
            </div>
            
            <div class="footer-bottom">
                <p class="copyright">
                    © 2024 AHMED x. جميع الحقوق محفوظة.
                </p>
            </div>
        </div>
    </footer>

    <!-- Particle Effects Background -->
    <div id="particles-js" class="particles-background" aria-hidden="true"></div>
    
    <!-- Scripts -->
    <script src="https://cdn.jsdelivr.net/particles.js/2.0.0/particles.min.js"></script>
    <script src="/script.js"></script>
</body>
</html>
```

## 🔌 توثيق API

### وصف الواجهات
**API Documentation**:
```javascript
/**
 * Email Generator API
 * 
 * واجهة برمجة التطبيقات لإنشاء البريد المؤقت
 * 
 * @version 1.0.0
 * @baseURL https://api.yourdomain.com/v1
 * @author AHMED x Team
 */

/**
 * إنشاء بريد مؤقت جديد
 * 
 * @endpoint POST /emails
 * @description ينشئ بريد إلكتروني مؤقت بناءً على المعاملات المحددة
 * 
 * @param {Object} requestBody - بيانات الطلب
 * @param {string} requestBody.type - نوع البريد (random, custom, professional, funny)
 * @param {number} requestBody.length - طول اسم المستخدم (3-20)
 * @param {string} [requestBody.customWord] - كلمة مخصصة (مطلوب إذا كان النوع custom)
 * 
 * @returns {Object} استجابة النجاح
 * @returns {string} returns.email - البريد الإلكتروني المولد
 * @returns {string} returns.username - اسم المستخدم
 * @returns {string} returns.domain - النطاق المستخدم
 * @returns {string} returns.type - نوع البريد
 * @returns {string} returns.createdAt - وقت الإنشاء
 * 
 * @throws {400} BadRequest - عندما تكون المعاملات غير صحيحة
 * @throws {429} TooManyRequests - عند تجاوز حد الطلبات
 * @throws {500} InternalServerError - عند حدوث خطأ في الخادم
 * 
 * @example
 * // إنشاء بريد عشوائي
 * const response = await fetch('/api/v1/emails', {
 *   method: 'POST',
 *   headers: { 'Content-Type': 'application/json' },
 *   body: JSON.stringify({
 *     type: 'random',
 *     length: 8
 *   })
 * });
 * 
 * const email = await response.json();
 * console.log(email.email); // "abc123xy@temp-mail.org"
 * 
 * @example
 * // إنشاء بريد مخصص
 * const response = await fetch('/api/v1/emails', {
 *   method: 'POST',
 *   headers: { 'Content-Type': 'application/json' },
 *   body: JSON.stringify({
 *     type: 'custom',
 *     length: 10,
 *     customWord: 'ahmed'
 *   })
 * });
 * 
 * const email = await response.json();
 * console.log(email.email); // "ahmed12345@temp-mail.org"
 */
```

**Error Responses**:
```javascript
/**
 * Error Response Format
 * 
 * جميع استجابات الخطأ تتبع نفس التنسيق
 * 
 * @typedef {Object} ErrorResponse
 * @property {string} error - نوع الخطأ
 * @property {string} message - رسالة الخطأ
 * @property {number} statusCode - رمز الحالة
 * @property {string} timestamp - وقت حدوث الخطأ
 * @property {string} [requestId] - معرف الطلب للتتبع
 * 
 * @example
 * // 400 Bad Request
 * {
 *   "error": "BadRequest",
 *   "message": "نوع البريد غير صحيح",
 *   "statusCode": 400,
 *   "timestamp": "2024-01-15T10:30:00Z",
 *   "requestId": "req_123456789"
 * }
 * 
 * @example
 * // 429 Too Many Requests
 * {
 *   "error": "TooManyRequests",
 *   "message": "تجاوزت حد الطلبات المسموح",
 *   "statusCode": 429,
 *   "timestamp": "2024-01-15T10:30:00Z",
 *   "requestId": "req_123456789",
 *   "retryAfter": 60
 * }
 * 
 * @example
 * // 500 Internal Server Error
 * {
 *   "error": "InternalServerError",
 *   "message": "حدث خطأ داخلي في الخادم",
 *   "statusCode": 500,
 *   "timestamp": "2024-01-15T10:30:00Z",
 *   "requestId": "req_123456789"
 * }
 */
```

## 👥 توثيق المستخدم

### دليل المستخدم
**User Guide**:
```markdown
# دليل المستخدم - AHMED x 📖

## 🚀 البدء السريع

### الخطوة 1: فتح الموقع
1. افتح متصفح الويب
2. اذهب إلى [yourdomain.com](https://yourdomain.com)
3. ستظهر لك الصفحة الرئيسية

### الخطوة 2: إنشاء بريد مؤقت
1. اختر نوع البريد من القائمة المنسدلة:
   - **عشوائي**: بريد عشوائي سريع
   - **مخصص**: بريد بكلمة مخصصة
   - **مهني**: بريد مناسب للعمل
   - **مضحك**: بريد بأسماء مضحكة

2. اضبط طول اسم المستخدم باستخدام شريط التمرير (3-20 حرف)

3. اضغط "إنشاء بريد"

### الخطوة 3: استخدام البريد
1. انسخ البريد المولد
2. استخدمه في أي موقع أو تطبيق
3. البريد صالح لمدة 24 ساعة

## 📱 استخدام الهاتف

### التصميم المتجاوب
- الموقع يعمل بشكل مثالي على جميع الأجهزة
- الأزرار كبيرة بما يكفي لللمس
- النصوص واضحة ومقروءة

### اختصارات الهاتف
- **سحب للأسفل**: تحديث الصفحة
- **نقر طويل**: نسخ البريد
- **نقر مزدوج**: تكبير النص

## 🔧 حل المشاكل

### البريد لا يتم إنشاؤه
1. تأكد من اتصال الإنترنت
2. أعد تحميل الصفحة
3. جرب نوع بريد مختلف
4. تحقق من وحدة التحكم للأخطاء (F12)

### زر النسخ لا يعمل
1. تأكد من السماح للموقع بالوصول للحافظة
2. جرب النقر بزر الماوس الأيمن واختيار "نسخ"
3. جرب متصفح آخر

### التأثيرات البصرية لا تعمل
1. تأكد من تفعيل JavaScript
2. جرب متصفح آخر
3. تحقق من إعدادات الأداء

## 💡 نصائح مفيدة

### اختيار نوع البريد
- **عشوائي**: للأغراض العامة والسريعة
- **مخصص**: عندما تريد كلمة معينة
- **مهني**: للعمل والتسجيل في المواقع الرسمية
- **مضحك**: للمراسلات غير الرسمية

### الأمان
- لا تستخدم البريد المؤقت للمعلومات الحساسة
- البريد ينتهي تلقائياً بعد 24 ساعة
- لا نخزن أي بيانات شخصية

### الأداء
- أغلق التبويبات غير المستخدمة
- امسح ذاكرة التخزين المؤقت بانتظام
- استخدم متصفح محدث

## 📞 الحصول على المساعدة

### قنوات الدعم
- **البريد الإلكتروني**: support@yourdomain.com
- **GitHub Issues**: [أفضل طريقة](https://github.com/yourusername/ahmed-x-temp-mail/issues)
- **Discord**: [قناة الدعم](https://discord.gg/your-server)

### أوقات الاستجابة
- **مشاكل حرجة**: 4 ساعات
- **مشاكل عادية**: 24 ساعة
- **أسئلة عامة**: 48 ساعة

### معلومات مطلوبة
عند طلب المساعدة، قدم:
1. وصف مفصل للمشكلة
2. خطوات إعادة الإنتاج
3. معلومات المتصفح والنظام
4. رسائل الخطأ (إن وجدت)
5. لقطات الشاشة (إن أمكن)
```

### FAQ
**Frequently Asked Questions**:
```markdown
# الأسئلة الشائعة - AHMED x ❓

## 🎯 أسئلة عامة

### ما هو AHMED x؟
AHMED x هو موقع مجاني لإنشاء البريد الإلكتروني المؤقت. يمكنك إنشاء بريد في ثوان واستخدامه في أي موقع أو تطبيق.

### هل البريد المؤقت آمن؟
نعم، البريد المؤقت آمن تماماً. نحن لا نخزن أي بيانات شخصية ولا نتبع نشاطك. البريد ينتهي تلقائياً بعد 24 ساعة.

### هل البريد المؤقت مجاني؟
نعم، الخدمة مجانية بالكامل. لا توجد رسوم خفية أو اشتراكات.

## 🔧 أسئلة تقنية

### ما هي أنواع البريد المتاحة؟
- **عشوائي**: بريد عشوائي سريع
- **مخصص**: بريد بكلمة مخصصة
- **مهني**: بريد مناسب للعمل
- **مضحك**: بريد بأسماء مضحكة

### كم من الوقت يستغرق إنشاء البريد؟
عادةً أقل من 3 ثوان. يعتمد الوقت على سرعة الإنترنت ونوع البريد المطلوب.

### ما هو الحد الأقصى لطول اسم المستخدم؟
الحد الأدنى: 3 أحرف
الحد الأقصى: 20 حرف

### هل يمكنني تخصيص النطاق؟
لا، النطاق يتم اختياره عشوائياً من قائمة النطاقات المدعومة.

## 📱 أسئلة الأجهزة

### هل الموقع يعمل على الهاتف؟
نعم، الموقع مصمم ليعمل بشكل مثالي على جميع الأجهزة: الهواتف، الأجهزة اللوحية، والحواسيب.

### ما هي المتصفحات المدعومة؟
- Chrome (أحدث إصدار)
- Firefox (أحدث إصدار)
- Safari (أحدث إصدار)
- Edge (أحدث إصدار)

### هل أحتاج لتطبيق منفصل؟
لا، الموقع يعمل مباشرة في المتصفح. يمكنك إضافته للشاشة الرئيسية كتطبيق.

## 🚨 حل المشاكل

### البريد لا يتم إنشاؤه
1. تحقق من اتصال الإنترنت
2. أعد تحميل الصفحة
3. جرب متصفح آخر
4. امسح ذاكرة التخزين المؤقت

### زر النسخ لا يعمل
1. تأكد من السماح للموقع بالوصول للحافظة
2. جرب النقر بزر الماوس الأيمن
3. جرب متصفح آخر

### الموقع بطيء
1. أغلق التبويبات الأخرى
2. امسح ذاكرة التخزين المؤقت
3. تحقق من سرعة الإنترنت
4. جرب متصفح آخر

## 🔒 أسئلة الأمان

### هل تخزنون بياناتي؟
لا، نحن لا نخزن أي بيانات شخصية. البريد يتم إنشاؤه محلياً في متصفحك.

### هل يمكن تتبع نشاطي؟
لا، نحن لا نتبع نشاطك أو نستخدم ملفات تعريف الارتباط للتتبع.

### ما هي سياسة الخصوصية؟
يمكنك قراءة سياسة الخصوصية الكاملة في [هذا الرابط](/privacy).

## 💰 أسئلة الدفع

### هل هناك نسخة مدفوعة؟
لا، الخدمة مجانية بالكامل. لا توجد نسخ مدفوعة أو اشتراكات.

### هل سأدفع في المستقبل؟
لا نخطط لجعل الخدمة مدفوعة. سنبقى مجانيين للأبد.

### كيف تدعمون الموقع؟
نحن ندعم الموقع من خلال التبرعات الطوعية والإعلانات غير المزعجة.

## 🌐 أسئلة دولية

### هل الخدمة متاحة في بلدي؟
نعم، الخدمة متاحة في جميع أنحاء العالم.

### ما هي اللغات المدعومة؟
حالياً: العربية والإنجليزية
قريباً: لغات أخرى

### هل يمكنني استخدام البريد في مواقع أجنبية؟
نعم، البريد مقبول في جميع المواقع والتطبيقات العالمية.

## 📞 أسئلة الدعم

### كيف أتواصل معكم؟
- البريد الإلكتروني: support@yourdomain.com
- GitHub Issues: [أفضل طريقة](https://github.com/yourusername/ahmed-x-temp-mail/issues)
- Discord: [قناة الدعم](https://discord.gg/your-server)

### ما هي أوقات الاستجابة؟
- مشاكل حرجة: 4 ساعات
- مشاكل عادية: 24 ساعة
- أسئلة عامة: 48 ساعة

### هل يمكنني المساهمة في المشروع؟
نعم! نحن نرحب بجميع المساهمات. راجع [دليل المساهمة](/contributing) للمزيد من المعلومات.
```

## 👨‍💻 توثيق المطور

### دليل التطوير
**Developer Guide**:
```markdown
# دليل المطور - AHMED x 👨‍💻

## 🚀 البدء السريع

### المتطلبات
- Node.js 18+
- Git 2.30+
- متصفح حديث
- محرر نصوص (VS Code مفضل)

### التثبيت
```bash
# استنساخ المشروع
git clone https://github.com/yourusername/ahmed-x-temp-mail.git
cd ahmed-x-temp-mail

# تثبيت التبعيات
npm install

# تشغيل الخادم المحلي
npm start
```

### هيكل المشروع
```
ahmed-x-temp-mail/
├── src/                    # الكود المصدري
│   ├── js/                # ملفات JavaScript
│   ├── css/               # ملفات CSS
│   ├── assets/            # الصور والأيقونات
│   └── utils/             # أدوات مساعدة
├── tests/                  # الاختبارات
├── docs/                   # الوثائق
├── scripts/                # نصوص النشر
└── package.json            # تبعيات المشروع
```

## 🏗️ البنية

### المكونات الرئيسية
1. **Email Generator**: إنشاء البريد المؤقت
2. **Particle Effects**: التأثيرات البصرية
3. **PWA Support**: دعم التطبيق التقدمي
4. **Service Worker**: التخزين المؤقت والوضع غير المتصل

### التقنيات المستخدمة
- **Frontend**: HTML5, CSS3, JavaScript ES6+
- **Styling**: CSS Variables, Flexbox, Grid
- **Effects**: Particles.js, CSS Animations
- **PWA**: Service Worker, Manifest
- **Testing**: Jest, Testing Library

## 🔧 التطوير

### معايير الكود
- استخدام ESLint و Prettier
- تعليقات واضحة باللغة العربية
- تسميات وصفية للمتغيرات والدوال
- معالجة الأخطاء الشاملة

### Git Workflow
```bash
# إنشاء feature branch
git checkout -b feature/new-feature

# إضافة التغييرات
git add .

# عمل commit
git commit -m "feat: إضافة ميزة جديدة"

# رفع التغييرات
git push origin feature/new-feature

# إنشاء Pull Request
```

### الاختبارات
```bash
# تشغيل جميع الاختبارات
npm test

# تشغيل الاختبارات مع التغطية
npm run test:coverage

# تشغيل الاختبارات في وضع المراقبة
npm run test:watch
```

## 📚 الوثائق

### أنواع الوثائق
1. **Code Documentation**: تعليقات في الكود
2. **API Documentation**: وصف الواجهات
3. **User Documentation**: دليل المستخدم
4. **Developer Documentation**: دليل المطور

### أدوات التوثيق
- JSDoc للتعليقات
- Markdown للملفات
- README.md للمشروع
- CHANGELOG.md للتغييرات

## 🚀 النشر

### بيئات النشر
- **Development**: localhost:3000
- **Staging**: staging.yourdomain.com
- **Production**: yourdomain.com

### خطوات النشر
1. تشغيل الاختبارات
2. بناء المشروع
3. رفع الملفات للخادم
4. إعادة تشغيل الخادم

## 🤝 المساهمة

### كيفية المساهمة
1. Fork المشروع
2. إنشاء feature branch
3. إجراء التغييرات
4. إضافة الاختبارات
5. إنشاء Pull Request

### معايير المساهمة
- اتبع معايير الكود
- أضف اختبارات للميزات الجديدة
- حدث الوثائق
- اكتب commit messages واضحة

## 📞 الدعم

### قنوات التواصل
- **GitHub Issues**: للمشاكل والاقتراحات
- **Discord**: للمناقشات العامة
- **Email**: للمسائل الخاصة

### الموارد
- [دليل المستخدم](/user-guide)
- [دليل API](/api-docs)
- [دليل المساهمة](/contributing)
- [دليل النشر](/deployment)
```

---

## 📋 قائمة التحقق

### توثيق الكود
- [ ] تعليقات JSDoc واضحة
- [ ] تعليقات inline مفيدة
- [ ] أمثلة الاستخدام
- [ ] وصف المعاملات والقيم المرجعة

### توثيق API
- [ ] وصف الواجهات
- [ ] أمثلة الطلبات والاستجابات
- [ ] رسائل الخطأ
- [ ] رموز الحالة

### توثيق المستخدم
- [ ] دليل المستخدم شامل
- [ ] FAQ مفيد
- [ ] أمثلة عملية
- [ ] حل المشاكل

### توثيق المطور
- [ ] دليل التطوير
- [ ] معايير الكود
- [ ] خطوات النشر
- [ ] كيفية المساهمة

---

**التوثيق الجيد يضمن الاستمرارية! 📚** 