'use client';

import { useEffect, useState } from 'react';
import { getAuth, signOut, onAuthStateChanged } from 'firebase/auth';
import { db, app } from '@/lib/firebase';
import { collection, query, orderBy, getDocs, deleteDoc, doc } from 'firebase/firestore';
import { useRouter } from 'next/navigation';
import { Trash2, LogOut, Loader2, Inbox, Calendar, User } from 'lucide-react';

interface ContactMsg {
  id: string;
  name: string;
  email: string;
  message: string;
  createdAt: any;
}

export default function AdminPage() {
  const [user, setUser] = useState<any>(null);
  const [messages, setMessages] = useState<ContactMsg[]>([]);
  const [loading, setLoading] = useState(true);
  const router = useRouter();
  const auth = getAuth(app);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      if (!currentUser) {
        router.push('/login');
      } else {
        setUser(currentUser);
        fetchMessages();
      }
    });
    return () => unsubscribe();
  }, []);

const fetchMessages = async () => {
    try {
      const q = query(collection(db, "contacts"), orderBy("createdAt", "desc"));
      const querySnapshot = await getDocs(q);
      const msgs: ContactMsg[] = [];
      querySnapshot.forEach((doc) => {
        msgs.push({ id: doc.id, ...doc.data() } as ContactMsg);
      });
      setMessages(msgs);
    } catch (error: any) {
      console.error("Error fetching messages:", error);
      // If we get a permission error, it means the user is not the admin
      if (error.code === 'permission-denied') {
        alert("Session Expired or Unauthorized");
        await signOut(auth);
        router.push('/login');
      }
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (confirm('Are you sure you want to delete this lead?')) {
      await deleteDoc(doc(db, "contacts", id));
      setMessages(messages.filter(msg => msg.id !== id));
    }
  };

  if (loading) return (
    <div className="h-screen flex items-center justify-center bg-gray-50 text-blue-600">
      <Loader2 className="animate-spin w-10 h-10" />
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50 text-slate-900 pb-20">
      
      {/* Top Navigation Bar */}
      <nav className="bg-white border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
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
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        
        {/* Page Title */}
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-2xl font-bold text-slate-900 flex items-center gap-3">
            <Inbox className="w-6 h-6 text-blue-600" />
            Lead Inbox
            <span className="text-sm font-normal text-slate-400 ml-2 bg-white px-3 py-1 rounded-full border border-slate-200 shadow-sm">
              {messages.length} Messages
            </span>
          </h1>
        </div>

        {/* Messages List */}
        <div className="space-y-4">
          {messages.length === 0 ? (
            <div className="text-center py-20 bg-white rounded-2xl border border-dashed border-gray-300">
              <Inbox className="w-12 h-12 text-gray-300 mx-auto mb-4" />
              <p className="text-gray-500 font-medium">All caught up! No new messages.</p>
            </div>
          ) : (
            messages.map((msg) => (
              <div key={msg.id} className="group bg-white rounded-xl border border-gray-100 p-6 shadow-sm hover:shadow-md transition-all duration-300 relative overflow-hidden">
                
                {/* Blue accent line on hover */}
                <div className="absolute left-0 top-0 bottom-0 w-1 bg-blue-600 opacity-0 group-hover:opacity-100 transition-opacity"></div>

                <div className="flex flex-col md:flex-row justify-between md:items-start gap-4 mb-4">
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-500 flex-shrink-0">
                      <User className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-slate-900 leading-tight">{msg.name}</h3>
                      <a href={`mailto:${msg.email}`} className="text-blue-600 text-sm hover:underline font-medium">
                        {msg.email}
                      </a>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-2 text-xs text-slate-400 bg-slate-50 px-3 py-1 rounded-full w-fit">
                    <Calendar className="w-3 h-3" />
                    {msg.createdAt?.seconds 
                      ? new Date(msg.createdAt.seconds * 1000).toLocaleString([], { dateStyle: 'medium', timeStyle: 'short' }) 
                      : 'Just now'}
                  </div>
                </div>
                
                <div className="pl-13 md:pl-13">
                  <p className="text-slate-600 leading-relaxed whitespace-pre-wrap">
                    {msg.message}
                  </p>
                </div>

                {/* Delete Button (Visible on Hover) */}
                <button 
                  onClick={() => handleDelete(msg.id)}
                  className="absolute bottom-6 right-6 p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg opacity-100 md:opacity-0 group-hover:opacity-100 transition-all"
                  title="Delete Lead"
                >
                  <Trash2 className="w-5 h-5" />
                </button>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}