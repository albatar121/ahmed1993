# دليل التطوير - AHMED x 🚀

## 🎯 نظرة عامة

دليل شامل لتحسين عملية التطوير في AHMED x، يغطي:
- **إعداد البيئة**: أدوات التطوير، المكتبات، الإعدادات
- **معايير الكود**: تنسيق، تعليقات، أفضل الممارسات
- **إدارة الإصدارات**: Git، Branches، Releases
- **التطوير المستمر**: CI/CD، الاختبارات، النشر

## 🛠️ إعداد البيئة

### متطلبات النظام
**المتطلبات الأساسية**:
- Node.js 18+ 
- Git 2.30+
- متصفح حديث (Chrome, Firefox, Safari, Edge)
- محرر نصوص (VS Code, Sublime Text, WebStorm)

**التثبيت**:
```bash
# تثبيت Node.js
# Windows: https://nodejs.org/
# macOS: brew install node
# Linux: sudo apt install nodejs

# التحقق من الإصدار
node --version
npm --version

# تثبيت Git
# Windows: https://git-scm.com/
# macOS: brew install git
# Linux: sudo apt install git

# التحقق من الإصدار
git --version
```

### إعداد المشروع
**الخطوات**:
```bash
# استنساخ المشروع
git clone https://github.com/yourusername/ahmed-x-temp-mail.git
cd ahmed-x-temp-mail

# تثبيت التبعيات
npm install

# تشغيل الخادم المحلي
npm start

# فتح المتصفح
# http://localhost:3000
```

**ملف package.json**:
```json
{
  "name": "ahmed-x-temp-mail",
  "version": "1.0.0",
  "description": "أفضل موقع بريد مؤقت مجاني وآمن",
  "main": "index.html",
  "scripts": {
    "start": "http-server . -p 3000 -c-1",
    "dev": "npm run start",
    "build": "npm run lint && npm run test",
    "test": "jest",
    "lint": "eslint . --ext .js,.html,.css",
    "format": "prettier --write .",
    "prepare": "husky install"
  },
  "devDependencies": {
    "eslint": "^8.0.0",
    "prettier": "^2.8.0",
    "husky": "^8.0.0",
    "lint-staged": "^13.0.0",
    "jest": "^29.0.0",
    "http-server": "^14.1.0"
  },
  "lint-staged": {
    "*.js": "eslint --fix",
    "*.{html,css}": "prettier --write"
  },
  "keywords": [
    "temp-mail",
    "disposable-email",
    "email-generator",
    "privacy",
    "security"
  ],
  "author": "AHMED x Team",
  "license": "MIT"
}
```

### أدوات التطوير
**VS Code Extensions**:
```json
{
  "recommendations": [
    "esbenp.prettier-vscode",
    "dbaeumer.vscode-eslint",
    "bradlc.vscode-tailwindcss",
    "ms-vscode.vscode-typescript-next",
    "formulahendry.auto-rename-tag",
    "christian-kohler.path-intellisense",
    "ms-vscode.live-server"
  ]
}
```

**إعدادات VS Code**:
```json
{
  "editor.formatOnSave": true,
  "editor.defaultFormatter": "esbenp.prettier-vscode",
  "editor.codeActionsOnSave": {
    "source.fixAll.eslint": true
  },
  "files.autoSave": "onFocusChange",
  "emmet.includeLanguages": {
    "javascript": "javascriptreact"
  }
}
```

## 📝 معايير الكود

### تنسيق JavaScript
**ESLint Configuration**:
```javascript
// .eslintrc.js
module.exports = {
  env: {
    browser: true,
    es2021: true,
    node: true
  },
  extends: [
    'eslint:recommended'
  ],
  parserOptions: {
    ecmaVersion: 'latest',
    sourceType: 'module'
  },
  rules: {
    'indent': ['error', 2],
    'linebreak-style': ['error', 'unix'],
    'quotes': ['error', 'single'],
    'semi': ['error', 'always'],
    'no-unused-vars': 'warn',
    'no-console': 'warn',
    'prefer-const': 'error',
    'no-var': 'error'
  }
};
```

