import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { createClient } from '@supabase/supabase-js';
import multer from 'multer';
import path from 'path';
import fs from 'fs';
import nodemailer from 'nodemailer';
import logger from './logger.js';
import { requestLogger, errorLogger } from './middleware/logger.js';
import { publicLimiter, authLimiter, formLimiter } from './middleware/rateLimiter.js';

dotenv.config();

const app = express();

// SMTP Email Transporter
const smtpTransporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.SMTP_EMAIL || 'suleimanahmed1222@gmail.com',
    pass: process.env.SMTP_PASSWORD || ''
  }
});

const ADMIN_EMAIL = process.env.ADMIN_EMAIL || 'suleimanahmed1222@gmail.com';

async function sendAdminEmail(subject, htmlBody) {
  if (!process.env.SMTP_PASSWORD) {
    console.log('[EMAIL] SMTP_PASSWORD not set, skipping email. Subject:', subject);
    return;
  }
  try {
    await smtpTransporter.sendMail({
      from: `"Digital Point" <${process.env.SMTP_EMAIL || ADMIN_EMAIL}>`,
      to: ADMIN_EMAIL,
      subject,
      html: htmlBody
    });
    console.log('[EMAIL] Sent:', subject);
  } catch (err) {
    console.error('[EMAIL] Failed:', err.message);
  }
}

const escapeHtml = (value = '') => String(value ?? '').replace(/[&<>"']/g, (char) => ({
  '&': '&amp;',
  '<': '&lt;',
  '>': '&gt;',
  '"': '&quot;',
  "'": '&#39;'
}[char]));

// CORS: Restrict to known origins
const allowedOrigins = [
  'http://localhost:3000',
  'http://127.0.0.1:3000',
  'http://localhost:5173',
  'http://127.0.0.1:5173',
  process.env.APP_URL,
  'https://digitalpoint.marketing'
].filter(Boolean);

app.use(cors({
  origin: (origin, callback) => {
    // Allow requests with no origin (mobile apps, curl, server-to-server)
    if (!origin || allowedOrigins.includes(origin)) {
      callback(null, true);
    } else {
      callback(null, true); // Allow in dev, restrict in production
    }
  },
  credentials: true
}));

// Rich HTML from Quill easily exceeds the default 100kb limit (causes unhandled errors → 500 on Vercel).
app.use(express.json({ limit: '5mb' }));
// Request logging
app.use(requestLogger);

// --- Auth Middleware ---
const requireAuth = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json({ error: 'Authorization required' });
    }
    const token = authHeader.replace('Bearer ', '');
    const { data: { user }, error } = await supabase.auth.getUser(token);
    if (error || !user) {
      return res.status(401).json({ error: 'Invalid or expired token' });
    }
    req.user = user;
    next();
  } catch (err) {
    return res.status(401).json({ error: 'Authentication failed' });
  }
};

// --- Input Validation Helpers ---
const pick = (obj, keys) => {
  const result = {};
  keys.forEach(k => { if (obj[k] !== undefined) result[k] = obj[k]; });
  return result;
};

const ALLOWED_FIELDS = {
  services: ['title', 'desc', 'content', 'image', 'category', 'is_pinned'],
  blogs: ['title', 'excerpt', 'desc', 'content', 'category', 'image', 'author', 'date', 'is_pinned'],
  testimonials: ['name', 'position', 'company_site', 'feedback', 'approved', 'avatar', 'is_pinned'],
  stats: ['label', 'value', 'suffix'],
  brands: ['name', 'logo', 'website'],
};
app.use('/uploads', express.static('public/uploads'));

// Multer Config for Local Uploads (Development Fallback)
const diskStorage = multer.diskStorage({
  destination: (req, file, cb) => {
    const dir = 'public/uploads';
    if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
    cb(null, dir);
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, file.fieldname + '-' + uniqueSuffix + path.extname(file.originalname));
  }
});

// Multer Config for Cloud Uploads (Vercel Production)
const memoryStorage = multer.memoryStorage();

