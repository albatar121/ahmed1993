# دليل الأمان - AHMED x 🔒

## 🎯 نظرة عامة

دليل شامل لتحسين أمان AHMED x، يغطي:
- **حماية البيانات**: تشفير، حماية من التسريب
- **حماية من الهجمات**: XSS، CSRF، SQL Injection
- **أمان الشبكة**: HTTPS، Headers، CSP
- **أمان التطبيق**: التحقق، المصادقة، التفويض

## 🔐 حماية البيانات

### تشفير البيانات
**المتطلبات**:
- تشفير البيانات الحساسة
- تشفير الاتصالات
- تشفير التخزين

**التنفيذ**:
```javascript
// تشفير البيانات قبل الإرسال
function encryptData(data, key) {
    const encoder = new TextEncoder();
    const dataBuffer = encoder.encode(JSON.stringify(data));
    
    return crypto.subtle.encrypt(
        {
            name: 'AES-GCM',
            iv: crypto.getRandomValues(new Uint8Array(12))
        },
        key,
        dataBuffer
    );
}

// فك تشفير البيانات
function decryptData(encryptedData, key, iv) {
    return crypto.subtle.decrypt(
        {
            name: 'AES-GCM',
            iv: iv
        },
        key,
        encryptedData
    );
}

// إنشاء مفتاح تشفير
async function generateEncryptionKey() {
    return await crypto.subtle.generateKey(
        {
            name: 'AES-GCM',
            length: 256
        },
        true,
        ['encrypt', 'decrypt']
    );
}
```

### حماية من تسريب البيانات
**المتطلبات**:
- عدم تسجيل البيانات الحساسة
- تنظيف البيانات قبل العرض
- حماية من تسريب المعلومات

**التنفيذ**:
```javascript
// تنظيف البيانات قبل العرض
function sanitizeData(data) {
    if (typeof data === 'string') {
        return data
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#x27;')
            .replace(/\//g, '&#x2F;');
    }
    return data;
}

// عدم تسجيل البيانات الحساسة
function safeLog(message, data = null) {
    if (data && typeof data === 'object') {
        const safeData = { ...data };
        delete safeData.password;
        delete safeData.token;
        delete safeData.secret;
        console.log(message, safeData);
    } else {
        console.log(message);
    }
}

// حماية من تسريب المعلومات
function maskSensitiveData(data, fields = ['password', 'token', 'secret']) {
    const masked = { ...data };
    fields.forEach(field => {
        if (masked[field]) {
            masked[field] = '*'.repeat(masked[field].length);
        }
    });
    return masked;
}
```

## 🛡️ حماية من الهجمات

### حماية من XSS (Cross-Site Scripting)
**المتطلبات**:
- تنظيف المدخلات
- تشفير المخرجات
- Content Security Policy

**التنفيذ**:
```javascript
// تنظيف المدخلات
function sanitizeInput(input) {
    if (typeof input !== 'string') return input;
    
    return input
        .replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, '')
        .replace(/<iframe\b[^<]*(?:(?!<\/iframe>)<[^<]*)*<\/iframe>/gi, '')
        .replace(/<object\b[^<]*(?:(?!<\/object>)<[^<]*)*<\/object>/gi, '')
        .replace(/<embed\b[^<]*(?:(?!<\/embed>)<[^<]*)*<\/embed>/gi, '')
        .replace(/javascript:/gi, '')
        .replace(/on\w+\s*=/gi, '')
        .replace(/<[^>]*>/g, '');
}

// تشفير المخرجات
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// إدراج HTML آمن
function insertSafeHtml(element, html) {
    element.innerHTML = sanitizeInput(html);
}

// إدراج نص آمن
function insertSafeText(element, text) {
    element.textContent = text;
}
```

### حماية من CSRF (Cross-Site Request Forgery)
**المتطلبات**:
- رموز CSRF
- التحقق من Origin
- SameSite Cookies

