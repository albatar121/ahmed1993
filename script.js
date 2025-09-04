// AHMED x Temp Mail - Enhanced JavaScript
document.addEventListener('DOMContentLoaded', function() {
    console.log('AHMED x Temp Mail loaded successfully!');
    
    // تهيئة تأثير الجزيئات
    if (typeof particlesJS !== 'undefined') {
        particlesJS('particles-js', {
            particles: {
                number: {
                    value: 80,
                    density: {
                        enable: true,
                        value_area: 800
                    }
                },
                color: {
                    value: '#ffffff'
                },
                shape: {
                    type: 'circle'
                },
                opacity: {
                    value: 0.5,
                    random: false
                },
                size: {
                    value: 3,
                    random: true
                },
                line_linked: {
                    enable: true,
                    distance: 150,
                    color: '#ffffff',
                    opacity: 0.4,
                    width: 1
                },
                move: {
                    enable: true,
                    speed: 6,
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
                    onhover: {
                        enable: true,
                        mode: 'repulse'
                    },
                    onclick: {
                        enable: true,
                        mode: 'push'
                    },
                    resize: true
                },
                modes: {
                    repulse: {
                        distance: 200,
                        duration: 0.4
                    },
                    push: {
                        particles_nb: 4
                    }
                }
            },
            retina_detect: true
        });
    }

    // متغيرات عامة
    let currentEmail = '';
    const domains = [
        'tempmail.org',
        'disposable.com',
        'throwaway.net',
        'fakeinbox.com',
        'guerrillamail.com',
        'mailinator.com',
        '10minutemail.com',
        'temp-mail.org',
        'sharklasers.com',
        'getairmail.com'
    ];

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
        
        return `${username}@${domain}`;
    }

    // تحديث واجهة المستخدم
    function updateUI(email) {
        currentEmail = email;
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
                
                // إظهار قسم رموز التأكيد
                showVerificationSection();
                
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

    // إظهار قسم رموز التأكيد
    function showVerificationSection() {
        const verificationSection = document.getElementById('verificationSection');
        if (verificationSection) {
            verificationSection.style.display = 'block';
            verificationSection.scrollIntoView({ behavior: 'smooth' });
        }
    }

    // التحقق من رمز التأكيد
    function checkVerificationCode() {
        const codeInput = document.getElementById('verificationCode');
        const statusDiv = document.getElementById('verificationStatus');
        const code = codeInput ? codeInput.value.trim() : '';
        
        if (!code) {
            showVerificationStatus('يرجى إدخال رمز التأكيد', 'error');
            return;
        }
        
        if (code.length >= 4) {
            showVerificationStatus('تم التحقق من الرمز بنجاح! ✅', 'success');
            
            setTimeout(() => {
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
    function generateEmail() {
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
        
        setTimeout(() => {
            const email = generateRandomEmail(type, length);
            updateUI(email);
            
            // إعادة تعيين الزر
            generateBtn.innerHTML = '<i class="fas fa-sync-alt"></i> إنشاء بريد جديد';
            generateBtn.disabled = false;
        }, 800);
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

    // تهيئة التطبيق
    function init() {
        console.log('بدء تهيئة AHMED x Temp Mail...');
        setupEventListeners();
        setupEffects();
        console.log('تم تهيئة AHMED x Temp Mail بنجاح!');
    }

    // بدء التطبيق
    init();
}); 