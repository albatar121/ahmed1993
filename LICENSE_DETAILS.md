# تفاصيل الترخيص - AHMED x 📜

## 🎯 نظرة عامة

تفاصيل شاملة لترخيص AHMED x، تغطي:
- **نوع الترخيص**: MIT License
- **شروط الاستخدام**: ما يمكن وما لا يمكن فعله
- **المسؤوليات**: مسؤوليات المستخدم والمطور
- **الاستثناءات**: ما لا يشمله الترخيص

## 📜 MIT License

### النص الكامل للترخيص
```text
MIT License

Copyright (c) 2024 AHMED x Team

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

### الترجمة العربية
```text
ترخيص MIT

حقوق النشر (c) 2024 فريق AHMED x

يُمنح الإذن هنا، مجاناً، لأي شخص يحصل على نسخة
من هذا البرنامج والملفات التوثيقية المرتبطة به ("البرنامج")، للتعامل
في البرنامج دون قيود، بما في ذلك على سبيل المثال لا الحصر الحقوق
في الاستخدام، النسخ، التعديل، الدمج، النشر، التوزيع، منح الترخيص الفرعي، و/أو بيع
نسخ من البرنامج، والسماح للأشخاص الذين يتم تزويدهم بالبرنامج
بفعل ذلك، مع مراعاة الشروط التالية:

يجب تضمين إشعار حقوق النشر أعلاه وإشعار الإذن هذا في جميع
النسخ أو الأجزاء الجوهرية من البرنامج.

يُقدم البرنامج "كما هو"، دون أي ضمان من أي نوع، صريح أو
ضمني، بما في ذلك على سبيل المثال لا الحصر ضمانات قابلية التسويق،
الملاءمة لغرض معين وعدم الانتهاك. في أي حال من الأحوال لن يكون المؤلفون
أو حاملو حقوق النشر مسؤولين عن أي دعوى، أضرار أو مسؤولية أخرى،
سواء في إجراء تعاقدي، خطأ أو غيره، ناشئة من،
خارجة عن أو في اتصال مع البرنامج أو الاستخدام أو التعاملات الأخرى في البرنامج.
```

## ✅ ما يمكن فعله

### الاستخدام التجاري
**مسموح**:
- استخدام البرنامج في المشاريع التجارية
- بيع البرنامج أو نسخ منه
- استخدام البرنامج في المنتجات المدفوعة
- دمج البرنامج في التطبيقات التجارية

**أمثلة**:
```javascript
// ✅ مسموح: استخدام في تطبيق تجاري
const tempMailService = new AHMEDxTempMail();
tempMailService.generateEmail('professional', 10);

// ✅ مسموح: بيع نسخ من البرنامج
const commercialProduct = {
    name: 'My Email App',
    features: [tempMailService],
    price: 99.99
};
```

### التعديل والتطوير
**مسموح**:
- تعديل الكود المصدري
- إضافة ميزات جديدة
- إزالة ميزات موجودة
- تغيير تصميم الواجهة

**أمثلة**:
```javascript
// ✅ مسموح: تعديل دالة إنشاء البريد
function generateCustomEmail(type, length, customDomain) {
    const username = generateUsername(type, length);
    return `${username}@${customDomain}`;
}

// ✅ مسموح: إضافة ميزة جديدة
class AdvancedEmailGenerator extends EmailGenerator {
    generateBulkEmails(count, type, length) {
        const emails = [];
        for (let i = 0; i < count; i++) {
            emails.push(this.generateEmail(type, length));
        }
        return emails;
    }
}
```

### التوزيع والنشر
**مسموح**:
- توزيع نسخ من البرنامج
- نشر البرنامج على الإنترنت
- مشاركة البرنامج مع الآخرين
- تضمين البرنامج في مجموعات أخرى

**أمثلة**:
```bash
# ✅ مسموح: توزيع عبر Git
git clone https://github.com/yourusername/ahmed-x-temp-mail.git
git remote add origin https://github.com/yourusername/my-fork.git
git push origin main

