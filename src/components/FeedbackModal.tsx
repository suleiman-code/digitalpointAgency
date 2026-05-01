import React, { useState } from 'react';
import { X, Check, Send, Star, Globe } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../lib/utils';

interface FeedbackModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmitSuccess: () => void;
}

const ALLOWED_FIELDS = {
  testimonials: ['name', 'position', 'company_site', 'feedback', 'approved', 'avatar', 'is_pinned'],
  blogs: ['title', 'excerpt', 'content', 'image', 'category', 'author', 'status'],
  services: ['title', 'description', 'icon', 'category', 'status']
};

const INITIAL_FORM = { name: '', position: '', feedback: '', company_site: '' };

export default function FeedbackModal({ isOpen, onClose, onSubmitSuccess }: FeedbackModalProps) {
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [rating, setRating] = useState(5);
  const [hoveredRating, setHoveredRating] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const reset = () => {
    setFormData(INITIAL_FORM);
    setRating(5);
    setHoveredRating(0);
    setIsSubmitted(false);
  };

  const handleClose = () => {
    reset();
    onClose();
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.position || !formData.feedback) return;

    setIsSubmitting(true);
    try {
      const res = await fetch('/api/testimonials', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: formData.name,
          position: formData.position,
          feedback: formData.feedback,
          company_site: formData.company_site || null,
          rating: rating,
          avatar: formData.name.substring(0, 2).toUpperCase(),
          approved: false
        }),
      });

      if (res.ok) {
        setIsSubmitted(true);
        setTimeout(() => {
          reset();
          onSubmitSuccess();
          onClose();
        }, 3000);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[2000] bg-white overflow-y-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            className="min-h-screen w-full flex flex-col"
          >
            {/* Header */}
            <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-white/80 backdrop-blur-md sticky top-0 z-20">
              <div className="flex items-center gap-3">
                <div className="w-1.5 h-7 bg-secondary rounded-full" />
                <div>
                  <h2 className="text-xl font-black text-slate-900 tracking-tighter uppercase leading-none">
                    Client <span className="text-secondary">Review.</span>
                  </h2>
                  <p className="text-[9px] font-medium text-slate-400 uppercase tracking-widest mt-0.5">Share Your Experience</p>
                </div>
              </div>
              <button onClick={handleClose} className="p-2 hover:bg-slate-100 rounded-full transition-all border-none bg-transparent cursor-pointer">
                <X className="w-5 h-5 text-slate-400" />
              </button>
            </div>

            <div className="relative flex-1">
              <AnimatePresence mode="wait">
                {!isSubmitted ? (
                  <motion.form
                    key="form"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    onSubmit={handleSubmit}
                    className="p-6 md:p-10 max-w-2xl mx-auto space-y-5"
                  >
                    {/* Name + Rating */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Name</label>
                        <input
                          type="text"
                          required
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          className="w-full bg-slate-50 border-2 border-slate-100 rounded-lg px-4 py-3 text-slate-900 font-bold focus:border-secondary outline-none transition-all"
                          placeholder="YOUR FULL NAME"
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-[9px] font-medium text-slate-500 uppercase tracking-widest">
                          Experience Rating <span className="text-red-400 font-black">*</span>
                        </label>
                        <div className="flex items-center gap-2 h-[46px] bg-slate-50 rounded-xl px-3 border border-slate-200">
                          {[1, 2, 3, 4, 5].map((star) => (
                            <button
                              key={star}
                              type="button"
                              onMouseEnter={() => setHoveredRating(star)}
                              onMouseLeave={() => setHoveredRating(0)}
                              onClick={() => setRating(star)}
                              className="bg-transparent border-none p-0 cursor-pointer transition-transform hover:scale-125 focus:outline-none"
                            >
                              <Star
                                className={cn(
                                  "w-5 h-5 transition-colors",
                                  (hoveredRating || rating) >= star
                                    ? "text-brand fill-brand"
                                    : "text-slate-200 fill-transparent"
                                )}
                              />
                            </button>
                          ))}
                          <div className="ml-auto w-8 h-8 rounded-full bg-white border border-slate-100 flex items-center justify-center text-xs font-bold text-brand">
                            {rating}
                          </div>
                        </div>
                      </div>
                    </div>

                    <div>
                      <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Position</label>
                      <input
                        type="text"
                        required
                        value={formData.position}
                        onChange={(e) => setFormData({ ...formData, position: e.target.value })}
                        className="w-full bg-slate-50 border-2 border-slate-100 rounded-lg px-4 py-3 text-slate-900 font-bold focus:border-secondary outline-none transition-all"
                        placeholder="YOUR JOB TITLE"
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Company Site (Optional)</label>
                      <input
                        type="url"
                        value={formData.company_site}
                        onChange={(e) => setFormData({ ...formData, company_site: e.target.value })}
                        className="w-full bg-slate-50 border-2 border-slate-100 rounded-lg px-4 py-3 text-slate-900 font-bold focus:border-secondary outline-none transition-all"
                        placeholder="HTTPS://COMPANY.COM"
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Your Feedback</label>
                      <textarea
                        required
                        value={formData.feedback}
                        onChange={(e) => setFormData({ ...formData, feedback: e.target.value })}
                        className="w-full bg-slate-50 border-2 border-slate-100 rounded-lg px-4 py-3 text-slate-900 font-bold focus:border-secondary outline-none transition-all min-h-[120px] resize-none"
                        placeholder="SHARE YOUR EXPERIENCE..."
                      />
                    </div>

                    <p className="text-[10px] text-slate-400">
                      Fields marked <span className="text-red-400">*</span> are required. Your review will be reviewed before publishing.
                    </p>

                    {/* Actions */}
                    <div className="flex flex-col sm:flex-row gap-3 pt-2 justify-center">
                      <button
                        type="button"
                        onClick={handleClose}
                        className="px-6 py-2.5 bg-slate-100 text-slate-500 font-semibold text-xs uppercase tracking-widest hover:bg-slate-200 transition-all border-none cursor-pointer rounded-full"
                      >
                        Cancel
                      </button>
                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="px-8 py-2.5 bg-secondary text-white font-semibold text-xs uppercase tracking-widest hover:bg-brand disabled:bg-slate-400 transition-all flex items-center justify-center gap-2 border-none cursor-pointer rounded-full shadow-lg shadow-secondary/20"
                      >
                        <Send className="w-3.5 h-3.5" /> {isSubmitting ? 'Sending...' : 'Submit Review'}
                      </button>
                    </div>
                  </motion.form>
                ) : (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="p-12 flex flex-col items-center justify-center text-center space-y-6"
                  >
                    <div className="w-20 h-20 bg-secondary/10 rounded-full flex items-center justify-center">
                      <Check className="w-10 h-10 text-secondary animate-bounce" />
                    </div>
                    <div className="space-y-2">
                      <h3 className="text-2xl font-black text-slate-900 uppercase tracking-tighter">Thank You!</h3>
                      <p className="text-slate-500 text-sm font-medium">Your review has been submitted. Our team will review and feature it soon.</p>
                    </div>
                    <div className="text-[10px] font-semibold text-slate-400 uppercase tracking-[0.2em] animate-pulse">
                      Closing in 3 seconds...
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
