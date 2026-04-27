import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { createClient } from '@supabase/supabase-js';
import multer from 'multer';
import path from 'path';
import fs from 'fs';

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());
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
app.get('/api/services', async (req, res) => {
  if (isSupabaseConfigured) {
    const { data, error } = await supabase.from('services').select('*');
    if (!error) return res.json(data);
  }
  res.json(services);
});

app.post('/api/services', async (req, res) => {
  if (isSupabaseConfigured) {
    const { data, error } = await supabase.from('services').insert([req.body]).select();
    if (!error) return res.status(201).json(data[0]);
  }
  const newService = { id: Date.now(), ...req.body };
  services.push(newService);
  res.status(201).json(newService);
});

app.put('/api/services/:id', async (req, res) => {
  const id = req.params.id;
  if (isSupabaseConfigured) {
    const { error } = await supabase.from('services').update(req.body).eq('id', id);
    if (!error) return res.json({ success: true });
  }
  const numId = parseInt(id);
  services = services.map(s => s.id === numId ? { ...s, ...req.body } : s);
  res.json({ success: true });
});

app.delete('/api/services/:id', async (req, res) => {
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
app.get('/api/blogs', async (req, res) => {
  if (isSupabaseConfigured) {
    const { data, error } = await supabase.from('blogs').select('*');
    if (!error) return res.json(data);
  }
  res.json(blogs);
});

app.post('/api/blogs', async (req, res) => {
  if (isSupabaseConfigured) {
    const { data, error } = await supabase.from('blogs').insert([req.body]).select();
    if (!error) return res.status(201).json(data[0]);
  }
  const newBlog = { id: Date.now(), ...req.body };
  blogs.push(newBlog);
  res.status(201).json(newBlog);
});

app.put('/api/blogs/:id', async (req, res) => {
  const id = req.params.id;
  if (isSupabaseConfigured) {
    const { error } = await supabase.from('blogs').update(req.body).eq('id', id);
    if (!error) return res.json({ success: true });
  }
  const numId = parseInt(id);
  blogs = blogs.map(b => b.id === numId ? { ...b, ...req.body } : b);
  res.json({ success: true });
});

app.delete('/api/blogs/:id', async (req, res) => {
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
app.post('/api/contact', async (req, res) => {
  if (isSupabaseConfigured) {
    const { error } = await supabase.from('contacts').insert([req.body]);
    if (error) console.error('Supabase contact error:', error);
  }
  console.log('Received contact:', req.body);
  res.json({ success: true });
});

// Testimonials
app.get('/api/testimonials', async (req, res) => {
  if (isSupabaseConfigured) {
    const { data, error } = await supabase.from('testimonials').select('*').order('created_at', { ascending: false });
    if (!error) return res.json(data);
  }
  res.json(testimonials);
});

app.post('/api/testimonials', async (req, res) => {
  if (isSupabaseConfigured) {
    const newTestimonial = { ...req.body, status: 'pending', approved: false };
    const { data, error } = await supabase.from('testimonials').insert([newTestimonial]).select();
    if (!error) return res.status(201).json(data[0]);
  }
  const newT = { id: Date.now(), ...req.body, status: 'pending', approved: false };
  testimonials.push(newT);
  res.status(201).json(newT);
});

app.put('/api/testimonials/:id', async (req, res) => {
  const id = req.params.id;
  const updateData = { ...req.body };
  delete updateData.id;

  if (isSupabaseConfigured) {
    const { error } = await supabase.from('testimonials').update(updateData).eq('id', id);
    if (!error) return res.json({ success: true });
    console.error('Supabase update error:', error);
  }
  
  const numId = parseInt(id);
  testimonials = testimonials.map(t => t.id === numId ? { ...t, ...updateData } : t);
  res.json({ success: true });
});

app.delete('/api/testimonials/:id', async (req, res) => {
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

app.put('/api/stats/:id', async (req, res) => {
  const id = req.params.id;
  if (isSupabaseConfigured) {
    const { error } = await supabase.from('stats').update(req.body).eq('id', id);
    if (!error) return res.json({ success: true });
  }
  const numId = parseInt(id);
  stats = stats.map(s => s.id === numId ? { ...s, ...req.body } : s);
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

app.post('/api/brands', async (req, res) => {
  if (isSupabaseConfigured) {
    const { data, error } = await supabase.from('brands').insert([req.body]).select();
    if (!error) return res.status(201).json(data[0]);
  }
  const newB = { id: Date.now(), ...req.body };
  brands.push(newB);
  res.status(201).json(newB);
});

app.delete('/api/brands/:id', async (req, res) => {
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
app.post('/api/upload', upload.single('file'), async (req, res) => {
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

// Start server
const PORT = process.env.PORT || 3001;
app.listen(PORT, '0.0.0.0', () => console.log(`Backend running on port ${PORT}`));

export default app;