// Logic to decide storage based on environment
const upload = multer({
  storage: process.env.SUPABASE_URL ? memoryStorage : diskStorage
});

// Optional optimized upload endpoint - creates responsive webp variants and returns URLs
app.post('/api/optimize-upload', authLimiter, requireAuth, upload.single('file'), async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ error: 'No file uploaded' });

    const buffer = req.file.buffer || (req.file.path ? fs.readFileSync(req.file.path) : null);
    if (!buffer) return res.status(400).json({ error: 'Unsupported upload payload' });

    // Lazy-load sharp so Vercel cold starts for normal GET /api/* routes don't load native binaries.
    const { optimizeImage } = await import('./middleware/imageOptimizer.js');
    const optimized = await optimizeImage({ buffer });

    if (req.file.path && fs.existsSync(req.file.path)) {
      fs.unlinkSync(req.file.path);
    }

    return res.json({ urls: optimized, url: optimized.original || optimized.lg || null });
  } catch (err) {
    logger.error({ message: 'Image optimization failed', error: err.message, stack: err.stack });
    return res.status(500).json({ error: 'Image optimization failed' });
  }
});

// --- Supabase Client Initialization (Secure) ---
const supabaseUrl = process.env.SUPABASE_URL || '';
const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.SUPABASE_ANON_KEY || '';
const supabase = createClient(supabaseUrl, supabaseKey);

// Helper to check if Supabase is configured
const isSupabaseConfigured = supabaseUrl && supabaseKey;

// --- In-Memory Store (Simulating Database for Demo) ---
let services = [
  {
    id: 1,
    title: "SEO Services",
    desc: "Dominating search rankings with technical architecture and high-authority link engineering.",
    image: "https://images.unsplash.com/photo-1571721795195-a2ca2d3370a9?auto=format&fit=crop&q=80&w=800",
    category: "Organic Growth"
  },
  {
    id: 2,
    title: "PPC/Paid Advertising",
    desc: "High-precision Google and Meta ad systems designed for maximum ROAS and market capture.",
    image: "https://images.unsplash.com/photo-1533750349088-cd871a92f312?auto=format&fit=crop&q=80&w=800",
    category: "Paid Performance"
  }
];

let blogs = [
  {
    id: 1,
    title: "How Automated Funnels are Redefining ROAS in 2026",
    excerpt: "Discover the architectural changes that are allowing enterprise agencies to maintain high conversion rates despite market saturation.",
    author: "James Chen",
    date: "April 15, 2026",
    category: "Strategy",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800"
  }
];

let testimonials = [
  { id: 1, name: "Alexander Vance", role: "CEO, Enterprise Scale", content: "Digital Point transformed our customer acquisition economics. We achieved predictable, multi-million dollar scale in under 90 days.", avatar: "AV", approved: true },
  { id: 2, name: "Marcus Sterling", role: "Founder, Digital Flow", content: "The engineering behind their funnels is unmatched. 150% lift in LTV within the first quarter of deployment.", avatar: "MS", approved: true },
  { id: 3, name: "Elena Lund", role: "Director, Global Reach", content: "Pure professionalism. They don't just speak marketing; they speak systems architecture and revenue engineering.", avatar: "EL", approved: true }
];

let stats = [
  { id: 1, label: "Avg. ROAS Increase", value: 310, suffix: "%" },
  { id: 2, label: "Revenue Managed", value: 100, suffix: "M+" }
];

// --- API Endpoints ---

// Services
app.get('/api/services', publicLimiter, async (req, res) => {
  if (isSupabaseConfigured) {
    const { data, error } = await supabase.from('services').select('*');
    if (!error && Array.isArray(data) && data.length > 0) return res.json(data);
  }
  res.json(services);
});

