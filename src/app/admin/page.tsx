'use client';

import { useEffect, useState } from 'react';
import { getAuth, signOut, onAuthStateChanged } from 'firebase/auth';
import { db, app } from '@/lib/firebase';
import { collection, query, orderBy, getDocs, deleteDoc, doc } from 'firebase/firestore';
import { useRouter } from 'next/navigation';
import { 
  Trash2, LogOut, Loader2, Inbox, Calendar, 
  User, CheckCircle2, Clock, Video, FileText 
} from 'lucide-react';

// --- TYPES ---
interface ContactMsg {
  id: string;
  name: string;
  email: string;
  message: string;
  createdAt: any;
}

interface Appointment {
  id: string;
  name: string;
  email: string;
  agenda: string;
  dateReadable: string;
  timeSlot: string;
  timeRange: string;
  mode: 'business' | 'developer';
  createdAt: any;
}

export default function AdminPage() {
  const [user, setUser] = useState<any>(null);
  const [activeTab, setActiveTab] = useState<'messages' | 'appointments'>('messages');
  
  // Data State
  const [messages, setMessages] = useState<ContactMsg[]>([]);
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  
  const [loading, setLoading] = useState(true);
  const router = useRouter();
  const auth = getAuth(app);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      if (!currentUser) {
        router.push('/login');
      } else {
        setUser(currentUser);
        fetchAllData();
      }
    });
    return () => unsubscribe();
  }, []);

  const fetchAllData = async () => {
    setLoading(true);
    try {
      // 1. Fetch Contacts
      const qContacts = query(collection(db, "contacts"), orderBy("createdAt", "desc"));
      const contactSnap = await getDocs(qContacts);
      const msgs: ContactMsg[] = [];
      contactSnap.forEach((doc) => msgs.push({ id: doc.id, ...doc.data() } as ContactMsg));
      setMessages(msgs);

      // 2. Fetch Appointments
      const qAppts = query(collection(db, "appointments"), orderBy("createdAt", "desc"));
      const apptSnap = await getDocs(qAppts);
      const appts: Appointment[] = [];
      apptSnap.forEach((doc) => appts.push({ id: doc.id, ...doc.data() } as Appointment));
      setAppointments(appts);

    } catch (error: any) {
      console.error("Error fetching data:", error);
      if (error.code === 'permission-denied') {
        alert("Session Expired or Unauthorized");
        await signOut(auth);
        router.push('/login');
      }
    } finally {
      setLoading(false);
    }
  };

  const deleteItem = async (collectionName: string, id: string) => {
    if (confirm('Are you sure you want to delete this item?')) {
      try {
        await deleteDoc(doc(db, collectionName, id));
        if (collectionName === 'contacts') {
          setMessages(prev => prev.filter(m => m.id !== id));
        } else {
          setAppointments(prev => prev.filter(a => a.id !== id));
        }
      } catch (err) {
        alert("Error deleting item");
      }
    }
  };

  if (loading) return (
    <div className="h-screen flex items-center justify-center bg-gray-50 text-blue-600">
      <Loader2 className="animate-spin w-10 h-10" />
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50 text-slate-900 pb-20 font-sans">
      
      {/* Top Navigation Bar */}
      <nav className="bg-white border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-2">
              <span className="bg-gradient-to-r from-blue-600 to-purple-600 text-transparent bg-clip-text font-bold text-xl">
                ShubhDeploy
              </span>
              <span className="px-2 py-0.5 bg-blue-50 text-blue-700 text-xs font-bold rounded-full border border-blue-100">
                ADMIN
              </span>
            </div>
            
            <div className="flex items-center gap-4">
              <div className="hidden md:flex flex-col items-end mr-2">
                 <span className="text-sm font-medium text-slate-700">{user?.displayName || 'Admin'}</span>
                 <span className="text-xs text-slate-400">{user?.email}</span>
              </div>
              <button 
                onClick={() => signOut(auth)}
                className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-all"
                title="Logout"
              >
                <LogOut className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Dashboard Content */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        
        {/* TABS HEADER */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8">
          <h1 className="text-2xl font-bold text-slate-900">Dashboard Overview</h1>
          
          <div className="flex bg-white p-1 rounded-xl border shadow-sm w-fit">
            <button 
              onClick={() => setActiveTab('messages')}
              className={`px-5 py-2.5 rounded-lg text-sm font-bold flex items-center gap-2 transition-all ${
                activeTab === 'messages' 
                  ? 'bg-blue-50 text-blue-600 shadow-sm' 
                  : 'text-slate-500 hover:bg-gray-50'
              }`}
            >
              <Inbox size={18} />
              Messages
              <span className={`ml-1 text-xs px-2 py-0.5 rounded-full ${activeTab === 'messages' ? 'bg-blue-200 text-blue-700' : 'bg-gray-100'}`}>
                {messages.length}
              </span>
            </button>
            
            <button 
              onClick={() => setActiveTab('appointments')}
              className={`px-5 py-2.5 rounded-lg text-sm font-bold flex items-center gap-2 transition-all ${
                activeTab === 'appointments' 
                  ? 'bg-green-50 text-green-600 shadow-sm' 
                  : 'text-slate-500 hover:bg-gray-50'
              }`}
            >
              <Calendar size={18} />
              Schedules
              <span className={`ml-1 text-xs px-2 py-0.5 rounded-full ${activeTab === 'appointments' ? 'bg-green-200 text-green-700' : 'bg-gray-100'}`}>
                {appointments.length}
              </span>
            </button>
          </div>
        </div>

        {/* --- VIEW: MESSAGES --- */}
        {activeTab === 'messages' && (
          <div className="space-y-4 animate-fade-in-up">
            {messages.length === 0 ? (
              <EmptyState icon={<Inbox className="w-12 h-12 text-gray-300" />} text="No new messages." />
            ) : (
              messages.map((msg) => (
                <div key={msg.id} className="group bg-white rounded-xl border border-gray-100 p-6 shadow-sm hover:shadow-md transition-all relative overflow-hidden">
                  <div className="absolute left-0 top-0 bottom-0 w-1 bg-blue-600 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                  
                  <div className="flex flex-col md:flex-row justify-between md:items-start gap-4 mb-4">
                    <div className="flex items-start gap-3">
                      <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center text-blue-600 flex-shrink-0">
                        <User className="w-5 h-5" />
                      </div>
                      <div>
                        <h3 className="text-lg font-bold text-slate-900">{msg.name}</h3>
                        <a href={`mailto:${msg.email}`} className="text-blue-600 text-sm hover:underline font-medium">{msg.email}</a>
                      </div>
                    </div>
                    <div className="text-xs text-slate-400 bg-slate-50 px-3 py-1 rounded-full w-fit">
                      {msg.createdAt?.seconds ? new Date(msg.createdAt.seconds * 1000).toLocaleString() : 'Just now'}
                    </div>
                  </div>
                  
                  <p className="pl-13 md:pl-13 text-slate-600 whitespace-pre-wrap">{msg.message}</p>
                  
                  <button 
                    onClick={() => deleteItem("contacts", msg.id)}
                    className="absolute bottom-6 right-6 p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg opacity-0 group-hover:opacity-100 transition-all"
                  >
                    <Trash2 className="w-5 h-5" />
                  </button>
                </div>
              ))
            )}
          </div>
        )}

        {/* --- VIEW: APPOINTMENTS --- */}
        {activeTab === 'appointments' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 animate-fade-in-up">
            {appointments.length === 0 ? (
              <div className="col-span-full">
                 <EmptyState icon={<Calendar className="w-12 h-12 text-gray-300" />} text="No scheduled calls yet." />
              </div>
            ) : (
              appointments.map((appt) => (
                <div key={appt.id} className="group bg-white rounded-xl border border-gray-200 p-0 shadow-sm hover:shadow-lg transition-all overflow-hidden flex flex-col">
                  
                  {/* Header Strip */}
                  <div className={`h-2 w-full ${appt.mode === 'business' ? 'bg-blue-500' : 'bg-green-500'}`}></div>
                  
                  <div className="p-6 flex-1">
                    {/* Date Badge */}
                    <div className="flex justify-between items-start mb-6">
                      <div className="flex items-center gap-3">
                         <div className={`w-12 h-12 rounded-lg flex flex-col items-center justify-center border font-bold ${
                           appt.mode === 'business' ? 'bg-blue-50 border-blue-100 text-blue-700' : 'bg-green-50 border-green-100 text-green-700'
                         }`}>
                           <span className="text-xs uppercase tracking-wider opacity-70">DATE</span>
                           <span className="text-lg leading-none">{appt.dateReadable.split(' ')[2]}</span> {/* Extract Day Number */}
                         </div>
                         <div>
                            <div className="font-bold text-slate-900">{appt.dateReadable}</div>
                            <div className="text-sm text-slate-500 flex items-center gap-1">
                              <Clock size={14} /> {appt.timeRange}
                            </div>
                         </div>
                      </div>
                      
                      <span className={`px-2 py-1 text-[10px] font-bold uppercase rounded border ${
                         appt.mode === 'business' ? 'bg-gray-100 text-gray-500 border-gray-200' : 'bg-black text-green-400 border-green-900'
                      }`}>
                        {appt.mode} MODE
                      </span>
                    </div>

                    {/* Content */}
                    <div className="space-y-3 mb-6">
                      <div className="flex items-center gap-3">
                        <User className="w-4 h-4 text-slate-400" />
                        <span className="font-medium text-slate-900">{appt.name}</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <div className="w-4 h-4 flex items-center justify-center"><span className="text-slate-400 text-xs">@</span></div>
                        <a href={`mailto:${appt.email}`} className="text-blue-600 hover:underline text-sm truncate">{appt.email}</a>
                      </div>
                      <div className="flex items-start gap-3 bg-slate-50 p-3 rounded-lg mt-2">
                        <FileText className="w-4 h-4 text-slate-400 mt-1 flex-shrink-0" />
                        <p className="text-sm text-slate-600 italic">"{appt.agenda}"</p>
                      </div>
                    </div>
                  </div>

                  {/* Footer Actions */}
                  <div className="border-t border-gray-100 p-4 bg-gray-50 flex justify-between items-center">
                    <button className="text-xs font-bold flex items-center gap-2 text-slate-500 hover:text-blue-600">
                      <Video size={14} /> Create Meeting Link
                    </button>
                    <button 
                      onClick={() => deleteItem("appointments", appt.id)}
                      className="text-slate-400 hover:text-red-600 transition-colors p-1"
                      title="Delete Appointment"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>

                </div>
              ))
            )}
          </div>
        )}

      </div>
    </div>
  );
}

// Helper for Empty State
function EmptyState({ icon, text }: { icon: any, text: string }) {
  return (
    <div className="text-center py-20 bg-white rounded-2xl border border-dashed border-gray-300 w-full">
      <div className="flex justify-center mb-4">{icon}</div>
      <p className="text-gray-500 font-medium">{text}</p>
    </div>
  );
}