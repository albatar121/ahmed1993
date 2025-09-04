// AHMED x Temp Mail - Fixed Version
document.addEventListener('DOMContentLoaded', function() {
    console.log('AHMED x Temp Mail Fixed loaded successfully!');
    
    // تهيئة تأثير الجزيئات
    function initParticles() {
        if (typeof particlesJS === 'undefined') return;
        try {
            console.log('[Particles] Initializing...');
            const host = document.getElementById('particles-js');
            if (!host) {
                console.warn('[Particles] #particles-js not found');
                return;
            }
            const config = {
                particles: {
                    number: { value: 140, density: { enable: true, value_area: 900 } },
                    color: { value: '#ffffff' },
                    shape: { type: 'circle' },
                    opacity: { value: 0.8, random: false },
                    size: { value: 4, random: true },
                    line_linked: {
                        enable: true,
                        distance: 150,
                        color: '#ffffff',
                        opacity: 0.6,
                        width: 1
                    },
                    move: {
                        enable: true,
                        speed: 4,
                        direction: 'none',
                        random: false,
                        straight: false,
                        out_mode: 'out',
                        bounce: false
                    }
                },
                interactivity: {
                    detect_on: 'canvas',
                    events: {
                        onhover: { enable: true, mode: 'repulse' },
                        onclick: { enable: true, mode: 'push' },
                        resize: true
                    },
                    modes: {
                        repulse: { distance: 200, duration: 0.4 },
                        push: { particles_nb: 4 }
                    }
                },
                retina_detect: true
            };
            particlesJS('particles-js', config);
            // تحقق بعد التحميل بقليل
            setTimeout(() => {
                const canvas = host.querySelector('canvas');
                if (canvas) {
                    console.log('[Particles] Canvas ready');
                } else {
                    console.warn('[Particles] Canvas not found, retrying...');
                    // محاولة إعادة التهيئة مرة أخرى
                    if (typeof particlesJS !== 'undefined') {
                        particlesJS('particles-js', config);
                    }
                }
            }, 400);
            // إعادة محاولة متأخرة بعد اكتمال تحميل الصفحة
            window.addEventListener('load', () => {
                setTimeout(() => {
                    const canvasLater = host.querySelector('canvas');
                    if (!canvasLater && typeof particlesJS !== 'undefined') {
                        console.warn('[Particles] Late retry init');
                        particlesJS('particles-js', config);
                    }
                }, 800);
            });
        } catch (e) {
            console.error('[Particles] Init error:', e);
        }
    }

    if (typeof particlesJS !== 'undefined') {
        initParticles();
    } else {
        const script = document.createElement('script');
        script.src = 'https://cdn.jsdelivr.net/particles.js/2.0.0/particles.min.js';
        script.async = true;
        script.onload = () => { console.log('[Particles] CDN loaded'); initParticles(); };
        script.onerror = () => {
            const fallback = document.createElement('script');
            fallback.src = 'https://unpkg.com/particles.js@2.0.0/particles.min.js';
            fallback.async = true;
            fallback.onload = () => { console.log('[Particles] Fallback CDN loaded'); initParticles(); };
            document.head.appendChild(fallback);
        };
        document.head.appendChild(script);
    }

    // متغيرات عامة
    let currentEmail = '';
    let domains = [];
    let monitorInterval = null;
    let lastCheckAt = 0;
    let currentToken = '';

    // أنماط البريد الإلكتروني
    const emailPatterns = {
        random: {
            prefixes: ['user', 'temp', 'fake', 'test', 'demo', 'sample', 'random', 'quick', 'fast', 'easy'],
            suffixes: ['123', '456', '789', 'abc', 'xyz', 'qwe', 'asd', 'zxc', 'rty', 'fgh']
        },
        custom: {
            prefixes: ['my', 'personal', 'private', 'secret', 'hidden', 'anonymous', 'unknown', 'mystery', 'shadow', 'ghost'],
            suffixes: ['2024', '2023', 'now', 'today', 'here', 'there', 'somewhere', 'anywhere', 'everywhere', 'nowhere']
        },
        professional: {
            prefixes: ['business', 'work', 'office', 'corporate', 'enterprise', 'company', 'firm', 'agency', 'consulting', 'services'],
            suffixes: ['pro', 'biz', 'corp', 'inc', 'ltd', 'co', 'net', 'org', 'com', 'info']
        },
        funny: {
            prefixes: ['lol', 'haha', 'funny', 'joke', 'smile', 'happy', 'joy', 'laugh', 'giggle', 'wink'],
            suffixes: ['rofl', 'lmao', 'omg', 'wtf', 'wow', 'cool', 'awesome', 'amazing', 'incredible', 'fantastic']
        }
    };

    // إنشاء بريد إلكتروني عشوائي
    function generateRandomEmail(type, length) {
        const pattern = emailPatterns[type] || emailPatterns.random;
        const domain = domains && domains.length ? domains[Math.floor(Math.random() * domains.length)] : '';
        
        let username = '';
        
        if (type === 'custom') {
            const names = ['ahmed', 'mohamed', 'ali', 'omar', 'youssef', 'karim', 'samir', 'nader', 'tarek', 'hassan'];
            const randomName = names[Math.floor(Math.random() * names.length)];
            const randomNum = Math.floor(Math.random() * 9999);
            username = `${randomName}${randomNum}`;
        } else {
            const prefix = pattern.prefixes[Math.floor(Math.random() * pattern.prefixes.length)];
            const suffix = pattern.suffixes[Math.floor(Math.random() * pattern.suffixes.length)];
            const randomChars = Math.random().toString(36).substring(2, Math.min(length - prefix.length - suffix.length + 2, 8));
            
            username = `${prefix}${randomChars}${suffix}`;
        }
        
        if (username.length > length) {
            username = username.substring(0, length);
        }
        
        const email = domain ? `${username}@${domain}` : username;
        return { username, domain, email };
    }

    // إنشاء بريد في الخادم
    async function createEmailOnServer(username, domain) {
        try {
            console.log('محاولة إنشاء بريد في الخادم:', { username, domain });
            
            const response = await fetch('/api/emails', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Accept': 'application/json'
                },
                body: JSON.stringify({ username, domain })
            });

            console.log('استجابة الخادم:', response.status, response.statusText);

            if (!response.ok) {
                const errorText = await response.text();
                console.error('خطأ في الخادم:', errorText);
                throw new Error(`فشل في إنشاء البريد: ${response.status} ${response.statusText}`);
            }

            const result = await response.json();
            console.log('تم إنشاء البريد في الخادم:', result);
            return result;
            
        } catch (error) {
            console.error('خطأ في إنشاء البريد في الخادم:', error);
            
            // إذا فشل الخادم، نستخدم البريد المحلي
            console.log('استخدام البريد المحلي بدلاً من الخادم');
            return {
                success: true,
                email: `${username}@${domain}`,
                message: 'تم إنشاء البريد محلياً'
            };
        }
    }

    // جلب رسائل البريد من الخادم
    async function fetchMessages(email) {
        try {
            const res = await fetch(`/api/emails/${encodeURIComponent(email)}/messages`, {
                headers: { 'Accept': 'application/json', ...(currentToken ? { 'Authorization': `Bearer ${currentToken}` } : {}) }
            });
            if (!res.ok) {
                throw new Error('فشل في جلب الرسائل');
            }
            const data = await res.json();
            return Array.isArray(data.messages) ? data.messages : [];
        } catch (e) {
            console.warn('تعذر جلب الرسائل:', e.message);
            return [];
        }
    }

    function updateInboxVisibility(show) {
        const inboxSection = document.getElementById('inboxSection');
        if (inboxSection) {
            inboxSection.style.display = show ? 'block' : 'none';
        }
    }

    function renderMessages(list) {
        const listEl = document.getElementById('messagesList');
        const countEl = document.getElementById('messageCount');
        if (!listEl || !countEl) return;
        countEl.textContent = String(list.length);
        if (!list.length) {
            listEl.innerHTML = '<div class="message-item">لا توجد رسائل بعد</div>';
            return;
        }
        listEl.innerHTML = list.map(m => {
            const ts = new Date(m.timestamp).toLocaleString();
            const preview = (m.subject || 'رسالة').slice(0, 120);
            const body = (m.html || m.body || '').toString();
            const unreadCls = m.read ? '' : 'unread';
            const badge = m.isVerification ? '<span class="badge">رمز</span>' : '';
            return `
            <div class="message-item ${unreadCls}" data-id="${m.id}">
                <div class="message-head">
                    <div class="message-title">
                        <div class="from">${badge} ${escapeHtml(m.from || 'غير معروف')}</div>
                        <div class="subject">${escapeHtml(preview)}</div>
                    </div>
                    <div class="message-meta">${ts}</div>
                    <div class="message-actions">
                        <button class="message-btn" data-action="toggle">عرض</button>
                        <button class="message-btn" data-action="delete">حذف</button>
                    </div>
                </div>
                <div class="message-body" style="display:none;">
                    ${body}
                </div>
            </div>`;
        }).join('');
    }

    function escapeHtml(str) {
        return String(str)
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#039;');
    }

    async function refreshMessages() {
        if (!currentEmail) return;
        const btn = document.getElementById('refreshMessagesBtn');
        let original = '';
        if (btn) { original = btn.innerHTML; btn.innerHTML = '<span class="loader"></span>'; btn.disabled = true; }
        const list = await fetchMessages(currentEmail);
        renderMessages(list);
        await detectVerificationCode();
        if (btn) { btn.innerHTML = original; btn.disabled = false; }
    }

    async function deleteMessage(id) {
        try {
            const res = await fetch(`/api/emails/${encodeURIComponent(currentEmail)}/messages/${encodeURIComponent(id)}`, {
                method: 'DELETE',
                headers: { ...(currentToken ? { 'Authorization': `Bearer ${currentToken}` } : {}) }
            });
            if (!res.ok) throw new Error('فشل حذف الرسالة');
            await refreshMessages();
        } catch (e) {
            showVerificationStatus('تعذر حذف الرسالة', 'error');
        }
    }

    async function sendTestCode() {
        showVerificationStatus('تم تعطيل الإرسال التجريبي مع Mail.tm', 'info');
    }

    function wireInboxEvents() {
        const listEl = document.getElementById('messagesList');
        if (listEl) {
            listEl.addEventListener('click', (e) => {
                const target = e.target;
                if (!(target instanceof HTMLElement)) return;
                const btn = target.closest('[data-action]');
                if (!btn) return;
                const item = target.closest('.message-item');
                if (!item) return;
                const id = item.getAttribute('data-id');
                const action = btn.getAttribute('data-action');
                if (action === 'toggle') {
                    const body = item.querySelector('.message-body');
                    if (body) body.style.display = body.style.display === 'none' ? 'block' : 'none';
                    item.classList.remove('unread');
                } else if (action === 'delete' && id) {
                    deleteMessage(id);
                }
            });
        }
        const refreshBtn = document.getElementById('refreshMessagesBtn');
        if (refreshBtn) refreshBtn.addEventListener('click', refreshMessages);
        const sendTestBtn = document.getElementById('sendTestCodeBtn');
        if (sendTestBtn) sendTestBtn.addEventListener('click', sendTestCode);

        // theme toggle
        const themeBtn = document.getElementById('themeToggle');
        const applyTheme = (mode) => {
            const body = document.body;
            if (mode === 'dark') body.classList.add('dark'); else body.classList.remove('dark');
        };
        const saved = localStorage.getItem('theme');
        if (saved) applyTheme(saved);
        if (themeBtn) {
            themeBtn.addEventListener('click', () => {
                const isDark = document.body.classList.toggle('dark');
                localStorage.setItem('theme', isDark ? 'dark' : 'light');
                const icon = themeBtn.querySelector('i');
                if (icon) icon.className = isDark ? 'fas fa-sun' : 'fas fa-moon';
            });
        }
    }

    // اكتشاف رمز التأكيد في النص
    function extractCodeFromText(text) {
        if (!text) return null;
        const match = String(text).match(/\b(\d{4,8})\b/);
        return match ? match[1] : null;
    }

    // محاولة التقاط رمز التأكيد من الرسائل
    async function detectVerificationCode() {
        if (!currentEmail) return;
        const messages = await fetchMessages(currentEmail);
        if (!messages.length) return;
        
        // ابحث أولاً عن رسائل معلّمة كتحقق
        const verificationMsg = messages.find(m => m.isVerification || m.verificationCode);
        let code = verificationMsg?.verificationCode || null;
        
        if (!code && verificationMsg) {
            code = extractCodeFromText(verificationMsg.html) || extractCodeFromText(verificationMsg.body);
        }
        
        // وإلا حاول من أي رسالة
        if (!code) {
            for (const m of messages) {
                const found = extractCodeFromText(m.html) || extractCodeFromText(m.body) || null;
                if (found) { code = found; break; }
            }
        }
        
        if (code) {
            const input = document.getElementById('verificationCode');
            if (input && !input.value) {
                input.value = code;
            }
            showVerificationStatus('تم العثور على رمز التأكيد تلقائياً ✅', 'success');
        }
    }

    // بدء المراقبة الدورية
    function startMonitoring() {
        stopMonitoring();
        lastCheckAt = Date.now();
        monitorInterval = setInterval(async () => {
            await detectVerificationCode();
        }, 5000);
        console.log('بدأت مراقبة الرسائل لالتقاط رمز التأكيد');
    }

    function stopMonitoring() {
        if (monitorInterval) {
            clearInterval(monitorInterval);
            monitorInterval = null;
        }
    }

    // تحديث واجهة المستخدم
    function updateUI(email, emailData = null) {
        currentEmail = email;
        
        const generatedEmailElement = document.getElementById('generatedEmail');
        const copyBtn = document.getElementById('copyBtn');
        
        if (generatedEmailElement) {
            generatedEmailElement.textContent = email;
        }
        
        if (copyBtn) {
            copyBtn.style.display = 'inline-flex';
        }

        // ابدأ مراقبة وصول الرسائل
        startMonitoring();
        // أظهر صندوق الوارد وقم بالتحديث الآن
        updateInboxVisibility(true);
        refreshMessages();
        
        console.log('تم تحديث الواجهة:', email);
    }

    // لم يعد هناك قسم تحقق، لذلك حذفنا الاستدعاء

    // نسخ البريد الإلكتروني
    async function copyToClipboard() {
        try {
            await navigator.clipboard.writeText(currentEmail);
            
            const copyBtn = document.getElementById('copyBtn');
            if (copyBtn) {
                const originalText = copyBtn.innerHTML;
                copyBtn.innerHTML = '<i class="fas fa-check"></i> تم النسخ!';
                copyBtn.style.background = '#10b981';
                
                setTimeout(() => {
                    copyBtn.innerHTML = originalText;
                    copyBtn.style.background = '';
                }, 2000);
            }
            
            console.log('تم نسخ البريد:', currentEmail);
        } catch (err) {
            console.error('فشل في النسخ:', err);
            alert('فشل في نسخ البريد الإلكتروني');
        }
    }

    // التحقق من رمز التأكيد عبر الرسائل
    async function checkVerificationCode() {
        const codeInput = document.getElementById('verificationCode');
        const code = codeInput ? codeInput.value.trim() : '';
        
        if (!currentEmail) {
            showVerificationStatus('يرجى إنشاء بريد أولاً', 'error');
            return;
        }
        if (!code) {
            showVerificationStatus('يرجى إدخال رمز التأكيد', 'error');
            return;
        }
        
        const msgs = await fetchMessages(currentEmail);
        const normalized = (s) => String(s || '');
        const found = msgs.some(m => {
            if (m.verificationCode && String(m.verificationCode) === code) return true;
            if (extractCodeFromText(normalized(m.html)) === code) return true;
            if (extractCodeFromText(normalized(m.body)) === code) return true;
            return false;
        });
        
        if (found) {
            showVerificationStatus('تم التحقق من الرمز بنجاح! ✅', 'success');
        } else {
            showVerificationStatus('لم يتم العثور على الرمز في الرسائل بعد، جرّب لاحقاً', 'info');
        }
    }

    // إظهار حالة التحقق
    function showVerificationStatus(message, type) {
        const statusDiv = document.getElementById('verificationStatus');
        if (statusDiv) {
            statusDiv.textContent = message;
            statusDiv.className = `verification-status ${type}`;
            statusDiv.style.display = 'block';
        }
    }

    // إنشاء بريد جديد
    async function generateEmail() {
        const emailTypeElement = document.getElementById('emailType');
        const emailLengthElement = document.getElementById('emailLength');
        const generateBtn = document.getElementById('generateBtn');
        
        if (!generateBtn) {
            console.error('زر الإنشاء غير موجود');
            return;
        }
        
        const type = emailTypeElement ? emailTypeElement.value : 'random';
        const length = emailLengthElement ? parseInt(emailLengthElement.value) : 12;
        
        console.log('بدء إنشاء بريد:', { type, length });
        
        // إضافة تأثير التحميل
        generateBtn.innerHTML = '<span class="loading"></span> جاري الإنشاء...';
        generateBtn.disabled = true;
        
        try {
            // ضمان توفر النطاقات أولاً
            if (!domains || !domains.length) {
                try {
                    const d = await fetch('/api/domains').then(r => r.json()).catch(() => null);
                    if (d && d.success && Array.isArray(d.domains) && d.domains.length) {
                        domains = d.domains;
                        console.log('تم تحميل النطاقات أثناء الإنشاء:', domains);
                    }
                } catch (_) {}
            }
            
            // إنشاء البريد
            const emailData = generateRandomEmail(type, length);
            console.log('تم إنشاء البريد:', emailData);
            
            // محاولة إنشاء البريد في الخادم
            const serverResult = await createEmailOnServer(emailData.username, emailData.domain);
            
            // استخدم البريد العائد من الخادم كمصدر للحقيقة
            const finalEmail = (serverResult && serverResult.email) ? serverResult.email : emailData.email;
            if (serverResult && serverResult.token) {
                currentToken = serverResult.token;
            }
            updateUI(finalEmail, serverResult);
            
            console.log('تم إنشاء البريد بنجاح:', emailData.email);
            
        } catch (error) {
            console.error('خطأ في إنشاء البريد:', error);
            alert('فشل في إنشاء البريد: ' + error.message);
        } finally {
            // إعادة تعيين الزر
            generateBtn.innerHTML = '<i class="fas fa-sync-alt"></i> إنشاء بريد جديد';
            generateBtn.disabled = false;
        }
    }

    // إعداد معالجات الأحداث
    function setupEventListeners() {
        // زر إنشاء البريد
        const generateBtn = document.getElementById('generateBtn');
        if (generateBtn) {
            generateBtn.addEventListener('click', generateEmail);
            console.log('تم تسجيل حدث زر إنشاء البريد');
        }

        // زر نسخ البريد
        const copyBtn = document.getElementById('copyBtn');
        if (copyBtn) {
            copyBtn.addEventListener('click', copyToClipboard);
            console.log('تم تسجيل حدث زر نسخ البريد');
        }

        // زر التحقق من رمز التأكيد
        const checkCodeBtn = document.getElementById('checkCodeBtn');
        if (checkCodeBtn) {
            checkCodeBtn.addEventListener('click', checkVerificationCode);
            console.log('تم تسجيل حدث زر التحقق من الرمز');
        }

        // حقل إدخال رمز التأكيد
        const verificationCodeInput = document.getElementById('verificationCode');
        if (verificationCodeInput) {
            verificationCodeInput.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') {
                    checkVerificationCode();
                }
            });
            console.log('تم تسجيل حدث حقل رمز التأكيد');
        }

        // شريط طول اسم المستخدم
        const lengthSlider = document.getElementById('usernameLength');
        if (lengthSlider) {
            lengthSlider.addEventListener('input', (e) => {
                const lengthValue = document.getElementById('lengthValue');
                if (lengthValue) {
                    lengthValue.textContent = e.target.value;
                }
            });
        }
    }

    // تأثيرات إضافية
    function setupEffects() {
        // تأثير تتبع الماوس
        document.addEventListener('mousemove', (e) => {
            const cursor = document.createElement('div');
            cursor.className = 'cursor-trail';
            cursor.style.cssText = `
                position: fixed;
                width: 10px;
                height: 10px;
                background: rgba(255, 255, 255, 0.8);
                border-radius: 50%;
                pointer-events: none;
                z-index: 9999;
                left: ${e.clientX - 5}px;
                top: ${e.clientY - 5}px;
                transition: all 0.1s ease;
            `;
            
            document.body.appendChild(cursor);
            
            setTimeout(() => {
                if (cursor.parentNode) {
                    cursor.parentNode.removeChild(cursor);
                }
            }, 300);
        });

        // تأثيرات ظهور تدريجي
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }
            });
        }, observerOptions);
        
        document.querySelectorAll('.feature-card, .generator-card, .info-section').forEach(card => {
            card.style.opacity = '0';
            card.style.transform = 'translateY(30px)';
            card.style.transition = 'all 0.6s ease';
            observer.observe(card);
        });
    }

    // جعل الدوال متاحة عالمياً
    window.generateEmail = generateEmail;
    window.copyToClipboard = copyToClipboard;
    window.checkVerificationCode = checkVerificationCode;

    // تهيئة التطبيق
    function init() {
        console.log('بدء تهيئة AHMED x Temp Mail Fixed...');
        setupEventListeners();
        setupEffects();
        wireInboxEvents();
        // تحميل النطاقات من الخادم (Mail.tm)
        fetch('/api/domains').then(r => r.json()).then(d => {
            if (d && d.success && Array.isArray(d.domains) && d.domains.length) {
                domains = d.domains;
                console.log('تم تحميل النطاقات:', domains);
            } else {
                console.warn('تعذر تحميل النطاقات، سيتم استخدام قيمة افتراضية');
            }
        }).catch(() => console.warn('تعذر جلب النطاقات من /api/domains'));
        console.log('تم تهيئة AHMED x Temp Mail Fixed بنجاح!');
    }

    // بدء التطبيق
    init();
}); 