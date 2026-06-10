import React, { useState } from 'react';
import { Lock, Mail, User as UserIcon, ShieldCheck, Sparkles, Phone, Compass, ArrowRight, RefreshCw, LogOut, Image as ImageIcon } from 'lucide-react';
import { User as UserType } from '../types';

interface OnboardingGateProps {
  onAuthSuccess: (user: UserType) => void;
}

const AVATAR_PRESETS = [
  { id: 'av-1', url: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=150', name: 'Expert Mentor' },
  { id: 'av-2', url: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150', name: 'Lead Analyst' },
  { id: 'av-3', url: 'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?auto=format&fit=crop&q=80&w=150', name: 'Candle Mapper' },
  { id: 'av-4', url: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=150', name: 'Strategic Scalper' },
  { id: 'av-5', url: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150', name: 'Harmonic Trader' },
];

export default function OnboardingGate({ onAuthSuccess }: OnboardingGateProps) {
  const [step, setStep] = useState<'form' | 'pending'>('form');
  const [mode, setMode] = useState<'signup' | 'login'>('signup');
  
  // Inputs
  const [email, setEmail] = useState('');
  const [username, setUsername] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [profilePic, setProfilePic] = useState(AVATAR_PRESETS[0].url);
  const [agree, setAgree] = useState(false);
  
  // Errors & success
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  // Track verified user email for pending state checking
  const [pendingUserEmail, setPendingUserEmail] = useState('');

  const handleSubmitForm = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (!email) {
      setError('Please provide a valid email address.');
      return;
    }
    if (!password || password.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }

    if (mode === 'signup') {
      if (!username) {
        setError('Please provide a username.');
        return;
      }
      if (!phone) {
        setError('Please provide a valid phone number.');
        return;
      }
      if (!agree) {
        setError('Please accept terms of use and risk disclosures.');
        return;
      }

      // Load existing users list
      const savedUserStr = localStorage.getItem('sa-academy-all-users');
      let currentUsers = [];
      if (savedUserStr) {
        try {
          const parsed = JSON.parse(savedUserStr);
          if (Array.isArray(parsed)) currentUsers = parsed;
        } catch (e) {
          console.error(e);
        }
      }

      // Instantly save approved student profile and log in directly (Allowed duplicated Emails/Names/Phones as requested)
      setSuccess('Account created successfully! Redirecting to dashboard...');

      const newUserRecord = {
        id: `usr-${Date.now()}`,
        username: username,
        email: email,
        phoneNumber: phone,
        profilePic: profilePic,
        password: password,
        experience: 'Beginner', 
        signupDate: new Date().toISOString().split('T')[0],
        enrolledCoursesCount: 1,
        status: 'pending', // Unverified status by default
        role: 'User'
      };

      currentUsers.push(newUserRecord);
      localStorage.setItem('sa-academy-all-users', JSON.stringify(currentUsers));

      setTimeout(() => {
        setSuccess('');
        onAuthSuccess({
          email: newUserRecord.email,
          username: newUserRecord.username,
          isLoggedIn: true,
          phoneNumber: newUserRecord.phoneNumber,
          profilePic: newUserRecord.profilePic,
          status: 'pending' // Displayed as Unverified inside profile until approved
        });
      }, 1000);

    } else {
      // Login attempt
      const savedUserStr = localStorage.getItem('sa-academy-all-users');
      let currentUsers = [];
      if (savedUserStr) {
        try {
          const parsed = JSON.parse(savedUserStr);
          if (Array.isArray(parsed)) currentUsers = parsed;
        } catch (e) {
          console.error(e);
        }
      }

      // Find any user matching email and password (even if duplicate emails exist)
      const foundUser = currentUsers.find(
        (u: any) => u.email.toLowerCase() === email.toLowerCase() && u.password === password
      );

      if (!foundUser) {
        setError('Invalid Email or Password. Please try again or create a new student account.');
        return;
      }

      // Match found - Approved by default or login instantly
      setSuccess('Login authorized! Welcome to SA Trading Academy dashboard.');
      setTimeout(() => {
        onAuthSuccess({
          email: foundUser.email,
          username: foundUser.username,
          isLoggedIn: true,
          phoneNumber: foundUser.phoneNumber,
          profilePic: foundUser.profilePic,
          status: foundUser.status || 'pending'
        });
      }, 1000);
    }
  };

  const checkApprovalStatus = () => {
    setError('');
    setSuccess('');
    
    const savedUserStr = localStorage.getItem('sa-academy-all-users');
    if (!savedUserStr) {
      setError('No registered records located.');
      return;
    }

    try {
      const parsed = JSON.parse(savedUserStr);
      if (Array.isArray(parsed)) {
        const targetEmail = pendingUserEmail || email;
        const matching = parsed.find((u: any) => u.email.toLowerCase() === targetEmail.toLowerCase());
        
        if (!matching) {
          setError('User profile not found in master records directory.');
          return;
        }

        if (matching.status === 'approved') {
          setSuccess('Congratulations! Your account has been approved by the Administrator.');
          setTimeout(() => {
            onAuthSuccess({
              email: matching.email,
              username: matching.username,
              isLoggedIn: true,
              phoneNumber: matching.phoneNumber,
              profilePic: matching.profilePic,
              status: 'approved'
            });
          }, 1500);
        } else {
          setError('System Status: Still Pending Admin Approval. Please check again shortly or ask the admin to approve you.');
        }
      }
    } catch (e) {
      setError('Error communicating with student registry storage.');
    }
  };

  return (
    <div id="onboarding-gate" className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 font-sans text-left min-h-[75vh] flex items-center">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center w-full">
        
        {/* LEFT COMPONENT: STYLISH VALUE PROPOSITION */}
        <div className="lg:col-span-6 space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 text-[#10B981] text-xs font-mono font-bold uppercase tracking-wider">
            <Sparkles className="h-4 w-4" />
            <span>SA Trading Academy Portal • 2026</span>
          </div>

          <h1 className="text-3xl sm:text-4.5xl lg:text-5xl font-black text-slate-900 dark:text-white tracking-tight leading-tight">
            Comprehensive <br />
            <span className="text-[#10B981]">Price Action Tutorials</span> <br />
            & Learning Tools
          </h1>

          <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed max-w-lg">
            Access pro-level candle setups, risk sizing templates, detailed market reviews, and coordinate directly with professional advisors. All students receive professional learning tracks customized to clear metrics. Sign in or build an account to open the dashboard immediately.
          </p>

          <div className="border-t border-slate-200 dark:border-slate-800 pt-6 space-y-3 font-sans">
            <div className="flex items-center gap-3">
              <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-50 text-emerald-600 dark:bg-emerald-950 dark:text-[#10B981] text-xs font-bold font-mono">1</span>
              <p className="text-xs text-slate-500 dark:text-slate-400 font-semibold uppercase tracking-wider">Instant Account Registration & Passcode Authentication</p>
            </div>
            <div className="flex items-center gap-3">
              <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-50 text-emerald-600 dark:bg-emerald-955 dark:text-[#10B981] text-xs font-bold font-mono">2</span>
              <p className="text-xs text-slate-500 dark:text-slate-400 font-semibold uppercase tracking-wider">Immediate Dashboard Access without delays</p>
            </div>
            <div className="flex items-center gap-3">
              <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-50 text-emerald-600 dark:bg-emerald-955 dark:text-[#10B981] text-xs font-bold font-mono">3</span>
              <p className="text-xs text-slate-500 dark:text-slate-400 font-semibold uppercase tracking-wider">Create unlimited accounts under same details</p>
            </div>
          </div>
        </div>

        {/* RIGHT COMPONENT: INTEGRATED ONBOARDING FORMS */}
        <div id="auth-gate-form" className="lg:col-span-6 w-full">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-xl dark:border-slate-850 dark:bg-slate-900 transition duration-300">
            
            {/********** STEP 1: REGISTRATION AND LOGIN FORM LEVEL **********/}
            {step === 'form' && (
              <>
                <div className="text-center">
                  <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600 dark:bg-emerald-950/40 dark:text-[#10B981]">
                    <Compass className="h-5.5 w-5.5" />
                  </div>
                  <h2 className="mt-4 text-xl sm:text-2xl font-black tracking-tight text-slate-900 dark:text-white">
                    {mode === 'signup' ? 'Open Student License' : 'Access Academy Portal'}
                  </h2>
                  <p className="mt-1 text-xs text-slate-400 font-sans leading-relaxed">
                    {mode === 'signup' ? 'Provide your registration profile configurations below' : 'Access your approved account layout.'}
                  </p>
                </div>

                <form onSubmit={handleSubmitForm} className="mt-6 space-y-4 font-sans text-left">
                  {mode === 'signup' && (
                    <>
                      {/* PROFILE PHOTO UPLOADER (DIRECT DEVICE UPLOAD) */}
                      <div>
                        <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-400 font-mono">
                          Profile Avatar (Upload from Device)
                        </label>
                        <div className="mt-2 flex flex-col sm:flex-row gap-3 items-center">
                          <div className="w-12 h-12 rounded-full border border-slate-300 dark:border-slate-800 bg-slate-100 dark:bg-slate-950 overflow-hidden shrink-0 flex items-center justify-center shadow-sm relative group">
                            {profilePic ? (
                              <img src={profilePic} alt="avatar" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                            ) : (
                              <UserIcon className="h-6 w-6 text-slate-400" />
                            )}
                          </div>
                          
                          <label className="flex-grow flex flex-col items-center justify-center w-full py-2 bg-white dark:bg-slate-950 hover:bg-slate-50 dark:hover:bg-slate-900 border border-dashed border-slate-300 dark:border-slate-800 rounded-lg cursor-pointer transition text-center select-none">
                            <span className="text-[10px] font-bold text-[#10B981] flex items-center gap-1.5 font-sans">
                              <ImageIcon className="h-3.5 w-3.5" /> Select Avatar Photo
                            </span>
                            <span className="text-[8px] text-slate-400 mt-0.5">
                              PNG, JPG, BMP or WEBP (Max 2MB)
                            </span>
                            <input 
                              type="file" 
                              accept="image/*" 
                              className="hidden" 
                              onChange={(e) => {
                                const file = e.target.files?.[0];
                                if (file) {
                                  if (file.size > 2 * 1024 * 1024) {
                                    setError('Avatar photo size must be less than 2MB.');
                                    return;
                                  }
                                  setError('');
                                  const reader = new FileReader();
                                  reader.onloadend = () => {
                                    if (typeof reader.result === 'string') {
                                      setProfilePic(reader.result);
                                    }
                                  };
                                  reader.readAsDataURL(file);
                                }
                              }}
                            />
                          </label>
                        </div>
                      </div>

                      {/* USERNAME */}
                      <div>
                        <label htmlFor="gate-username" className="block text-[10px] font-bold uppercase tracking-wider text-slate-400 font-mono">
                          Username
                        </label>
                        <div className="relative mt-1">
                          <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-slate-400">
                            <UserIcon className="h-4 w-4" />
                          </span>
                          <input
                            id="gate-username"
                            type="text"
                            required
                            placeholder="e.g. sayed_sa"
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                            className="block w-full rounded-lg border border-slate-200 bg-white py-2.5 pr-3 pl-10 text-xs outline-none transition focus:border-[#10B981] dark:border-slate-800 dark:bg-slate-950 dark:text-white"
                          />
                        </div>
                      </div>

                      {/* PHONE NUMBER */}
                      <div>
                        <label htmlFor="gate-phone" className="block text-[10px] font-bold uppercase tracking-wider text-slate-400 font-mono">
                          Phone Number
                        </label>
                        <div className="relative mt-1">
                          <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-slate-400">
                            <Phone className="h-4 w-4" />
                          </span>
                          <input
                            id="gate-phone"
                            type="text"
                            required
                            placeholder="e.g. +88017XXXXXXXX"
                            value={phone}
                            onChange={(e) => setPhone(e.target.value)}
                            className="block w-full rounded-lg border border-slate-200 bg-white py-2.5 pr-3 pl-10 text-xs font-mono outline-none transition focus:border-[#10B981] dark:border-slate-800 dark:bg-slate-950 dark:text-white"
                          />
                        </div>
                      </div>
                    </>
                  )}

                  {/* EMAIL ADDRESS */}
                  <div>
                    <label htmlFor="gate-email" className="block text-[10px] font-bold uppercase tracking-wider text-slate-400 font-mono">
                      Email Address
                    </label>
                    <div className="relative mt-1">
                      <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-slate-400">
                        <Mail className="h-4 w-4" />
                      </span>
                      <input
                        id="gate-email"
                        type="email"
                        required
                        placeholder="example@trading.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="block w-full rounded-lg border border-slate-200 bg-white py-2.5 pr-3 pl-10 text-xs font-mono outline-none transition focus:border-[#10B981] dark:border-slate-800 dark:bg-slate-950 dark:text-white"
                      />
                    </div>
                  </div>

                  {/* PASSWORD */}
                  <div>
                    <label htmlFor="gate-password" className="block text-[10px] font-bold uppercase tracking-wider text-slate-400 font-mono">
                      Password
                    </label>
                    <div className="relative mt-1">
                      <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-slate-400">
                        <Lock className="h-4 w-4" />
                      </span>
                      <input
                        id="gate-password"
                        type="password"
                        required
                        placeholder="••••••••"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="block w-full rounded-lg border border-slate-200 bg-white py-2.5 pr-3 pl-10 text-xs font-mono outline-none transition focus:border-[#10B981] dark:border-slate-800 dark:bg-slate-950 dark:text-white"
                      />
                    </div>
                  </div>

                  {mode === 'signup' && (
                    <div className="flex items-start">
                      <input
                        id="gate-agree"
                        type="checkbox"
                        checked={agree}
                        onChange={(e) => setAgree(e.target.checked)}
                        className="mt-1 h-4 w-4 rounded border-slate-300 text-emerald-600 focus:ring-[#10B981] dark:border-slate-805 dark:bg-slate-950 cursor-pointer"
                      />
                      <label htmlFor="gate-agree" className="ml-2.5 text-[10px] leading-relaxed text-slate-400 font-sans">
                        I agree to keep trading simulated, utilize tight risk rules, and understand that registration defaults my profile level as Beginner (User).
                      </label>
                    </div>
                  )}

                  {error && (
                    <div className="rounded-lg bg-rose-50 p-2.5 text-xs text-rose-600 dark:bg-rose-955/30 dark:text-rose-400 font-semibold leading-relaxed">
                      Error: {error}
                    </div>
                  )}

                  {success && (
                    <div className="flex items-center gap-2 rounded-lg bg-[#10B981]/10 p-2.5 text-xs text-[#10B981] font-semibold">
                      <ShieldCheck className="h-4 w-4 shrink-0" />
                      <span>{success}</span>
                    </div>
                  )}

                  <button
                    id="btn-gate-submit"
                    type="submit"
                    className="mt-2 w-full cursor-pointer rounded-full bg-[#10B981] py-3 text-xs font-black text-black shadow-md hover:bg-[#059669] transition active:scale-98 uppercase tracking-widest flex items-center justify-center gap-1.5"
                  >
                    <span>{mode === 'signup' ? 'Register Account' : 'Authenticate License'}</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </form>

                <div className="mt-6 border-t border-slate-100 pt-4 text-center dark:border-slate-800">
                  <p className="text-xs text-slate-400 font-sans">
                    {mode === 'signup' ? 'Already registered an account?' : 'New student profile?'}
                    <button
                      id="btn-switch-gate-mode"
                      onClick={() => {
                        setMode(mode === 'signup' ? 'login' : 'signup');
                        setError('');
                        setSuccess('');
                      }}
                      className="ml-1.5 font-bold text-[#10B981] hover:underline cursor-pointer focus:outline-none"
                    >
                      {mode === 'signup' ? 'Log In here' : 'Register Profile'}
                    </button>
                  </p>
                </div>
              </>
            )}

            {/********** STEP 3: ACCOUNT COMPLETED + PENDING APPROVAL SCREEN **********/}
            {step === 'pending' && (
              <div className="text-center font-sans space-y-6 py-2">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-amber-500/10 text-amber-500">
                  <RefreshCw className="h-7 w-7 animate-spin" style={{ animationDuration: '6s' }} />
                </div>

                <div className="space-y-2">
                  <h2 className="text-2xl font-black tracking-tight text-slate-900 dark:text-white">
                    Registration Complete!
                  </h2>
                  <div className="inline-flex gap-1.5 px-3 py-1 bg-amber-500/10 text-amber-500 rounded-full text-[10.5px] font-mono tracking-wider items-center uppercase font-bold justify-center">
                    <div className="w-1.5 h-1.5 bg-amber-500 rounded-full animate-pulse" />
                    <span>Awaiting Admin Approval</span>
                  </div>
                </div>

                <div className="p-4 rounded-xl border border-slate-100 bg-slate-50 dark:border-slate-800 dark:bg-slate-950/50 text-left text-xs space-y-2.5 text-slate-500 dark:text-slate-400">
                  <p className="leading-relaxed">
                    Your profile has been created with a defaulted <strong className="font-bold text-[#10B981]">Beginner</strong> charting rank.
                  </p>
                  <p className="leading-relaxed text-[11px] border-t border-slate-150 dark:border-slate-900 pt-2 font-mono">
                    • Account Role: <strong className="text-slate-750 dark:text-white font-semibold">User</strong> <br />
                    • Username: <strong className="text-slate-755 dark:text-white font-semibold">{username || email.split('@')[0]}</strong> <br />
                    • Email Registry: <strong className="text-slate-755 dark:text-white font-semibold">{pendingUserEmail || email}</strong> <br />
                    • Phone Registry: <strong className="text-slate-755 dark:text-white font-semibold">{phone || 'N/A'}</strong>
                  </p>
                  <p className="text-[10px] text-slate-450 italic leading-snug">
                    Admin Option: As requested by the portal head, please access the "Access Desk" button at the bottom of the landing page, input passcode 2208, and authorize this pending user account.
                  </p>
                </div>

                {error && (
                  <p className="rounded-lg bg-rose-50 dark:bg-rose-955/35 text-rose-650 dark:text-rose-400 p-2.5 text-xs font-semibold leading-relaxed">
                    {error}
                  </p>
                )}

                {success && (
                  <p className="rounded-lg bg-emerald-50 dark:bg-emerald-955/30 text-emerald-600 dark:text-[#10B981] p-2.5 text-xs font-semibold leading-relaxed">
                    {success}
                  </p>
                )}

                <div className="space-y-2">
                  <button
                    id="btn-check-approval"
                    onClick={checkApprovalStatus}
                    className="w-full py-3 px-4 bg-[#10B981] text-black font-black uppercase text-xs tracking-wider rounded-full hover:bg-[#059669] transition active:scale-98 cursor-pointer flex items-center justify-center gap-2"
                  >
                    <RefreshCw className="h-4 w-4 shrink-0" />
                    <span>Check Approval Status</span>
                  </button>

                  <button
                    id="btn-logout-pending"
                    onClick={() => {
                      setStep('form');
                      setMode('login');
                      setError('');
                      setSuccess('');
                    }}
                    className="w-full py-2 bg-transparent text-slate-400 hover:text-white text-xs font-bold font-mono uppercase tracking-widest cursor-pointer flex items-center justify-center gap-1 focus:outline-none"
                  >
                    <LogOut className="h-4 w-4 shrink-0" />
                    <span>Log Out / Login screen</span>
                  </button>
                </div>
              </div>
            )}

          </div>
        </div>

      </div>
    </div>
  );
}
