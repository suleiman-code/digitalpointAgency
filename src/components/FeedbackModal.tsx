import React, { useState, useRef, useEffect } from 'react';
import { X, Upload, Video, Square, Play, Check, Send } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface FeedbackModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmitSuccess: () => void;
}

export default function FeedbackModal({ isOpen, onClose, onSubmitSuccess }: FeedbackModalProps) {
  const [formData, setFormData] = useState({ name: '', role: '', content: '' });
  const [uploading, setUploading] = useState(false);
  const [videoUrl, setVideoUrl] = useState('');
  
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
    setUploading(true);
    const formPayload = new FormData();
    formPayload.append('file', file, 'feedback-video.webm');
    try {
      const res = await fetch('/api/upload', {
        method: 'POST',
        body: formPayload,
      });
      const data = await res.json();
      if (data.url) {
        setVideoUrl(data.url);
      } else {
        alert("Upload failed.");
      }
    } catch (err) {
      console.error(err);
      alert("Error uploading video.");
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
      alert("Could not access webcam. Please check permissions.");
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
    if (!formData.name || !formData.content) {
      alert("Name and feedback content are required.");
      return;
    }

    try {
      const res = await fetch('/api/testimonials', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...formData,
          video_url: videoUrl,
          avatar: formData.name.substring(0, 2).toUpperCase(),
          approved: false // Admin needs to approve
        }),
      });

      if (res.ok) {
        setFormData({ name: '', role: '', content: '' });
        setVideoUrl('');
        onSubmitSuccess();
        onClose();
        alert("Thank you! Your feedback has been submitted for review.");
      }
    } catch (err) {
      console.error(err);
      alert("Failed to submit feedback.");
    }
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[2000] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm overflow-y-auto">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="bg-white w-full max-w-xl rounded-sm shadow-2xl overflow-hidden my-auto"
          >
            <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-slate-50">
              <h2 className="text-xl font-black text-slate-900 tracking-tighter uppercase">
                Submit Feedback
              </h2>
              <button onClick={onClose} className="text-slate-400 hover:text-slate-900 transition-all border-none bg-transparent cursor-pointer">
                <X className="w-6 h-6" />
              </button>
            </div>
            
            <form onSubmit={handleSubmit} className="p-6 space-y-6">
              <div className="space-y-4 text-left">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Your Name *</label>
                    <input 
                      required 
                      name="name"
                      value={formData.name} 
                      onChange={handleTextChange} 
                      className="w-full border border-slate-200 rounded-sm p-3 font-bold text-slate-900 focus:outline-none focus:border-brand transition-colors" 
                      placeholder="e.g. John Doe"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Role / Company</label>
                    <input 
                      name="role"
                      value={formData.role} 
                      onChange={handleTextChange} 
                      className="w-full border border-slate-200 rounded-sm p-3 font-bold text-slate-900 focus:outline-none focus:border-brand transition-colors" 
                      placeholder="e.g. CEO, TechCorp"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Feedback / Testimonial *</label>
                  <textarea 
                    required 
                    name="content"
                    rows={4} 
                    value={formData.content} 
                    onChange={handleTextChange} 
                    className="w-full border border-slate-200 rounded-sm p-3 font-bold text-slate-900 resize-none focus:outline-none focus:border-brand transition-colors" 
                    placeholder="Share your experience working with us..."
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Attach Video (Optional)</label>
                  
                  {!videoUrl && !recordingMode && (
                    <div className="flex flex-col sm:flex-row gap-3">
                      <label className="flex-1 flex items-center justify-center gap-2 p-4 border-2 border-dashed border-slate-200 hover:border-brand hover:bg-brand/5 rounded-sm cursor-pointer transition-all">
                        <Upload className="w-5 h-5 text-slate-400" />
                        <span className="text-sm font-bold text-slate-600">Upload File</span>
                        <input type="file" className="hidden" accept="video/*" onChange={handleFileUpload} disabled={uploading} />
                      </label>
                      <button 
                        type="button"
                        onClick={() => setRecordingMode(true)}
                        className="flex-1 flex items-center justify-center gap-2 p-4 border-2 border-dashed border-slate-200 hover:border-brand hover:bg-brand/5 rounded-sm cursor-pointer transition-all bg-transparent"
                      >
                        <Video className="w-5 h-5 text-slate-400" />
                        <span className="text-sm font-bold text-slate-600">Record Webcam</span>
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
                          <button type="button" onClick={handleUploadRecording} disabled={uploading} className="flex items-center gap-2 px-6 py-2 bg-brand hover:bg-brand/90 text-white font-bold text-xs uppercase tracking-widest rounded-full transition-all border-none cursor-pointer disabled:bg-slate-400">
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
                  {uploading && !recordingMode && <div className="text-[10px] font-bold text-brand uppercase animate-pulse">Uploading file...</div>}
                </div>
              </div>

              <button 
                type="submit" 
                disabled={uploading} 
                className="w-full py-4 bg-brand text-white font-black text-sm uppercase tracking-[0.2em] hover:bg-brand/90 disabled:bg-slate-400 transition-all flex items-center justify-center gap-3 border-none cursor-pointer rounded-sm shadow-xl shadow-brand/20"
              >
                <Send className="w-5 h-5" /> Submit Feedback
              </button>
            </form>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
