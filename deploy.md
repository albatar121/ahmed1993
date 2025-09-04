# دليل نشر موقع AHMED x 🚀

## خيارات النشر

### 1. GitHub Pages (مجاني)
```bash
# إنشاء مستودع جديد على GitHub
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/yourusername/ahmed-x-temp-mail.git
git push -u origin main

# تفعيل GitHub Pages من إعدادات المستودع
# Settings > Pages > Source: Deploy from a branch > Branch: main
```

### 2. Netlify (مجاني)
1. ارفع الملفات إلى Netlify
2. أو اربط المستودع GitHub
3. سيتم النشر تلقائياً

### 3. Vercel (مجاني)
1. اربط المستودع GitHub
2. سيتم النشر تلقائياً
3. دعم PWA كامل

### 4. Firebase Hosting (مجاني)
```bash
npm install -g firebase-tools
firebase login
firebase init hosting
firebase deploy
```

## إعدادات النطاق

### تحديث CNAME
```bash
# في ملف CNAME
yourdomain.com
```

### تحديث sitemap.xml
```xml
<loc>https://yourdomain.com/</loc>
```

### تحديث manifest.json
```json
"start_url": "https://yourdomain.com/"
```

## اختبار الموقع

### اختبار محلي
```bash
# استخدام Python
python -m http.server 8000

# استخدام Node.js
npx serve .

# استخدام Live Server (VS Code extension)
```

### اختبار PWA
1. افتح DevTools
2. انتقل إلى Application tab
3. تحقق من Service Worker
4. اختبر التثبيت

## تحسينات الأداء

### ضغط الملفات
```bash
# ضغط CSS
npm install -g clean-css-cli
cleancss -o style.min.css style.css

# ضغط JavaScript
npm install -g uglify-js
uglifyjs script.js -o script.min.js
```

### تحسين الصور
- استخدم WebP format
- اضغط الصور
- استخدم lazy loading

## مراقبة الأداء

### Google PageSpeed Insights
- اختبر سرعة الموقع
- احصل على نصائح التحسين

### Google Search Console
- أضف الموقع
- راقب الأداء
- حل المشاكل

## الأمان

### HTTPS
- تأكد من تفعيل HTTPS
- أضف HSTS headers

### Content Security Policy
```html
<meta http-equiv="Content-Security-Policy" content="default-src 'self'">
```

## النسخ الاحتياطي

### GitHub
- احفظ الكود على GitHub
- استخدم branches للتنمية

### النسخ المحلي
- احفظ نسخة من الملفات
- استخدم Git للتحكم في الإصدارات

---

**ملاحظة**: تأكد من تحديث جميع الروابط والنطاقات قبل النشر! 