**التنفيذ**:
```javascript
// إنشاء رمز CSRF
function generateCSRFToken() {
    return crypto.getRandomValues(new Uint8Array(32))
        .reduce((acc, val) => acc + val.toString(16).padStart(2, '0'), '');
}

// التحقق من رمز CSRF
function validateCSRFToken(token) {
    const storedToken = localStorage.getItem('csrf_token');
    return token === storedToken;
}

// إضافة رمز CSRF للنماذج
function addCSRFToken(form) {
    const token = generateCSRFToken();
    localStorage.setItem('csrf_token', token);
    
    const tokenInput = document.createElement('input');
    tokenInput.type = 'hidden';
    tokenInput.name = 'csrf_token';
    tokenInput.value = token;
    
    form.appendChild(tokenInput);
}

// التحقق من Origin
function validateOrigin(origin) {
    const allowedOrigins = [
        window.location.origin,
        'https://yourdomain.com',
        'https://www.yourdomain.com'
    ];
    
    return allowedOrigins.includes(origin);
}
```

### حماية من SQL Injection
**المتطلبات**:
- استخدام Prepared Statements
- تنظيف المدخلات
- التحقق من الأنواع

**التنفيذ**:
```javascript
// تنظيف المدخلات للاستعلامات
function sanitizeForQuery(input) {
    if (typeof input !== 'string') return input;
    
    return input
        .replace(/['";\\]/g, '')
        .replace(/--/g, '')
        .replace(/\/\*/g, '')
        .replace(/\*\//g, '')
        .replace(/xp_/gi, '')
        .replace(/sp_/gi, '');
}

// التحقق من نوع البيانات
function validateDataType(value, type) {
    switch (type) {
        case 'email':
            return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
        case 'number':
            return !isNaN(value) && isFinite(value);
        case 'string':
            return typeof value === 'string';
        case 'boolean':
            return typeof value === 'boolean';
        default:
            return false;
    }
}

// بناء استعلام آمن
function buildSafeQuery(template, params) {
    let query = template;
    
    Object.keys(params).forEach(key => {
        const value = sanitizeForQuery(params[key]);
        const placeholder = `:${key}`;
        query = query.replace(new RegExp(placeholder, 'g'), `'${value}'`);
    });
    
    return query;
}
```

## 🌐 أمان الشبكة

### HTTPS
**المتطلبات**:
- شهادة SSL صالحة
- إعادة توجيه HTTP إلى HTTPS
- HSTS

**التنفيذ**:
```javascript
// التحقق من HTTPS
function checkHTTPS() {
    if (location.protocol !== 'https:' && location.hostname !== 'localhost') {
        location.replace(`https:${location.href.substring(location.protocol.length)}`);
    }
}

// إعادة توجيه HTTP إلى HTTPS
if (location.protocol === 'http:' && location.hostname !== 'localhost') {
    location.replace(`https:${location.href.substring(location.protocol.length)}`);
}

// التحقق من صحة الشهادة
async function validateCertificate() {
    try {
        const response = await fetch('/.well-known/security.txt');
        return response.ok;
    } catch (error) {
        console.warn('تحذير: مشكلة في شهادة SSL');
        return false;
    }
}
```

### Security Headers
**المتطلبات**:
- Content Security Policy
- X-Frame-Options
- X-Content-Type-Options
- Referrer Policy

**التنفيذ**:
```javascript
// إضافة Security Headers
function addSecurityHeaders() {
    // Content Security Policy
    const csp = [
        "default-src 'self'",
        "script-src 'self' 'unsafe-inline' 'unsafe-eval' https://cdnjs.cloudflare.com",
        "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com https://cdnjs.cloudflare.com",
        "font-src 'self' https://fonts.gstatic.com https://cdnjs.cloudflare.com",
        "img-src 'self' data: https:",
        "connect-src 'self'",
        "frame-ancestors 'none'",
        "base-uri 'self'",
        "form-action 'self'"
    ].join('; ');
    
    // إضافة CSP meta tag
    const meta = document.createElement('meta');
    meta.httpEquiv = 'Content-Security-Policy';
    meta.content = csp;
    document.head.appendChild(meta);
}

// التحقق من Security Headers
async function checkSecurityHeaders() {
    try {
        const response = await fetch(window.location.href);
        const headers = response.headers;
        
        const securityHeaders = {
            'content-security-policy': headers.get('content-security-policy'),
            'x-frame-options': headers.get('x-frame-options'),
            'x-content-type-options': headers.get('x-content-type-options'),
            'referrer-policy': headers.get('referrer-policy'),
            'strict-transport-security': headers.get('strict-transport-security')
        };
        
        return securityHeaders;
    } catch (error) {
        console.error('خطأ في فحص Security Headers:', error);
        return null;
    }
}
```

