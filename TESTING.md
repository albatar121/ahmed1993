# دليل الاختبار - AHMED x 🧪

## 🎯 نظرة عامة

اختبار AHMED x هو جزء أساسي من عملية التطوير، يضمن:
- **جودة عالية**: خلو من الأخطاء
- **أداء ممتاز**: سرعة واستجابة
- **توافق كامل**: يعمل على جميع الأجهزة
- **تجربة سلسة**: سهولة الاستخدام

## 🧪 أنواع الاختبارات

### اختبارات الوحدة (Unit Tests)
```javascript
// Example test structure
describe('EmailGenerator', () => {
    test('should generate valid email', () => {
        const generator = new EmailGenerator();
        const email = generator.generate('random', 12);
        expect(email).toMatch(/^[^@]+@[^@]+\.[^@]+$/);
    });
    
    test('should respect length parameter', () => {
        const generator = new EmailGenerator();
        const email = generator.generate('random', 8);
        const username = email.split('@')[0];
        expect(username.length).toBeLessThanOrEqual(8);
    });
});
```

### اختبارات التكامل (Integration Tests)
```javascript
// Test UI integration
test('should update UI when email is generated', () => {
    // Setup
    document.body.innerHTML = `
        <button id="generateBtn">Generate</button>
        <span id="generatedEmail"></span>
    `;
    
    // Action
    document.getElementById('generateBtn').click();
    
    // Assert
    expect(document.getElementById('generatedEmail').textContent).not.toBe('');
});
```

### اختبارات الواجهة (UI Tests)
```javascript
// Test user interactions
test('should show loading state when generating', () => {
    // Setup
    const button = document.getElementById('generateBtn');
    
    // Action
    button.click();
    
    // Assert
    expect(button.textContent).toContain('جاري الإنشاء...');
    expect(button.disabled).toBe(true);
});
```

## 🚀 إعداد بيئة الاختبار

### تثبيت الأدوات
```bash
# Install testing dependencies
npm install --save-dev jest @testing-library/dom @testing-library/jest-dom

# Install testing utilities
npm install --save-dev jsdom @babel/preset-env

# Install performance testing tools
npm install --save-dev lighthouse puppeteer
```

### تكوين Jest
```javascript
// jest.config.js
module.exports = {
    testEnvironment: 'jsdom',
    setupFilesAfterEnv: ['<rootDir>/jest.setup.js'],
    moduleNameMapping: {
        '\\.(css|less|scss|sass)$': 'identity-obj-proxy',
    },
    collectCoverageFrom: [
        'src/**/*.{js,jsx}',
        '!src/**/*.test.{js,jsx}',
        '!src/index.js',
    ],
};
```

### إعداد Jest
```javascript
// jest.setup.js
import '@testing-library/jest-dom';

// Mock particles.js
global.particlesJS = jest.fn();

// Mock localStorage
const localStorageMock = {
    getItem: jest.fn(),
    setItem: jest.fn(),
    removeItem: jest.fn(),
    clear: jest.fn(),
};
global.localStorage = localStorageMock;
```

## 📱 اختبارات التوافق

### اختبار المتصفحات
```javascript
// Test browser compatibility
describe('Browser Compatibility', () => {
    test('should work in modern browsers', () => {
        // Test ES6+ features
        expect(() => {
            const generator = new EmailGenerator();
        }).not.toThrow();
    });
    
    test('should handle older browsers gracefully', () => {
        // Mock older browser environment
        global.IntersectionObserver = undefined;
        
        // Should not crash
        expect(() => {
            initializeAnimations();
        }).not.toThrow();
    });
});
```

### اختبار الأجهزة
```javascript
// Test responsive design
describe('Responsive Design', () => {
    test('should work on mobile devices', () => {
        // Mock mobile viewport
        Object.defineProperty(window, 'innerWidth', {
            writable: true,
            configurable: true,
            value: 375,
        });
        
        // Trigger resize event
        window.dispatchEvent(new Event('resize'));
        
        // Assert mobile-specific behavior
        expect(document.querySelector('.mobile-optimized')).toBeInTheDocument();
    });
});
```

### اختبار الشاشات
```javascript
// Test different screen sizes
const screenSizes = [
    { width: 320, height: 568, name: 'Mobile Small' },
    { width: 768, height: 1024, name: 'Tablet' },
    { width: 1920, height: 1080, name: 'Desktop' },
];

screenSizes.forEach(({ width, height, name }) => {
    test(`should work on ${name}`, () => {
        // Mock viewport
        Object.defineProperty(window, 'innerWidth', { value: width });
        Object.defineProperty(window, 'innerHeight', { value: height });
        
        // Test layout
        expect(document.querySelector('.container')).toBeInTheDocument();
    });
});
```

