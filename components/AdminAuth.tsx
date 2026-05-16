'use client';

import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { GoogleAuthProvider, signInWithPopup, onAuthStateChanged, signOut, User } from 'firebase/auth';
import { auth } from '@/lib/firebase';
import { ShieldAlert, LogIn, Loader2 } from 'lucide-react';

export default function AdminAuth({ children }: { children: (user: User) => React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  const handleLogin = async () => {
    try {
      setError(null);
      const provider = new GoogleAuthProvider();
      await signInWithPopup(auth, provider);
    } catch (err: any) {
      setError(err.message);
    }
  };

  const handleLogout = () => {
    signOut(auth);
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#F8F9FA]">
        <Loader2 className="w-8 h-8 animate-spin text-[#0066FF]" />
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#F8F9FA] p-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-panel p-10 rounded-[2rem] max-w-md w-full text-center shadow-xl"
        >
          <div className="w-16 h-16 bg-[#0066FF]/10 rounded-full flex items-center justify-center mx-auto mb-6">
            <LogIn className="w-8 h-8 text-[#0066FF]" />
          </div>
          <h1 className="text-2xl font-bold text-[#0A2540] mb-2">Admin Login</h1>
          <p className="text-[#0A2540]/60 mb-8">Sign in with your administrator account to continue.</p>
          
          {error && (
            <div className="bg-red-50 text-red-600 p-4 rounded-xl mb-6 text-sm flex items-start gap-2 text-left">
              <ShieldAlert className="w-5 h-5 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <button 
            onClick={handleLogin}
            className="w-full py-4 rounded-full bg-[#0A2540] text-white font-semibold flex items-center justify-center gap-2 hover:bg-[#0066FF] transition-colors"
          >
            Sign In with Google
          </button>
        </motion.div>
      </div>
    );
  }

  // Check if they are the designated admin
  if (user.email !== 'ushadevdigitalmarketingagency@gmail.com') {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#F8F9FA] p-6">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="glass-panel p-10 rounded-[2rem] max-w-md w-full text-center shadow-xl"
        >
          <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <ShieldAlert className="w-8 h-8 text-red-600" />
          </div>
          <h1 className="text-2xl font-bold text-[#0A2540] mb-2">Access Denied</h1>
          <p className="text-[#0A2540]/60 mb-8">Your account ({user.email}) does not have administrative privileges.</p>
          
          <button 
            onClick={handleLogout}
            className="w-full py-4 rounded-full bg-white border border-[#0A2540]/20 text-[#0A2540] font-semibold hover:bg-gray-50 transition-colors"
          >
            Sign Out
          </button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F8F9FA]">
      <header className="bg-white border-b border-[#0A2540]/10 px-6 py-4 flex items-center justify-between sticky top-0 z-50">
        <div className="flex items-center gap-4">
          <span className="text-xl font-bold tracking-tighter text-[#0A2540]">USHADEV</span>
          <span className="px-2 py-1 bg-[#0A2540]/5 text-[#0A2540] text-xs font-bold rounded uppercase tracking-wider">Admin</span>
        </div>
        <div className="flex items-center gap-4">
          <span className="text-sm font-medium text-[#0A2540]/60 hidden sm:block">{user.email}</span>
          <button 
            onClick={handleLogout}
            className="text-sm font-semibold text-red-600 hover:text-red-700 px-4 py-2 rounded-full hover:bg-red-50 transition-colors"
          >
            Sign Out
          </button>
        </div>
      </header>
      <main className="p-6">
        {children(user)}
      </main>
    </div>
  );
}