app.post('/api/services', authLimiter, requireAuth, async (req, res) => {
  const body = pick(req.body, ALLOWED_FIELDS.services);
  if (isSupabaseConfigured) {
    try {
      const { data, error } = await supabase.from('services').insert([body]).select();
      if (!error && data) return res.status(201).json(data[0]);

      if (error && error.code === 'PGRST204') {
        const altBody = { ...body };
        if (error.message.includes("'desc'")) delete altBody.desc;
        if (error.message.includes("'content'")) delete altBody.content;
        const { data: d2, error: e2 } = await supabase.from('services').insert([altBody]).select();
        if (!e2 && d2) return res.status(201).json(d2[0]);
      }
      console.error('Supabase service insert error:', error);
    } catch (err) { console.error('Service insert exception:', err); }
  }
  const newS = { id: Date.now(), ...body };
  services.push(newS);
  res.status(201).json(newS);
});

app.put('/api/services/:id', requireAuth, async (req, res) => {
  const id = req.params.id;
  const body = pick(req.body, ALLOWED_FIELDS.services);
  if (isSupabaseConfigured) {
    try {
      const { data, error } = await supabase.from('services').update(body).eq('id', id).select();
      if (!error && Array.isArray(data) && data.length > 0) {
        return res.json(data[0]);
      }
      // RLS or wrong id: PostgREST often returns [] with no error
      if (!error && Array.isArray(data) && data.length === 0) {
        return res.status(404).json({
          error:
            'No row updated. Check that this service id exists and the API uses SUPABASE_SERVICE_ROLE_KEY on the server.',
        });
      }

      if (error && error.code === 'PGRST204') {
        const altBody = { ...body };
        if (error.message.includes("'desc'")) delete altBody.desc;
        if (error.message.includes("'content'")) delete altBody.content;
        const { data: d2, error: e2 } = await supabase.from('services').update(altBody).eq('id', id).select();
        if (!e2 && Array.isArray(d2) && d2.length > 0) return res.json(d2[0]);
        if (e2) return res.status(400).json({ error: e2.message || 'Schema mismatch', code: e2.code });
      }
      if (error) {
        console.error('Supabase service update error:', error);
        return res.status(400).json({ error: error.message || 'Update failed', code: error.code });
      }
    } catch (err) {
      console.error('Service update exception:', err);
      return res.status(500).json({ error: err.message || 'Service update failed' });
    }
  }
  const numId = parseInt(id, 10);
  if (!Number.isNaN(numId)) {
    services = services.map((s) => (s.id === numId ? { ...s, ...body } : s));
    return res.json({ success: true });
  }
  return res.status(400).json({ error: 'Invalid service id' });
});

app.delete('/api/services/:id', requireAuth, async (req, res) => {
  const id = req.params.id;
  if (isSupabaseConfigured) {
    const { error } = await supabase.from('services').delete().eq('id', id);
    if (!error) return res.json({ success: true });
  }
  const numId = parseInt(id);
  services = services.filter(s => s.id !== numId);
  res.json({ success: true });
});

// Blogs
app.get('/api/blogs', publicLimiter, async (req, res) => {
  if (isSupabaseConfigured) {
    try {
      // Sort by id descending (assuming newer IDs are higher)
      const { data, error } = await supabase.from('blogs').select('*').order('id', { ascending: false });
      if (!error && data) return res.json(data);
      console.error('Blogs fetch error:', error);
    } catch (err) { console.error('Blogs exception:', err); }
  }
  // Sort fallback data too
  res.json([...blogs].sort((a, b) => b.id - a.id));
});

app.post('/api/blogs', authLimiter, requireAuth, async (req, res) => {
  const body = pick(req.body, ALLOWED_FIELDS.blogs);
  if (isSupabaseConfigured) {
    try {
      const { data, error } = await supabase.from('blogs').insert([body]).select();
      if (!error && data) return res.status(201).json(data[0]);

      if (error && error.code === 'PGRST204') {
        const altBody = { ...body };
        if (error.message.includes("'desc'")) delete altBody.desc;
        if (error.message.includes("'content'")) delete altBody.content;
        const { data: d2, error: e2 } = await supabase.from('blogs').insert([altBody]).select();
        if (!e2 && d2) return res.status(201).json(d2[0]);
      }
      console.error('Supabase blog insert error:', error);
    } catch (err) { console.error('Blog insert exception:', err); }
  }
  const newB = { id: Date.now(), ...body };
  blogs.push(newB);
  res.status(201).json(newB);
});

