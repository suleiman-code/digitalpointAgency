import React, { useState, useEffect, useRef } from "react";
import { Plus, Trash2, Edit2, Layout, BookOpen, Save, X, LogOut, MessageSquare, BarChart3, CheckCircle2, Upload, Link, Briefcase, Eye, Calendar, Clock, Pin, Star } from "lucide-react";
import { cn } from "../lib/utils";

export default function AdminPanel({ onLogout }: { onLogout: () => void }) {
  const [activeTab, setActiveTab] = useState<"services" | "blogs" | "testimonials" | "stats" | "brands">("services");
  const [items, setItems] = useState<any[]>([]);
  const [isEditing, setIsEditing] = useState(false);
  const [isViewing, setIsViewing] = useState(false);
  const [currentItem, setCurrentItem] = useState<any>(null);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [testimonialFilter, setTestimonialFilter] = useState<"all" | "pending" | "approved">("all");

  useEffect(() => {
    fetchItems();
  }, [activeTab]);

  const fetchItems = async () => {
    try {
      const res = await fetch(`/api/${activeTab}`);
      const data = await res.json();
      setItems(data);
    } catch (e) {
      console.error("Failed to fetch items:", e);
    }
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>, field: string) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);

    try {
      // Direct Upload to Supabase Storage (Bypasses Vercel limits)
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
    const method = currentItem.id && activeTab !== "brands" ? "PUT" : "POST";
    const url = `/api/${activeTab}${currentItem.id && activeTab !== "brands" ? `/${currentItem.id}` : ""}`;

    const res = await fetch(url, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(currentItem),
    });

    if (res.ok) {
      setIsEditing(false);
      fetchItems();
    }
  };

  const handleDelete = async (id: any) => {
    if (confirm("Are you sure?")) {
      await fetch(`/api/${activeTab}/${id}`, { method: "DELETE" });
      fetchItems();
    }
  };

  const setStatus = async (item: any, status: 'approved' | 'rejected') => {
    // Optimistic Update
    setItems(prev => prev.map(i => i.id === item.id ? { ...i, status, approved: status === 'approved' } : i));
    
    try {
      const res = await fetch(`/api/testimonials/${item.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...item, status, approved: status === 'approved' }),
      });
      if (!res.ok) fetchItems(); // Rollback/Sync on error
    } catch (e) {
      console.error(e);
      fetchItems();
    }
  };

  return (
    <div className="min-h-screen bg-sky-50 flex flex-col md:flex-row">
      {/* Mobile Header */}
      <div className="md:hidden bg-sky-600 text-white p-4 flex justify-between items-center sticky top-0 z-[1100]">
        <div className="flex items-baseline gap-0.5">
          <span className="text-lg font-black tracking-tighter text-white">DIGITAL</span>
          <span className="text-lg font-black tracking-tighter text-brand">POINT</span>
        </div>
        <button onClick={() => setIsSidebarOpen(!isSidebarOpen)} className="p-2 text-sky-200 hover:text-white border-none bg-transparent cursor-pointer">
          <Layout className="w-6 h-6" />
        </button>
      </div>

      <div className={cn(
        "fixed inset-0 z-[1050] bg-sky-800 text-white flex flex-col transition-transform duration-300 md:relative md:translate-x-0 md:w-64 md:inset-auto",
        isSidebarOpen ? "translate-x-0" : "-translate-x-full"
      )}>
        <div className="p-8 border-b border-sky-700 hidden md:block text-left">
          <div className="flex items-baseline gap-0.5">
            <span className="text-xl font-black tracking-tighter text-white leading-none">DIGITAL</span>
            <span className="text-xl font-black tracking-tighter text-brand leading-none">POINT</span>
          </div>
          <p className="text-[10px] text-sky-200 font-bold uppercase tracking-widest mt-2">Command Center</p>
        </div>

        <nav className="flex-grow p-4 space-y-2 mt-20 md:mt-0">
          {[
            { id: "services", label: "Services", icon: <Layout className="w-4 h-4" /> },
            { id: "blogs", label: "Blogs", icon: <BookOpen className="w-4 h-4" /> },
            { id: "testimonials", label: "Testimonials", icon: <MessageSquare className="w-4 h-4" /> },
            { id: "brands", label: "Collab Brands", icon: <Briefcase className="w-4 h-4" /> },
            { id: "stats", label: "Performance Stats", icon: <BarChart3 className="w-4 h-4" /> },
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => { setActiveTab(tab.id as any); setIsSidebarOpen(false); }}
              className={cn(
                "w-full flex items-center gap-3 px-4 py-3 rounded-sm font-bold text-sm transition-all border-none cursor-pointer text-left",
                activeTab === tab.id ? "bg-brand text-white" : "text-sky-200 hover:bg-sky-700 bg-transparent"
              )}
            >
              {tab.icon}
              {tab.label}
            </button>
          ))}
        </nav>

        <div className="p-4 border-t border-sky-700">
          <button onClick={onLogout} className="w-full flex items-center gap-3 px-4 py-3 rounded-sm font-bold text-sm text-sky-200 hover:bg-sky-700/50 transition-all border-none bg-transparent cursor-pointer">
            <LogOut className="w-4 h-4" /> System Logout
          </button>
        </div>
      </div>

      <div className="flex-grow p-4 sm:p-8 md:p-12 overflow-y-auto">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6 mb-8 sm:mb-12">
          <div>
            <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tighter uppercase text-left">
              {activeTab.replace(/([A-Z])/g, ' $1').trim()} Management
            </h1>
            <p className="text-slate-500 font-bold text-[10px] sm:text-sm uppercase tracking-widest mt-1 text-left">
              Currently Managing {items.length} Units
            </p>
          </div>
          
          {activeTab === "testimonials" && (
            <div className="flex bg-slate-200/50 p-1 rounded-sm gap-1 self-stretch sm:self-auto">
              {(['all', 'pending', 'approved'] as const).map(f => (
                <button
                  key={f}
                  onClick={() => setTestimonialFilter(f)}
                  className={cn(
                    "px-4 py-2 text-[10px] font-black uppercase tracking-widest rounded-sm transition-all border-none cursor-pointer",
                    testimonialFilter === f ? "bg-white text-slate-900 shadow-sm" : "text-slate-500 hover:text-slate-700 bg-transparent"
                  )}
                >
                  {f === 'approved' ? 'History' : f}
                </button>
              ))}
            </div>
          )}

          {activeTab !== "stats" && activeTab !== "testimonials" && (
            <button
              onClick={() => {
                if (activeTab === "services") setCurrentItem({ title: "", desc: "", category: "", image: "" });
                else if (activeTab === "blogs") setCurrentItem({ title: "", excerpt: "", category: "", image: "", author: "", date: "" });
                else if (activeTab === "brands") setCurrentItem({ name: "" });
                setIsEditing(true);
              }}
              className="w-full sm:w-auto flex items-center justify-center gap-2 bg-brand text-white px-6 py-3 font-bold text-xs uppercase tracking-widest hover:bg-brand/90 transition-all rounded-sm shadow-xl shadow-brand/20 border-none cursor-pointer"
            >
              <Plus className="w-4 h-4" /> Deploy New {activeTab === "brands" ? "Brand" : activeTab.slice(0, -1)}
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 gap-4">
          {items
            .filter(item => {
              if (activeTab !== "testimonials") return true;
              if (testimonialFilter === "all") return true;
              if (testimonialFilter === "pending") return !item.status || item.status === "pending";
              if (testimonialFilter === "approved") return item.status === "approved" || item.status === "rejected";
              return true;
            })
            .map((item) => (
            <div key={item.id} className="bg-white border border-slate-100 p-6 rounded-sm flex items-center justify-between group hover:border-brand/30 transition-all">
              <div className="flex items-center gap-6">
                {activeTab !== "stats" && activeTab !== "testimonials" && activeTab !== "brands" && (
                  <div className="w-20 h-14 rounded-sm overflow-hidden bg-slate-100">
                    <img src={item.image} className="w-full h-full object-cover" />
                  </div>
                )}
                <div className="text-left">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="font-black text-slate-900 uppercase tracking-tight">{item.title || item.name || item.label}</h3>
                    {item.date && (
                      <span className="text-[10px] font-bold text-slate-400 bg-slate-50 px-2 py-0.5 rounded-full border border-slate-100 flex items-center gap-1">
                        <Calendar className="w-2.5 h-2.5" />
                        {item.date}
                      </span>
                    )}
                    {activeTab === "testimonials" && (!item.status || item.status === "pending") && (
                      <span className="px-2 py-0.5 bg-amber-50 text-amber-600 text-[8px] font-black uppercase tracking-widest rounded-full border border-amber-100 flex items-center gap-1">
                        <Clock className="w-2.5 h-2.5" /> PENDING REVIEW
                      </span>
                    )}
                    {activeTab === "testimonials" && item.status === "approved" && (
                      <span className="px-2 py-0.5 bg-green-50 text-green-600 text-[8px] font-black uppercase tracking-widest rounded-full border border-green-100 flex items-center gap-1">
                        <CheckCircle2 className="w-2.5 h-2.5" /> ACCEPTED & LIVE
                      </span>
                    )}
                    {activeTab === "testimonials" && item.status === "rejected" && (
                      <span className="px-2 py-0.5 bg-red-50 text-red-600 text-[8px] font-black uppercase tracking-widest rounded-full border border-red-100 flex items-center gap-1">
                        <X className="w-2.5 h-2.5" /> REJECTED
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-slate-400 font-bold uppercase tracking-wider">
                    {activeTab === "stats" ? `${item.value}${item.suffix}` : item.category || item.role || "Brand Partner"}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                {activeTab === "testimonials" && (
                  <>
                    {(!item.status || item.status === 'pending') && (
                      <>
                        <button 
                          onClick={() => setStatus(item, 'approved')} 
                          className="p-3 text-slate-300 hover:text-green-500 hover:bg-green-50 rounded-sm transition-all border-none bg-transparent cursor-pointer" 
                          title="Accept & Go Live"
                        >
                          <CheckCircle2 className="w-4 h-4" />
                        </button>
                        <button 
                          onClick={() => setStatus(item, 'rejected')} 
                          className="p-3 text-slate-300 hover:text-red-500 hover:bg-red-50 rounded-sm transition-all border-none bg-transparent cursor-pointer" 
                          title="Reject"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </>
                    )}
                    <button onClick={() => { setCurrentItem(item); setIsViewing(true); }} className="p-3 text-slate-400 hover:text-brand hover:bg-brand/5 rounded-sm transition-all border-none bg-transparent cursor-pointer" title="Inspect Record">
                      <Eye className="w-4 h-4" />
                    </button>
                  </>
                )}
                {(activeTab === "services" || activeTab === "blogs") && (
                  <button onClick={() => { setCurrentItem(item); setIsViewing(true); }} className="p-3 text-slate-400 hover:text-brand hover:bg-brand/5 rounded-sm transition-all border-none bg-transparent cursor-pointer" title="View Full Details">
                    <Eye className="w-4 h-4" />
                  </button>
                )}
                {activeTab !== "brands" && activeTab !== "testimonials" && (
                  <button onClick={() => { setCurrentItem(item); setIsEditing(true); }} className="p-3 text-slate-400 hover:text-brand hover:bg-brand/5 rounded-sm transition-all border-none bg-transparent cursor-pointer">
                    <Edit2 className="w-4 h-4" />
                  </button>
                )}
                <button onClick={() => handleDelete(item.id)} className="p-3 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-sm transition-all border-none bg-transparent cursor-pointer" title="Permanently Delete">
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {isEditing && (
        <div className="fixed inset-0 z-[1000] flex items-center justify-center p-6 bg-slate-900/60 backdrop-blur-sm">
          <div className="bg-white w-full max-w-2xl rounded-sm shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-300">
            <div className="p-8 border-b border-slate-100 flex justify-between items-center bg-slate-50">
              <h2 className="text-xl font-black text-slate-900 tracking-tighter uppercase">
                {currentItem.id ? "Refine Protocol" : "Initiate New Protocol"}
              </h2>
              <button onClick={() => setIsEditing(false)} className="text-slate-400 hover:text-slate-900 transition-all border-none bg-transparent cursor-pointer">
                <X className="w-6 h-6" />
              </button>
            </div>
            <form onSubmit={handleSave} className="p-8 space-y-6 max-h-[70vh] overflow-y-auto">
              {activeTab === "stats" ? (
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-left">
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Stat Label</label>
                    <input required value={currentItem.label} onChange={(e) => setCurrentItem({ ...currentItem, label: e.target.value })} className="admin-input w-full border border-slate-200 rounded-sm p-3 font-bold text-slate-900" placeholder="e.g. ROAS Increase" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Numerical Value</label>
                    <input required type="number" value={currentItem.value} onChange={(e) => setCurrentItem({ ...currentItem, value: parseInt(e.target.value) })} className="admin-input w-full border border-slate-200 rounded-sm p-3 font-bold text-slate-900" placeholder="310" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Suffix (%, M+, etc.)</label>
                    <input value={currentItem.suffix} onChange={(e) => setCurrentItem({ ...currentItem, suffix: e.target.value })} className="admin-input w-full border border-slate-200 rounded-sm p-3 font-bold text-slate-900" placeholder="e.g. %" />
                  </div>
                </div>
              ) : activeTab === "brands" ? (
                <div className="text-left space-y-2">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Brand Name</label>
                  <input required value={currentItem.name} onChange={(e) => setCurrentItem({ ...currentItem, name: e.target.value })} className="admin-input w-full border border-slate-200 rounded-sm p-3 font-bold text-slate-900" placeholder="e.g. TECHNOCORE" />
                </div>
              ) : activeTab === "testimonials" ? (
                <div className="text-left space-y-6">
                  <div className="grid grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Client Name</label>
                      <input required value={currentItem.name} onChange={(e) => setCurrentItem({ ...currentItem, name: e.target.value })} className="admin-input w-full border border-slate-200 rounded-sm p-3 font-bold text-slate-900" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Role / Company</label>
                      <input required value={currentItem.role} onChange={(e) => setCurrentItem({ ...currentItem, role: e.target.value })} className="admin-input w-full border border-slate-200 rounded-sm p-3 font-bold text-slate-900" />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Testimonial Content</label>
                    <textarea required rows={4} value={currentItem.content} onChange={(e) => setCurrentItem({ ...currentItem, content: e.target.value })} className="admin-input w-full border border-slate-200 rounded-sm p-3 font-bold text-slate-900 resize-none" />
                  </div>
                  <div className="grid grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Video URL or Upload</label>
                      <div className="flex gap-2">
                        <input value={currentItem.video_url} onChange={(e) => setCurrentItem({ ...currentItem, video_url: e.target.value })} className="admin-input flex-grow border border-slate-200 rounded-sm p-3 font-bold text-slate-900" placeholder="https://... or select file" />
                        <label className="flex items-center justify-center p-3 bg-slate-100 hover:bg-slate-200 rounded-sm cursor-pointer border border-slate-200">
                          <Upload className="w-4 h-4 text-slate-500" />
                          <input type="file" className="hidden" accept="video/*" onChange={(e) => handleFileUpload(e, 'video_url')} />
                        </label>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Avatar Initials</label>
                      <input value={currentItem.avatar} onChange={(e) => setCurrentItem({ ...currentItem, avatar: e.target.value })} className="admin-input w-full border border-slate-200 rounded-sm p-3 font-bold text-slate-900" />
                    </div>
                  </div>
                </div>
              ) : activeTab === "blogs" ? (
                <div className="text-left space-y-6">
                  <div className="grid grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Blog Title</label>
                      <input required value={currentItem.title} onChange={(e) => setCurrentItem({ ...currentItem, title: e.target.value })} className="admin-input w-full border border-slate-200 rounded-sm p-3 font-bold text-slate-900" placeholder="e.g. How AI is Changing Marketing" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Category</label>
                      <input required value={currentItem.category} onChange={(e) => setCurrentItem({ ...currentItem, category: e.target.value })} className="admin-input w-full border border-slate-200 rounded-sm p-3 font-bold text-slate-900" placeholder="e.g. Strategy, Technical, Growth" />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Blog Excerpt</label>
                    <textarea required rows={4} value={currentItem.excerpt} onChange={(e) => setCurrentItem({ ...currentItem, excerpt: e.target.value })} className="admin-input w-full border border-slate-200 rounded-sm p-3 font-bold text-slate-900 resize-none" placeholder="Brief summary of the blog post..." />
                  </div>
                  <div className="grid grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Author Name</label>
                      <input required value={currentItem.author} onChange={(e) => setCurrentItem({ ...currentItem, author: e.target.value })} className="admin-input w-full border border-slate-200 rounded-sm p-3 font-bold text-slate-900" placeholder="e.g. James Chen" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Publish Date</label>
                      <input required value={currentItem.date} onChange={(e) => setCurrentItem({ ...currentItem, date: e.target.value })} className="admin-input w-full border border-slate-200 rounded-sm p-3 font-bold text-slate-900" placeholder="e.g. April 27, 2026" />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Cover Image (URL or Upload)</label>
                    <div className="flex gap-2">
                      <input required value={currentItem.image} onChange={(e) => setCurrentItem({ ...currentItem, image: e.target.value })} className="admin-input flex-grow border border-slate-200 rounded-sm p-3 font-bold text-slate-900" placeholder="https://..." />
                      <label className="flex items-center justify-center p-3 bg-slate-100 hover:bg-slate-200 rounded-sm cursor-pointer border border-slate-200">
                        <Upload className="w-4 h-4 text-slate-500" />
                        <input type="file" className="hidden" accept="image/*" onChange={(e) => handleFileUpload(e, 'image')} />
                      </label>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="text-left space-y-6">
                  <div className="grid grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Service Title</label>
                      <input required value={currentItem.title} onChange={(e) => setCurrentItem({ ...currentItem, title: e.target.value })} className="admin-input w-full border border-slate-200 rounded-sm p-3 font-bold text-slate-900" placeholder="e.g. SEO Services" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Category Type</label>
                      <input required value={currentItem.category} onChange={(e) => setCurrentItem({ ...currentItem, category: e.target.value })} className="admin-input w-full border border-slate-200 rounded-sm p-3 font-bold text-slate-900" placeholder="e.g. Organic Growth" />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Service Description</label>
                    <textarea required rows={4} value={currentItem.desc} onChange={(e) => setCurrentItem({ ...currentItem, desc: e.target.value })} className="admin-input w-full border border-slate-200 rounded-sm p-3 font-bold text-slate-900 resize-none" placeholder="Describe the service offering..." />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Visual Asset (URL or Upload)</label>
                    <div className="flex gap-2">
                      <input required value={currentItem.image} onChange={(e) => setCurrentItem({ ...currentItem, image: e.target.value })} className="admin-input flex-grow border border-slate-200 rounded-sm p-3 font-bold text-slate-900" placeholder="https://..." />
                      <label className="flex items-center justify-center p-3 bg-slate-100 hover:bg-slate-200 rounded-sm cursor-pointer border border-slate-200">
                        <Upload className="w-4 h-4 text-slate-500" />
                        <input type="file" className="hidden" accept="image/*" onChange={(e) => handleFileUpload(e, 'image')} />
                      </label>
                    </div>
                  </div>
                </div>
              )}
              {uploading && <div className="text-[10px] font-bold text-brand uppercase animate-pulse">Uploading asset to server...</div>}
              <button type="submit" disabled={uploading} className="w-full py-4 bg-slate-900 text-white font-black text-xs uppercase tracking-[0.2em] hover:bg-brand disabled:bg-slate-400 transition-all flex items-center justify-center gap-3 border-none cursor-pointer">
                <Save className="w-4 h-4" /> Commit to System
              </button>
            </form>
          </div>
        </div>
      )}
      {isViewing && (
        <div className="fixed inset-0 z-[1100] flex items-center justify-center p-6 bg-slate-900/80 backdrop-blur-md">
          <div className="bg-white w-full max-w-2xl rounded-sm shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-300">
            <div className="p-8 border-b border-slate-100 flex justify-between items-center bg-slate-50">
              <div>
                <h2 className="text-xl font-black text-slate-900 tracking-tighter uppercase">Protocol Inspection</h2>
                <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest mt-1">Reviewing Client Metadata</p>
              </div>
              <button onClick={() => setIsViewing(false)} className="text-slate-400 hover:text-slate-900 transition-all border-none bg-transparent cursor-pointer">
                <X className="w-6 h-6" />
              </button>
            </div>
            <div className="p-8 space-y-8 max-h-[75vh] overflow-y-auto">
              <div className="flex items-start gap-6">
                {(currentItem.image || currentItem.avatar || currentItem.name) && (
                  <div className={cn(
                    "rounded-sm overflow-hidden flex-shrink-0 bg-slate-100 border border-slate-200",
                    activeTab === "testimonials" ? "w-16 h-16 rounded-full" : "w-32 h-20"
                  )}>
                    {activeTab === "testimonials" ? (
                      <div className="w-full h-full flex items-center justify-center bg-brand/10 text-brand font-black text-xl">
                        {currentItem.avatar || currentItem.name?.substring(0, 2)}
                      </div>
                    ) : (
                      <img src={currentItem.image} className="w-full h-full object-cover" />
                    )}
                  </div>
                )}
                <div className="text-left flex-1">
                  <h3 className="text-2xl font-black text-slate-900 leading-tight uppercase tracking-tighter">
                    {currentItem.title || currentItem.name}
                  </h3>
                  <div className="flex flex-wrap items-center gap-3 mt-2">
                    {activeTab === "testimonials" && (
                      <div className="flex gap-0.5">
                        {[1,2,3,4,5].map(i => (
                          <Star key={i} className={cn("w-3 h-3", i <= (currentItem.rating || 5) ? "text-brand fill-brand" : "text-slate-200 fill-slate-200")} />
                        ))}
                      </div>
                    )}
                    <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest bg-slate-100 px-2 py-0.5 rounded-sm">
                      {currentItem.category || currentItem.role || "Resource Unit"}
                    </p>
                    {currentItem.author && (
                      <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest flex items-center gap-1">
                        <Plus className="w-2.5 h-2.5" /> By {currentItem.author}
                      </p>
                    )}
                  </div>
                </div>
              </div>

              <div className="space-y-4 text-left">
                <label className="text-[10px] font-black text-brand uppercase tracking-widest flex items-center gap-2">
                  <Layout className="w-3 h-3" /> Full Content Overview
                </label>
                <div className={cn(
                  "p-6 rounded-sm border border-slate-100 text-slate-700 font-medium leading-relaxed",
                  activeTab === "testimonials" ? "italic text-lg bg-slate-50" : "text-sm bg-white"
                )}>
                  {currentItem.content || currentItem.desc || currentItem.excerpt}
                </div>
              </div>

              {currentItem.video_url && (
                <div className="space-y-3 text-left">
                  <label className="text-[10px] font-black text-brand uppercase tracking-widest flex items-center gap-2">
                    <CheckCircle2 className="w-3 h-3" /> Attached Media Protocol
                  </label>
                  <div className="aspect-video bg-black rounded-sm overflow-hidden shadow-2xl border border-slate-200">
                    <video src={currentItem.video_url} controls className="w-full h-full object-contain" />
                  </div>
                </div>
              )}

              <div className="flex gap-4 pt-4 border-t border-slate-100">
                {activeTab === "testimonials" ? (
                  (!currentItem.status || currentItem.status === 'pending') ? (
                    <>
                      <button 
                        onClick={() => { setStatus(currentItem, 'approved'); setIsViewing(false); }}
                        className="flex-grow py-4 bg-green-600 text-white font-black text-xs uppercase tracking-widest hover:bg-green-700 transition-all rounded-sm flex items-center justify-center gap-2 border-none cursor-pointer shadow-xl shadow-green-600/20"
                      >
                        <CheckCircle2 className="w-4 h-4" /> Approve & Go Live
                      </button>
                      <button 
                        onClick={() => { setStatus(currentItem, 'rejected'); setIsViewing(false); }}
                        className="flex-grow py-4 bg-red-600 text-white font-black text-xs uppercase tracking-widest hover:bg-red-700 transition-all rounded-sm flex items-center justify-center gap-2 border-none cursor-pointer shadow-xl shadow-red-600/20"
                      >
                        <X className="w-4 h-4" /> Reject
                      </button>
                    </>
                  ) : (
                    <button onClick={() => setIsViewing(false)} className="flex-grow py-4 bg-slate-900 text-white font-black text-xs uppercase tracking-widest hover:bg-slate-800 transition-all rounded-sm border-none cursor-pointer">
                      Close Review
                    </button>
                  )
                ) : (
                  <button onClick={() => setIsViewing(false)} className="flex-grow py-4 bg-slate-900 text-white font-black text-xs uppercase tracking-widest hover:bg-slate-800 transition-all rounded-sm border-none cursor-pointer">
                    Dismiss View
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