### حماية من Clickjacking
**المتطلبات**:
- X-Frame-Options
- Content Security Policy
- JavaScript Protection

**التنفيذ**:
```javascript
// حماية من Clickjacking
function preventClickjacking() {
    // التحقق من Frame
    if (window.top !== window.self) {
        window.top.location = window.self.location;
    }
    
    // إضافة CSS Protection
    const style = document.createElement('style');
    style.textContent = `
        body { display: none !important; }
        body.loaded { display: block !important; }
    `;
    document.head.appendChild(style);
    
    // إظهار المحتوى بعد التحميل
    window.addEventListener('load', () => {
        document.body.classList.add('loaded');
    });
}

// حماية من Frame Busting
function frameBusting() {
    if (window.top !== window.self) {
        try {
            window.top.location = window.self.location;
        } catch (e) {
            window.self.location = window.top.location;
        }
    }
}
```

## 🔐 أمان التطبيق

### التحقق من المدخلات
**المتطلبات**:
- التحقق من الأنواع
- التحقق من الطول
- التحقق من التنسيق

**التنفيذ**:
```javascript
// التحقق من المدخلات
class InputValidator {
    static validateEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email) && email.length <= 254;
    }
    
    static validateUsername(username) {
        const usernameRegex = /^[a-zA-Z0-9_-]{3,20}$/;
        return usernameRegex.test(username);
    }
    
    static validatePassword(password) {
        // 8 أحرف على الأقل، حرف كبير، حرف صغير، رقم
        const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)[a-zA-Z\d@$!%*?&]{8,}$/;
        return passwordRegex.test(password);
    }
    
    static validateLength(value, min, max) {
        return value.length >= min && value.length <= max;
    }
    
    static sanitizeString(str) {
        return str.trim().replace(/\s+/g, ' ');
    }
}

// استخدام Validator
function validateForm(formData) {
    const errors = [];
    
    if (!InputValidator.validateEmail(formData.email)) {
        errors.push('البريد الإلكتروني غير صحيح');
    }
    
    if (!InputValidator.validateUsername(formData.username)) {
        errors.push('اسم المستخدم يجب أن يكون 3-20 حرف');
    }
    
    if (!InputValidator.validatePassword(formData.password)) {
        errors.push('كلمة المرور يجب أن تكون 8 أحرف على الأقل');
    }
    
    return errors;
}
```

### المصادقة والتفويض
**المتطلبات**:
- JWT Tokens
- Refresh Tokens
- Role-based Access Control