# ✅ مسموح: نشر على موقع شخصي
cp -r ahmed-x-temp-mail /var/www/html/
chmod -R 755 /var/www/html/ahmed-x-temp-mail
```

### منح الترخيص الفرعي
**مسموح**:
- منح ترخيص فرعي للبرنامج
- بيع ترخيص للبرنامج
- توزيع البرنامج تحت ترخيص مختلف
- تضمين البرنامج في تراخيص أخرى

**أمثلة**:
```javascript
// ✅ مسموح: منح ترخيص فرعي
const sublicense = {
    licensee: 'Company XYZ',
    rights: ['use', 'modify', 'distribute'],
    restrictions: ['must include original license'],
    duration: 'perpetual'
};

// ✅ مسموح: تضمين في ترخيص مختلف
const customLicense = {
    name: 'Custom Commercial License',
    includes: ['AHMED x Temp Mail'],
    terms: 'Commercial use allowed with attribution',
    price: 199.99
};
```

## ❌ ما لا يمكن فعله

### إزالة إشعار الترخيص
**غير مسموح**:
- إزالة إشعار حقوق النشر
- إزالة إشعار الترخيص
- تعديل إشعار الترخيص
- إخفاء أصل البرنامج

**أمثلة**:
```javascript
// ❌ غير مسموح: إزالة إشعار الترخيص
// Copyright (c) 2024 AHMED x Team
// هذا السطر مطلوب ولا يمكن إزالته

// ❌ غير مسموح: تغيير اسم المؤلف
// Copyright (c) 2024 My Company
// يجب الحفاظ على اسم المؤلف الأصلي
```

### المسؤولية القانونية
**غير مسموح**:
- إلقاء اللوم على المؤلفين الأصليين
- المطالبة بتعويضات من المؤلفين
- رفع دعاوى قضائية ضد المؤلفين
- المساءلة القانونية للمؤلفين

**أمثلة**:
```javascript
// ❌ غير مسموح: إلقاء اللوم على المؤلفين
try {
    const email = generateEmail('invalid', -5);
} catch (error) {
    // ❌ خطأ: لا تلقي اللوم على المؤلفين
    throw new Error('AHMED x Team is responsible for this error');
    
    // ✅ صحيح: تعامل مع الخطأ بنفسك
    console.error('Invalid parameters provided');
}
```

## 🔒 المسؤوليات

### مسؤوليات المستخدم
**المستخدم مسؤول عن**:
- استخدام البرنامج بشكل صحيح
- اختبار البرنامج قبل الاستخدام
- التأكد من ملاءمة البرنامج لاحتياجاته
- التعامل مع أي أخطاء أو مشاكل

**أمثلة**:
```javascript
// المستخدم مسؤول عن اختبار البرنامج
function testEmailGeneration() {
    try {
        const email = generateEmail('random', 8);
        console.log('Email generated successfully:', email);
    } catch (error) {
        // المستخدم مسؤول عن معالجة الأخطاء
        console.error('Failed to generate email:', error.message);
        // إجراء إجراءات بديلة
        fallbackEmailGeneration();
    }
}

// المستخدم مسؤول عن التأكد من صحة المدخلات
function validateInputs(type, length) {
    if (!['random', 'custom', 'professional', 'funny'].includes(type)) {
        throw new Error('Invalid email type');
    }
    
    if (length < 3 || length > 20) {
        throw new Error('Invalid length');
    }
}
```

### مسؤوليات المطور
**المطور مسؤول عن**:
- توفير الكود المصدري
- الحفاظ على إشعار الترخيص
- عدم تقديم ضمانات
- عدم تحمل المسؤولية القانونية

**أمثلة**:
```javascript
// المطور مسؤول عن توفير إشعار الترخيص
const licenseNotice = `
/*
 * AHMED x Temp Mail
 * Copyright (c) 2024 AHMED x Team
 * MIT License
 */
`;