**Prettier Configuration**:
```json
// .prettierrc
{
  "semi": true,
  "trailingComma": "es5",
  "singleQuote": true,
  "printWidth": 80,
  "tabWidth": 2,
  "useTabs": false,
  "bracketSpacing": true,
  "arrowParens": "avoid"
}
```

### تنسيق HTML
**HTML Standards**:
```html
<!-- استخدام HTML5 Semantic Elements -->
<header class="site-header">
  <nav class="main-navigation">
    <ul class="nav-list">
      <li class="nav-item">
        <a href="/" class="nav-link">الرئيسية</a>
      </li>
    </ul>
  </nav>
</header>

<main class="main-content">
  <section class="hero-section">
    <h1 class="hero-title">AHMED x</h1>
    <p class="hero-description">أفضل موقع بريد مؤقت</p>
  </section>
</main>

<footer class="site-footer">
  <p class="copyright">© 2024 AHMED x. جميع الحقوق محفوظة.</p>
</footer>
```

**HTML Validation Rules**:
- استخدام DOCTYPE HTML5
- إغلاق جميع العناصر
- استخدام attributes صحيحة
- إضافة alt text للصور
- استخدام semantic elements

### تنسيق CSS
**CSS Standards**:
```css
/* استخدام CSS Variables */
:root {
  --primary-color: #6366f1;
  --secondary-color: #f59e0b;
  --success-color: #10b981;
  --error-color: #ef4444;
  --text-primary: #1f2937;
  --background-primary: #ffffff;
}

/* استخدام BEM Methodology */
.button {
  display: inline-flex;
  align-items: center;
  padding: 0.75rem 1.5rem;
  border: none;
  border-radius: 0.5rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s ease;
}

.button--primary {
  background-color: var(--primary-color);
  color: white;
}

.button--secondary {
  background-color: var(--secondary-color);
  color: white;
}

.button__icon {
  margin-left: 0.5rem;
  width: 1.25rem;
  height: 1.25rem;
}

/* استخدام Flexbox و Grid */
.container {
  display: flex;
  flex-direction: column;
  gap: 1rem;
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 1rem;
}

.grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 2rem;
}

/* استخدام Media Queries */
@media (max-width: 768px) {
  .container {
    padding: 0 0.5rem;
  }
  
  .grid {
    grid-template-columns: 1fr;
    gap: 1rem;
  }
}
```

### تعليقات الكود
**JavaScript Comments**:
```javascript
/**
 * إنشاء بريد إلكتروني مؤقت
 * @param {string} type - نوع البريد (random, custom, professional, funny)
 * @param {number} length - طول اسم المستخدم
 * @returns {string} البريد الإلكتروني المولد
 */
function generateEmail(type = 'random', length = 8) {
    // التحقق من صحة المعاملات
    if (!['random', 'custom', 'professional', 'funny'].includes(type)) {
        throw new Error('نوع البريد غير صحيح');
    }
    
    if (length < 3 || length > 20) {
        throw new Error('الطول يجب أن يكون بين 3 و 20');
    }
    
    // إنشاء اسم المستخدم
    const username = generateUsername(type, length);
    
    // اختيار نطاق عشوائي
    const domain = selectRandomDomain();
    
    return `${username}@${domain}`;
}

/**
 * إنشاء اسم مستخدم بناءً على النوع
 * @param {string} type - نوع البريد
 * @param {number} length - الطول المطلوب
 * @returns {string} اسم المستخدم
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
```

**CSS Comments**:
```css
/* ==========================================================================
   Layout Components
   ========================================================================== */

/* Header Styles */
.site-header {
  position: sticky;
  top: 0;
  z-index: 100;
  background-color: var(--background-primary);
  border-bottom: 1px solid var(--border-color);
}

/* Navigation */
.main-navigation {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 1rem 0;
}

/* ==========================================================================
   Form Components
   ========================================================================== */

/* Form Groups */
.form-group {
  margin-bottom: 1.5rem;
}

.form-label {
  display: block;
  margin-bottom: 0.5rem;
  font-weight: 600;
  color: var(--text-primary);
}

/* Form Controls */
.form-control {
  width: 100%;
  padding: 0.75rem;
  border: 1px solid var(--border-color);
  border-radius: 0.5rem;
  font-size: 1rem;
  transition: border-color 0.2s ease;
}

.form-control:focus {
  outline: none;
  border-color: var(--primary-color);
  box-shadow: 0 0 0 3px rgba(99, 102, 241, 0.1);
}
```