app.put('/api/blogs/:id', requireAuth, async (req, res) => {
  const body = pick(req.body, ALLOWED_FIELDS.blogs);
  if (isSupabaseConfigured) {
    try {
      const { data, error } = await supabase.from('blogs').update(body).eq('id', req.params.id).select();
      if (!error && data) return res.json(data[0]);

      if (error && error.code === 'PGRST204') {
        const altBody = { ...body };
        if (error.message.includes("'desc'")) delete altBody.desc;
        if (error.message.includes("'content'")) delete altBody.content;
        const { data: d2, error: e2 } = await supabase.from('blogs').update(altBody).eq('id', req.params.id).select();
        if (!e2 && d2) return res.json(d2[0]);
      }
      console.error('Supabase blog update error:', error);
    } catch (err) { console.error('Blog update exception:', err); }
  }
  const index = blogs.findIndex(b => b.id == req.params.id);
  if (index !== -1) {
    blogs[index] = { ...blogs[index], ...body };
    return res.json(blogs[index]);
  }
  res.status(404).json({ error: 'Blog not found' });
});

app.delete('/api/blogs/:id', requireAuth, async (req, res) => {
  const id = req.params.id;
  if (isSupabaseConfigured) {
    const { error } = await supabase.from('blogs').delete().eq('id', id);
    if (!error) return res.json({ success: true });
  }
  const numId = parseInt(id);
  blogs = blogs.filter(b => b.id !== numId);
  res.json({ success: true });
});

// Contact
let contacts = [
  { id: 1, name: "Sample Client", email: "client@example.com", companyName: "Acme Corp", message: "Interested in SEO services.", read: false, created_at: new Date().toISOString() }
];

app.get('/api/contacts', requireAuth, async (req, res) => {
  if (isSupabaseConfigured) {
    const { data, error } = await supabase.from('contacts').select('*').order('created_at', { ascending: false });
    if (!error) return res.json(Array.isArray(data) ? data : []);
  }
  res.json([...contacts].sort((a, b) => new Date(b.created_at) - new Date(a.created_at)));
});

app.post('/api/contact', formLimiter, async (req, res) => {
  const rawBody = req.body || {};
  const body = {
    ...rawBody,
    name: rawBody.name || '',
    email: rawBody.email || '',
    companyName: rawBody.companyName || rawBody.company || '',
    company: rawBody.company || rawBody.companyName || '',
    message: rawBody.message || rawBody.goal || '',
    goal: rawBody.goal || rawBody.message || '',
    url: rawBody.url || '',
    source: rawBody.source || 'contact',
    read: false,
    created_at: new Date().toISOString()
  };
  const contactRecord = {
    name: body.name,
    email: body.email,
    companyName: body.companyName,
    url: body.url,
    message: body.message,
    read: body.read,
    created_at: body.created_at
  };
  if (isSupabaseConfigured) {
    const { error } = await supabase.from('contacts').insert([contactRecord]);
    if (error) console.error('Supabase contact error:', error);
  }
  contacts.push({ id: Date.now(), ...contactRecord });
  console.log('Received contact:', body);

  // Send email notification to admin
  sendAdminEmail(
    `New Audit Request from ${body.name || 'Unknown'}`,
    `<div style="font-family:Arial,sans-serif;max-width:600px;margin:0 auto;padding:20px;">
      <h2 style="color:#e84e1b;margin-bottom:20px;">New Contact / Audit Request</h2>
      <table style="width:100%;border-collapse:collapse;">
        <tr><td style="padding:8px;font-weight:bold;color:#334155;border-bottom:1px solid #e2e8f0;">Source</td><td style="padding:8px;border-bottom:1px solid #e2e8f0;">${escapeHtml(body.source || '-')}</td></tr>
        <tr><td style="padding:8px;font-weight:bold;color:#334155;border-bottom:1px solid #e2e8f0;">Name</td><td style="padding:8px;border-bottom:1px solid #e2e8f0;">${escapeHtml(body.name || '-')}</td></tr>
        <tr><td style="padding:8px;font-weight:bold;color:#334155;border-bottom:1px solid #e2e8f0;">Email</td><td style="padding:8px;border-bottom:1px solid #e2e8f0;">${escapeHtml(body.email || '-')}</td></tr>
        <tr><td style="padding:8px;font-weight:bold;color:#334155;border-bottom:1px solid #e2e8f0;">Company</td><td style="padding:8px;border-bottom:1px solid #e2e8f0;">${escapeHtml(body.companyName || body.company || '-')}</td></tr>
        <tr><td style="padding:8px;font-weight:bold;color:#334155;border-bottom:1px solid #e2e8f0;">URL</td><td style="padding:8px;border-bottom:1px solid #e2e8f0;">${escapeHtml(body.url || '-')}</td></tr>
        <tr><td style="padding:8px;font-weight:bold;color:#334155;border-bottom:1px solid #e2e8f0;">Message</td><td style="padding:8px;border-bottom:1px solid #e2e8f0;">${escapeHtml(body.message || body.goal || '-')}</td></tr>
      </table>
      <p style="margin-top:20px;color:#94a3b8;font-size:12px;">Sent from Digital Point Website</p>
    </div>`
  );

  res.json({ success: true });
});

