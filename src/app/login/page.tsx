'use client';

import { useState } from 'react';
import { GoogleAuthProvider, signInWithPopup, signOut } from 'firebase/auth';
import { getAuth } from 'firebase/auth';
import { useRouter } from 'next/navigation';
import { app, db } from '@/lib/firebase';
import { collection, getDocs, limit, query } from 'firebase/firestore'; 
import { ShieldCheck, Sparkles, AlertTriangle, Loader2 } from 'lucide-react';

export default function LoginPage() {
  const [error, setError] = useState('');
  const [isVerifying, setIsVerifying] = useState(false);
  const router = useRouter();
  const auth = getAuth(app);

  const handleLogin = async () => {
    setError('');
    setIsVerifying(true); // Show loading state
    
    const provider = new GoogleAuthProvider();
    
    try {
      // 1. Log the user in (Google handles the password)
      await signInWithPopup(auth, provider);

      // 2. THE TEST: Try to read the database
      // If we are allowed to read, we are the admin.
      // If we are blocked, the catch block will run.
      const testQuery = query(collection(db, "contacts"), limit(1));
      
      try {
        await getDocs(testQuery);
        
        // ✅ Database allowed us in! Redirect to Admin.
        router.push('/admin');
        
      } catch (dbError) {
        // ❌ Database kicked us out (Permission Denied)
        console.warn("Security Check Failed: Unauthorized user.");
        await signOut(auth); // Log them out immediately
        setError("Access Denied: You do not have permission to access the data.");
        setIsVerifying(false);
      }

    } catch (err: any) {
      // Login window closed or network error
      setIsVerifying(false);
      if (err.code !== 'auth/cancelled-popup-request') {
        setError("Login Failed: " + err.message);
      }
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 relative overflow-hidden">
      
      {/* Background Decorators */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-200/20 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2"></div>
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-purple-200/20 rounded-full blur-[100px] translate-y-1/2 -translate-x-1/2"></div>

      <div className="relative z-10 w-full max-w-md px-6">
        <div className="bg-white/80 backdrop-blur-xl border border-white/60 shadow-2xl rounded-3xl p-10 text-center">
          
          <div className={`inline-flex items-center justify-center w-16 h-16 rounded-2xl mb-6 transition-colors ${error ? 'bg-red-50 text-red-600' : 'bg-blue-50 text-blue-600'}`}>
            {error ? <AlertTriangle className="w-8 h-8" /> : <ShieldCheck className="w-8 h-8" />}
          </div>

          <h1 className="text-3xl font-extrabold text-slate-900 mb-2">Admin Portal</h1>
          <p className="text-slate-500 mb-8">Secure access for authorized staff only.</p>
          
          <button
            onClick={handleLogin}
            disabled={isVerifying}
            className="w-full group relative py-3.5 px-6 rounded-xl text-white font-bold overflow-hidden transition-all hover:shadow-lg hover:shadow-blue-500/30 transform hover:-translate-y-0.5 disabled:opacity-70 disabled:cursor-not-allowed"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-purple-600"></div>
            <div className="relative flex items-center justify-center gap-3">
              {isVerifying ? (
                 <>
                   <Loader2 className="w-5 h-5 animate-spin" />
                   <span>Verifying Credentials...</span>
                 </>
              ) : (
                <>
                  <svg className="w-5 h-5 bg-white rounded-full p-1" viewBox="0 0 24 24">
                    <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                    <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                    <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                    <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
                  </svg>
                  <span className="tracking-wide">Sign in with Google</span>
                </>
              )}
            </div>
          </button>
          
          {error && (
            <div className="mt-6 p-4 bg-red-50 text-red-700 text-sm font-medium rounded-xl border border-red-100 flex items-start gap-3 text-left animate-in fade-in slide-in-from-top-2">
              <AlertTriangle className="w-5 h-5 flex-shrink-0 mt-0.5" />
              <div>
                <p className="font-bold">Authentication Failed</p>
                <p className="text-red-600/80">{error}</p>
              </div>
            </div>
          )}

          <div className="mt-8 pt-6 border-t border-slate-100">
            <p className="text-xs text-slate-400 flex items-center justify-center gap-1">
              <Sparkles className="w-3 h-3" /> Powered by ShubhDeploy Systems
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}