## 🔄 إدارة الإصدارات

### Git Workflow
**Branch Strategy**:
```bash
# Main Branches
main          # الإنتاج
develop       # التطوير
staging       # الاختبار

# Feature Branches
feature/email-generator     # ميزة إنشاء البريد
feature/particle-effects    # ميزة التأثيرات البصرية
feature/pwa-support        # ميزة PWA

# Bug Fix Branches
bugfix/login-error         # إصلاح خطأ تسجيل الدخول
bugfix/mobile-layout       # إصلاح تخطيط الهاتف

# Hotfix Branches
hotfix/security-vulnerability  # إصلاح عاجل للأمان
```

**Git Commands**:
```bash
# إنشاء branch جديد
git checkout -b feature/new-feature

# إضافة التغييرات
git add .

# عمل commit
git commit -m "feat: إضافة ميزة جديدة"

# رفع التغييرات
git push origin feature/new-feature

# إنشاء Pull Request
# انتقل إلى GitHub وأنشئ PR

# دمج التغييرات
git checkout develop
git merge feature/new-feature
git push origin develop

# حذف branch
git branch -d feature/new-feature
```

**Commit Message Convention**:
```bash
# أنواع Commits
feat: ميزة جديدة
fix: إصلاح خطأ
docs: تحديث الوثائق
style: تنسيق الكود
refactor: إعادة هيكلة
test: إضافة اختبارات
chore: مهام صيانة

# أمثلة
feat: إضافة نظام إنشاء البريد المؤقت
fix: إصلاح مشكلة في التأثيرات البصرية
docs: تحديث README.md
style: تنسيق الكود باستخدام Prettier
refactor: إعادة هيكلة نظام المصادقة
test: إضافة اختبارات لوحدة إنشاء البريد
chore: تحديث التبعيات
```

### Release Management
**Versioning Strategy**:
```bash
# Semantic Versioning (MAJOR.MINOR.PATCH)
1.0.0    # الإصدار الأول
1.1.0    # إضافة ميزات جديدة
1.1.1    # إصلاح أخطاء
2.0.0    # تغييرات كبيرة غير متوافقة
```

**Release Process**:
```bash
# 1. إنشاء Release Branch
git checkout -b release/1.1.0

# 2. تحديث الإصدار
npm version minor

# 3. اختبار الإصدار
npm run test
npm run build

# 4. دمج في Main
git checkout main
git merge release/1.1.0

# 5. إنشاء Tag
git tag -a v1.1.0 -m "Release version 1.1.0"
git push origin v1.1.0

# 6. دمج في Develop
git checkout develop
git merge release/1.1.0

# 7. حذف Release Branch
git branch -d release/1.1.0
```

## 🧪 التطوير المستمر

### الاختبارات
**Jest Configuration**:
```javascript
// jest.config.js
module.exports = {
  testEnvironment: 'jsdom',
  setupFilesAfterEnv: ['<rootDir>/tests/setup.js'],
  testMatch: [
    '<rootDir>/tests/**/*.test.js',
    '<rootDir>/src/**/*.test.js'
  ],
  collectCoverageFrom: [
    'src/**/*.js',
    '!src/**/*.test.js',
    '!src/**/*.config.js'
  ],
  coverageThreshold: {
    global: {
      branches: 80,
      functions: 80,
      lines: 80,
      statements: 80
    }
  }
};
```