## ⚡ اختبارات الأداء

### اختبار سرعة التحميل
```javascript
// Test loading performance
describe('Performance', () => {
    test('should load within 2 seconds', async () => {
        const startTime = performance.now();
        
        // Load the page
        await page.goto('http://localhost:3000');
        
        const loadTime = performance.now() - startTime;
        expect(loadTime).toBeLessThan(2000);
    });
    
    test('should have good Lighthouse score', async () => {
        const lighthouse = await lighthouse('http://localhost:3000');
        expect(lighthouse.lhr.categories.performance.score).toBeGreaterThan(0.9);
    });
});
```

### اختبار الذاكرة
```javascript
// Test memory usage
test('should not have memory leaks', () => {
    const initialMemory = performance.memory?.usedJSHeapSize || 0;
    
    // Perform operations
    for (let i = 0; i < 100; i++) {
        generateEmail();
    }
    
    const finalMemory = performance.memory?.usedJSHeapSize || 0;
    const memoryIncrease = finalMemory - initialMemory;
    
    // Memory increase should be reasonable
    expect(memoryIncrease).toBeLessThan(10 * 1024 * 1024); // 10MB
});
```

### اختبار الاستجابة
```javascript
// Test responsiveness
test('should respond quickly to user input', () => {
    const startTime = performance.now();
    
    // Simulate user click
    document.getElementById('generateBtn').click();
    
    const responseTime = performance.now() - startTime;
    expect(responseTime).toBeLessThan(100); // 100ms
});
```

## 🔒 اختبارات الأمان

### اختبار XSS
```javascript
// Test XSS protection
describe('Security', () => {
    test('should prevent XSS attacks', () => {
        const maliciousInput = '<script>alert("xss")</script>';
        
        // Try to inject malicious content
        const sanitized = sanitizeInput(maliciousInput);
        
        // Should not contain script tags
        expect(sanitized).not.toContain('<script>');
        expect(sanitized).not.toContain('</script>');
    });
    
    test('should validate email format', () => {
        const invalidEmails = [
            'invalid-email',
            'test@',
            '@domain.com',
            'test@domain',
        ];
        
        invalidEmails.forEach(email => {
            expect(validateEmail(email)).toBe(false);
        });
    });
});
```

### اختبار CSRF
```javascript
// Test CSRF protection
test('should have CSRF protection', () => {
    // Check for CSRF token
    const csrfToken = document.querySelector('meta[name="csrf-token"]');
    expect(csrfToken).toBeInTheDocument();
});
```

### اختبار Content Security Policy
```javascript
// Test CSP
test('should have proper CSP headers', async () => {
    const response = await fetch('/');
    const cspHeader = response.headers.get('content-security-policy');
    
    expect(cspHeader).toContain("default-src 'self'");
    expect(cspHeader).toContain("script-src 'self'");
});
```

## 🎨 اختبارات التصميم

### اختبار التجاوب
```javascript
// Test responsive design
describe('Responsive Design', () => {
    test('should adapt to different screen sizes', () => {
        const breakpoints = [320, 768, 1024, 1920];
        
        breakpoints.forEach(width => {
            // Mock viewport
            Object.defineProperty(window, 'innerWidth', { value: width });
            window.dispatchEvent(new Event('resize'));
            
            // Check layout adaptation
            const container = document.querySelector('.container');
            expect(container).toBeInTheDocument();
        });
    });
});
```

### اختبار الألوان
```javascript
// Test color contrast
test('should have good color contrast', () => {
    const textElements = document.querySelectorAll('p, h1, h2, h3, h4, h5, h6');
    
    textElements.forEach(element => {
        const backgroundColor = getComputedStyle(element).backgroundColor;
        const color = getComputedStyle(element).color;
        
        const contrast = calculateContrast(backgroundColor, color);
        expect(contrast).toBeGreaterThan(4.5); // WCAG AA standard
    });
});
```

### اختبار الخطوط
```javascript
// Test font loading
test('should load fonts correctly', () => {
    // Check if fonts are loaded
    const fontFaceSet = document.fonts;
    
    // Wait for fonts to load
    return fontFaceSet.ready.then(() => {
        expect(fontFaceSet.size).toBeGreaterThan(0);
    });
});
```

## 📱 اختبارات PWA

### اختبار Service Worker
```javascript
// Test Service Worker
describe('PWA Features', () => {
    test('should register Service Worker', async () => {
        // Wait for Service Worker registration
        await navigator.serviceWorker.ready;
        
        expect(navigator.serviceWorker.controller).toBeTruthy();
    });
    
    test('should cache resources', async () => {
        const cache = await caches.open('ahmed-x-v1.0.0');
        const cachedRequests = await cache.keys();
        
        expect(cachedRequests.length).toBeGreaterThan(0);
    });
});
```