// المطور لا يقدم ضمانات
const disclaimer = `
 * THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND
 * Use at your own risk
`;
```

## 🌐 الاستثناءات

### ما لا يشمله الترخيص
**لا يشمله الترخيص**:
- العلامات التجارية والشعارات
- الصور والرسومات الأصلية
- المحتوى النصي الأصلي
- التصميم والواجهة

**أمثلة**:
```javascript
// ❌ لا يمكن استخدام العلامة التجارية
const logo = 'AHMED x'; // محمي بعلامة تجارية
const slogan = 'أفضل موقع بريد مؤقت'; // محمي بحقوق النشر

// ❌ لا يمكن استخدام الصور الأصلية
const originalImages = [
    '/assets/logo.png',
    '/assets/hero-image.jpg',
    '/assets/icon.svg'
];

// ❌ لا يمكن استخدام التصميم الأصلي
const originalDesign = {
    colors: ['#6366f1', '#f59e0b'],
    fonts: ['Cairo', 'Arial'],
    layout: 'hero-section with particles'
};
```

### ما يمكن استخدامه
**يمكن استخدامه**:
- الكود المصدري
- الوظائف والمنطق
- الخوارزميات
- البنية والتقنيات

**أمثلة**:
```javascript
// ✅ يمكن استخدام الكود المصدري
function generateRandomUsername(length) {
    const chars = 'abcdefghijklmnopqrstuvwxyz0123456789';
    let result = '';
    for (let i = 0; i < length; i++) {
        result += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return result;
}

// ✅ يمكن استخدام الخوارزمية
function generateEmail(type, length) {
    const username = generateUsername(type, length);
    const domain = selectRandomDomain();
    return `${username}@${domain}`;
}

// ✅ يمكن استخدام البنية
class EmailGenerator {
    constructor() {
        this.domains = ['temp-mail.org', 'disposable.com'];
    }
    
    generate() {
        // منطق إنشاء البريد
    }
}
```

## 📋 متطلبات الترخيص

### إشعار حقوق النشر
**مطلوب**:
- تضمين إشعار حقوق النشر الأصلي
- عدم تعديل اسم المؤلف
- عدم تغيير سنة النشر
- الحفاظ على صيغة الإشعار

**أمثلة**:
```javascript
// ✅ صحيح: إشعار حقوق النشر كامل
/*
 * AHMED x Temp Mail
 * Copyright (c) 2024 AHMED x Team
 * MIT License
 */

// ✅ صحيح: إضافة معلومات إضافية
/*
 * AHMED x Temp Mail
 * Copyright (c) 2024 AHMED x Team
 * MIT License
 * 
 * Modified by: Your Name
 * Date: 2024-01-15
 */

// ❌ خطأ: إزالة إشعار حقوق النشر
// لا يوجد إشعار حقوق النشر

// ❌ خطأ: تغيير اسم المؤلف
/*
 * My Email App
 * Copyright (c) 2024 My Company
 * MIT License
 */
```

### إشعار الترخيص
**مطلوب**:
- تضمين إشعار الترخيص
- عدم تعديل شروط الترخيص
- الحفاظ على صيغة الترخيص
- تضمين الرابط للترخيص الكامل

**أمثلة**:
```javascript
// ✅ صحيح: إشعار الترخيص كامل
/*
 * MIT License
 * 
 * Permission is hereby granted, free of charge, to any person obtaining a copy
 * of this software and associated documentation files (the "Software"), to deal
 * in the Software without restriction, including without limitation the rights
 * to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
 * copies of the Software, and to permit persons to whom the Software is
 * furnished to do so, subject to the following conditions:
 * 
 * The above copyright notice and this permission notice shall be included in all
 * copies or substantial portions of the Software.
 * 
 * THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
 * IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
 * FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
 * AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
 * LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
 * OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
 * SOFTWARE.
 */

// ✅ صحيح: إشعار مختصر مع رابط
/*
 * MIT License - see LICENSE file for full text
 * https://github.com/yourusername/ahmed-x-temp-mail/blob/main/LICENSE
 */
```

## 🚀 أفضل الممارسات

### عند استخدام البرنامج
**نصائح**:
- احتفظ بنسخة من الترخيص الأصلي
- أضف إشعار حقوق النشر في ملفاتك
- اذكر مصدر البرنامج
- شارك التعديلات مع المجتمع

**أمثلة**:
```javascript
// ✅ أفضل ممارسة: إضافة إشعار حقوق النشر
/*
 * My Email App
 * Based on AHMED x Temp Mail
 * Copyright (c) 2024 AHMED x Team (Original)
 * Copyright (c) 2024 Your Name (Modifications)
 * MIT License
 */

// ✅ أفضل ممارسة: ذكر المصدر
const credits = {
    original: 'AHMED x Temp Mail by AHMED x Team',
    license: 'MIT License',
    source: 'https://github.com/ahmed-x-team/ahmed-x-temp-mail',
    modifications: 'Enhanced by Your Name'
};

// ✅ أفضل ممارسة: مشاركة التعديلات
// أرسل Pull Request إلى المشروع الأصلي
// أو انشر التعديلات في مستودع منفصل
```

### عند توزيع البرنامج
**نصائح**:
- تأكد من تضمين جميع الملفات المطلوبة
- افحص إشعارات حقوق النشر
- تأكد من صحة الترخيص
- وثق أي تعديلات

**أمثلة**:
```bash
# ✅ أفضل ممارسة: فحص الملفات
ls -la
# تأكد من وجود LICENSE, README.md, إلخ

# ✅ أفضل ممارسة: فحص إشعارات حقوق النشر
grep -r "Copyright" src/
# تأكد من وجود إشعارات حقوق النشر في جميع الملفات

# ✅ أفضل ممارسة: إنشاء ملف CHANGELOG
echo "# Changelog" > CHANGELOG.md
echo "## [1.0.0] - 2024-01-15" >> CHANGELOG.md
echo "- Initial release based on AHMED x Temp Mail" >> CHANGELOG.md
echo "- Added custom domain support" >> CHANGELOG.md
```

## 📞 الدعم والاستفسارات

### أسئلة شائعة حول الترخيص
**Q: هل يمكنني استخدام البرنامج في مشروع تجاري؟**
A: نعم، MIT License يسمح بالاستخدام التجاري.

**Q: هل يجب علي دفع رسوم؟**
A: لا، MIT License مجاني تماماً.

**Q: هل يمكنني تعديل الكود؟**
A: نعم، يمكنك تعديل الكود كما تريد.

**Q: هل يجب علي إعادة توزيع الكود؟**
A: لا، لكن إذا وزعت الكود، يجب تضمين الترخيص.

**Q: هل يمكنني تغيير الترخيص؟**
A: لا، لا يمكن تغيير الترخيص الأصلي.

### التواصل للحصول على المساعدة
**قنوات التواصل**:
- **GitHub Issues**: [أسئلة الترخيص](https://github.com/ahmed-x-team/ahmed-x-temp-mail/issues)
- **Email**: legal@yourdomain.com
- **Discord**: [قناة القانونية](https://discord.gg/your-server)

**معلومات إضافية**:
- [دليل الترخيص](https://choosealicense.com/licenses/mit/)
- [شرح MIT License](https://tldrlegal.com/license/mit-license)
- [أمثلة الاستخدام](https://github.com/ahmed-x-team/ahmed-x-temp-mail/examples)

---

## 📋 قائمة التحقق

### متطلبات الترخيص
- [ ] إشعار حقوق النشر الأصلي
- [ ] إشعار الترخيص الكامل
- [ ] عدم تعديل اسم المؤلف
- [ ] عدم تغيير شروط الترخيص

### أفضل الممارسات
- [ ] ذكر مصدر البرنامج
- [ ] إضافة إشعار حقوق النشر
- [ ] مشاركة التعديلات
- [ ] توثيق التغييرات

### ما يمكن وما لا يمكن
- [ ] الاستخدام التجاري مسموح
- [ ] التعديل والتطوير مسموح
- [ ] إزالة إشعار الترخيص ممنوع
- [ ] إلقاء اللوم على المؤلفين ممنوع

---

**الترخيص المفتوح يضمن الحرية والابتكار! 📜** 