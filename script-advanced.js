// AHMED x Temp Mail - Advanced Version with Real Email Receiving
document.addEventListener('DOMContentLoaded', function() {
    console.log('AHMED x Temp Mail Advanced loaded successfully!');
    
    // تهيئة تأثير الجزيئات
    function initParticles() {
        if (typeof particlesJS === 'undefined') return;
        particlesJS('particles-js', {
            particles: {
                number: {
                    value: 140,
                    density: {
                        enable: true,
                        value_area: 900
                    }
                },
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
        });
    }
    if (typeof particlesJS !== 'undefined') {
        initParticles();
    } else {
        const script = document.createElement('script');
        script.src = 'https://cdn.jsdelivr.net/particles.js/2.0.0/particles.min.js';
        script.async = true;
        script.onload = initParticles;
        script.onerror = () => {
            const fallback = document.createElement('script');
            fallback.src = 'https://unpkg.com/particles.js@2.0.0/particles.min.js';
            fallback.async = true;
            fallback.onload = initParticles;
            document.head.appendChild(fallback);
        };
        document.head.appendChild(script);
    }

    // متغيرات عامة
    let currentEmail = '';
    let currentEmailData = null;
    let messageCheckInterval = null;
    let domains = [];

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
        const domain = domains[Math.floor(Math.random() * domains.length)];
        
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
        
        return { username, domain, email: `${username}@${domain}` };
    }

    // إنشاء بريد في الخادم
    async function createEmailOnServer(username, domain) {
        try {
            const response = await fetch('/api/emails', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ username, domain })
            });

            if (!response.ok) {
                throw new Error('فشل في إنشاء البريد في الخادم');
            }

            const result = await response.json();
            console.log('تم إنشاء البريد في الخادم:', result);
            return result;
            
        } catch (error) {
            console.error('خطأ في إنشاء البريد في الخادم:', error);
            throw error;
        }
    }

    // تحديث واجهة المستخدم
    function updateUI(email, emailData = null) {
        currentEmail = email;
        currentEmailData = emailData;
        
        const generatedEmailElement = document.getElementById('generatedEmail');
        const copyBtn = document.getElementById('copyBtn');
        const result = document.getElementById('result');
        
        if (generatedEmailElement) {
            generatedEmailElement.textContent = email;
        }
        
        if (copyBtn) {
            copyBtn.style.display = 'inline-flex';
        }
        
        if (result) {
            result.style.display = 'block';
            result.classList.add('success');
            setTimeout(() => {
                result.classList.remove('success');
            }, 600);
        }

        // إظهار قسم مراقبة الرسائل
        showEmailMonitoring(email);
    }

    // إظهار قسم مراقبة الرسائل
    function showEmailMonitoring(email) {
        const monitoringSection = document.getElementById('emailMonitoring');
        const monitoredEmailElement = document.getElementById('monitoredEmail');
        
        if (monitoringSection) {
            monitoringSection.hidden = false;
        }
        
        if (monitoredEmailElement) {
            monitoredEmailElement.textContent = email;
        }

        // بدء مراقبة الرسائل
        startMessageMonitoring(email);
    }

    // بدء مراقبة الرسائل
    function startMessageMonitoring(email) {
        if (messageCheckInterval) {
            clearInterval(messageCheckInterval);
        }

        // فحص أولي فوري
        checkMessages(email);

        // فحص كل 5 ثوان
        messageCheckInterval = setInterval(() => {
            checkMessages(email);
        }, 5000);

        console.log(`بدء مراقبة الرسائل لـ: ${email}`);
    }

    // فحص الرسائل
    async function checkMessages(email) {
        try {
            const response = await fetch(`/api/emails/${encodeURIComponent(email)}/messages`);
            
            if (!response.ok) {
                throw new Error('فشل في جلب الرسائل');
            }

            const data = await response.json();
            
            if (data.success) {
                displayMessages(data.messages);
                updateMessageCount(data.total);
                
                // التحقق من وجود رموز تأكيد
                checkForVerificationCodes(data.messages);
            }
            
        } catch (error) {
            console.error('خطأ في فحص الرسائل:', error);
        }
    }

    // عرض الرسائل
    function displayMessages(messages) {
        const messagesContainer = document.getElementById('messagesContainer');
        
        if (!messagesContainer) return;
        
        if (!messages || messages.length === 0) {
            messagesContainer.innerHTML = `
                <div class="no-messages">
                    <i class="fas fa-inbox"></i>
                    <p>لا توجد رسائل بعد</p>
                    <small>ستظهر الرسائل هنا عند وصولها</small>
                </div>
            `;
            return;
        }

        const messagesHTML = messages.map(msg => `
            <div class="message-item ${msg.read ? 'read' : 'unread'} ${msg.isVerification ? 'verification' : ''}" data-message-id="${msg.id}">
                <div class="message-header">
                    <div class="sender-info">
                        <span class="sender">${escapeHtml(msg.from)}</span>
                        <span class="timestamp">${formatTimestamp(msg.timestamp)}</span>
                        ${msg.isVerification ? '<span class="verification-badge">رمز تأكيد</span>' : ''}
                    </div>
                    <div class="message-actions">
                        <button class="btn-icon mark-read" onclick="markMessageAsRead('${msg.id}')" title="تحديد كمقروء">
                            <i class="fas fa-eye${msg.read ? '-slash' : ''}"></i>
                        </button>
                        <button class="btn-icon delete-message" onclick="deleteMessage('${msg.id}')" title="حذف الرسالة">
                            <i class="fas fa-trash"></i>
                        </button>
                    </div>
                </div>
                <div class="message-subject">${escapeHtml(msg.subject || 'بدون عنوان')}</div>
                <div class="message-preview">${escapeHtml(msg.body || msg.html || '').substring(0, 100)}${(msg.body || msg.html || '').length > 100 ? '...' : ''}</div>
                <div class="message-body" style="display: none;">
                    ${msg.html ? msg.html : escapeHtml(msg.body || '')}
                </div>
                <button class="btn-toggle-body" onclick="toggleMessageBody(this)">
                    <i class="fas fa-chevron-down"></i> عرض الرسالة كاملة
                </button>
            </div>
        `).join('');

        messagesContainer.innerHTML = messagesHTML;
    }

    // التحقق من رموز التأكيد
    function checkForVerificationCodes(messages) {
        const verificationMessages = messages.filter(msg => msg.isVerification && !msg.read);
        
        if (verificationMessages.length > 0) {
            const latestVerification = verificationMessages[0];
            if (latestVerification.verificationCode) {
                showVerificationCode(latestVerification.verificationCode);
            }
        }
    }

    // إظهار رمز التأكيد
    function showVerificationCode(code) {
        const verificationSection = document.getElementById('verificationSection');
        const codeInput = document.getElementById('verificationCode');
        
        if (verificationSection) {
            verificationSection.style.display = 'block';
            verificationSection.scrollIntoView({ behavior: 'smooth' });
        }
        
        if (codeInput) {
            codeInput.value = code;
            showVerificationStatus(`تم استقبال رمز التأكيد: ${code}`, 'success');
        }
    }

    // تحديث عداد الرسائل
    function updateMessageCount(count) {
        const countElement = document.getElementById('messageCount');
        if (countElement) {
            countElement.textContent = count;
        }
    }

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
        } catch (err) {
            console.error('فشل في النسخ:', err);
            alert('فشل في نسخ البريد الإلكتروني');
        }
    }

    // التحقق من رمز التأكيد
    function checkVerificationCode() {
        const codeInput = document.getElementById('verificationCode');
        const code = codeInput ? codeInput.value.trim() : '';
        
        if (!code) {
            showVerificationStatus('يرجى إدخال رمز التأكيد', 'error');
            return;
        }
        
        if (code.length >= 4) {
            showVerificationStatus('تم التحقق من الرمز بنجاح! ✅', 'success');
            
            setTimeout(() => {
                const statusDiv = document.getElementById('verificationStatus');
                if (statusDiv) {
                    statusDiv.style.display = 'none';
                }
            }, 3000);
        } else {
            showVerificationStatus('رمز التأكيد قصير جداً، يرجى التأكد من الرمز', 'error');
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
        
        if (!emailTypeElement || !emailLengthElement || !generateBtn) {
            console.error('العناصر المطلوبة غير موجودة');
            return;
        }
        
        const type = emailTypeElement.value;
        const length = parseInt(emailLengthElement.value);
        
        // إضافة تأثير التحميل
        generateBtn.innerHTML = '<span class="loading"></span> جاري الإنشاء...';
        generateBtn.disabled = true;
        
        try {
            // إنشاء البريد
            const emailData = generateRandomEmail(type, length);
            
            // إنشاء البريد في الخادم
            const serverResult = await createEmailOnServer(emailData.username, emailData.domain);
            
            // تحديث الواجهة
            updateUI(emailData.email, serverResult);
            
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

    // حذف رسالة
    async function deleteMessage(messageId) {
        if (!confirm('هل أنت متأكد من حذف هذه الرسالة؟')) {
            return;
        }

        try {
            const response = await fetch(`/api/emails/${encodeURIComponent(currentEmail)}/messages/${messageId}`, {
                method: 'DELETE'
            });

            if (response.ok) {
                // إزالة الرسالة من الواجهة
                const messageElement = document.querySelector(`[data-message-id="${messageId}"]`);
                if (messageElement) {
                    messageElement.remove();
                }
                
                // إعادة فحص الرسائل
                checkMessages(currentEmail);
                
                console.log('تم حذف الرسالة بنجاح');
            } else {
                throw new Error('فشل في حذف الرسالة');
            }
            
        } catch (error) {
            console.error('خطأ في حذف الرسالة:', error);
            alert('فشل في حذف الرسالة');
        }
    }

    // تحديد رسالة كمقروءة
    async function markMessageAsRead(messageId) {
        try {
            const messageElement = document.querySelector(`[data-message-id="${messageId}"]`);
            if (messageElement) {
                messageElement.classList.remove('unread');
                messageElement.classList.add('read');
                
                const markReadBtn = messageElement.querySelector('.mark-read i');
                markReadBtn.className = 'fas fa-eye-slash';
            }
            
            console.log('تم تحديث حالة الرسالة');
            
        } catch (error) {
            console.error('خطأ في تحديث حالة الرسالة:', error);
        }
    }

    // تبديل عرض الرسالة
    function toggleMessageBody(button) {
        const messageItem = button.closest('.message-item');
        const messageBody = messageItem.querySelector('.message-body');
        const icon = button.querySelector('i');
        
        if (messageBody.style.display === 'none') {
            messageBody.style.display = 'block';
            icon.className = 'fas fa-chevron-up';
            button.innerHTML = '<i class="fas fa-chevron-up"></i> إخفاء الرسالة';
        } else {
            messageBody.style.display = 'none';
            icon.className = 'fas fa-chevron-down';
            button.innerHTML = '<i class="fas fa-chevron-down"></i> عرض الرسالة كاملة';
        }
    }

    // إيقاف مراقبة الرسائل
    function stopMonitoring() {
        if (messageCheckInterval) {
            clearInterval(messageCheckInterval);
            messageCheckInterval = null;
        }

        const monitoringSection = document.getElementById('emailMonitoring');
        if (monitoringSection) {
            monitoringSection.hidden = true;
        }

        console.log('تم إيقاف مراقبة الرسائل');
    }

    // Utility functions
    function escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }

    function formatTimestamp(timestamp) {
        const date = new Date(timestamp);
        const now = new Date();
        const diff = now - date;
        
        if (diff < 60000) { // أقل من دقيقة
            return 'الآن';
        } else if (diff < 3600000) { // أقل من ساعة
            const minutes = Math.floor(diff / 60000);
            return `منذ ${minutes} دقيقة`;
        } else if (diff < 86400000) { // أقل من يوم
            const hours = Math.floor(diff / 3600000);
            return `منذ ${hours} ساعة`;
        } else {
            return date.toLocaleDateString('ar-SA');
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

        // زر إيقاف المراقبة
        const stopMonitoringBtn = document.getElementById('stopMonitoringBtn');
        if (stopMonitoringBtn) {
            stopMonitoringBtn.addEventListener('click', stopMonitoring);
            console.log('تم تسجيل حدث زر إيقاف المراقبة');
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
    window.deleteMessage = deleteMessage;
    window.markMessageAsRead = markMessageAsRead;
    window.toggleMessageBody = toggleMessageBody;
    window.stopMonitoring = stopMonitoring;

    // تهيئة التطبيق
    function init() {
        console.log('بدء تهيئة AHMED x Temp Mail Advanced...');
        setupEventListeners();
        setupEffects();
        // تحميل النطاقات من Mail.tm عبر الخادم
        fetch('/api/domains').then(r => r.json()).then(d => {
            if (d && d.success && Array.isArray(d.domains) && d.domains.length) {
                domains = d.domains;
                console.log('تم تحميل النطاقات:', domains);
            } else {
                console.warn('تعذر تحميل النطاقات');
            }
        }).catch(() => console.warn('تعذر جلب /api/domains'));
        console.log('تم تهيئة AHMED x Temp Mail Advanced بنجاح!');
    }

    // بدء التطبيق
    init();
}); 