import React, { useState } from 'react';
import { X, Lock, Mail, User, ShieldCheck } from 'lucide-react';
import { motion } from 'motion/react';
import { User as UserType } from '../types';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAuthSuccess: (user: UserType) => void;
  defaultMode?: 'login' | 'signup';
}

export default function AuthModal({ isOpen, onClose, onAuthSuccess, defaultMode = 'login' }: AuthModalProps) {
  const [mode, setMode] = useState<'login' | 'signup'>(defaultMode);
  const [email, setEmail] = useState('');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [agree, setAgree] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    // Validations
    if (!email) {
      setError('Please provide a valid email address.');
      return;
    }
    if (!password || password.length < 6) {
      setError('Password must be at least 6 characters for safety.');
      return;
    }
    if (mode === 'signup') {
      if (!username) {
        setError('Please choose a valid username.');
        return;
      }
      if (!agree) {
        setError('Please accept our risk disclosures and discipline guidelines.');
        return;
      }
    }

    const finalUsername = mode === 'signup' ? username : email.split('@')[0];
    setSuccess(mode === 'signup' ? 'Account created successfully! Welcome to SA Trading Academy.' : 'Sign in successful! Entering your trading cockpit...');
    
    // Save to master student directory in localStorage
    if (mode === 'signup') {
      try {
        const storedStr = localStorage.getItem('sa-academy-all-users');
        let currentList = [];
        if (storedStr) {
          try {
            const parsed = JSON.parse(storedStr);
            if (Array.isArray(parsed)) {
              currentList = parsed;
            }
          } catch (e) {
            console.error('Error parsing stored users', e);
          }
        }
        
        // Prevent duplicate emails if possible
        const exists = currentList.some((u: any) => u.email.toLowerCase() === email.toLowerCase());
        if (!exists) {
          currentList.push({
            id: `st-${Date.now()}`,
            username: finalUsername,
            email: email,
            experience: 'Beginner',
            signupDate: new Date().toISOString().split('T')[0],
            enrolledCoursesCount: 1
          });
          localStorage.setItem('sa-academy-all-users', JSON.stringify(currentList));
        }
      } catch (err) {
        console.error('Failed to append registered student details', err);
      }
    }

    setTimeout(() => {
      onAuthSuccess({
        email,
        username: finalUsername,
        isLoggedIn: true,
      });
      onClose();
      // Reset
      setEmail('');
      setUsername('');
      setPassword('');
      setAgree(false);
      setSuccess('');
    }, 1200);
  };

  if (!isOpen) return null;

  return (
    <div id="auth-modal-overlay" className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Background overlay */}
      <div 
        className="absolute inset-0 bg-slate-900/60 backdrop-blur-md transition-opacity" 
        onClick={onClose}
      />

      {/* Modal element */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 15 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 15 }}
        transition={{ duration: 0.25, ease: 'easeOut' }}
        className="relative z-10 w-full max-w-md overflow-hidden rounded-2xl border border-slate-200 bg-white p-8 shadow-2xl dark:border-slate-800 dark:bg-slate-900 text-left font-sans"
      >
        {/* Close Button */}
        <button
          id="btn-close-auth"
          onClick={onClose}
          className="absolute top-4 right-4 flex h-8 w-8 items-center justify-center rounded-full text-slate-400 hover:bg-slate-100 hover:text-slate-600 dark:hover:bg-slate-800 dark:hover:text-slate-200 cursor-pointer"
        >
          <X className="h-5 w-5" />
        </button>

        {/* Modal content */}
        <div className="text-center">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600 dark:bg-emerald-950/40 dark:text-[#10B981]">
            <Lock className="h-6 w-6" />
          </div>
          <h2 className="mt-4 text-2.5xl font-black tracking-tight text-slate-900 dark:text-white">
            {mode === 'login' ? 'Sign in to SA Trading' : 'Create Student Account'}
          </h2>
          <p className="mt-1.5 text-xs text-slate-500 dark:text-slate-400 font-sans">
            {mode === 'login' ? 'Ditch the guesswork. Master clean structural trading layouts.' : 'Open your free student profile to unlock simulator & dashboard access.'}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          {mode === 'signup' && (
            <div>
              <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                Username
              </label>
              <div className="relative mt-1">
                <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-slate-400">
                  <User className="h-4 w-4" />
                </span>
                <input
                  id="auth-username"
                  type="text"
                  required
                  placeholder="e.g., sayed_sa"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="block w-full rounded-lg border border-slate-200 bg-white py-2.5 pr-3 pl-10 text-sm outline-none transition focus:border-[#10B981] focus:ring-1 focus:ring-[#10B981] dark:border-slate-800 dark:bg-slate-950 dark:text-white"
                />
              </div>
            </div>
          )}

          <div>
            <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Email Address
            </label>
            <div className="relative mt-1">
              <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-slate-400">
                <Mail className="h-4 w-4" />
              </span>
              <input
                id="auth-email"
                type="email"
                required
                placeholder="sayem@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="block w-full rounded-lg border border-slate-200 bg-white py-2.5 pr-3 pl-10 text-xs font-mono outline-none transition focus:border-[#10B981] focus:ring-1 focus:ring-[#10B981] dark:border-slate-800 dark:bg-slate-950 dark:text-white"
              />
            </div>
          </div>

          <div>
            <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Password
            </label>
            <div className="relative mt-1">
              <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-slate-400">
                <Lock className="h-4 w-4" />
              </span>
              <input
                id="auth-password"
                type="password"
                required
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="block w-full rounded-lg border border-slate-200 bg-white py-2.5 pr-3 pl-10 text-xs font-mono outline-none transition focus:border-[#10B981] focus:ring-1 focus:ring-[#10B981] dark:border-slate-800 dark:bg-slate-950 dark:text-white"
              />
            </div>
          </div>

          {mode === 'signup' && (
            <div className="flex items-start">
              <input
                id="auth-agree"
                type="checkbox"
                checked={agree}
                onChange={(e) => setAgree(e.target.checked)}
                className="mt-1 h-4 w-4 rounded border-slate-300 text-emerald-600 focus:ring-[#10B981] dark:border-slate-800 dark:bg-slate-950 cursor-pointer"
              />
              <label htmlFor="auth-agree" className="ml-2.5 text-[11px] leading-tight text-slate-500 dark:text-slate-400">
                I agree to the Academy guidelines and rules, committing to execute with strict stop loss limits and proper position sizes in the simulation.
              </label>
            </div>
          )}

          {error && (
            <div className="rounded-lg bg-rose-50 p-3 text-xs text-rose-600 dark:bg-rose-950/30 dark:text-rose-400 transition-all font-sans">
              {error}
            </div>
          )}

          {success && (
            <div className="flex items-center gap-2 rounded-lg bg-emerald-50 p-3 text-xs text-emerald-600 dark:bg-emerald-950/30 dark:text-emerald-450 transition-all font-sans">
              <ShieldCheck className="h-4 w-4 text-emerald-500" />
              <span>{success}</span>
            </div>
          )}

          <button
            id="btn-auth-submit"
            type="submit"
            className="mt-2 w-full cursor-pointer rounded-full bg-[#10B981] py-3 text-xs font-bold text-black shadow-md hover:bg-[#059669] transition active:scale-98"
          >
            {mode === 'login' ? 'Authorize Account Entry' : 'Register Learning License'}
          </button>
        </form>

        <div className="mt-6 border-t border-slate-150 pt-5 text-center dark:border-slate-800">
          <p className="text-xs text-slate-500 dark:text-slate-400">
            {mode === 'login' ? 'Not an active student yet?' : 'Already registered?'}
            <button
              id="btn-switch-auth-mode"
              onClick={() => {
                setMode(mode === 'login' ? 'signup' : 'login');
                setError('');
              }}
              className="ml-1.5 font-bold text-[#10B981] hover:underline cursor-pointer"
            >
              {mode === 'login' ? 'Create Account' : 'Sign In here'}
            </button>
          </p>
        </div>
      </motion.div>
    </div>
  );
}