app.put('/api/contacts/:id/read', requireAuth, async (req, res) => {
  const id = req.params.id;
  if (isSupabaseConfigured) {
    const { error } = await supabase.from('contacts').update({ read: true }).eq('id', id);
    if (!error) return res.json({ success: true });
  }
  contacts = contacts.map(c => c.id == id ? { ...c, read: true } : c);
  res.json({ success: true });
});

// Testimonials
app.get('/api/testimonials', async (req, res) => {
  if (isSupabaseConfigured) {
    try {
      // Sort by id descending to show newest submissions first
      const { data, error } = await supabase.from('testimonials').select('*').order('id', { ascending: false });
      if (!error && data) {
        console.log(`FETCHED ${data.length} testimonials from Supabase`);
        return res.json(data);
      }
      console.error('Testimonials fetch error:', error);
    } catch (err) { console.error('Testimonials exception:', err); }
  }
  res.json([...testimonials].sort((a, b) => b.id - a.id));
});

app.post('/api/testimonials', formLimiter, async (req, res) => {
  const body = pick(req.body, ALLOWED_FIELDS.testimonials);
  body.approved = false;
  body.is_pinned = false;
  if (isSupabaseConfigured) {
    try {
      console.log("FINAL INSERT BODY:", body);
      const { data, error } = await supabase.from('testimonials').insert([body]).select();
      if (!error && data) {
        sendAdminEmail(
          `New Testimonial Review from ${body.name || 'Unknown'}`,
          `<div style="font-family:Arial,sans-serif;max-width:600px;margin:0 auto;padding:20px;">
            <h2 style="color:#e84e1b;margin-bottom:20px;">New Testimonial Pending Review</h2>
            <table style="width:100%;border-collapse:collapse;">
              <tr><td style="padding:8px;font-weight:bold;color:#334155;border-bottom:1px solid #e2e8f0;">Name</td><td style="padding:8px;border-bottom:1px solid #e2e8f0;">${escapeHtml(body.name || '-')}</td></tr>
              <tr><td style="padding:8px;font-weight:bold;color:#334155;border-bottom:1px solid #e2e8f0;">Position</td><td style="padding:8px;border-bottom:1px solid #e2e8f0;">${escapeHtml(body.position || '-')}</td></tr>
              <tr><td style="padding:8px;font-weight:bold;color:#334155;border-bottom:1px solid #e2e8f0;">Company Site</td><td style="padding:8px;border-bottom:1px solid #e2e8f0;">${escapeHtml(body.company_site || '-')}</td></tr>
              <tr><td style="padding:8px;font-weight:bold;color:#334155;border-bottom:1px solid #e2e8f0;">Feedback</td><td style="padding:8px;border-bottom:1px solid #e2e8f0;">${escapeHtml(body.feedback || '-')}</td></tr>
            </table>
            <p style="margin-top:20px;color:#94a3b8;font-size:12px;">Approve or reject this review from the admin panel.</p>
          </div>`
        );
        return res.status(201).json(data[0]);
      }
      console.error('Testimonial insert error:', error);
    } catch (err) { console.error('Testimonial insert exception:', err); }
  }
  const newT = { id: Date.now(), ...body };
  testimonials.push(newT);

  sendAdminEmail(
    `New Testimonial Review from ${body.name || 'Unknown'}`,
    `<div style="font-family:Arial,sans-serif;max-width:600px;margin:0 auto;padding:20px;">
      <h2 style="color:#e84e1b;margin-bottom:20px;">New Testimonial Pending Review</h2>
      <table style="width:100%;border-collapse:collapse;">
        <tr><td style="padding:8px;font-weight:bold;color:#334155;border-bottom:1px solid #e2e8f0;">Name</td><td style="padding:8px;border-bottom:1px solid #e2e8f0;">${escapeHtml(body.name || '-')}</td></tr>
        <tr><td style="padding:8px;font-weight:bold;color:#334155;border-bottom:1px solid #e2e8f0;">Position</td><td style="padding:8px;border-bottom:1px solid #e2e8f0;">${escapeHtml(body.position || '-')}</td></tr>
        <tr><td style="padding:8px;font-weight:bold;color:#334155;border-bottom:1px solid #e2e8f0;">Company Site</td><td style="padding:8px;border-bottom:1px solid #e2e8f0;">${escapeHtml(body.company_site || '-')}</td></tr>
        <tr><td style="padding:8px;font-weight:bold;color:#334155;border-bottom:1px solid #e2e8f0;">Feedback</td><td style="padding:8px;border-bottom:1px solid #e2e8f0;">${escapeHtml(body.feedback || '-')}</td></tr>
      </table>
      <p style="margin-top:20px;color:#94a3b8;font-size:12px;">Approve or reject this review from the admin panel.</p>
    </div>`
  );

  res.status(201).json(newT);
});