**التنفيذ**:
```javascript
// إدارة Tokens
class TokenManager {
    static generateToken(payload, secret, expiresIn = '1h') {
        const header = {
            alg: 'HS256',
            typ: 'JWT'
        };
        
        const now = Math.floor(Date.now() / 1000);
        const claims = {
            ...payload,
            iat: now,
            exp: now + (expiresIn === '1h' ? 3600 : 86400)
        };
        
        // في التطبيق الحقيقي، استخدم مكتبة JWT
        return btoa(JSON.stringify(header)) + '.' + 
               btoa(JSON.stringify(claims)) + '.' + 
               btoa(secret);
    }
    
    static validateToken(token) {
        try {
            const parts = token.split('.');
            if (parts.length !== 3) return false;
            
            const claims = JSON.parse(atob(parts[1]));
            const now = Math.floor(Date.now() / 1000);
            
            return claims.exp > now;
        } catch (error) {
            return false;
        }
    }
    
    static refreshToken(token) {
        if (this.validateToken(token)) {
            const parts = token.split('.');
            const claims = JSON.parse(atob(parts[1]));
            
            // إنشاء token جديد
            return this.generateToken({
                userId: claims.userId,
                role: claims.role
            });
        }
        return null;
    }
}

// إدارة الأدوار
class RoleManager {
    static roles = {
        USER: 'user',
        ADMIN: 'admin',
        MODERATOR: 'moderator'
    };
    
    static permissions = {
        [this.roles.USER]: ['read', 'create'],
        [this.roles.MODERATOR]: ['read', 'create', 'update', 'delete'],
        [this.roles.ADMIN]: ['read', 'create', 'update', 'delete', 'manage_users']
    };
    
    static hasPermission(userRole, permission) {
        return this.permissions[userRole]?.includes(permission) || false;
    }
    
    static requireRole(requiredRole) {
        return (req, res, next) => {
            const userRole = req.user?.role;
            if (userRole === requiredRole || userRole === this.roles.ADMIN) {
                next();
            } else {
                res.status(403).json({ error: 'غير مصرح' });
            }
        };
    }
}
```

## 🚨 مراقبة الأمان

### تسجيل الأحداث الأمنية
**المتطلبات**:
- تسجيل محاولات الاختراق
- تسجيل الأخطاء
- تنبيهات فورية

**التنفيذ**:
```javascript
// نظام تسجيل الأمان
class SecurityLogger {
    static logLevels = {
        INFO: 'info',
        WARNING: 'warning',
        ERROR: 'error',
        CRITICAL: 'critical'
    };
    
    static log(level, message, data = null) {
        const logEntry = {
            timestamp: new Date().toISOString(),
            level: level,
            message: message,
            data: data,
            userAgent: navigator.userAgent,
            url: window.location.href,
            ip: null // سيتم تعيينه من الخادم
        };
        
        // إرسال السجل للخادم
        this.sendToServer(logEntry);
        
        // تسجيل محلي للتطوير
        if (process.env.NODE_ENV === 'development') {
            console.log(`[${level.toUpperCase()}] ${message}`, data);
        }
    }
    
    static logSecurityEvent(event, details = {}) {
        this.log(this.logLevels.WARNING, `Security Event: ${event}`, details);
    }
    
    static logIntrusionAttempt(attempt, details = {}) {
        this.log(this.logLevels.CRITICAL, `Intrusion Attempt: ${attempt}`, details);
        this.alertSecurityTeam(attempt, details);
    }
    
    static async sendToServer(logEntry) {
        try {
            await fetch('/api/security/logs', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'X-Security-Token': this.getSecurityToken()
                },
                body: JSON.stringify(logEntry)
            });
        } catch (error) {
            console.error('فشل في إرسال سجل الأمان:', error);
        }
    }
    
    static getSecurityToken() {
        return localStorage.getItem('security_token') || 'anonymous';
    }
    
    static alertSecurityTeam(event, details) {
        // إرسال تنبيه للفريق الأمني
        this.sendAlert({
            type: 'security_alert',
            event: event,
            details: details,
            priority: 'high',
            timestamp: new Date().toISOString()
        });
    }
}
```

### كشف الهجمات
**المتطلبات**:
- كشف محاولات الاختراق
- كشف السلوك المشبوه
- حظر IPs المشبوهة

