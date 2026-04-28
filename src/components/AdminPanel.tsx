import React, { useState, useEffect, useRef } from "react";
import { Plus, Trash2, Edit2, Layout, BookOpen, Save, X, LogOut, MessageSquare, BarChart3, CheckCircle2, Upload, Link, Briefcase, Eye, Calendar, Clock, Pin, Star } from "lucide-react";
import ReactQuill from 'react-quill-new';
import 'react-quill-new/dist/quill.snow.css';
import { motion } from "motion/react";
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
    setItems(prev => prev.map(i => i.id === item.id ? { ...i, status, approved: status === 'approved' } : i));
    
    try {
      const res = await fetch(`/api/testimonials/${item.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...item, status, approved: status === 'approved' }),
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
          font-family: 'Inter', sans-serif !important;
          font-size: 14px !important;
        }
        .ql-editor { min-height: 250px !important; }
        .ql-editor.ql-blank::before { color: #cbd5e1 !important; font-style: normal !important; }
        .custom-scrollbar::-webkit-scrollbar { width: 4px; }
        .custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
        .custom-scrollbar::-webkit-scrollbar-thumb { background: #f1f5f9; border-radius: 10px; }
      `}</style>

      {/* Mobile Header */}
      <div className="md:hidden bg-white border-b border-slate-100 p-6 flex justify-between items-center sticky top-0 z-[1100]">
        <div className="flex items-baseline gap-0.5">
          <span className="text-xl font-black tracking-tighter text-slate-900">DIGITAL</span>
          <span className="text-xl font-black tracking-tighter text-brand">POINT</span>
        </div>
        <button onClick={() => setIsSidebarOpen(!isSidebarOpen)} className="p-2 text-slate-400 hover:text-slate-900 border-none bg-transparent cursor-pointer transition-colors">
          <Layout className="w-5 h-5" />
        </button>
      </div>

      {/* Elegant Sidebar */}
      <div className={cn(
        "fixed inset-0 z-[1050] bg-white border-r border-slate-100 flex flex-col transition-transform duration-500 md:relative md:translate-x-0 md:w-72 md:inset-auto",
        isSidebarOpen ? "translate-x-0" : "-translate-x-full"
      )}>
        <div className="p-10 hidden md:block text-left">
          <div className="flex items-baseline gap-0.5 mb-1">
            <span className="text-2xl font-black tracking-tighter text-slate-900">DIGITAL</span>
            <span className="text-2xl font-black tracking-tighter text-brand">POINT</span>
          </div>
          <p className="text-[9px] text-slate-400 font-bold uppercase tracking-[0.3em] flex items-center gap-2">
            <span className="w-1.5 h-1.5 bg-brand rounded-full animate-pulse" />
            Studio Control
          </p>
        </div>

        <nav className="flex-grow px-6 space-y-1 mt-20 md:mt-0">
          {[
            { id: "services", label: "Capabilities", icon: <Layout className="w-4 h-4" /> },
            { id: "blogs", label: "Insights", icon: <BookOpen className="w-4 h-4" /> },
            { id: "testimonials", label: "Reputation", icon: <MessageSquare className="w-4 h-4" /> },
            { id: "brands", label: "Partners", icon: <Briefcase className="w-4 h-4" /> },
            { id: "stats", label: "Metrics", icon: <BarChart3 className="w-4 h-4" /> },
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => { setActiveTab(tab.id as any); setIsSidebarOpen(false); }}
              className={cn(
                "w-full flex items-center justify-between px-4 py-3.5 rounded-lg text-sm transition-all border-none cursor-pointer text-left group",
                activeTab === tab.id 
                  ? "bg-secondary/10 text-secondary font-bold" 
                  : "text-slate-400 hover:text-secondary hover:bg-secondary/5 bg-transparent font-medium"
              )}
            >
              <div className="flex items-center gap-3">
                {tab.icon}
                {tab.label}
              </div>
              <div className={cn(
                "w-1 h-1 rounded-full transition-all",
                activeTab === tab.id ? "bg-secondary scale-125 shadow-[0_0_8px_rgba(75,194,211,0.5)]" : "bg-transparent group-hover:bg-secondary/30"
              )} />
            </button>
          ))}
        </nav>

        <div className="p-6">
          <button onClick={onLogout} className="w-full flex items-center justify-center gap-2 py-4 rounded-xl text-[10px] font-black uppercase tracking-widest text-slate-400 hover:text-red-500 hover:bg-red-50 transition-all border border-transparent hover:border-red-100 bg-transparent cursor-pointer">
            <LogOut className="w-3.5 h-3.5" /> Terminate Session
          </button>
        </div>
      </div>

      {/* Content Area */}
      <div className="flex-grow p-8 md:p-16 overflow-y-auto bg-[#fcfdfe]">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-8 mb-20 text-left">
            <div>
              <h1 className="text-4xl md:text-5xl font-black text-slate-950 tracking-tighter uppercase leading-none">
                {activeTab === "blogs" ? "Insights" : activeTab === "services" ? "Capabilities" : activeTab}
              </h1>
              <div className="flex items-center gap-3 mt-4">
                <div className="h-[1px] w-8 bg-secondary" />
                <p className="text-slate-400 font-bold text-[10px] uppercase tracking-[0.2em]">
                  Managing {items.length} active entries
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

              {activeTab !== "stats" && activeTab !== "testimonials" && (
                <button
                  onClick={() => {
                    if (activeTab === "services") setCurrentItem({ title: "", desc: "", category: "", image: "" });
                    else if (activeTab === "blogs") setCurrentItem({ title: "", excerpt: "", category: "", image: "", author: "", date: "" });
                    else if (activeTab === "brands") setCurrentItem({ name: "" });
                    setIsEditing(true);
                  }}
                  className="px-8 py-4 bg-slate-950 text-white font-black text-[10px] uppercase tracking-[0.2em] hover:bg-secondary hover:text-slate-950 transition-all rounded-full shadow-2xl shadow-slate-950/10 border border-slate-900 hover:border-secondary cursor-pointer"
                >
                  Add {activeTab.slice(0, -1)}
                </button>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6">
            {items
              .filter(item => {
                if (activeTab !== "testimonials") return true;
                if (testimonialFilter === "all") return true;
                if (testimonialFilter === "pending") return !item.status || item.status === "pending";
                if (testimonialFilter === "approved") return item.status === "approved" || item.status === "rejected";
                return true;
              })
              .map((item) => (
              <div key={item.id} className="group bg-white border border-slate-100/80 p-8 rounded-2xl flex flex-col sm:flex-row items-start sm:items-center justify-between transition-all hover:shadow-xl hover:shadow-slate-200/40 hover:border-secondary/20">
                <div className="flex items-center gap-8 text-left">
                  {activeTab !== "stats" && activeTab !== "testimonials" && activeTab !== "brands" && (
                    <div className="w-24 h-16 rounded-xl overflow-hidden bg-slate-50 border border-slate-100 group-hover:scale-105 transition-transform">
                      <img src={item.image} className="w-full h-full object-cover" />
                    </div>
                  )}
                  <div>
                    <div className="flex flex-wrap items-center gap-3 mb-1">
                      <h3 className="text-lg font-black text-slate-900 uppercase tracking-tighter">{item.title || item.name || item.label}</h3>
                      {activeTab === "testimonials" && (!item.status || item.status === "pending") && (
                        <div className="w-2 h-2 bg-amber-400 rounded-full animate-pulse" title="Pending Review" />
                      )}
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">
                        {activeTab === "stats" ? `${item.value}${item.suffix}` : item.category || item.role || "Entry"}
                      </span>
                      {item.date && (
                        <>
                          <div className="w-1 h-1 bg-slate-200 rounded-full" />
                          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{item.date}</span>
                        </>
                      )}
                    </div>
                  </div>
                </div>
                
                <div className="flex items-center gap-3 mt-6 sm:mt-0 opacity-0 group-hover:opacity-100 transition-opacity">
                  {activeTab === "testimonials" && (!item.status || item.status === 'pending') && (
                    <div className="flex items-center bg-slate-50 p-1 rounded-full gap-1">
                      <button onClick={() => setStatus(item, 'approved')} className="w-10 h-10 flex items-center justify-center text-slate-400 hover:text-green-500 hover:bg-white rounded-full transition-all border-none bg-transparent cursor-pointer">
                        <CheckCircle2 className="w-4 h-4" />
                      </button>
                      <button onClick={() => setStatus(item, 'rejected')} className="w-10 h-10 flex items-center justify-center text-slate-400 hover:text-red-500 hover:bg-white rounded-full transition-all border-none bg-transparent cursor-pointer">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  )}
                  
                  <div className="flex items-center gap-1 bg-slate-50 p-1 rounded-full">
                    <button onClick={() => { setCurrentItem(item); setIsViewing(true); }} className="w-10 h-10 flex items-center justify-center text-slate-400 hover:text-secondary hover:bg-white rounded-full transition-all border-none bg-transparent cursor-pointer">
                      <Eye className="w-4 h-4" />
                    </button>
                    {activeTab !== "brands" && activeTab !== "testimonials" && (
                      <button onClick={() => { setCurrentItem(item); setIsEditing(true); }} className="w-10 h-10 flex items-center justify-center text-slate-400 hover:text-secondary hover:bg-white rounded-full transition-all border-none bg-transparent cursor-pointer">
                        <Edit2 className="w-4 h-4" />
                      </button>
                    )}
                    <button onClick={() => handleDelete(item.id)} className="w-10 h-10 flex items-center justify-center text-slate-400 hover:text-red-500 hover:bg-white rounded-full transition-all border-none bg-transparent cursor-pointer">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Minimalist Editor Drawer */}
      {isEditing && (
        <div className="fixed inset-0 z-[2000] flex justify-end bg-slate-900/10 backdrop-blur-sm p-4">
          <motion.div 
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            className="w-full max-w-4xl bg-white shadow-2xl flex flex-col h-full rounded-2xl overflow-hidden"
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
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Core Title</label>
                    <input required value={currentItem.title || currentItem.name} onChange={(e) => setCurrentItem({ ...currentItem, title: e.target.value, name: e.target.value })} className="w-full text-3xl font-black text-slate-950 border-b-2 border-slate-100 focus:border-secondary transition-all pb-4 bg-transparent outline-none placeholder:text-slate-100" placeholder="Enter headline..." />
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                    <div className="space-y-3">
                      <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Category / Taxonomy</label>
                      <input required value={currentItem.category} onChange={(e) => setCurrentItem({ ...currentItem, category: e.target.value })} className="w-full font-bold text-slate-900 border-b border-slate-100 focus:border-secondary transition-all pb-2 bg-transparent outline-none" placeholder="e.g. Growth Strategy" />
                    </div>
                    {activeTab === "blogs" && (
                      <div className="space-y-3">
                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Lead Author</label>
                        <input required value={currentItem.author} onChange={(e) => setCurrentItem({ ...currentItem, author: e.target.value })} className="w-full font-bold text-slate-900 border-b border-slate-100 focus:border-secondary transition-all pb-2 bg-transparent outline-none" placeholder="James Chen" />
                      </div>
                    )}
                  </div>

                  <div className="space-y-3">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest flex justify-between items-center">
                      <span>Detailed Narrative</span>
                      <span className="text-[8px] opacity-60">Rich Text Editor Ready</span>
                    </label>
                    <div className="rich-editor-wrapper bg-[#fcfdfe] rounded-2xl overflow-hidden border border-slate-100">
                      <ReactQuill 
                        theme="snow"
                        value={currentItem.desc || currentItem.excerpt || ""}
                        onChange={(content) => setCurrentItem({ ...currentItem, desc: content, excerpt: content })}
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

                  {activeTab !== "brands" && (
                    <div className="space-y-3">
                      <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Visual Asset Identifier</label>
                      <div className="flex items-center gap-4 group">
                        <div className="flex-grow relative">
                          <input required value={currentItem.image} onChange={(e) => setCurrentItem({ ...currentItem, image: e.target.value })} className="w-full font-bold text-slate-900 border-b border-slate-100 focus:border-secondary transition-all pb-2 bg-transparent outline-none pr-10" placeholder="https://unsplash..." />
                          <Link className="absolute right-0 top-0 w-4 h-4 text-slate-200 group-hover:text-secondary transition-colors" />
                        </div>
                        <label className="flex items-center justify-center w-12 h-12 bg-slate-50 text-slate-400 hover:text-slate-950 hover:bg-slate-100 rounded-full cursor-pointer transition-all border border-slate-100">
                          <Upload className="w-4 h-4" />
                          <input type="file" className="hidden" accept="image/*" onChange={(e) => handleFileUpload(e, 'image')} />
                        </label>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </form>

            <div className="p-8 md:p-12 border-t border-slate-50 bg-slate-50/30">
              <button type="submit" disabled={uploading} onClick={handleSave} className="w-full py-5 bg-slate-950 text-white font-black text-xs uppercase tracking-[0.4em] hover:bg-secondary hover:text-slate-950 transition-all rounded-full flex items-center justify-center gap-4 border border-slate-900 hover:border-secondary cursor-pointer disabled:bg-slate-200">
                {uploading ? "Uploading Asset..." : "Commit Changes"} <Save className="w-4 h-4" />
              </button>
            </div>
          </motion.div>
        </div>
      )}

      {/* Inspection Modal */}
      {isViewing && (
        <div className="fixed inset-0 z-[2100] flex items-center justify-center p-6 bg-slate-950/40 backdrop-blur-md">
          <div className="bg-white w-full max-w-3xl rounded-3xl shadow-2xl overflow-hidden">
            <div className="p-10 border-b border-slate-50 flex justify-between items-center text-left">
              <div>
                <h2 className="text-sm font-black text-slate-400 uppercase tracking-[0.4em]">Protocol Inspection</h2>
              </div>
              <button onClick={() => setIsViewing(false)} className="w-10 h-10 flex items-center justify-center text-slate-300 hover:text-slate-900 transition-all border-none bg-transparent cursor-pointer">
                <X className="w-6 h-6" />
              </button>
            </div>
            <div className="p-12 space-y-12 max-h-[75vh] overflow-y-auto text-left">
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
                  <div className="flex flex-wrap items-center gap-4 mt-4">
                    <p className="text-[10px] font-black text-secondary uppercase tracking-[0.2em] bg-secondary/5 px-3 py-1 rounded-full">
                      {currentItem.category || currentItem.role || "Operational Unit"}
                    </p>
                    {activeTab === "testimonials" && (
                      <div className="flex gap-0.5">
                        {[1,2,3,4,5].map(i => (
                          <Star key={i} className={cn("w-3 h-3", i <= (currentItem.rating || 5) ? "text-brand fill-brand" : "text-slate-100 fill-slate-100")} />
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </div>

              <div className="space-y-6">
                <div 
                  className="text-slate-700 text-xl font-medium leading-relaxed border-l-4 border-slate-100 pl-8 prose max-w-none"
                  dangerouslySetInnerHTML={{ __html: currentItem.content || currentItem.desc || currentItem.excerpt || "" }}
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
                      className="flex-1 py-5 bg-slate-950 text-white font-black text-[10px] uppercase tracking-widest hover:bg-secondary hover:text-slate-950 transition-all rounded-full border-none cursor-pointer shadow-xl shadow-slate-950/20"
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
                  <button onClick={() => setIsViewing(false)} className="w-full py-5 bg-slate-950 text-white font-black text-[10px] uppercase tracking-[0.4em] hover:bg-secondary hover:text-slate-950 transition-all rounded-full border-none cursor-pointer">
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