**Test Examples**:
```javascript
// tests/email-generator.test.js
import { generateEmail, generateUsername } from '../src/email-generator.js';

describe('Email Generator', () => {
  describe('generateEmail', () => {
    test('should generate random email by default', () => {
      const email = generateEmail();
      expect(email).toMatch(/^[a-zA-Z0-9]+@[a-zA-Z0-9]+\.[a-zA-Z]{2,}$/);
    });
    
    test('should generate custom email with specified type', () => {
      const email = generateEmail('professional', 10);
      expect(email).toMatch(/^[a-zA-Z0-9]{10}@[a-zA-Z0-9]+\.[a-zA-Z]{2,}$/);
    });
    
    test('should throw error for invalid type', () => {
      expect(() => generateEmail('invalid')).toThrow('نوع البريد غير صحيح');
    });
    
    test('should throw error for invalid length', () => {
      expect(() => generateEmail('random', 1)).toThrow('الطول يجب أن يكون بين 3 و 20');
    });
  });
  
  describe('generateUsername', () => {
    test('should generate random username', () => {
      const username = generateUsername('random', 8);
      expect(username).toHaveLength(8);
      expect(username).toMatch(/^[a-zA-Z0-9]+$/);
    });
    
    test('should generate professional username', () => {
      const username = generateUsername('professional', 10);
      expect(username).toHaveLength(10);
      expect(username).toMatch(/^[a-zA-Z]+$/);
    });
  });
});
```

**Test Setup**:
```javascript
// tests/setup.js
import '@testing-library/jest-dom';

// Mock localStorage
const localStorageMock = {
  getItem: jest.fn(),
  setItem: jest.fn(),
  removeItem: jest.fn(),
  clear: jest.fn(),
};
global.localStorage = localStorageMock;

// Mock fetch
global.fetch = jest.fn();

// Mock IntersectionObserver
global.IntersectionObserver = class IntersectionObserver {
  constructor() {}
  observe() {}
  unobserve() {}
  disconnect() {}
};

// Mock ResizeObserver
global.ResizeObserver = class ResizeObserver {
  constructor() {}
  observe() {}
  unobserve() {}
  disconnect() {}
};
```

### CI/CD Pipeline
**GitHub Actions**:
```yaml
# .github/workflows/ci.yml
name: CI/CD Pipeline

on:
  push:
    branches: [ main, develop ]
  pull_request:
    branches: [ main, develop ]

jobs:
  test:
    runs-on: ubuntu-latest
    
    steps:
    - uses: actions/checkout@v3
    
    - name: Setup Node.js
      uses: actions/setup-node@v3
      with:
        node-version: '18'
        cache: 'npm'
    
    - name: Install dependencies
      run: npm ci
    
    - name: Run tests
      run: npm test
    
    - name: Run linting
      run: npm run lint
    
    - name: Build project
      run: npm run build
    
    - name: Upload coverage
      uses: codecov/codecov-action@v3
      with:
        file: ./coverage/lcov.info

  deploy:
    needs: test
    runs-on: ubuntu-latest
    if: github.ref == 'refs/heads/main'
    
    steps:
    - uses: actions/checkout@v3
    
    - name: Deploy to production
      run: |
        echo "Deploying to production..."
        # إضافة خطوات النشر هنا
```

**Deployment Scripts**:
```bash
#!/bin/bash
# scripts/deploy.sh

echo "🚀 بدء عملية النشر..."

# التحقق من الاختبارات
echo "✅ تشغيل الاختبارات..."
npm test

# بناء المشروع
echo "🔨 بناء المشروع..."
npm run build

# رفع الملفات للخادم
echo "📤 رفع الملفات..."
rsync -avz --delete dist/ user@server:/var/www/html/

# إعادة تشغيل الخادم
echo "🔄 إعادة تشغيل الخادم..."
ssh user@server "sudo systemctl reload nginx"

echo "🎉 تم النشر بنجاح!"
```

## 📚 أفضل الممارسات

### هيكل المشروع
**Directory Structure**:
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
├── .github/                # إعدادات GitHub
├── .vscode/                # إعدادات VS Code
├── package.json            # تبعيات المشروع
├── README.md               # وثائق المشروع
└── .gitignore             # ملفات Git
```

### إدارة التبعيات
**Dependencies Management**:
```bash
# تثبيت تبعية جديدة
npm install package-name