**التنفيذ**:
```javascript
// نظام كشف الهجمات
class IntrusionDetectionSystem {
    static suspiciousPatterns = [
        /<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi,
        /javascript:/gi,
        /on\w+\s*=/gi,
        /union\s+select/gi,
        /drop\s+table/gi,
        /exec\s*\(/gi
    ];
    
    static rateLimits = new Map();
    static blockedIPs = new Set();
    
    static detectAttack(input, context = {}) {
        // كشف الأنماط المشبوهة
        for (const pattern of this.suspiciousPatterns) {
            if (pattern.test(input)) {
                this.handleAttack('suspicious_pattern', {
                    pattern: pattern.source,
                    input: input,
                    context: context
                });
                return true;
            }
        }
        
        // كشف Rate Limiting
        if (this.isRateLimited(context.ip || 'unknown')) {
            this.handleAttack('rate_limit_exceeded', context);
            return true;
        }
        
        return false;
    }
    
    static isRateLimited(identifier) {
        const now = Date.now();
        const limit = 100; // 100 طلب في الدقيقة
        const window = 60000; // دقيقة واحدة
        
        if (!this.rateLimits.has(identifier)) {
            this.rateLimits.set(identifier, []);
        }
        
        const requests = this.rateLimits.get(identifier);
        const recentRequests = requests.filter(time => now - time < window);
        
        if (recentRequests.length >= limit) {
            return true;
        }
        
        recentRequests.push(now);
        this.rateLimits.set(identifier, recentRequests);
        return false;
    }
    
    static handleAttack(type, details) {
        SecurityLogger.logIntrusionAttempt(type, details);
        
        // حظر IP مؤقتاً
        if (details.ip && !this.blockedIPs.has(details.ip)) {
            this.blockedIPs.add(details.ip);
            setTimeout(() => {
                this.blockedIPs.delete(details.ip);
            }, 300000); // 5 دقائق
        }
        
        // إرسال تنبيه فوري
        this.sendImmediateAlert(type, details);
    }
    
    static sendImmediateAlert(type, details) {
        // إرسال تنبيه فوري للفريق الأمني
        fetch('/api/security/alert', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'X-Security-Token': SecurityLogger.getSecurityToken()
            },
            body: JSON.stringify({
                type: type,
                details: details,
                priority: 'immediate',
                timestamp: new Date().toISOString()
            })
        }).catch(error => {
            console.error('فشل في إرسال التنبيه الفوري:', error);
        });
    }
}
```

## 🔧 أدوات الأمان

### فحص الأمان
**الأدوات**:
- **OWASP ZAP**: فحص الثغرات
- **Burp Suite**: اختبار الاختراق
- **Nmap**: فحص الشبكة
- **Nikto**: فحص الخادم

**التنفيذ**:
```javascript
// فحص أمان الموقع
class SecurityScanner {
    static async scanVulnerabilities() {
        const results = {
            xss: await this.scanXSS(),
            csrf: await this.scanCSRF(),
            sqlInjection: await this.scanSQLInjection(),
            clickjacking: await this.scanClickjacking(),
            headers: await this.scanSecurityHeaders()
        };
        
        return results;
    }
    
    static async scanXSS() {
        const testPayloads = [
            '<script>alert("XSS")</script>',
            'javascript:alert("XSS")',
            '"><script>alert("XSS")</script>',
            '"><img src=x onerror=alert("XSS")>'
        ];
        
        const results = [];
        
        for (const payload of testPayloads) {
            try {
                const response = await fetch('/api/test', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ input: payload })
                });
                
                const text = await response.text();
                if (text.includes(payload)) {
                    results.push({
                        payload: payload,
                        vulnerable: true,
                        location: 'response'
                    });
                }
            } catch (error) {
                results.push({
                    payload: payload,
                    vulnerable: false,
                    error: error.message
                });
            }
        }
        
        return results;
    }
    
    static async scanSecurityHeaders() {
        try {
            const response = await fetch(window.location.href);
            const headers = response.headers;
            
            const requiredHeaders = [
                'content-security-policy',
                'x-frame-options',
                'x-content-type-options',
                'referrer-policy',
                'strict-transport-security'
            ];
            
            const missingHeaders = requiredHeaders.filter(header => 
                !headers.get(header)
            );
            
            return {
                present: requiredHeaders.filter(header => 
                    headers.get(header)
                ),
                missing: missingHeaders,
                score: ((requiredHeaders.length - missingHeaders.length) / requiredHeaders.length) * 100
            };
        } catch (error) {
            return { error: error.message };
        }
    }
}
```

### تقارير الأمان
**التقارير**:
- تقرير يومي
- تقرير أسبوعي
- تقرير شهري
- تقرير سنوي

