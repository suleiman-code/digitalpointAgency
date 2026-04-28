import React, { useState, useRef, useEffect } from 'react';
import { X, Upload, Video, Square, Play, Check, Send, Star } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../lib/utils';

interface FeedbackModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmitSuccess: () => void;
}

export default function FeedbackModal({ isOpen, onClose, onSubmitSuccess }: FeedbackModalProps) {
  const [formData, setFormData] = useState({ name: '', role: '', content: '' });
  const [rating, setRating] = useState(5);
  const [hoveredRating, setHoveredRating] = useState(0);
  const [uploading, setUploading] = useState(false);
  const [videoUrl, setVideoUrl] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);
  
  // Webcam recording state
  const [isRecording, setIsRecording] = useState(false);
  const [recordedChunks, setRecordedChunks] = useState<Blob[]>([]);
  const [recordingMode, setRecordingMode] = useState<boolean>(false);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const videoPreviewRef = useRef<HTMLVideoElement | null>(null);
  const streamRef = useRef<MediaStream | null>(null);

  useEffect(() => {
    return () => {
      // Cleanup stream on unmount
      if (streamRef.current) {
        streamRef.current.getTracks().forEach(track => track.stop());
      }
    };
  }, []);

  const handleTextChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const uploadFileToServer = async (file: File | Blob) => {
    // 30MB Limit Check
    const MAX_SIZE = 30 * 1024 * 1024; // 30MB
    if (file.size > MAX_SIZE) {
      alert("Video is too large. Please limit to 30MB for optimal delivery.");
      setRecordingMode(false);
      setRecordedChunks([]);
      return;
    }

    setUploading(true);
    try {
      const { supabase } = await import('../lib/supabase');
      const fileExt = file instanceof File ? file.name.split('.').pop() : 'webm';
      const fileName = `${Math.random()}-${Date.now()}.${fileExt}`;
      const filePath = `feedback/${fileName}`;

      const { data, error: storageError } = await supabase.storage
        .from('assets')
        .upload(filePath, file);

      if (storageError) {
        console.error("Supabase Storage Error:", storageError);
        alert(`Storage Error: ${storageError.message || "Bucket policies might be missing."}`);
        throw storageError;
      }

      const { data: { publicUrl } } = supabase.storage
        .from('assets')
        .getPublicUrl(filePath);

      setVideoUrl(publicUrl);
    } catch (err: any) {
      console.error("Upload failed:", err);
    } finally {
      setUploading(false);
      setRecordingMode(false);
    }
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    await uploadFileToServer(file);
  };

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: true });
      streamRef.current = stream;
      if (videoPreviewRef.current) {
        videoPreviewRef.current.srcObject = stream;
        videoPreviewRef.current.play();
      }
      const mediaRecorder = new MediaRecorder(stream);
      mediaRecorderRef.current = mediaRecorder;
      
      mediaRecorder.ondataavailable = (event) => {
        if (event.data.size > 0) {
          setRecordedChunks((prev) => [...prev, event.data]);
        }
      };
      
      setRecordedChunks([]);
      mediaRecorder.start();
      setIsRecording(true);
    } catch (err) {
      console.error("Error accessing webcam", err);
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current) {
      mediaRecorderRef.current.stop();
    }
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(track => track.stop());
      streamRef.current = null;
    }
    setIsRecording(false);
  };

  const handleUploadRecording = async () => {
    if (recordedChunks.length === 0) return;
    const blob = new Blob(recordedChunks, { type: 'video/webm' });
    await uploadFileToServer(blob);
    setRecordedChunks([]);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.content) return;

    try {
      const res = await fetch('/api/testimonials', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...formData,
          rating,
          video_url: videoUrl,
          avatar: formData.name.substring(0, 2).toUpperCase(),
          approved: false,
          date: new Date().toLocaleDateString('en-US', { 
            month: 'long', 
            day: 'numeric', 
            year: 'numeric' 
          })
        }),
      });

      if (res.ok) {
        setIsSubmitted(true);
        setTimeout(() => {
          setFormData({ name: '', role: '', content: '' });
          setRating(5);
          setVideoUrl('');
          setRecordingMode(false);
          setRecordedChunks([]);
          setIsSubmitted(false);
          onSubmitSuccess();
          onClose();
        }, 3000);
      }
    } catch (err) {
      console.error(err);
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
            <div className="p-8 border-b border-slate-100 flex justify-between items-center bg-white/80 backdrop-blur-md sticky top-0 z-20">
              <div className="flex items-center gap-3">
                <div className="w-1.5 h-8 bg-secondary rounded-full" />
                <div>
                  <h2 className="text-2xl font-black text-slate-900 tracking-tighter uppercase leading-none">
                    Client <span className="text-secondary">Review.</span>
                  </h2>
                  <p className="text-[9px] font-bold text-slate-400 uppercase tracking-widest mt-1">Operational Feedback Loop</p>
                </div>
              </div>
              <button onClick={onClose} className="p-2 hover:bg-slate-100 rounded-full transition-all border-none bg-transparent cursor-pointer">
                <X className="w-5 h-5 text-slate-400" />
              </button>
            </div>
            
            <div className="relative">
              <AnimatePresence mode="wait">
                {!isSubmitted ? (
                  <motion.form
                    key="form"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    onSubmit={handleSubmit}
                    className="p-6 space-y-6"
                  >
                    <div className="p-8 space-y-8">
                      <div className="space-y-6">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                          <div className="space-y-2.5">
                            <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest flex items-center gap-2">
                              Full Name
                            </label>
                            <input 
                              required 
                              name="name"
                              value={formData.name} 
                              onChange={handleTextChange} 
                              className="w-full bg-slate-50 border border-slate-200 rounded-xl p-4 font-bold text-slate-900 focus:outline-none focus:border-secondary focus:bg-white transition-all placeholder:text-slate-300" 
                              placeholder="John Doe"
                            />
                          </div>
                          <div className="space-y-2.5">
                            <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest">
                              Experience Rating
                            </label>
                            <div className="flex items-center gap-3 h-[58px] bg-slate-50 rounded-xl px-4 border border-slate-200">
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
                              <div className="ml-auto w-10 h-10 rounded-full bg-white border border-slate-100 flex items-center justify-center text-xs font-black text-brand">
                                {rating}
                              </div>
                            </div>
                          </div>
                        </div>

                        <div className="space-y-2.5">
                          <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest">
                            Your Role / Company
                          </label>
                          <input 
                            name="role"
                            value={formData.role} 
                            onChange={handleTextChange} 
                            className="w-full bg-slate-50 border border-slate-200 rounded-xl p-4 font-bold text-slate-900 focus:outline-none focus:border-secondary focus:bg-white transition-all placeholder:text-slate-300" 
                            placeholder="e.g. Founder at TechFlow"
                          />
                        </div>
        
                        <div className="space-y-2.5">
                          <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest">
                            The Protocol Narrative
                          </label>
                          <textarea 
                            required 
                            name="content"
                            rows={4} 
                            value={formData.content} 
                            onChange={handleTextChange} 
                            className="w-full bg-slate-50 border border-slate-200 rounded-xl p-4 font-bold text-slate-900 resize-none focus:outline-none focus:border-secondary focus:bg-white transition-all placeholder:text-slate-300" 
                            placeholder="Briefly describe the results and experience..."
                          />
                        </div>
      
                        <div className="space-y-2.5">
                          <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest">
                            Video Validation (Optional)
                          </label>
                          
                          {!videoUrl && !recordingMode && (
                            <div className="flex flex-col sm:flex-row gap-4">
                              <label className="flex-1 flex flex-col items-center justify-center gap-3 p-6 border-2 border-dashed border-slate-200 hover:border-secondary hover:bg-secondary/5 rounded-xl cursor-pointer transition-all group/upload bg-slate-50/50">
                                <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center shadow-sm group-hover/upload:scale-110 transition-transform">
                                  <Upload className="w-5 h-5 text-secondary" />
                                </div>
                                <span className="text-xs font-black text-slate-600 uppercase tracking-widest">Upload Protocol</span>
                                <input type="file" className="hidden" accept="video/*" onChange={handleFileUpload} disabled={uploading} />
                              </label>
                              <button 
                                type="button"
                                onClick={() => setRecordingMode(true)}
                                className="flex-1 flex flex-col items-center justify-center gap-3 p-6 border-2 border-dashed border-slate-200 hover:border-secondary hover:bg-secondary/5 rounded-xl cursor-pointer transition-all bg-slate-50/50 group/record"
                              >
                                <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center shadow-sm group-hover/record:scale-110 transition-transform">
                                  <Video className="w-5 h-5 text-secondary" />
                                </div>
                                <span className="text-xs font-black text-slate-600 uppercase tracking-widest">Capture Logic</span>
                              </button>
                            </div>
                          )}
      
                        {recordingMode && !videoUrl && (
                          <div className="border border-slate-200 rounded-sm p-4 bg-slate-50 space-y-4">
                            <div className="aspect-video bg-black rounded-sm overflow-hidden relative">
                              <video ref={videoPreviewRef} muted className="w-full h-full object-cover" />
                              {isRecording && (
                                <div className="absolute top-4 right-4 flex items-center gap-2 bg-red-500/20 backdrop-blur-md px-3 py-1 rounded-full border border-red-500/50">
                                  <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
                                  <span className="text-xs font-bold text-red-500 uppercase tracking-widest">Recording</span>
                                </div>
                              )}
                            </div>
                            <div className="flex justify-center gap-4">
                              {!isRecording && recordedChunks.length === 0 && (
                                <button type="button" onClick={startRecording} className="flex items-center gap-2 px-6 py-2 bg-red-500 hover:bg-red-600 text-white font-bold text-xs uppercase tracking-widest rounded-full transition-all border-none cursor-pointer">
                                  <Video className="w-4 h-4" /> Start Recording
                                </button>
                              )}
                              {isRecording && (
                                <button type="button" onClick={stopRecording} className="flex items-center gap-2 px-6 py-2 bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs uppercase tracking-widest rounded-full transition-all border-none cursor-pointer">
                                  <Square className="w-4 h-4" /> Stop
                                </button>
                              )}
                              {!isRecording && recordedChunks.length > 0 && (
                                <button type="button" onClick={handleUploadRecording} disabled={uploading} className="flex items-center gap-2 px-6 py-2 bg-secondary hover:bg-brand text-white font-bold text-xs uppercase tracking-widest rounded-full transition-all border-none cursor-pointer disabled:bg-slate-400">
                                  <Upload className="w-4 h-4" /> {uploading ? 'Uploading...' : 'Use This Recording'}
                                </button>
                              )}
                              <button type="button" onClick={() => { stopRecording(); setRecordingMode(false); setRecordedChunks([]); }} className="px-6 py-2 text-slate-500 hover:text-slate-900 font-bold text-xs uppercase tracking-widest border-none bg-transparent cursor-pointer">
                                Cancel
                              </button>
                            </div>
                          </div>
                        )}
      
                        {videoUrl && (
                          <div className="flex items-center justify-between p-4 bg-green-50 border border-green-200 rounded-sm">
                            <div className="flex items-center gap-3 text-green-700">
                              <Check className="w-5 h-5" />
                              <span className="font-bold text-sm">Video attached successfully</span>
                            </div>
                            <button type="button" onClick={() => setVideoUrl('')} className="text-xs font-bold uppercase tracking-widest text-red-500 hover:text-red-600 border-none bg-transparent cursor-pointer">
                              Remove
                            </button>
                          </div>
                        )}
                        {uploading && !recordingMode && <div className="text-[10px] font-bold text-secondary uppercase animate-pulse">Uploading file...</div>}
                        </div>
                      </div>
                    </div>
      
                    <div className="flex flex-col sm:flex-row gap-3 pt-4 justify-center">
                      <button 
                        type="button"
                        onClick={onClose}
                        className="px-6 py-2 bg-slate-100 text-slate-500 font-black text-[9px] uppercase tracking-[0.2em] hover:bg-slate-200 transition-all border-none cursor-pointer rounded-full"
                      >
                        Discard
                      </button>
                      <button 
                        type="submit" 
                        disabled={uploading} 
                        className="px-8 py-2 bg-secondary text-white font-black text-[9px] uppercase tracking-[0.2em] hover:bg-brand disabled:bg-slate-400 transition-all flex items-center justify-center gap-2 border-none cursor-pointer rounded-full shadow-lg shadow-secondary/20"
                      >
                        <Send className="w-3.5 h-3.5" /> Submit Feedback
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
                      <h3 className="text-2xl font-black text-slate-900 uppercase tracking-tighter">Feedback Received!</h3>
                      <p className="text-slate-500 font-medium">Thank you for sharing your experience. Our team will review and feature it soon.</p>
                    </div>
                    <div className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] animate-pulse">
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