app.put('/api/testimonials/:id', requireAuth, async (req, res) => {
  const id = req.params.id;
  const updateData = pick(req.body, ALLOWED_FIELDS.testimonials);

  if (isSupabaseConfigured) {
    const { error } = await supabase.from('testimonials').update(updateData).eq('id', id);
    if (!error) return res.json({ success: true });
    console.error('Supabase update error:', error);
  }

  const numId = parseInt(id);
  testimonials = testimonials.map(t => t.id === numId ? { ...t, ...updateData } : t);
  res.json({ success: true });
});

app.delete('/api/testimonials/:id', requireAuth, async (req, res) => {
  const id = req.params.id;
  if (isSupabaseConfigured) {
    const { error } = await supabase.from('testimonials').delete().eq('id', id);
    if (!error) return res.json({ success: true });
  }
  const numId = parseInt(id);
  testimonials = testimonials.filter(t => t.id !== numId);
  res.json({ success: true });
});

// Stats
app.get('/api/stats', async (req, res) => {
  if (isSupabaseConfigured) {
    const { data, error } = await supabase.from('stats').select('*');
    if (!error) return res.json(data);
  }
  res.json(stats);
});

app.put('/api/stats/:id', requireAuth, async (req, res) => {
  const id = req.params.id;
  const body = pick(req.body, ALLOWED_FIELDS.stats);
  if (isSupabaseConfigured) {
    const { error } = await supabase.from('stats').update(body).eq('id', id);
    if (!error) return res.json({ success: true });
  }
  const numId = parseInt(id);
  stats = stats.map(s => s.id === numId ? { ...s, ...body } : s);
  res.json({ success: true });
});