# تثبيت تبعية للتطوير
npm install --save-dev package-name

# تحديث التبعيات
npm update

# فحص الثغرات
npm audit

# إصلاح الثغرات
npm audit fix

# عرض التبعيات القديمة
npm outdated

# تحديث إلى أحدث إصدار
npm update --latest
```

**Package Lock**:
```bash
# التأكد من وجود package-lock.json
git add package-lock.json
git commit -m "chore: تحديث package-lock.json"

# عدم تجاهل package-lock.json
# تأكد من أنه موجود في .gitignore
```

### إدارة الأخطاء
**Error Handling**:
```javascript
// معالجة الأخطاء العامة
window.addEventListener('error', (event) => {
  console.error('خطأ عام:', event.error);
  
  // إرسال الخطأ للخادم
  sendErrorToServer({
    message: event.error.message,
    stack: event.error.stack,
    url: window.location.href,
    userAgent: navigator.userAgent,
    timestamp: new Date().toISOString()
  });
});

// معالجة الأخطاء في Promise
window.addEventListener('unhandledrejection', (event) => {
  console.error('خطأ في Promise:', event.reason);
  
  // إرسال الخطأ للخادم
  sendErrorToServer({
    message: 'Unhandled Promise Rejection',
    reason: event.reason,
    url: window.location.href,
    timestamp: new Date().toISOString()
  });
});

// دالة إرسال الأخطاء
async function sendErrorToServer(error) {
  try {
    await fetch('/api/errors', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(error)
    });
  } catch (err) {
    console.error('فشل في إرسال الخطأ:', err);
  }
}
```

### Logging
**Logging System**:
```javascript
// نظام التسجيل
class Logger {
  static levels = {
    DEBUG: 0,
    INFO: 1,
    WARN: 2,
    ERROR: 3
  };
  
  static currentLevel = this.levels.INFO;
  
  static debug(message, data = null) {
    if (this.currentLevel <= this.levels.DEBUG) {
      this.log('DEBUG', message, data);
    }
  }
  
  static info(message, data = null) {
    if (this.currentLevel <= this.levels.INFO) {
      this.log('INFO', message, data);
    }
  }
  
  static warn(message, data = null) {
    if (this.currentLevel <= this.levels.WARN) {
      this.log('WARN', message, data);
    }
  }
  
  static error(message, data = null) {
    if (this.currentLevel <= this.levels.ERROR) {
      this.log('ERROR', message, data);
    }
  }
  
  static log(level, message, data) {
    const timestamp = new Date().toISOString();
    const logEntry = {
      timestamp,
      level,
      message,
      data,
      url: window.location.href
    };
    
    // تسجيل في Console
    console.log(`[${timestamp}] ${level}: ${message}`, data);
    
    // إرسال للخادم في الإنتاج
    if (process.env.NODE_ENV === 'production') {
      this.sendToServer(logEntry);
    }
  }
  
  static async sendToServer(logEntry) {
    try {
      await fetch('/api/logs', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(logEntry)
      });
    } catch (error) {
      console.error('فشل في إرسال السجل:', error);
    }
  }
}

// استخدام Logger
Logger.info('تم تحميل الصفحة بنجاح');
Logger.debug('بيانات المستخدم:', { id: 123, name: 'أحمد' });
Logger.warn('تحذير: استخدام متصفح قديم');
Logger.error('خطأ في إنشاء البريد', new Error('فشل في الاتصال'));
```

## 🚀 تحسينات الأداء

### تحسين JavaScript
**Code Splitting**:
```javascript
// تقسيم الكود إلى chunks
const loadModule = async (moduleName) => {
  try {
    const module = await import(`./modules/${moduleName}.js`);
    return module;
  } catch (error) {
    console.error(`فشل في تحميل الوحدة ${moduleName}:`, error);
    return null;
  }
};

