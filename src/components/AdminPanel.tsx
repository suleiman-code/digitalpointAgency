import React, { useState, useEffect, useRef } from "react";
import { Plus, Trash2, Edit2, Layout, BookOpen, Save, X, LogOut, MessageSquare, BarChart3, CheckCircle2, Upload, Link, Briefcase, Eye, Calendar, Clock, Pin, Star, Globe, Mail, Inbox } from "lucide-react";
import ReactQuill, { Quill } from 'react-quill-new';
import 'react-quill-new/dist/quill.snow.css';
import { motion, AnimatePresence } from "motion/react";
import { cn, sanitizeHtml } from "../lib/utils";
import { supabase } from "../lib/supabase";

// Register Custom Fonts and Sizes
const Font = Quill.import('formats/font') as any;
Font.whitelist = ['arial', 'times-new-roman', 'inter', 'roboto', 'helvetica'];
Quill.register(Font as any, true);

const Size = Quill.import('formats/size') as any;
Size.whitelist = ['10px', '12px', '13px', '14px', '16px', '18px', '20px', '24px', '32px', '48px'];
Quill.register(Size as any, true);

export default function AdminPanel({ onLogout }: { onLogout: () => void }) {
  const [activeTab, setActiveTab] = useState<"services" | "blogs" | "testimonials" | "stats" | "brands" | "inbox">("services");
  const [items, setItems] = useState<any[]>([]);
  const [contacts, setContacts] = useState<any[]>([]);
  const [isEditing, setIsEditing] = useState(false);
  const [isViewing, setIsViewing] = useState(false);
  const [currentItem, setCurrentItem] = useState<any>(null);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [testimonialFilter, setTestimonialFilter] = useState<"all" | "pending" | "approved">("all");
  const [notification, setNotification] = useState<{ type: 'success' | 'error', message: string } | null>(null);
  const [isSaving, setIsSaving] = useState(false);
  const [loading, setLoading] = useState(false);

  // Auto-clear notification
  useEffect(() => {
    if (notification) {
      const timer = setTimeout(() => setNotification(null), 3000);
      return () => clearTimeout(timer);
    }
  }, [notification]);

  useEffect(() => {
    fetchItems();
    // Auto-refresh testimonials and inbox periodically
    if (activeTab === 'testimonials' || activeTab === 'inbox') {
      const interval = setInterval(fetchItems, 10000);
      return () => clearInterval(interval);
    }
  }, [activeTab]);

  const fetchItems = async () => {
    setLoading(true);
    try {
      const headers = await getAuthHeaders();
      const endpoint = activeTab === 'inbox' ? 'contacts' : activeTab;
      const res = await fetch(`/api/${endpoint}`, { headers });
      const data = await res.json();

      if (activeTab === 'inbox') {
        setContacts(Array.isArray(data) ? data : []);
      } else {
        setItems(Array.isArray(data) ? data : []);
        // Also fetch contacts in background to update badge and notify
        const cRes = await fetch('/api/contacts', { headers });
        const cData = await cRes.json();

        if (Array.isArray(cData)) {
          const oldUnreadCount = contacts.filter(c => !c.read).length;
          const newUnreadCount = cData.filter((c: any) => !c.read).length;
          if (newUnreadCount > oldUnreadCount && oldUnreadCount > 0) {
            setNotification({ type: 'success', message: "New Inquiry Received" });
          }
          setContacts(cData);
        } else {
          setContacts([]);
        }
      }
    } catch (e) {
      console.error("Failed to fetch items:", e);
      setNotification({ type: 'error', message: "Failed to load data" });
    } finally {
      setLoading(false);
    }
  };

  // Helper to get auth headers
  const getAuthHeaders = async () => {
    const { data: { session } } = await supabase.auth.getSession();
    return {
      "Content-Type": "application/json",
      ...(session?.access_token ? { "Authorization": `Bearer ${session.access_token}` } : {})
    };
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>, field: string) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);

    try {
      const { supabase } = await import("../lib/supabase");
      const fileExt = file.name.split('.').pop();
      const fileName = `${Math.random()}-${Date.now()}.${fileExt}`;
      const filePath = `uploads/${fileName}`;

      const { data, error } = await supabase.storage
        .from('assets')
        .upload(filePath, file);

      if (error) throw error;

      const { data: { publicUrl } } = supabase.storage
        .from('assets')
        .getPublicUrl(filePath);

      setCurrentItem({ ...currentItem, [field]: publicUrl });
    } catch (err) {
      console.error("Direct upload failed:", err);
      alert("Upload failed. Please check Supabase Storage 'assets' bucket & policies.");
    } finally {
      setUploading(false);
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);

    const isNew = !currentItem.id;
    const method = isNew ? "POST" : "PUT";
    const url = isNew ? `/api/${activeTab}` : `/api/${activeTab}/${currentItem.id}`;

    try {
      const headers = await getAuthHeaders();
      const res = await fetch(url, {
        method,
        headers,
        body: JSON.stringify(currentItem),
      });

      if (res.ok) {
        setNotification({ type: 'success', message: `${activeTab.slice(0, -1)} protocol updated successfully.` });
        setIsEditing(false);
        fetchItems();
      } else {
        const errData = await res.json().catch(() => ({}));
        setNotification({ type: 'error', message: errData.error || `Failed to update ${activeTab}. Status: ${res.status}` });
      }
    } catch (err) {
      setNotification({ type: 'error', message: "Network error. Protocol synchronization failed." });
    } finally {
      setIsSaving(false);
    }
  };

  const handleDelete = async (id: any) => {
    if (confirm("Are you sure?")) {
      const headers = await getAuthHeaders();
      await fetch(`/api/${activeTab}/${id}`, { method: "DELETE", headers });
      setItems(items.filter((item) => item.id !== id));
    }
  };

  const toggleFeatured = async (item: any) => {
    const fieldName = 'is_pinned';
    const newValue = !item[fieldName];

    // Optimistic Update: Update UI immediately
    setItems(prev => prev.map(i => i.id === item.id ? { ...i, [fieldName]: newValue } : i));

    try {
      const headers = await getAuthHeaders();
      const res = await fetch(`/api/${activeTab}/${item.id}`, {
        method: 'PUT',
        headers: {
          ...headers,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ ...item, [fieldName]: newValue }),
      });
      if (res.ok) {
        setNotification({ type: 'success', message: `Entry ${newValue ? 'pinned' : 'unpinned'} successfully` });
      } else {
        // Revert on error
        setItems(prev => prev.map(i => i.id === item.id ? { ...i, [fieldName]: !newValue } : i));
        setNotification({ type: 'error', message: 'Failed to update status' });
      }
    } catch (e) {
      // Revert on error
      setItems(prev => prev.map(i => i.id === item.id ? { ...i, [fieldName]: !newValue } : i));
      setNotification({ type: 'error', message: 'Network error' });
    }
  };

  const setStatus = async (item: any, status: 'approved' | 'rejected') => {
    // Optimistic update
    setItems(prev => prev.map(i => i.id === item.id ? { ...i, approved: status === 'approved' } : i));

    try {
      const headers = await getAuthHeaders();
      const res = await fetch(`/api/testimonials/${item.id}`, {
        method: "PUT",
        headers,
        body: JSON.stringify({ ...item, approved: status === 'approved' }),
      });
      if (!res.ok) fetchItems();
    } catch (e) {
      console.error(e);
      fetchItems();
    }
  };

  return (
    <div className="min-h-screen bg-white flex flex-col md:flex-row font-sans selection:bg-secondary/20">
      <style>{`
        .quill { border: none !important; }
        .ql-toolbar.ql-snow { 
          border: 1px solid #f1f5f9 !important; 
          border-radius: 12px 12px 0 0 !important; 
          background: #fcfdfe !important;
          padding: 12px !important;
        }
        .ql-container.ql-snow { 
          border: 1px solid #f1f5f9 !important; 
          border-top: none !important;
          border-radius: 0 0 12px 12px !important;
          min-height: 250px !important;
          font-family: 'Arial', sans-serif !important;
          font-size: 13px !important;
        }
        .ql-editor { 
          min-height: 250px !important; 
          font-size: 13px !important; 
        }
        .ql-editor p { font-size: 13px; }
        .ql-font-arial { font-family: 'Arial', sans-serif; }
        .ql-font-times-new-roman { font-family: 'Times New Roman', serif; }
        .ql-font-inter { font-family: 'Inter', sans-serif; }
        .ql-font-roboto { font-family: 'Roboto', sans-serif; }
        .ql-font-helvetica { font-family: 'Helvetica', 'Arial', sans-serif; }
        
        .ql-size-10px { font-size: 10px !important; }
        .ql-size-12px { font-size: 12px !important; }
        .ql-size-13px { font-size: 13px !important; }
        .ql-size-14px { font-size: 14px !important; }
        .ql-size-16px { font-size: 16px !important; }
        .ql-size-18px { font-size: 18px !important; }
        .ql-size-20px { font-size: 20px !important; }
        .ql-size-24px { font-size: 24px !important; }
        .ql-size-32px { font-size: 32px !important; }
        .ql-size-48px { font-size: 48px !important; }

        .ql-snow .ql-picker.ql-font .ql-picker-label[data-value="arial"]::before,
        .ql-snow .ql-picker.ql-font .ql-picker-item[data-value="arial"]::before { content: 'Arial'; }
        .ql-snow .ql-picker.ql-font .ql-picker-label[data-value="times-new-roman"]::before,
        .ql-snow .ql-picker.ql-font .ql-picker-item[data-value="times-new-roman"]::before { content: 'Times New Roman'; }
        .ql-snow .ql-picker.ql-font .ql-picker-label[data-value="helvetica"]::before,
        .ql-snow .ql-picker.ql-font .ql-picker-item[data-value="helvetica"]::before { content: 'Helvetica'; }
        
        .ql-snow .ql-picker.ql-size .ql-picker-label[data-value="10px"]::before, .ql-snow .ql-picker.ql-size .ql-picker-item[data-value="10px"]::before { content: '10px'; }
        .ql-snow .ql-picker.ql-size .ql-picker-label[data-value="12px"]::before, .ql-snow .ql-picker.ql-size .ql-picker-item[data-value="12px"]::before { content: '12px'; }
        .ql-snow .ql-picker.ql-size .ql-picker-label[data-value="13px"]::before, .ql-snow .ql-picker.ql-size .ql-picker-item[data-value="13px"]::before { content: '13px'; }
        .ql-snow .ql-picker.ql-size .ql-picker-label[data-value="14px"]::before, .ql-snow .ql-picker.ql-size .ql-picker-item[data-value="14px"]::before { content: '14px'; }
        .ql-snow .ql-picker.ql-size .ql-picker-label[data-value="16px"]::before, .ql-snow .ql-picker.ql-size .ql-picker-item[data-value="16px"]::before { content: '16px'; }
        .ql-snow .ql-picker.ql-size .ql-picker-label[data-value="18px"]::before, .ql-snow .ql-picker.ql-size .ql-picker-item[data-value="18px"]::before { content: '18px'; }
        .ql-snow .ql-picker.ql-size .ql-picker-label[data-value="20px"]::before, .ql-snow .ql-picker.ql-size .ql-picker-item[data-value="20px"]::before { content: '20px'; }
        .ql-snow .ql-picker.ql-size .ql-picker-label[data-value="24px"]::before, .ql-snow .ql-picker.ql-size .ql-picker-item[data-value="24px"]::before { content: '24px'; }
        .ql-snow .ql-picker.ql-size .ql-picker-label[data-value="32px"]::before, .ql-snow .ql-picker.ql-size .ql-picker-item[data-value="32px"]::before { content: '32px'; }
        .ql-snow .ql-picker.ql-size .ql-picker-label[data-value="48px"]::before, .ql-snow .ql-picker.ql-size .ql-picker-item[data-value="48px"]::before { content: '48px'; }
        
        .custom-scrollbar::-webkit-scrollbar { width: 4px; }
        .custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
        .custom-scrollbar::-webkit-scrollbar-thumb { background: #f1f5f9; border-radius: 10px; }
      `}</style>

      {/* Mobile Header */}
      <div className="md:hidden bg-secondary border-b border-white/10 p-3 sm:p-4 flex justify-between items-center sticky top-0 z-[1100]">
        <div className="flex items-center gap-2">
          <img src="/uploads/logo.png" width={140} height={36} loading="lazy" decoding="async" className="h-6 sm:h-8 w-auto filter brightness-0 invert" alt="DP" />
          <span className="text-xs sm:text-sm font-black tracking-widest text-white uppercase">Studio</span>
        </div>
        <button onClick={() => setIsSidebarOpen(!isSidebarOpen)} className="p-1.5 sm:p-2 text-white/60 hover:text-white border border-white/10 bg-white/5 rounded-lg cursor-pointer transition-colors">
          <Layout className="w-4 sm:w-5 h-4 sm:h-5" />
        </button>
      </div>

      {/* Elegant Sidebar */}
      <div className={cn(
        "fixed inset-0 z-[1050] bg-secondary border-r border-white/10 flex flex-col transition-transform duration-500 md:relative md:translate-x-0 md:w-72 md:inset-auto shadow-2xl overflow-y-auto custom-scrollbar",
        isSidebarOpen ? "translate-x-0" : "-translate-x-full"
      )}>
        {/* Mobile Sidebar Close */}
        <div className="md:hidden flex justify-end p-6">
          <button onClick={() => setIsSidebarOpen(false)} className="p-3 text-white/40 hover:text-white border border-white/10 rounded-full">
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="p-8 hidden md:block text-left">
          <div className="flex flex-col items-center mb-6">
            <div className="p-4 bg-white/10 backdrop-blur-md rounded-2xl border border-white/20 shadow-2xl mb-4 group transition-all hover:bg-white/20">
              <img
                src="/uploads/logo.png"
                alt="Digital Point Logo"
                className="h-20 w-auto object-contain filter brightness-0 invert cursor-pointer"
                onClick={() => window.location.reload()}
              />
            </div>
            <p className="text-[10px] text-white/60 font-black uppercase tracking-[0.3em] flex items-center gap-2">
              <span className="w-1.5 h-1.5 bg-brand rounded-full animate-pulse" />
              Studio Control
            </p>
          </div>
        </div>

        <nav className="flex-grow px-6 space-y-1 mt-20 md:mt-0">
          {[
            { id: "services", label: "Capabilities", icon: <Layout className="w-4 h-4" /> },
            { id: "blogs", label: "Insights", icon: <BookOpen className="w-4 h-4" /> },
            { id: "testimonials", label: "Reputation", icon: <MessageSquare className="w-4 h-4" /> },
            { id: "inbox", label: "Inbox", icon: <Inbox className="w-4 h-4" />, badge: contacts.filter(c => !c.read).length },
            { id: "brands", label: "Partners", icon: <Briefcase className="w-4 h-4" /> },
            { id: "stats", label: "Metrics", icon: <BarChart3 className="w-4 h-4" /> },
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => { setActiveTab(tab.id as any); setIsSidebarOpen(false); }}
              className={cn(
                "w-full flex items-center justify-between px-5 py-4 rounded-xl text-[11px] font-black uppercase tracking-widest transition-all border-none cursor-pointer text-left group",
                activeTab === tab.id
                  ? "bg-brand text-white shadow-lg shadow-brand/20 translate-x-2"
                  : "text-white/60 hover:text-white hover:bg-white/10 bg-transparent"
              )}
            >
              <div className="flex items-center gap-4">
                {tab.icon}
                {tab.label}
              </div>
              <div className="flex items-center gap-2">
                {tab.badge !== undefined && tab.badge > 0 && (
                  <span className="px-2 py-0.5 bg-brand text-white rounded-full text-[8px] font-black border border-white/20">
                    {tab.badge}
                  </span>
                )}
                {activeTab === tab.id && (
                  <div className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
                )}
              </div>
            </button>
          ))}
        </nav>

        <div className="p-8">
          <button onClick={onLogout} className="w-full flex items-center justify-center gap-2 py-4 rounded-xl text-[10px] font-black uppercase tracking-widest text-white/50 hover:text-white hover:bg-red-500 transition-all border border-white/10 hover:border-red-500 bg-transparent cursor-pointer">
            <LogOut className="w-3.5 h-3.5" /> Terminate Session
          </button>
        </div>
      </div>

      {/* Content Area */}
      <div className="flex-grow p-6 md:p-12 lg:p-16 overflow-y-auto bg-slate-50/50 relative">
        {/* Notifications */}
        <AnimatePresence>
          {notification && (
            <motion.div
              initial={{ opacity: 0, y: -20, x: '-50%' }}
              animate={{ opacity: 1, y: 0, x: '-50%' }}
              exit={{ opacity: 0, y: -20, x: '-50%' }}
              className={cn(
                "fixed top-8 left-1/2 -translate-x-1/2 z-[3000] px-8 py-4 rounded-full font-black text-[10px] uppercase tracking-widest shadow-2xl flex items-center gap-3",
                notification.type === 'success' ? "bg-emerald-500 text-white" : "bg-red-500 text-white"
              )}
            >
              {notification.type === 'success' ? <CheckCircle2 className="w-4 h-4" /> : <X className="w-4 h-4" />}
              {notification.message}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Subtle Background Pattern */}
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-[0.03] pointer-events-none" />

        <div className="max-w-6xl mx-auto relative z-10">
          <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end gap-8 mb-12 md:mb-20 text-left">
            <div>
              <h1 className="text-3xl md:text-5xl font-black text-slate-950 tracking-tighter uppercase leading-none">
                {activeTab === "blogs" ? "Insights" : activeTab === "services" ? "Capabilities" : activeTab === "inbox" ? "Inbox" : activeTab}
              </h1>
              <div className="flex items-center gap-3 mt-4">
                <div className="h-[1px] w-8 bg-secondary" />
                <p className="text-slate-400 font-bold text-[10px] uppercase tracking-[0.2em]">
                  {activeTab === 'inbox' ? `${contacts.length} conversations detected` : `${items.length} active entries`}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-4">
              {activeTab === "testimonials" && (
                <div className="flex bg-slate-100/80 p-1 rounded-full gap-1">
                  {(['all', 'pending', 'approved'] as const).map(f => (
                    <button
                      key={f}
                      onClick={() => setTestimonialFilter(f)}
                      className={cn(
                        "px-6 py-2 text-[9px] font-black uppercase tracking-widest rounded-full transition-all border-none cursor-pointer",
                        testimonialFilter === f ? "bg-white text-slate-950 shadow-sm" : "text-slate-500 hover:text-slate-800 bg-transparent"
                      )}
                    >
                      {f === 'approved' ? 'History' : f}
                    </button>
                  ))}
                </div>
              )}

              {activeTab !== "stats" && activeTab !== "testimonials" && activeTab !== "inbox" && (
                <button
                  onClick={() => {
                    if (activeTab === "services") setCurrentItem({ title: "", content: "", category: "", image: "" });
                    else if (activeTab === "blogs") setCurrentItem({ title: "", excerpt: "", content: "", category: "", image: "", author: "", date: "" });
                    else if (activeTab === "brands") setCurrentItem({ name: "" });
                    setIsEditing(true);
                  }}
                  className="px-8 py-4 bg-secondary text-white font-black text-[10px] uppercase tracking-[0.2em] hover:bg-brand transition-all rounded-full shadow-2xl shadow-secondary/10 border border-secondary hover:border-brand cursor-pointer"
                >
                  Add {activeTab.slice(0, -1)}
                </button>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6">
            {loading ? (
              <div className="py-20 flex flex-col items-center justify-center gap-4">
                <div className="w-10 h-10 border-4 border-slate-100 border-t-secondary rounded-full animate-spin" />
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Accessing Data Stream...</p>
              </div>
            ) : activeTab === 'inbox' ? (
              <div className="space-y-6">
                {contacts.length === 0 ? (
                  <div className="py-20 text-center border-2 border-dashed border-slate-100 rounded-2xl">
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Digital silence detected. No messages yet.</p>
                  </div>
                ) : (
                  contacts.map((contact) => (
                    <div
                      key={contact.id}
                      onClick={async () => {
                        setCurrentItem({ ...contact, title: `Message from ${contact.name}`, content: contact.message, category: contact.email, website: contact.url });
                        setIsViewing(true);
                        if (!contact.read) {
                          const headers = await getAuthHeaders();
                          await fetch(`/api/contacts/${contact.id}/read`, { method: 'PUT', headers });
                          fetchItems();
                        }
                      }}
                      className={cn(
                        "group bg-white border p-6 rounded-2xl flex flex-col md:flex-row items-start md:items-center justify-between transition-all hover:shadow-xl hover:shadow-slate-200/40 hover:border-secondary/20 gap-6 cursor-pointer text-left",
                        contact.read ? "border-slate-100/80 opacity-60" : "border-secondary border-2 shadow-lg shadow-secondary/5"
                      )}
                    >
                      <div className="flex items-center gap-6 w-full">
                        <div className={cn(
                          "w-12 h-12 rounded-xl flex items-center justify-center font-black text-sm transition-all",
                          contact.read ? "bg-slate-100 text-slate-400" : "bg-secondary text-white shadow-lg shadow-secondary/20"
                        )}>
                          {contact.read ? <Mail className="w-5 h-5" /> : <Inbox className="w-5 h-5" />}
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex flex-wrap items-center gap-3 mb-1">
                            <h3 className="text-base font-extrabold text-slate-900 truncate">{contact.name}</h3>
                            {!contact.read && (
                              <span className="px-2 py-0.5 bg-brand text-white text-[8px] font-black uppercase rounded-full">New Message</span>
                            )}
                          </div>
                          <div className="flex flex-wrap items-center gap-4">
                            <span className="text-[10px] font-black text-secondary uppercase tracking-widest">{contact.email}</span>
                            <span className="text-[10px] font-black text-slate-300 uppercase tracking-widest flex items-center gap-2">
                              <Clock className="w-3 h-3" /> {new Date(contact.created_at).toLocaleDateString()}
                            </span>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-4">
                        <p className="text-[11px] text-slate-500 font-medium line-clamp-1 max-w-[300px]">
                          {contact.message}
                        </p>
                        <Eye className="w-4 h-4 text-slate-200 group-hover:text-brand transition-colors" />
                      </div>
                    </div>
                  ))
                )}
              </div>
            ) : items.length === 0 ? (
              <div className="py-20 text-center border-2 border-dashed border-slate-100 rounded-2xl">
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">No entries detected in this sector</p>
              </div>
            ) : (
              items
                .filter(item => {
                  if (activeTab !== "testimonials") return true;
                  if (testimonialFilter === "all") return true;
                  if (testimonialFilter === "pending") return !item.approved;
                  if (testimonialFilter === "approved") return item.approved === true;
                  return true;
                })
                .map((item) => (
                  <div key={item.id} className="group bg-white border border-slate-100/80 p-5 md:p-8 rounded-2xl flex flex-col md:flex-row items-start md:items-center justify-between transition-all hover:shadow-xl hover:shadow-slate-200/40 hover:border-brand/20 gap-6 text-left">
                    <div className="flex items-center gap-4 md:gap-8 text-left w-full">
                      {(activeTab === "services" || activeTab === "blogs" || activeTab === "brands") && (
                        <div className="w-16 h-12 md:w-24 md:h-16 rounded-xl overflow-hidden bg-slate-50 border border-slate-100 flex-shrink-0 group-hover:scale-105 transition-transform flex items-center justify-center p-2">
                          <img src={item.image || item.logo || "/uploads/logo.png"} className="w-full h-full object-contain" />
                        </div>
                      )}
                      <div className="flex-1 min-w-0">
                        <div className="flex flex-wrap items-center gap-3 mb-1">
                          <h3 className="text-[13px] font-extrabold text-slate-900 uppercase tracking-tight truncate">{item.title || item.name || item.label}</h3>
                          {activeTab === "testimonials" && !item.approved && (
                            <div className="w-2 h-2 bg-amber-400 rounded-full animate-pulse" title="Pending Review" />
                          )}
                        </div>
                        <div className="flex items-center gap-3">
                          <span className="text-[9px] md:text-[10px] font-black text-slate-400 uppercase tracking-widest whitespace-nowrap">
                            {activeTab === "stats" ? `${item.value}${item.suffix}` : item.category || item.position || item.role || (activeTab === "brands" ? "Strategic Partner" : "Entry")}
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-3 mt-6 sm:mt-0 transition-opacity">
                      {activeTab === "testimonials" && !item.approved && (
                        <div className="flex items-center bg-slate-50 p-1 rounded-full gap-1">
                          <button onClick={(e) => { e.stopPropagation(); setStatus(item, 'approved'); }} className="w-10 h-10 flex items-center justify-center text-slate-400 hover:text-green-500 hover:bg-white rounded-full transition-all border-none bg-transparent cursor-pointer">
                            <CheckCircle2 className="w-4 h-4" />
                          </button>
                        </div>
                      )}

                      <div className="flex items-center gap-1 bg-slate-50 p-1 rounded-full">
                        {(activeTab === 'blogs' || activeTab === 'services') && (
                          <button
                            onClick={(e) => { e.stopPropagation(); toggleFeatured(item); }}
                            className={cn(
                              "w-10 h-10 flex items-center justify-center rounded-full transition-all border-none bg-transparent cursor-pointer",
                              item.is_pinned ? "text-secondary bg-white shadow-sm" : "text-slate-400 hover:text-brand hover:bg-white"
                            )}
                            title={item.is_pinned ? "Unpin from Featured" : "Pin to Featured"}
                          >
                            <Pin className={cn("w-4 h-4", item.is_pinned && "fill-current")} />
                          </button>
                        )}
                        {activeTab === 'brands' && item.website && (
                          <a
                            href={item.website}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={(e) => e.stopPropagation()}
                            className="w-10 h-10 flex items-center justify-center text-slate-400 hover:text-brand hover:bg-white rounded-full transition-all border-none bg-transparent cursor-pointer"
                            title="Visit Website"
                          >
                            <Globe className="w-4 h-4" />
                          </a>
                        )}
                        <button onClick={() => { setCurrentItem(item); setIsEditing(true); }} className="w-10 h-10 flex items-center justify-center text-slate-400 hover:text-brand hover:bg-white rounded-full transition-all border-none bg-transparent cursor-pointer" title="Edit">
                          <Eye className="w-4 h-4" />
                        </button>
                        {activeTab !== "testimonials" && (
                          <button onClick={() => { setCurrentItem(item); setIsEditing(true); }} className="w-10 h-10 flex items-center justify-center text-slate-400 hover:text-brand hover:bg-white rounded-full transition-all border-none bg-transparent cursor-pointer">
                            <Edit2 className="w-4 h-4" />
                          </button>
                        )}
                        <button onClick={(e) => { e.stopPropagation(); handleDelete(item.id); }} className="w-10 h-10 flex items-center justify-center text-slate-400 hover:text-red-500 hover:bg-white rounded-full transition-all border-none bg-transparent cursor-pointer">
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))
            )}
          </div>
        </div>
      </div>

      {/* Minimalist Editor Drawer */}
      {isEditing && (
        <div className="fixed inset-0 z-[2000] bg-white">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="w-full flex flex-col h-full overflow-hidden"
          >
            <div className="p-8 md:p-12 border-b border-slate-50 flex justify-between items-center text-left">
              <div>
                <h2 className="text-3xl font-black text-slate-950 tracking-tighter uppercase leading-none">
                  {currentItem.id ? "Edit Entry" : "New Entry"}
                </h2>
                <p className="text-[10px] text-slate-400 font-bold uppercase tracking-[0.3em] mt-3">Refine content architecture</p>
              </div>
              <button onClick={() => setIsEditing(false)} className="w-12 h-12 flex items-center justify-center text-slate-400 hover:text-slate-950 hover:bg-slate-50 rounded-full transition-all border-none bg-transparent cursor-pointer">
                <X className="w-6 h-6" />
              </button>
            </div>

            <form onSubmit={handleSave} className="flex-grow p-8 md:p-12 space-y-10 overflow-y-auto custom-scrollbar text-left">
              {activeTab === "stats" ? (
                <div className="space-y-10 text-left">
                  <div className="space-y-3">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Metric Label</label>
                    <input required value={currentItem.label} onChange={(e) => setCurrentItem({ ...currentItem, label: e.target.value })} className="w-full text-2xl font-bold text-slate-900 border-b-2 border-slate-100 focus:border-secondary transition-all pb-2 bg-transparent outline-none" placeholder="e.g. ROAS Growth" />
                  </div>
                  <div className="grid grid-cols-2 gap-10">
                    <div className="space-y-3">
                      <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Value</label>
                      <input required type="number" value={currentItem.value} onChange={(e) => setCurrentItem({ ...currentItem, value: parseInt(e.target.value) })} className="w-full text-2xl font-bold text-slate-900 border-b-2 border-slate-100 focus:border-secondary transition-all pb-2 bg-transparent outline-none" placeholder="310" />
                    </div>
                    <div className="space-y-3">
                      <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Suffix</label>
                      <input value={currentItem.suffix} onChange={(e) => setCurrentItem({ ...currentItem, suffix: e.target.value })} className="w-full text-2xl font-bold text-slate-900 border-b-2 border-slate-100 focus:border-secondary transition-all pb-2 bg-transparent outline-none" placeholder="%" />
                    </div>
                  </div>
                </div>
              ) : (
                <div className="space-y-10 text-left">
                  <div className="space-y-3">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">
                      {activeTab === "brands" ? "Company Name" : "Core Title"}
                    </label>
                    <input
                      required
                      value={currentItem.title || currentItem.name}
                      onChange={(e) => setCurrentItem({ ...currentItem, title: e.target.value, name: e.target.value })}
                      className="w-full text-3xl font-black text-slate-950 border-b-2 border-slate-100 focus:border-secondary transition-all pb-4 bg-transparent outline-none placeholder:text-slate-100"
                      placeholder={activeTab === "brands" ? "e.g. Google Cloud" : "Enter headline..."}
                    />
                  </div>

                  {activeTab === "brands" && (
                    <div className="space-y-10">
                      <div className="space-y-3">
                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Partner Logo (Visual Asset)</label>
                        <div className="flex items-center gap-4 group">
                          <div className="flex-grow relative">
                            <input value={currentItem.logo || ""} onChange={(e) => setCurrentItem({ ...currentItem, logo: e.target.value })} className="w-full font-bold text-slate-900 border-b border-slate-100 focus:border-secondary transition-all pb-2 bg-transparent outline-none pr-10" placeholder="https://logo-url..." />
                              <Link className="absolute right-0 top-0 w-4 h-4 text-slate-200 group-hover:text-brand transition-colors" />
                          </div>
                          <label className="flex items-center justify-center w-12 h-12 bg-secondary text-white hover:bg-brand rounded-full cursor-pointer transition-all border border-secondary hover:border-brand shadow-lg shadow-secondary/10">
                            <Upload className="w-4 h-4" />
                            <input type="file" className="hidden" accept="image/*" onChange={(e) => handleFileUpload(e, 'logo')} />
                          </label>
                        </div>
                        {currentItem.logo && (
                          <div className="mt-4 p-4 bg-slate-50 rounded-xl border border-slate-100 inline-block">
                            <img src={currentItem.logo} alt="Preview" className="h-10 w-auto object-contain grayscale opacity-50" />
                          </div>
                        )}
                      </div>
                      <div className="space-y-3">
                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Partner Website URL</label>
                        <div className="flex items-center gap-4 group">
                          <div className="flex-grow relative">
                            <input value={currentItem.website || ""} onChange={(e) => setCurrentItem({ ...currentItem, website: e.target.value })} className="w-full font-bold text-slate-900 border-b border-slate-100 focus:border-secondary transition-all pb-2 bg-transparent outline-none pr-10" placeholder="https://partner-website.com" />
                              <Globe className="absolute right-0 top-0 w-4 h-4 text-slate-200 group-hover:text-brand transition-colors" />
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {activeTab !== "brands" && (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                      <div className="space-y-3">
                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Category / Taxonomy</label>
                        <input required value={currentItem.category} onChange={(e) => setCurrentItem({ ...currentItem, category: e.target.value })} className="w-full font-bold text-slate-900 border-b border-slate-100 focus:border-secondary transition-all pb-2 bg-transparent outline-none" placeholder="e.g. Growth Strategy" />
                      </div>
                      {activeTab === "blogs" && (
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                          <div className="space-y-3">
                            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Lead Author</label>
                            <input required value={currentItem.author} onChange={(e) => setCurrentItem({ ...currentItem, author: e.target.value })} className="w-full font-bold text-slate-900 border-b border-slate-100 focus:border-secondary transition-all pb-2 bg-transparent outline-none" placeholder="James Chen" />
                          </div>
                          <div className="space-y-3">
                            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Publication Date</label>
                            <input type="date" required value={currentItem.date} onChange={(e) => setCurrentItem({ ...currentItem, date: e.target.value })} className="w-full font-bold text-slate-900 border-b border-slate-100 focus:border-secondary transition-all pb-2 bg-transparent outline-none" />
                          </div>
                        </div>
                      )}
                    </div>
                  )}

                  {activeTab === "blogs" && (
                    <div className="space-y-3">
                      <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Short Excerpt (Preview Text)</label>
                      <textarea
                        required
                        value={currentItem.excerpt || ""}
                        onChange={(e) => setCurrentItem({ ...currentItem, excerpt: e.target.value })}
                        className="w-full font-bold text-slate-900 border border-slate-100 rounded-xl focus:border-secondary transition-all p-4 bg-transparent outline-none resize-none"
                        placeholder="Write a short 1-2 sentence summary for blog cards..."
                        rows={3}
                      />
                    </div>
                  )}

                  {activeTab !== "brands" && activeTab !== "stats" && (
                    <div className="space-y-3">
                      <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest flex justify-between items-center">
                        <span>Detailed Narrative</span>
                        <span className="text-[8px] opacity-60">Rich Text Editor Ready</span>
                      </label>
                      <div className="rich-editor-wrapper bg-white rounded-2xl overflow-hidden border border-slate-200 shadow-sm">
                        <ReactQuill
                          theme="snow"
                          value={currentItem.content || currentItem.desc || ""}
                          onChange={(c) => {
                            // Set both content and desc so the API retry logic can use whichever exists
                            setCurrentItem({ ...currentItem, content: c, desc: c });
                          }}
                          modules={{
                            toolbar: [
                              [{ 'header': [1, 2, 3, false] }],
                              [{ 'font': ['inter', 'arial', 'times-new-roman', 'helvetica', 'roboto'] }],
                              [{ 'size': ['10px', '12px', '13px', '14px', '16px', '18px', '20px', '24px', '32px', '48px'] }],
                              ['bold', 'italic', 'underline', 'strike'],
                              [{ 'color': [] }, { 'background': [] }],
                              [{ 'align': [] }],
                              [{ 'list': 'ordered' }, { 'list': 'bullet' }],
                              ['link', 'clean']
                            ],
                          }}
                          formats={[
                            'header','font','size',
                            'bold','italic','underline','strike',
                            'color','background','align',
                            'list','indent',
                            'link','image','video'
                          ]}
                          placeholder="Explain the service value proposition and technical scope..."
                        />
                        <div className="p-4 bg-slate-50 border-t border-slate-100 flex justify-between items-center">
                          <div className="flex items-center gap-2">
                            <div className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse" />
                            <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Live Editor Ready</span>
                          </div>
                          <div className="text-[9px] font-black text-slate-400 uppercase tracking-widest">
                            Words: {(currentItem.desc || currentItem.excerpt || "").split(/\s+/).filter(Boolean).length}
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {activeTab !== "brands" && (
                    <div className="space-y-3">
                      <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Visual Asset Identifier</label>
                      <div className="flex items-center gap-4 group">
                        <div className="flex-grow relative">
                          <input required value={currentItem.image} onChange={(e) => setCurrentItem({ ...currentItem, image: e.target.value })} className="w-full font-bold text-slate-900 border-b border-slate-100 focus:border-secondary transition-all pb-2 bg-transparent outline-none pr-10" placeholder="https://unsplash..." />
                          <Link className="absolute right-0 top-0 w-4 h-4 text-slate-200 group-hover:text-brand transition-colors" />
                        </div>
                        <label className="flex items-center justify-center w-12 h-12 bg-secondary text-white hover:bg-brand rounded-full cursor-pointer transition-all border border-secondary hover:border-brand shadow-lg shadow-secondary/10">
                          <Upload className="w-4 h-4" />
                          <input type="file" className="hidden" accept="image/*" onChange={(e) => handleFileUpload(e, 'image')} />
                        </label>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </form>

            <div className="p-8 md:p-12 border-t border-slate-50 bg-slate-50/30 flex justify-center items-center gap-6">
              <button
                type="button"
                onClick={() => setIsEditing(false)}
                className="px-8 py-3 bg-white text-slate-400 hover:text-slate-900 font-black text-[10px] uppercase tracking-[0.2em] hover:bg-slate-100 transition-all rounded-full border border-slate-200 cursor-pointer"
              >
                Cancel Protocol
              </button>
              <button
                type="button"
                disabled={uploading || isSaving}
                onClick={handleSave}
                className="px-12 py-3 bg-secondary text-white font-black text-[10px] uppercase tracking-[0.2em] hover:bg-brand transition-all rounded-full flex items-center justify-center gap-3 border border-secondary hover:border-brand cursor-pointer disabled:bg-slate-200 shadow-lg shadow-secondary/10"
              >
                {uploading ? "Uploading Asset..." : isSaving ? "Synchronizing..." : "Commit Changes"} <Save className="w-3.5 h-3.5" />
              </button>
            </div>
          </motion.div>
        </div>
      )}

      {/* Inspection Modal */}
      {isViewing && (
        <div className="fixed inset-0 z-[2100] bg-white overflow-y-auto">
          <div className="w-full flex flex-col min-h-screen">
            <div className="p-10 border-b border-slate-50 flex justify-between items-center text-left">
              <div>
                <h2 className="text-sm font-black text-slate-400 uppercase tracking-[0.4em]">Protocol Inspection</h2>
              </div>
              <button onClick={() => setIsViewing(false)} className="w-10 h-10 flex items-center justify-center text-slate-300 hover:text-slate-900 transition-all border-none bg-transparent cursor-pointer">
                <X className="w-6 h-6" />
              </button>
            </div>
            <div className="flex-grow p-8 md:p-12 space-y-12 max-w-5xl mx-auto w-full text-left">
              <div className="flex flex-col md:flex-row items-start gap-10">
                {(currentItem.image || currentItem.avatar) && (
                  <div className="w-40 h-28 rounded-2xl overflow-hidden bg-slate-50 flex-shrink-0 border border-slate-100">
                    {activeTab === "testimonials" ? (
                      <div className="w-full h-full flex items-center justify-center bg-secondary/5 text-secondary font-black text-3xl">
                        {currentItem.avatar || currentItem.name?.substring(0, 2)}
                      </div>
                    ) : (
                      <img src={currentItem.image} className="w-full h-full object-cover" />
                    )}
                  </div>
                )}
                <div className="flex-1 text-left">
                  <h3 className="text-4xl font-black text-slate-950 leading-tight uppercase tracking-tighter">
                    {currentItem.title || currentItem.name}
                  </h3>
                  {currentItem.website && (
                    <a href={currentItem.website} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-secondary text-xs font-bold mt-2 hover:underline">
                      <Globe className="w-3 h-3" /> Visit Website
                    </a>
                  )}
                  <div className="flex flex-wrap items-center gap-4 mt-4">
                    <p className="text-[10px] font-black text-secondary uppercase tracking-[0.2em] bg-secondary/5 px-3 py-1 rounded-full">
                      {currentItem.category || currentItem.role || "Operational Unit"}
                    </p>
                    {activeTab === "testimonials" && (
                      <div className="flex gap-0.5">
                        {[1, 2, 3, 4, 5].map(i => (
                          <Star key={i} className={cn("w-3 h-3", i <= (currentItem.rating || 5) ? "text-brand fill-brand" : "text-slate-100 fill-slate-100")} />
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </div>

              <div className="space-y-6">
                  <div
                  className="text-slate-700 text-xl font-medium leading-relaxed border-l-4 border-slate-100 pl-8 prose max-w-none hyphenate"
                  dangerouslySetInnerHTML={{ __html: sanitizeHtml(currentItem.content || currentItem.desc || currentItem.excerpt || "") }}
                />
              </div>

              {currentItem.video_url && (
                <div className="aspect-video bg-black rounded-2xl overflow-hidden shadow-2xl border border-slate-100">
                  <video src={currentItem.video_url} controls className="w-full h-full object-contain" />
                </div>
              )}

              <div className="flex gap-4 pt-6">
                {activeTab === "testimonials" && (!currentItem.status || currentItem.status === 'pending') ? (
                  <>
                    <button
                      onClick={() => { setStatus(currentItem, 'approved'); setIsViewing(false); }}
                      className="flex-1 py-5 bg-slate-950 text-white font-black text-[10px] uppercase tracking-widest hover:bg-brand hover:text-white transition-all rounded-full border-none cursor-pointer shadow-xl shadow-slate-950/20"
                    >
                      Authorize & Deploy
                    </button>
                    <button
                      onClick={() => { setStatus(currentItem, 'rejected'); setIsViewing(false); }}
                      className="flex-1 py-5 bg-white text-red-500 font-black text-[10px] uppercase tracking-widest hover:bg-red-50 transition-all rounded-full border border-red-100 cursor-pointer"
                    >
                      Decline Entry
                    </button>
                  </>
                ) : (
                  <button onClick={() => setIsViewing(false)} className="w-full py-5 bg-secondary text-white font-black text-[10px] uppercase tracking-[0.4em] hover:bg-brand transition-all rounded-full border border-secondary hover:border-brand cursor-pointer">
                    Dismiss Inspector
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
