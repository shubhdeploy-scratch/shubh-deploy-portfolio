'use client';

import { useView } from '@/context/ViewContext';
import { Send, Mail, MapPin, Code2, CheckCircle2, Loader2 } from 'lucide-react';
import { useState } from 'react';
// 1. Import Firebase Functions
import { db } from '@/lib/firebase';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';

export default function Contact() {
  const { mode } = useView();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSent, setIsSent] = useState(false);
  const [error, setError] = useState<string | null>(null); // To handle errors
  const [focusedField, setFocusedField] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError(null);

    try {
      // 2. Send Data to Firestore
      await addDoc(collection(db, "contacts"), {
        ...formData,
        createdAt: serverTimestamp(), // Adds a timestamp automatically
        status: 'new' // Useful for your admin panel later
      });

      // 3. Success State
      setIsSent(true);
      setFormData({ name: '', email: '', message: '' });
      
    } catch (err) {
      console.error("Error submitting form: ", err);
      setError("Failed to send message. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-24 relative overflow-hidden transition-colors duration-500">
      
      {/* Background Decorators */}
      <div className="absolute inset-0 -z-10 overflow-hidden pointer-events-none">
        {mode === 'business' ? (
           <>
             <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-200/20 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2"></div>
             <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-purple-200/20 rounded-full blur-[100px] translate-y-1/2 -translate-x-1/2"></div>
           </>
        ) : (
           <div className="absolute bottom-0 right-0 w-[800px] h-[600px] bg-green-500/5 rounded-full blur-[120px]"></div>
        )}
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          
          {/* LEFT COLUMN: Context & Info */}
          <div className="space-y-12">
            <div>
              <div className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-bold mb-6 tracking-wide uppercase ${
                mode === 'business' ? 'bg-blue-100 text-blue-700' : 'bg-gray-800 text-green-400 border border-gray-700'
              }`}>
                {mode === 'business' ? '📬 Get in Touch' : 'sudo open_connection'}
              </div>
              <h2 className={`text-4xl md:text-5xl font-extrabold mb-6 ${mode === 'business' ? 'text-slate-900' : 'text-white'}`}>
                {mode === 'business' ? (
                  <>Ready to <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">Scale?</span></>
                ) : (
                  <span className="font-mono">
                    <span className="text-purple-400">const</span> <span className="text-blue-400">partnership</span> <span className="text-white">=</span> <span className="text-yellow-300">true</span>;
                  </span>
                )}
              </h2>
              <p className={`text-lg leading-relaxed ${mode === 'business' ? 'text-slate-600' : 'text-gray-400 font-mono'}`}>
                {mode === 'business' 
                  ? "Whether you have a groundbreaking idea or need to modernize your existing platform, we are ready to build."
                  : "// Initializing handshake protocol. Awaiting payload for project scope definition and architectural analysis."
                }
              </p>
            </div>

            {/* Contact Cards */}
            <div className="grid gap-6">
              <div className={`group flex items-center gap-6 p-6 rounded-2xl transition-all duration-300 hover:-translate-y-1 ${
                mode === 'business' 
                  ? 'bg-white/60 backdrop-blur-md border border-white/60 shadow-lg hover:shadow-blue-500/10' 
                  : 'bg-gray-900/50 border border-gray-800 hover:border-green-500/50'
              }`}>
                <div className={`flex-shrink-0 w-12 h-12 rounded-xl flex items-center justify-center transition-colors ${
                  mode === 'business' ? 'bg-blue-50 text-blue-600 group-hover:bg-blue-600 group-hover:text-white' : 'bg-gray-800 text-green-400'
                }`}>
                  <Mail className="w-6 h-6" />
                </div>
                <div>
                  <p className={`text-sm font-bold mb-1 ${mode === 'business' ? 'text-slate-400 uppercase tracking-wider' : 'text-gray-500 font-mono'}`}>
                    {mode === 'business' ? 'Email Us' : 'contact.email'}
                  </p>
                  <p className={`text-lg font-medium ${mode === 'business' ? 'text-slate-900' : 'text-gray-200 font-mono'}`}>
                    hello@shubhdeploy.com
                  </p>
                </div>
              </div>

              <div className={`group flex items-center gap-6 p-6 rounded-2xl transition-all duration-300 hover:-translate-y-1 ${
                mode === 'business' 
                  ? 'bg-white/60 backdrop-blur-md border border-white/60 shadow-lg hover:shadow-purple-500/10' 
                  : 'bg-gray-900/50 border border-gray-800 hover:border-blue-500/50'
              }`}>
                <div className={`flex-shrink-0 w-12 h-12 rounded-xl flex items-center justify-center transition-colors ${
                  mode === 'business' ? 'bg-purple-50 text-purple-600 group-hover:bg-purple-600 group-hover:text-white' : 'bg-gray-800 text-blue-400'
                }`}>
                  <MapPin className="w-6 h-6" />
                </div>
                <div>
                  <p className={`text-sm font-bold mb-1 ${mode === 'business' ? 'text-slate-400 uppercase tracking-wider' : 'text-gray-500 font-mono'}`}>
                    {mode === 'business' ? 'HQ Location' : 'contact.location'}
                  </p>
                  <p className={`text-lg font-medium ${mode === 'business' ? 'text-slate-900' : 'text-gray-200 font-mono'}`}>
                    Agra, Uttar Pradesh, India
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: The Form */}
          <div className={`relative p-8 md:p-10 rounded-3xl transition-all duration-500 ${
            mode === 'business' 
              ? 'bg-white/40 backdrop-blur-xl border border-white/60 shadow-[0_20px_50px_rgba(0,0,0,0.05)]' 
              : 'bg-[#0D1117] border border-gray-800 shadow-2xl shadow-green-900/10 font-mono'
          }`}>
            
            {mode === 'developer' && (
              <div className="flex gap-2 mb-8 border-b border-gray-800 pb-4">
                <div className="w-3 h-3 rounded-full bg-[#FF5F56]"></div>
                <div className="w-3 h-3 rounded-full bg-[#FFBD2E]"></div>
                <div className="w-3 h-3 rounded-full bg-[#27C93F]"></div>
                <div className="ml-auto text-xs text-gray-500 flex items-center gap-1">
                  <Code2 className="w-3 h-3" /> contact_form.tsx
                </div>
              </div>
            )}

            {isSent ? (
              <div className="text-center py-12 animate-fade-in-up">
                <div className={`inline-flex items-center justify-center w-20 h-20 rounded-full mb-6 ${
                  mode === 'business' ? 'bg-green-100 text-green-600' : 'bg-green-900/20 text-green-400'
                }`}>
                  <CheckCircle2 className="w-10 h-10" />
                </div>
                <h3 className={`text-2xl font-bold mb-2 ${mode === 'business' ? 'text-slate-900' : 'text-white'}`}>
                  Message Sent!
                </h3>
                <p className={`mb-8 ${mode === 'business' ? 'text-slate-600' : 'text-gray-400'}`}>
                  We'll analyze your request and get back to you shortly.
                </p>
                <button 
                  onClick={() => setIsSent(false)}
                  className={`px-6 py-2 rounded-full font-bold text-sm transition-colors ${
                    mode === 'business' ? 'bg-slate-100 text-slate-700 hover:bg-slate-200' : 'bg-gray-800 text-gray-300 hover:text-white'
                  }`}
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                
                {/* NAME FIELD */}
                <div className="relative group">
                  {mode === 'developer' && <span className="text-purple-400 text-sm absolute top-4 left-0">const</span>}
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    onFocus={() => setFocusedField('name')}
                    onBlur={() => setFocusedField(null)}
                    placeholder={mode === 'business' ? "Your Name" : ""}
                    className={`w-full bg-transparent outline-none transition-all duration-300 ${
                      mode === 'business'
                        ? `pt-4 pb-2 border-b-2 ${focusedField === 'name' ? 'border-blue-600' : 'border-gray-200'} text-slate-900 placeholder-slate-400`
                        : 'pl-12 py-3 text-green-400 font-mono border-b border-gray-800 focus:border-green-500'
                    }`}
                  />
                  {mode === 'developer' && !formData.name && (
                    <span className="absolute left-12 top-3 text-gray-600 pointer-events-none">name = "String"</span>
                  )}
                  {mode === 'developer' && formData.name && (
                    <span className="absolute right-0 top-3 text-gray-600 pointer-events-none">;</span>
                  )}
                </div>

                {/* EMAIL FIELD */}
                <div className="relative group">
                  {mode === 'developer' && <span className="text-purple-400 text-sm absolute top-4 left-0">const</span>}
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                    onFocus={() => setFocusedField('email')}
                    onBlur={() => setFocusedField(null)}
                    placeholder={mode === 'business' ? "Email Address" : ""}
                    className={`w-full bg-transparent outline-none transition-all duration-300 ${
                      mode === 'business'
                        ? `pt-4 pb-2 border-b-2 ${focusedField === 'email' ? 'border-blue-600' : 'border-gray-200'} text-slate-900 placeholder-slate-400`
                        : 'pl-12 py-3 text-green-400 font-mono border-b border-gray-800 focus:border-green-500'
                    }`}
                  />
                  {mode === 'developer' && !formData.email && (
                    <span className="absolute left-12 top-3 text-gray-600 pointer-events-none">email = "String"</span>
                  )}
                  {mode === 'developer' && formData.email && (
                    <span className="absolute right-0 top-3 text-gray-600 pointer-events-none">;</span>
                  )}
                </div>

                {/* MESSAGE FIELD */}
                <div className="relative group">
                   {mode === 'developer' && <span className="text-purple-400 text-sm absolute top-4 left-0">const</span>}
                  <textarea
                    rows={4}
                    required
                    value={formData.message}
                    onChange={(e) => setFormData({...formData, message: e.target.value})}
                    onFocus={() => setFocusedField('message')}
                    onBlur={() => setFocusedField(null)}
                    placeholder={mode === 'business' ? "Tell us about your project..." : ""}
                    className={`w-full bg-transparent outline-none transition-all duration-300 resize-none ${
                      mode === 'business'
                        ? `pt-4 pb-2 border-b-2 ${focusedField === 'message' ? 'border-blue-600' : 'border-gray-200'} text-slate-900 placeholder-slate-400`
                        : 'pl-16 py-3 text-green-400 font-mono border-b border-gray-800 focus:border-green-500 leading-relaxed'
                    }`}
                  />
                   {mode === 'developer' && !formData.message && (
                    <span className="absolute left-12 top-3 text-gray-600 pointer-events-none">message = `String`</span>
                  )}
                  {mode === 'developer' && (
                     <span className="text-yellow-300 absolute left-12 top-3 pointer-events-none">{formData.message ? '`' : ''}</span>
                  )}
                </div>

                {/* Error Message */}
                {error && (
                  <p className="text-red-500 text-sm text-center">{error}</p>
                )}

                {/* SUBMIT BUTTON */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className={`w-full group relative py-4 rounded-xl font-bold text-white overflow-hidden transition-all duration-300 transform hover:-translate-y-1 ${
                    mode === 'business'
                      ? 'bg-gradient-to-r from-blue-600 to-purple-600 shadow-lg shadow-blue-500/30'
                      : 'bg-green-600 hover:bg-green-700 font-mono shadow-lg shadow-green-500/20'
                  }`}
                >
                  <div className="relative z-10 flex items-center justify-center gap-2">
                    {isSubmitting ? (
                      <>
                        <Loader2 className="w-5 h-5 animate-spin" />
                        <span>Sending...</span>
                      </>
                    ) : (
                      <>
                        <span>{mode === 'business' ? 'Send Message' : 'await sendMessage()'}</span>
                        <Send className={`w-4 h-4 transition-transform duration-300 ${isSubmitting ? 'translate-x-10' : 'group-hover:translate-x-1'}`} />
                      </>
                    )}
                  </div>
                  
                  <div className="absolute inset-0 -translate-x-full group-hover:animate-[shimmer_1.5s_infinite] bg-gradient-to-r from-transparent via-white/20 to-transparent z-0"></div>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}