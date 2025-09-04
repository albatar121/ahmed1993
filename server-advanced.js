const express = require('express');
const path = require('path');
const cors = require('cors');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
const { v4: uuidv4 } = require('uuid');
const fetch = require('node-fetch');
const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(helmet());
app.use(cors());
app.use(express.json());
app.use(express.static(__dirname));

// Rate Limiting
const limiter = rateLimit({
	windowMs: 15 * 60 * 1000, // 15 دقيقة
	max: 100 // حد أقصى 100 طلب لكل IP
});
app.use('/api/', limiter);

// Mail.tm base URL
const MAIL_TM_BASE = 'https://api.mail.tm';

// In-memory store for Mail.tm tokens per email
const emailAuthStore = new Map(); // email -> { token, accountId }

// Helper: perform Mail.tm requests
async function mailTmRequest(endpoint, options = {}) {
	const res = await fetch(`${MAIL_TM_BASE}${endpoint}`, options);
	if (!res.ok) {
		const text = await res.text().catch(() => '');
		const err = new Error(`Mail.tm error ${res.status}: ${text || res.statusText}`);
		err.status = res.status;
		throw err;
	}
	// Some Mail.tm DELETE endpoints return empty body
	if (res.status === 204) return null;
	return res.json();
}

// جلب النطاقات المتاحة من Mail.tm
app.get('/api/domains', async (req, res) => {
	try {
		const data = await mailTmRequest('/domains?page=1');
		const domains = Array.isArray(data['hydra:member'])
			? data['hydra:member'].map(d => d.domain).filter(Boolean)
			: [];
		res.json({ success: true, domains });
	} catch (error) {
		console.error('خطأ في جلب النطاقات من Mail.tm:', error.message);
		res.status(502).json({ success: false, error: 'فشل في جلب النطاقات' });
	}
});

// إنشاء حساب بريد على Mail.tm ثم إرجاع البريد وتخزين التوكن
app.post('/api/emails', async (req, res) => {
	try {
		const { username, domain } = req.body || {};
		if (!username || !domain) {
			return res.status(400).json({ success: false, error: 'username و domain مطلوبان' });
		}
		const address = `${username}@${domain}`;
		const password = uuidv4();

		// حاول إنشاء الحساب
		try {
			await mailTmRequest('/accounts', {
				method: 'POST',
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify({ address, password })
			});
		} catch (err) {
			// إذا كان موجوداً بالفعل، تابع للحصول على التوكن
			if (err.status !== 409) throw err;
		}

		// احصل على التوكن
		const tokenData = await mailTmRequest('/token', {
			method: 'POST',
			headers: { 'Content-Type': 'application/json' },
			body: JSON.stringify({ address, password })
		});

		// جلب بيانات الحساب للحصول على المعرف
		let accountId = null;
		try {
			const me = await mailTmRequest('/me', {
				headers: { Authorization: `Bearer ${tokenData.token}` }
			});
			accountId = me.id || null;
		} catch (_) {
			// تجاهل إذا فشل
		}

		// تخزين بيانات المصادقة
		emailAuthStore.set(address, { token: tokenData.token, accountId });

		res.json({ success: true, email: address, token: tokenData.token, password, message: 'تم إنشاء البريد وربطه بـ Mail.tm بنجاح' });
	} catch (error) {
		console.error('خطأ في إنشاء البريد عبر Mail.tm:', error.message);
		res.status(502).json({ success: false, error: 'فشل في إنشاء البريد' });
	}
});

// جلب الرسائل لبريد معين عبر Mail.tm
app.get('/api/emails/:email/messages', async (req, res) => {
	try {
		const decodedEmail = decodeURIComponent(req.params.email);
		const providedAuth = (req.headers.authorization || '').startsWith('Bearer ')
			? req.headers.authorization.split(' ')[1]
			: null;
		const auth = emailAuthStore.get(decodedEmail);
		const token = providedAuth || (auth && auth.token);
		if (!token) {
			return res.status(404).json({ success: false, error: 'Authentication token مفقود للبريد' });
		}

		const list = await mailTmRequest('/messages', {
			headers: { Authorization: `Bearer ${token}` }
		});

		const items = Array.isArray(list['hydra:member']) ? list['hydra:member'] : [];
		const messages = items.map(m => ({
			id: m.id,
			from: (m.from && m.from.address) || 'unknown@example.com',
			to: decodedEmail,
			subject: m.subject || 'رسالة جديدة',
			body: m.intro || '',
			html: '',
			timestamp: new Date(m.createdAt).getTime(),
			read: Boolean(m.seen),
			isVerification: false
		}));

		res.json({ success: true, email: decodedEmail, messages, total: messages.length });
	} catch (error) {
		console.error('خطأ في جلب الرسائل من Mail.tm:', error.message);
		res.status(502).json({ success: false, error: 'فشل في جلب الرسائل' });
	}
});

// حذف رسالة عبر Mail.tm
app.delete('/api/emails/:email/messages/:messageId', async (req, res) => {
	try {
		const decodedEmail = decodeURIComponent(req.params.email);
		const { messageId } = req.params;
		const providedAuth = (req.headers.authorization || '').startsWith('Bearer ')
			? req.headers.authorization.split(' ')[1]
			: null;
		const auth = emailAuthStore.get(decodedEmail);
		const token = providedAuth || (auth && auth.token);
		if (!token) {
			return res.status(404).json({ success: false, error: 'Authentication token مفقود للبريد' });
		}
		await mailTmRequest(`/messages/${encodeURIComponent(messageId)}`, {
			method: 'DELETE',
			headers: { Authorization: `Bearer ${token}` }
		});
		res.json({ success: true, message: 'تم حذف الرسالة بنجاح' });
	} catch (error) {
		console.error('خطأ في حذف الرسالة عبر Mail.tm:', error.message);
		res.status(502).json({ success: false, error: 'فشل في حذف الرسالة' });
	}
});

// Health Check
app.get('/api/health', (req, res) => {
	res.json({ 
		status: 'OK', 
		message: 'AHMED x Temp Mail Server (Mail.tm proxy) is running!',
		timestamp: new Date(),
		version: '3.0.0'
	});
});

// Routes
app.get('/', (req, res) => {
	res.sendFile(path.join(__dirname, 'index.html'));
});

// Error handling
app.use((err, req, res, next) => {
	console.error(err.stack);
	res.status(500).json({ 
		error: 'Something went wrong!',
		success: false 
	});
});

// Start server
app.listen(PORT, () => {
	console.log(`🚀 AHMED x Temp Mail Server (Mail.tm) running on http://localhost:${PORT}`);
	console.log('📧 Proxying Mail.tm API endpoints');
});

module.exports = app; 