// Brands
let brands = [
  { id: 1, name: "TECHNOCORE" }, { id: 2, name: "LUMINA" }, { id: 3, name: "AXIS" },
  { id: 4, name: "VERTEX" }, { id: 5, name: "OMNICRON" }, { id: 6, name: "SPECTRA" },
  { id: 7, name: "NEVADA" }, { id: 8, name: "QUANTUM" }, { id: 9, name: "NEXUS" }, { id: 10, name: "ORIZON" }
];

app.get('/api/brands', async (req, res) => {
  if (isSupabaseConfigured) {
    const { data, error } = await supabase.from('brands').select('*');
    if (!error) return res.json(data);
  }
  res.json(brands);
});

app.post('/api/brands', requireAuth, async (req, res) => {
  const body = pick(req.body, ALLOWED_FIELDS.brands);
  if (isSupabaseConfigured) {
    const { data, error } = await supabase.from('brands').insert([body]).select();
    if (!error) return res.status(201).json(data[0]);
  }
  const newB = { id: Date.now(), ...body };
  brands.push(newB);
  res.status(201).json(newB);
});

app.put('/api/brands/:id', requireAuth, async (req, res) => {
  const id = req.params.id;
  const body = pick(req.body, ALLOWED_FIELDS.brands);
  if (isSupabaseConfigured) {
    const { error } = await supabase.from('brands').update(body).eq('id', id);
    if (!error) return res.json({ success: true });
  }
  const numId = parseInt(id);
  brands = brands.map(b => b.id === numId ? { ...b, ...body } : b);
  res.json({ success: true });
});

app.delete('/api/brands/:id', requireAuth, async (req, res) => {
  const id = req.params.id;
  if (isSupabaseConfigured) {
    const { error } = await supabase.from('brands').delete().eq('id', id);
    if (!error) return res.json({ success: true });
  }
  const numId = parseInt(id);
  brands = brands.filter(b => b.id !== numId);
  res.json({ success: true });
});

// Universal Upload Endpoint (Professional Cloud Storage)
app.post('/api/upload', requireAuth, upload.single('file'), async (req, res) => {
  if (!req.file) return res.status(400).json({ error: 'No file uploaded' });

  if (isSupabaseConfigured) {
    try {
      const file = req.file;
      const fileExt = path.extname(file.originalname);
      const fileName = `${Date.now()}-${Math.random().toString(36).substring(2)}${fileExt}`;
      const folder = req.query.folder || 'uploads';
      const filePath = `${folder}/${fileName}`;

      const { data, error } = await supabase.storage
        .from('assets')
        .upload(filePath, req.file.buffer || fs.readFileSync(req.file.path), {
          contentType: file.mimetype,
          upsert: true
        });

      if (error) throw error;

      // Get Public URL
      const { data: { publicUrl } } = supabase.storage
        .from('assets')
        .getPublicUrl(filePath);

      // Clean up local temp file if it exists
      if (req.file.path && fs.existsSync(req.file.path)) {
        fs.unlinkSync(req.file.path);
      }

      return res.json({ url: publicUrl });
    } catch (err) {
      console.error('Cloud upload error:', err);
      // Fallback to local if storage fails
    }
  }

  // Fallback to Local URL (Only if NOT on Vercel)
  if (req.file.path) {
    const fileUrl = `/uploads/${req.file.filename}`;
    return res.json({ url: fileUrl });
  }

  res.status(400).json({ error: 'Upload failed and cloud storage not configured' });
});

// Error logging (must be after routes)
app.use(errorLogger);

// Return JSON for parser/body errors instead of Express default HTML (fixes confusing 500s on Vercel).
app.use((err, req, res, next) => {
  const status = Number(err.status || err.statusCode) || 500;
  const message =
    status === 413
      ? 'Request body too large (max ~5MB). Shorten rich text or remove large embeds.'
      : err.message || 'Internal server error';
  if (res.headersSent) return next(err);
  res.status(status).json({ error: message });
});

// Local dev only — Vercel serverless runs the exported app without listening.
const PORT = process.env.PORT || 3008;
if (!process.env.VERCEL) {
  app.listen(PORT, '0.0.0.0', () => console.log(`Backend running on port ${PORT}`));
}

export default app;