**المحتوى**:
```javascript
// إنشاء تقرير الأمان
class SecurityReportGenerator {
    static async generateDailyReport() {
        const report = {
            date: new Date().toISOString().split('T')[0],
            summary: {
                totalRequests: 0,
                securityEvents: 0,
                blockedIPs: 0,
                vulnerabilities: 0
            },
            details: {
                attacks: [],
                errors: [],
                warnings: [],
                recommendations: []
            }
        };
        
        // جمع البيانات
        const logs = await this.getSecurityLogs();
        const attacks = await this.getAttackAttempts();
        const vulnerabilities = await SecurityScanner.scanVulnerabilities();
        
        // تحليل البيانات
        report.summary.totalRequests = logs.length;
        report.summary.securityEvents = attacks.length;
        report.summary.blockedIPs = IntrusionDetectionSystem.blockedIPs.size;
        report.summary.vulnerabilities = Object.values(vulnerabilities)
            .filter(v => v.vulnerable).length;
        
        // إضافة التوصيات
        report.details.recommendations = this.generateRecommendations(report);
        
        return report;
    }
    
    static generateRecommendations(report) {
        const recommendations = [];
        
        if (report.summary.vulnerabilities > 0) {
            recommendations.push('إصلاح الثغرات المكتشفة فوراً');
        }
        
        if (report.summary.securityEvents > 10) {
            recommendations.push('مراجعة إعدادات الأمان');
        }
        
        if (report.summary.blockedIPs > 5) {
            recommendations.push('تحديث قائمة IPs المحظورة');
        }
        
        return recommendations;
    }
    
    static async getSecurityLogs() {
        try {
            const response = await fetch('/api/security/logs');
            return await response.json();
        } catch (error) {
            return [];
        }
    }
    
    static async getAttackAttempts() {
        try {
            const response = await fetch('/api/security/attacks');
            return await response.json();
        } catch (error) {
            return [];
        }
    }
}
```

## 🚀 تحسينات مستقبلية

### ميزات أمان متقدمة
**المخطط**:
- Machine Learning للكشف عن الهجمات
- Blockchain للمصادقة
- Zero Trust Architecture
- Quantum-resistant Cryptography

**التنفيذ**:
```javascript
// Machine Learning للكشف عن الهجمات
class MLSecuritySystem {
    static async analyzeBehavior(userId, actions) {
        // تحليل السلوك باستخدام ML
        const features = this.extractFeatures(actions);
        const prediction = await this.predictThreat(features);
        
        if (prediction.threat > 0.8) {
            SecurityLogger.logIntrusionAttempt('ml_detected_threat', {
                userId: userId,
                threat: prediction.threat,
                features: features
            });
        }
        
        return prediction;
    }
    
    static extractFeatures(actions) {
        // استخراج الميزات من الإجراءات
        return {
            requestRate: actions.length / 60, // طلبات في الدقيقة
            unusualPatterns: this.detectUnusualPatterns(actions),
            timeDistribution: this.analyzeTimeDistribution(actions),
            userAgentChanges: this.detectUserAgentChanges(actions)
        };
    }
    
    static async predictThreat(features) {
        // في التطبيق الحقيقي، استخدم نموذج ML
        const threatScore = (
            features.requestRate * 0.3 +
            features.unusualPatterns * 0.4 +
            features.timeDistribution * 0.2 +
            features.userAgentChanges * 0.1
        );
        
        return {
            threat: Math.min(threatScore, 1),
            confidence: 0.85,
            features: features
        };
    }
}
```

---

## 📋 قائمة التحقق

### الأمان الأساسي
- [ ] HTTPS مفعل
- [ ] Security Headers مضبوطة
- [ ] المدخلات منظفة
- [ ] المخرجات مشفرة
- [ ] CSRF Protection

### الأمان المتقدم
- [ ] Content Security Policy
- [ ] Rate Limiting
- [ ] Intrusion Detection
- [ ] Security Logging
- [ ] Regular Security Scans

### اختبار الأمان
- [ ] اختبار XSS
- [ ] اختبار CSRF
- [ ] اختبار SQL Injection
- [ ] اختبار Clickjacking
- [ ] اختبار Security Headers

---

**الأمان أولوية قصوى! 🔒** 