// تحميل الوحدات عند الحاجة
document.addEventListener('DOMContentLoaded', async () => {
  const emailGenerator = await loadModule('email-generator');
  const particleEffects = await loadModule('particle-effects');
  
  if (emailGenerator) {
    emailGenerator.init();
  }
  
  if (particleEffects) {
    particleEffects.init();
  }
});
```

**Lazy Loading**:
```javascript
// تحميل الصور عند الحاجة
const lazyImages = document.querySelectorAll('img[data-src]');

const imageObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const img = entry.target;
      img.src = img.dataset.src;
      img.classList.remove('lazy');
      imageObserver.unobserve(img);
    }
  });
});

lazyImages.forEach(img => imageObserver.observe(img));
```

### تحسين CSS
**Critical CSS**:
```css
/* critical.css - CSS ضروري للعرض الأولي */
.hero-section {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  text-align: center;
}

.hero-title {
  font-size: 3rem;
  font-weight: 700;
  margin-bottom: 1rem;
}

.hero-description {
  font-size: 1.25rem;
  opacity: 0.9;
}
```

**CSS Optimization**:
```css
/* استخدام CSS Variables للقيم المتكررة */
:root {
  --primary-color: #6366f1;
  --border-radius: 0.5rem;
  --transition: all 0.2s ease;
}

/* استخدام shorthand properties */
.button {
  margin: 0.5rem;
  padding: 0.75rem 1.5rem;
  border: 2px solid var(--primary-color);
  border-radius: var(--border-radius);
  transition: var(--transition);
}

/* تجنب CSS غير المستخدم */
.unused-class {
  /* هذا الكلاس غير مستخدم - احذفه */
}
```

## 🔧 أدوات التطوير

### Development Tools
**Browser DevTools**:
```javascript
// استخدام Console للتصحيح
console.log('معلومات التصحيح');
console.warn('تحذير');
console.error('خطأ');
console.table([{ name: 'أحمد', age: 25 }]);

// قياس الأداء
console.time('عملية معقدة');
// ... الكود
console.timeEnd('عملية معقدة');

// تتبع المكدس
console.trace('تتبع المكدس');
```

**Performance Monitoring**:
```javascript
// مراقبة الأداء
const observer = new PerformanceObserver((list) => {
  list.getEntries().forEach(entry => {
    if (entry.entryType === 'navigation') {
      console.log('Page Load Time:', entry.loadEventEnd - entry.loadEventStart);
    }
  });
});

observer.observe({ entryTypes: ['navigation'] });

// قياس وقت الاستجابة
const measureResponseTime = async (url) => {
  const start = performance.now();
  await fetch(url);
  const end = performance.now();
  console.log(`Response time: ${end - start}ms`);
};
```

### Debugging Tools
**Source Maps**:
```javascript
// إعداد Source Maps للتطوير
// في webpack.config.js أو vite.config.js
module.exports = {
  devtool: 'source-map',
  // ... باقي الإعدادات
};
```

**Error Boundaries**:
```javascript
// حدود الأخطاء في React (إذا كنت تستخدم React)
class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }
  
  static getDerivedStateFromError(error) {
    return { hasError: true };
  }
  
  componentDidCatch(error, errorInfo) {
    console.error('Error caught by boundary:', error, errorInfo);
  }
  
  render() {
    if (this.state.hasError) {
      return <h1>حدث خطأ ما.</h1>;
    }
    
    return this.props.children;
  }
}
```

---

## 📋 قائمة التحقق

### إعداد البيئة
- [ ] Node.js مثبت
- [ ] Git مثبت
- [ ] التبعيات مثبتة
- [ ] الخادم المحلي يعمل

### معايير الكود
- [ ] ESLint مضبوط
- [ ] Prettier مضبوط
- [ ] التعليقات واضحة
- [ ] التنسيق صحيح

### إدارة الإصدارات
- [ ] Git workflow مضبوط
- [ ] Branches منظمة
- [ ] Commits واضحة
- [ ] Releases منظمة

### التطوير المستمر
- [ ] الاختبارات تعمل
- [ ] CI/CD مضبوط
- [ ] النشر آلي
- [ ] المراقبة مفعلة

---

**التطوير الجيد يبدأ بالأدوات الجيدة! 🚀** 