### اختبار التثبيت
```javascript
// Test PWA installation
test('should be installable', () => {
    // Check manifest
    const manifest = document.querySelector('link[rel="manifest"]');
    expect(manifest).toBeInTheDocument();
    
    // Check theme color
    const themeColor = document.querySelector('meta[name="theme-color"]');
    expect(themeColor).toBeInTheDocument();
});
```

### اختبار العمل بدون إنترنت
```javascript
// Test offline functionality
test('should work offline', async () => {
    // Mock offline mode
    Object.defineProperty(navigator, 'onLine', { value: false });
    
    // Should still work
    const generator = new EmailGenerator();
    const email = generator.generate('random', 12);
    
    expect(email).toMatch(/^[^@]+@[^@]+\.[^@]+$/);
});
```

## 🧪 اختبارات التكامل

### اختبار API
```javascript
// Test API endpoints
describe('API Integration', () => {
    test('should generate email via API', async () => {
        const response = await fetch('/api/generate-email', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ type: 'random', length: 12 }),
        });
        
        expect(response.ok).toBe(true);
        
        const data = await response.json();
        expect(data.email).toMatch(/^[^@]+@[^@]+\.[^@]+$/);
    });
});
```

### اختبار قاعدة البيانات
```javascript
// Test database operations
test('should save email to database', async () => {
    const email = 'test@example.com';
    
    // Save email
    await saveEmail(email);
    
    // Retrieve email
    const savedEmail = await getEmail(email);
    expect(savedEmail).toBe(email);
});
```

### اختبار التخزين
```javascript
// Test storage functionality
test('should save to localStorage', () => {
    const key = 'test-key';
    const value = 'test-value';
    
    // Save value
    localStorage.setItem(key, value);
    
    // Retrieve value
    const retrievedValue = localStorage.getItem(key);
    expect(retrievedValue).toBe(value);
});
```

## 📊 اختبارات التغطية

### قياس التغطية
```bash
# Run tests with coverage
npm test -- --coverage

# Generate coverage report
npm run test:coverage
```

### تحليل التغطية
```javascript
// Coverage configuration
module.exports = {
    collectCoverageFrom: [
        'src/**/*.{js,jsx}',
        '!src/**/*.test.{js,jsx}',
        '!src/index.js',
        '!src/service-worker.js',
    ],
    coverageThreshold: {
        global: {
            branches: 80,
            functions: 80,
            lines: 80,
            statements: 80,
        },
    },
};
```

## 🚀 اختبارات النشر

### اختبار الإنتاج
```bash
# Build for production
npm run build

# Test production build
npm run test:production

# Run Lighthouse on production
lighthouse https://yourdomain.com --output html
```

### اختبار الأداء
```bash
# Performance testing
npm run test:performance

# Load testing
npm run test:load

# Stress testing
npm run test:stress
```

## 📋 قائمة التحقق

### قبل النشر
- [ ] تم تشغيل جميع الاختبارات
- [ ] تم تحقيق تغطية 80%+
- [ ] تم اختبار الأداء
- [ ] تم اختبار الأمان
- [ ] تم اختبار التوافق
- [ ] تم اختبار PWA

### بعد النشر
- [ ] تم اختبار الإنتاج
- [ ] تم مراقبة الأخطاء
- [ ] تم جمع ملاحظات المستخدمين
- [ ] تم اختبار الأداء
- [ ] تم اختبار التوافق

## 🎯 أفضل الممارسات

### عام
1. اكتب اختبارات لكل ميزة جديدة
2. حافظ على تغطية عالية
3. اختبر على أجهزة مختلفة
4. استخدم اختبارات آلية
5. راقب الأداء باستمرار

### التطوير
1. اكتب الاختبارات مع الكود
2. استخدم TDD عندما يكون ممكناً
3. اختبر الحالات الحدية
4. اختبر الأخطاء
5. اختبر الأداء

### النشر
1. اختبر الإنتاج قبل النشر
2. راقب الأداء بعد النشر
3. جمع ملاحظات المستخدمين
4. حل المشاكل بسرعة
5. حسّن باستمرار

---

## 📞 المساعدة

إذا كنت بحاجة إلى مساعدة في الاختبار:
- راجع ملف [SUPPORT.md](SUPPORT.md)
- اطرح سؤالاً في [Discussions](https://github.com/yourusername/ahmed-x-temp-mail/discussions)
- تواصل معنا عبر [Discord](https://discord.gg/your-server)

---

**الجودة العالية هي هدفنا! 🧪** 