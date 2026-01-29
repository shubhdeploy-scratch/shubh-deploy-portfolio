'use client';

import { useState } from 'react';
import { Calendar as CalIcon, Clock, ArrowRight, Check, User, Mail, MessageSquare, Loader2 } from 'lucide-react';
import { useView } from '@/context/ViewContext';
import { db } from '@/lib/firebase'; // Import your firebase config
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';

export default function ShubhScheduler() {
  const { mode } = useView();
  const isBiz = mode === 'business';
  
  // Theme Config
  const theme = isBiz ? {
    bg: "bg-white/60",
    border: "border-white/60",
    text: "text-slate-900",
    accent: "bg-blue-600",
    accentText: "text-blue-600",
    slotActive: "bg-blue-100 border-blue-200 text-blue-700",
    slotInactive: "bg-white border-slate-200 text-slate-500 hover:border-blue-300",
    input: "bg-white border-slate-200 focus:border-blue-500 text-slate-900",
    // NEW: Button Styles
    btnActive: "bg-blue-600 text-white hover:bg-blue-700 shadow-blue-200",
    btnDisabled: "bg-slate-200 text-slate-400 cursor-not-allowed"
  } : {
    bg: "bg-[#0D1117]/80",
    border: "border-gray-800",
    text: "text-gray-100",
    accent: "bg-green-600",
    accentText: "text-green-400",
    slotActive: "bg-green-900/30 border-green-500/50 text-green-400",
    slotInactive: "bg-gray-900 border-gray-800 text-gray-400 hover:border-green-500/50",
    input: "bg-gray-900 border-gray-800 focus:border-green-500 text-gray-100",
    // NEW: Button Styles
    btnActive: "bg-green-600 text-white hover:bg-green-500 shadow-green-900/20",
    btnDisabled: "bg-gray-800 text-gray-600 border border-gray-700 cursor-not-allowed"
  };

  // State
  const [step, setStep] = useState(1);
  const [selectedDate, setSelectedDate] = useState<number | null>(null);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  
  // Form State
  const [formData, setFormData] = useState({ name: '', email: '', agenda: '' });
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

  // Generate next 5 days
  const today = new Date();
  const nextDays = Array.from({ length: 5 }, (_, i) => {
    const d = new Date();
    d.setDate(today.getDate() + (i + 1)); 
    return {
      id: i,
      day: d.toLocaleDateString('en-US', { weekday: 'short' }),
      date: d.getDate(),
      fullDate: d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
      isoDate: d.toISOString() // Store this for DB
    };
  });

  const timeSlots = [
    { id: 'morning', label: 'Morning', range: '10 AM - 12 PM' },
    { id: 'afternoon', label: 'Afternoon', range: '2 PM - 5 PM' },
    { id: 'evening', label: 'Evening', range: '7 PM - 9 PM' }
  ];

  // --- SUBMISSION LOGIC ---
  const handleSubmit = async () => {
    if(!selectedDate === null || !selectedTime || !formData.name || !formData.email) return;

    setStatus('loading');

    try {
      const appointmentData = {
        name: formData.name,
        email: formData.email,
        agenda: formData.agenda,
        date: nextDays[selectedDate!].isoDate,
        dateReadable: `${nextDays[selectedDate!].day}, ${nextDays[selectedDate!].fullDate}`,
        timeSlot: timeSlots.find(t => t.id === selectedTime)?.label,
        timeRange: timeSlots.find(t => t.id === selectedTime)?.range,
        mode: mode, // 'business' or 'developer'
        createdAt: serverTimestamp(),
        status: 'pending' // You can update this to 'confirmed' later in dashboard
      };

      await addDoc(collection(db, "appointments"), appointmentData);
      
      setStatus('success');
      // Reset after 3 seconds or keep showing success message
    } catch (error) {
      console.error("Error booking:", error);
      setStatus('error');
    }
  };

  return (
    <section className="py-12 px-4 relative" id="book">
      <div className="max-w-4xl mx-auto">
        
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className={`text-4xl font-bold mb-4 ${theme.text}`}>
            {isBiz ? "Request a Strategy Call" : "Initialize Handshake"}
          </h2>
          <p className={isBiz ? "text-slate-500" : "text-gray-400"}>
            {isBiz 
              ? "Pick a time that works for you. We'll confirm via email shortly." 
              : "Select preferred latency window. Connection link will be sent asynchronously."}
          </p>
        </div>

        <div className={`backdrop-blur-xl border rounded-3xl shadow-2xl overflow-hidden transition-all duration-500 flex flex-col md:flex-row min-h-[500px] ${theme.bg} ${theme.border}`}>
          
          {/* LEFT SIDE: Visual / Summary */}
          <div className={`p-8 md:w-1/3 flex flex-col justify-between ${isBiz ? 'bg-slate-50/50' : 'bg-black/20'}`}>
            <div>
               <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-6 ${isBiz ? 'bg-blue-100 text-blue-600' : 'bg-gray-800 text-green-400'}`}>
                 <CalIcon />
               </div>
               <h3 className={`font-bold text-lg mb-2 ${theme.text}`}>Discovery Session</h3>
               <div className={`text-sm mb-6 flex items-center gap-2 ${isBiz ? 'text-slate-500' : 'text-gray-400'}`}>
                 <Clock size={16} /> 30 Minutes
               </div>
               <p className={`text-sm leading-relaxed ${isBiz ? 'text-slate-500' : 'text-gray-500'}`}>
                 {isBiz 
                   ? "We'll discuss your project goals, budget, and timeline to see if we're a good fit."
                   : "Agenda: Architecture review, tech stack selection, and scope definition."}
               </p>
            </div>
            
            {/* Live Summary */}
            <div className={`mt-8 p-4 rounded-xl border ${isBiz ? 'bg-white border-slate-200' : 'bg-gray-900 border-gray-800'}`}>
              <div className={`text-xs font-bold uppercase tracking-wider mb-2 ${theme.accentText}`}>Selected Slot</div>
              {selectedDate !== null && selectedTime ? (
                <div>
                   <div className={`font-bold ${theme.text}`}>
                     {nextDays[selectedDate].day}, {nextDays[selectedDate].fullDate}
                   </div>
                   <div className={isBiz ? 'text-slate-500' : 'text-gray-400'}>
                     {timeSlots.find(t => t.id === selectedTime)?.range}
                   </div>
                </div>
              ) : (
                <div className="text-sm italic opacity-50">Select a date & time...</div>
              )}
            </div>
          </div>

          {/* RIGHT SIDE: Interactive Form */}
          <div className="p-8 md:w-2/3 relative">
            
            {/* SUCCESS STATE */}
            {status === 'success' ? (
               <div className="h-full flex flex-col items-center justify-center text-center animate-fade-in">
                 <div className={`w-20 h-20 rounded-full flex items-center justify-center mb-6 ${isBiz ? 'bg-green-100 text-green-600' : 'bg-green-900/30 text-green-400'}`}>
                   <Check size={40} />
                 </div>
                 <h3 className={`text-2xl font-bold mb-2 ${theme.text}`}>Request Received!</h3>
                 <p className={`max-w-xs mx-auto ${isBiz ? 'text-slate-500' : 'text-gray-400'}`}>
                   We have recorded your preference. Expect a confirmation email within 2 hours.
                 </p>
                 <button onClick={() => { setStatus('idle'); setStep(1); }} className="mt-8 text-sm underline opacity-60 hover:opacity-100">
                   Book another
                 </button>
               </div>
            ) : (
              <>
                {/* STEP 1: DATE & TIME */}
                {step === 1 && (
                  <div className="animate-fade-in">
                    <h4 className={`font-bold mb-4 ${theme.text}`}>1. Select a Date</h4>
                    <div className="grid grid-cols-5 gap-2 mb-8">
                      {nextDays.map((day, idx) => (
                        <button
                          key={day.id}
                          onClick={() => setSelectedDate(idx)}
                          className={`p-2 rounded-xl border transition-all flex flex-col items-center justify-center gap-1 cursor-pointer ${
                            selectedDate === idx ? theme.slotActive : theme.slotInactive
                          }`}
                        >
                          <span className="text-xs uppercase font-bold opacity-70">{day.day}</span>
                          <span className="text-xl font-bold">{day.date}</span>
                        </button>
                      ))}
                    </div>

                    <h4 className={`font-bold mb-4 ${theme.text}`}>2. Preferred Time</h4>
                    <div className="space-y-3 mb-8">
                       {timeSlots.map((slot) => (
                         <button
                           key={slot.id}
                           onClick={() => setSelectedTime(slot.id)}
                           className={`w-full p-4 rounded-xl border text-left flex items-center justify-between transition-all ${
                             selectedTime === slot.id ? theme.slotActive : theme.slotInactive
                           }`}
                         >
                            <span className="font-medium">{slot.label}</span>
                            <span className="text-sm opacity-70">{slot.range}</span>
                         </button>
                       ))}
                    </div>

                    <div className="flex justify-end">
  <button 
    disabled={selectedDate === null || !selectedTime}
    onClick={() => setStep(2)}
    className={`px-8 py-3 rounded-xl font-bold flex items-center gap-2 transition-all ${
      selectedDate !== null && selectedTime 
        ? `${theme.btnActive} hover:scale-105 shadow-lg` 
        : theme.btnDisabled
    }`}
  >
    Next Step <ArrowRight size={18} />
  </button>
</div>
                  </div>
                )}

                {/* STEP 2: DETAILS */}
                {step === 2 && (
                  <div className="animate-fade-in-up h-full flex flex-col">
                     <h4 className={`font-bold mb-6 ${theme.text}`}>3. Your Details</h4>
                     <div className="space-y-4 flex-1">
                        <div className="relative">
                          <User className="absolute left-4 top-3.5 w-5 h-5 opacity-40" />
                          <input 
                            type="text" 
                            placeholder="Your Name" 
                            value={formData.name}
                            onChange={(e) => setFormData({...formData, name: e.target.value})}
                            className={`w-full pl-12 pr-4 py-3 rounded-xl border outline-none transition-all ${theme.input}`} 
                          />
                        </div>
                        <div className="relative">
                          <Mail className="absolute left-4 top-3.5 w-5 h-5 opacity-40" />
                          <input 
                            type="email" 
                            placeholder="Your Email" 
                            value={formData.email}
                            onChange={(e) => setFormData({...formData, email: e.target.value})}
                            className={`w-full pl-12 pr-4 py-3 rounded-xl border outline-none transition-all ${theme.input}`} 
                          />
                        </div>
                        <div className="relative">
                          <MessageSquare className="absolute left-4 top-3.5 w-5 h-5 opacity-40" />
                          <textarea 
                            placeholder="Project details or agenda..." 
                            rows={3} 
                            value={formData.agenda}
                            onChange={(e) => setFormData({...formData, agenda: e.target.value})}
                            className={`w-full pl-12 pr-4 py-3 rounded-xl border outline-none transition-all ${theme.input}`} 
                          />
                        </div>
                     </div>

                     {status === 'error' && (
                       <p className="text-red-500 text-sm mb-2 text-center">Something went wrong. Please try again.</p>
                     )}

                     <div className="flex gap-4 mt-8">
                        <button onClick={() => setStep(1)} className={`px-6 py-3 rounded-xl font-bold border transition-colors ${theme.slotInactive}`}>
                          Back
                        </button>
                        <button 
                          onClick={handleSubmit}
                          disabled={status === 'loading'}
                          className={`flex-1 px-6 py-3 rounded-xl font-bold text-white shadow-lg hover:scale-[1.02] transition-all flex items-center justify-center gap-2 ${theme.accent} ${status === 'loading' ? 'opacity-70 cursor-not-allowed' : ''}`}
                        >
                          {status === 'loading' ? <Loader2 className="animate-spin" /> : <Check size={18} />}
                          {status === 'loading' ? 'Booking...' : 'Confirm Request'}
                        </button>
                     </div>
                  </div>
                )}
              </>
            )}
            
          </div>
        </div>
      </div>
    </section>
  );
}