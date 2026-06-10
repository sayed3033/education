import React, { useState } from 'react';
import { User as UserIcon, Mail, Phone, MapPin, Image as ImageIcon, CheckCircle, Shield, ArrowLeft, Video, Radio, Clock, ExternalLink, Calendar, Lock } from 'lucide-react';
import { User } from '../types';

interface ProfileViewProps {
  user: User;
  onUpdateUser: (userData: User) => void;
  setActiveTab: (tab: string) => void;
}

const PRESET_AVATARS = [
  'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200',
  'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200',
  'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=200',
  'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=200',
  'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=200',
  'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=200',
];

export default function ProfileView({ user, onUpdateUser, setActiveTab }: ProfileViewProps) {
  const [fullName, setFullName] = useState(user.fullName || '');
  const [email, setEmail] = useState(user.email || '');
  const [phoneNumber, setPhoneNumber] = useState(user.phoneNumber || '');
  const [address, setAddress] = useState(user.address || '');
  const [profilePic, setProfilePic] = useState(user.profilePic || '');
  const [successMsg, setSuccessMsg] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [myTransactions, setMyTransactions] = useState<any[]>([]);
  const [liveSessions, setLiveSessions] = useState<any[]>([]);

  React.useEffect(() => {
    const rawTx = localStorage.getItem('sa-academy-transactions');
    if (rawTx) {
      try {
        const parsed = JSON.parse(rawTx);
        if (Array.isArray(parsed)) {
          const filtered = parsed.filter(t => 
            t.studentUsername === user.username || 
            (t.studentEmail && t.studentEmail.toLowerCase() === user.email?.toLowerCase())
          );
          setMyTransactions(filtered);
        }
      } catch (e) {
        console.error(e);
      }
    }

    const syncLiveClasses = () => {
      const rawLive = localStorage.getItem('sa-academy-live-classes');
      if (rawLive) {
        try {
          const parsed = JSON.parse(rawLive);
          if (Array.isArray(parsed)) {
            setLiveSessions(parsed);
          }
        } catch (e) {
          console.error(e);
        }
      }
    };
    syncLiveClasses();
    window.addEventListener('user-sync', syncLiveClasses);
    return () => {
      window.removeEventListener('user-sync', syncLiveClasses);
    };
  }, [user.username, user.email]);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setSuccessMsg('');
    setErrorMsg('');

    if (!email) {
      setErrorMsg('Email address is mandatory.');
      return;
    }

    const updatedUser: User = {
      ...user,
      fullName,
      email,
      phoneNumber,
      address,
      profilePic,
    };

    // 1. Update session user state
    onUpdateUser(updatedUser);

    // 2. Sync with sa-academy-all-users so AdminView displays updated details
    const savedAllUsers = localStorage.getItem('sa-academy-all-users');
    if (savedAllUsers) {
      try {
        const usersList = JSON.parse(savedAllUsers);
        if (Array.isArray(usersList)) {
          const updatedList = usersList.map((u: any) => {
            // Match by username (unique identifier)
            if (u.username === user.username) {
              return {
                ...u,
                email: email,
                phoneNumber: phoneNumber,
                profilePic: profilePic,
                fullName: fullName,
                address: address,
                // keep other attributes
              };
            }
            return u;
          });
          localStorage.setItem('sa-academy-all-users', JSON.stringify(updatedList));
        }
      } catch (e) {
        console.error('Error syncing user settings with global system roster:', e);
      }
    }

    setSuccessMsg('Your User Profile Settings have been updated and saved locally! 🎉');
    setTimeout(() => {
      setSuccessMsg('');
    }, 4000);
  };

  const selectAvatar = (url: string) => {
    setProfilePic(url);
  };

  return (
    <div id="profile-custom-desk" className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8 font-sans">
      
      {/* Return Navigation */}
      <div className="flex items-center justify-between mb-8">
        <button
          onClick={() => setActiveTab('home')}
          className="flex items-center gap-1.5 text-xs font-bold text-slate-500 hover:text-slate-900 dark:hover:text-white transition cursor-pointer"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Home</span>
        </button>
        <span className="text-[10px] font-mono font-bold tracking-widest text-[#10B981] bg-[#10B981]/10 px-3 py-1 rounded-full uppercase">
          Client Terminal Account
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* PROFILE SIDEBAR PREVIEW CARD */}
        <div className="lg:col-span-4 space-y-6">
          <div className="rounded-2xl border border-slate-200 dark:border-slate-850 bg-white dark:bg-slate-900 overflow-hidden text-center shadow-lg p-6">
            <div className="relative mx-auto h-24 w-24 rounded-full border-2 border-[#10B981] p-1 overflow-hidden shrink-0">
              {profilePic ? (
                <img
                  src={profilePic}
                  alt={user.username}
                  className="h-full w-full rounded-full object-cover"
                  referrerPolicy="no-referrer"
                  onError={() => setProfilePic('')}
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center rounded-full bg-indigo-150 dark:bg-slate-800 text-slate-600 dark:text-slate-400">
                  <UserIcon className="h-10 w-10" />
                </div>
              )}
            </div>

            <h3 className="mt-4 text-lg font-extrabold text-slate-900 dark:text-white">
              {fullName || user.username}
            </h3>
            <p className="text-xs font-semibold text-slate-400 font-mono mt-0.5">
              @{user.username}
            </p>

            <div className="mt-4 flex flex-col gap-2">
              <span className={`inline-flex items-center justify-center gap-1.5 px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider rounded-lg font-mono ${
                user.status === 'pending'
                  ? 'bg-rose-500/10 text-rose-500 border border-rose-500/20'
                  : 'bg-[#10B981]/10 text-[#10B981] border border-[#10B981]/20'
              }`}>
                <Shield className="h-3.5 w-3.5" />
                {user.status === 'pending' ? 'Unverified Student' : 'Verified Student'}
              </span>
            </div>

            <div className="mt-6 border-t border-slate-100 dark:border-slate-800/60 pt-4 text-left space-y-3">
              <div className="flex items-start gap-2.5 text-xs text-slate-500 dark:text-slate-400">
                <Mail className="h-4 w-4 text-[#10B981] shrink-0 mt-0.5" />
                <div className="break-all">
                  <p className="font-bold text-slate-400 text-[10px] uppercase font-mono tracking-wider">Email Contact</p>
                  <p className="text-slate-700 dark:text-slate-250 font-medium">{email || 'Not configured'}</p>
                </div>
              </div>
              
              <div className="flex items-start gap-2.5 text-xs text-slate-500 dark:text-slate-400">
                <Phone className="h-4 w-4 text-[#10B981] shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold text-slate-400 text-[10px] uppercase font-mono tracking-wider">SMS / Phone</p>
                  <p className="text-slate-700 dark:text-slate-250 font-medium">{phoneNumber || 'N/A'}</p>
                </div>
              </div>

              <div className="flex items-start gap-2.5 text-xs text-slate-500 dark:text-slate-400">
                <MapPin className="h-4 w-4 text-[#10B981] shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold text-slate-400 text-[10px] uppercase font-mono tracking-wider">Academy Billing Address</p>
                  <p className="text-slate-700 dark:text-slate-250 font-medium line-clamp-2">{address || 'No location configured'}</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* CUSTOMIZE SETTINGS CONTENT PANEL */}
        <div className="lg:col-span-8">
          <div className="rounded-2xl border border-slate-202 dark:border-slate-850 bg-white dark:bg-slate-900 shadow-xl p-6 md:p-8 text-left">
            <h2 className="text-xl font-black text-slate-900 dark:text-white flex items-center gap-2 border-b border-slate-100 dark:border-slate-800 pb-4">
              <UserIcon className="h-5 w-5 text-[#10B981]" />
              <span>Modify Student Security & Credentials</span>
            </h2>

            {successMsg && (
              <div className="mt-4 p-3 bg-emerald-500/10 border border-[#10B981]/30 text-[#10B981] text-xs font-bold rounded-lg flex items-center gap-2">
                <CheckCircle className="h-4.5 w-4.5" />
                <span>{successMsg}</span>
              </div>
            )}

            {errorMsg && (
              <div className="mt-4 p-3 bg-rose-500/10 border border-rose-500/30 text-rose-500 text-xs font-bold rounded-lg">
                <span>{errorMsg}</span>
              </div>
            )}

            <form onSubmit={handleSave} className="mt-6 space-y-6">
              
              {/* Profile Image input from device directly */}
              <div>
                <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-400 font-mono">
                  Profile Avatar Picture (Direct Device Upload)
                </label>
                <div className="mt-2 flex flex-col sm:flex-row gap-4 items-center">
                  <div className="w-16 h-16 rounded-full border-2 border-[#10B981] bg-slate-100 overflow-hidden shrink-0 flex items-center justify-center shadow-sm relative group">
                    {profilePic ? (
                      <img src={profilePic} alt="avatar" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                    ) : (
                      <UserIcon className="h-7 w-7 text-slate-400" />
                    )}
                  </div>
                  <div className="w-full">
                    <label 
                      htmlFor="user-profile-file-upload" 
                      className="flex flex-col items-center justify-center w-full h-24 border-2 border-dashed border-slate-300 dark:border-slate-800 rounded-xl cursor-pointer bg-slate-50 dark:bg-slate-950 hover:bg-slate-100 dark:hover:bg-slate-900/60 transition"
                    >
                      <div className="flex flex-col items-center justify-center pt-3 pb-3">
                        <ImageIcon className="h-6 w-6 text-[#10B981] mb-1.5" />
                        <p className="text-[11px] text-slate-650 dark:text-slate-300 font-bold">
                          Click to select an image from your device
                        </p>
                        <p className="text-[9px] text-slate-450 mt-0.5">
                          PNG, JPG, JPEG or WEBP (Max 2MB)
                        </p>
                      </div>
                      <input 
                        id="user-profile-file-upload" 
                        type="file" 
                        accept="image/*" 
                        className="hidden" 
                        onChange={(e) => {
                          const file = e.target.files?.[0];
                          if (file) {
                            if (file.size > 2 * 1024 * 1024) {
                              setErrorMsg('Image size must be less than 2MB.');
                              return;
                            }
                            setErrorMsg('');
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
              </div>

              {/* Grid 2x2 for data fields */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-400 font-mono">
                    Full Name
                  </label>
                  <div className="mt-1.5 relative">
                    <input
                      id="user-fullname-input"
                      type="text"
                      placeholder="e.g., Sazzad Ahmed Sayem"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      className="block w-full rounded-lg border border-slate-200 bg-white py-2.5 px-3 text-xs outline-none focus:border-[#10B981] dark:border-slate-800 dark:bg-slate-950 dark:text-white font-medium"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-400 font-mono">
                    Email Address *
                  </label>
                  <div className="mt-1.5 relative">
                    <input
                      id="user-email-input"
                      type="email"
                      required
                      placeholder="address@domain.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="block w-full rounded-lg border border-slate-200 bg-white py-2.5 px-3 text-xs outline-none focus:border-[#10B981] dark:border-slate-800 dark:bg-slate-950 dark:text-white font-mono"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-400 font-mono">
                    Phone Number
                  </label>
                  <div className="mt-1.5 relative">
                    <input
                      id="user-phone-input"
                      type="text"
                      placeholder="e.g., +880 1711-223344"
                      value={phoneNumber}
                      onChange={(e) => setPhoneNumber(e.target.value)}
                      className="block w-full rounded-lg border border-slate-200 bg-white py-2.5 px-3 text-xs outline-none focus:border-[#10B981] dark:border-slate-800 dark:bg-slate-950 dark:text-white font-mono"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-400 font-mono">
                    Academy Billing Address
                  </label>
                  <div className="mt-1.5 relative">
                    <input
                      id="user-address-input"
                      type="text"
                      placeholder="e.g., Banani, Dhaka, Bangladesh"
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      className="block w-full rounded-lg border border-slate-200 bg-white py-2.5 px-3 text-xs outline-none focus:border-[#10B981] dark:border-slate-800 dark:bg-slate-950 dark:text-white"
                    />
                  </div>
                </div>
              </div>

              {/* ACTION COMMAND BAR */}
              <div className="pt-4 flex items-center justify-end gap-3 border-t border-slate-100 dark:border-slate-800/60">
                <button
                  type="button"
                  onClick={() => setActiveTab('home')}
                  className="px-5 py-2.5 rounded-lg text-xs font-bold uppercase tracking-wider text-slate-500 hover:text-slate-900 dark:hover:text-white transition cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  id="btn-save-profile-customizations"
                  type="submit"
                  className="rounded-lg bg-[#10B981] px-6 py-2.5 text-xs uppercase tracking-widest font-black text-black shadow-md shadow-[#10B981]/15 transition hover:bg-[#059669] active:scale-98 cursor-pointer"
                >
                  Save Profile Settings 💾
                </button>
              </div>

            </form>
          </div>

          {/* MY COURSE TRANSACTIONS HISTORY */}
          <div className="mt-8 rounded-2xl border border-slate-202 dark:border-slate-850 bg-white dark:bg-slate-900 shadow-xl p-6 md:p-8 text-left">
            <h2 className="text-xl font-black text-slate-900 dark:text-white flex items-center gap-2 border-b border-slate-100 dark:border-slate-800 pb-4">
              <span className="text-lg">💳</span>
              <span>My Course Transactions & Enrollment Status</span>
            </h2>

            <p className="text-xs text-slate-555 dark:text-slate-400 mt-2 font-sans">
              All manually processed payments via bKash or Nagad are listed below. Once verified by our accounts department, your learning package access will be instantly unlocked.
            </p>

            {myTransactions.length > 0 ? (
              <div className="mt-6 space-y-4">
                {myTransactions.map((tx) => (
                  <div key={tx.id} className="p-4 rounded-xl border border-slate-150 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-950/20 flex flex-col md:flex-row md:items-center justify-between gap-4 font-sans text-xs">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="font-extrabold text-slate-900 dark:text-white text-sm">
                          {tx.courseTitle}
                        </span>
                        <span className={`inline-block px-2 py-0.5 rounded text-[9.5px] font-mono font-extrabold ${
                          tx.paymentMethod === 'bKash'
                            ? 'bg-[#E2125A]/10 text-[#E2125A]'
                            : 'bg-[#F15A22]/10 text-[#F15A22]'
                        }`}>
                          {tx.paymentMethod}
                        </span>
                      </div>
                      <div className="text-slate-500 text-[11px] font-mono flex flex-wrap gap-x-4 gap-y-1">
                        <span>📲 Sender Phone: <strong className="text-slate-700 dark:text-slate-300 font-bold">{tx.senderNumber}</strong></span>
                        <span>🔑 TrxID: <strong className="text-slate-700 dark:text-slate-300 font-bold uppercase">{tx.transactionId}</strong></span>
                        {tx.paymentScreenshot && (
                          <span className="flex items-center gap-1.5">
                            📸 Receipt: 
                            <a 
                              href={tx.paymentScreenshot} 
                              target="_blank" 
                              rel="noreferrer" 
                              className="underline text-[#10B981] font-bold hover:text-[#059669]"
                            >
                              [View Image]
                            </a>
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="flex items-center justify-between md:justify-end gap-4 shrink-0 border-t md:border-t-0 pt-3 md:pt-0 border-slate-150 dark:border-slate-800">
                      <div className="text-right">
                        <p className="text-[10px] uppercase font-mono text-slate-400">Total Price Paid</p>
                        <p className="text-sm font-extrabold text-[#10B981] font-mono">${tx.price} USD <span className="text-slate-450 font-medium text-[10px]">({tx.price * 120} BDT)</span></p>
                      </div>

                      <div>
                        {tx.status === 'approved' ? (
                          <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-3 py-1 text-[10px] font-extrabold text-emerald-700 dark:bg-emerald-950/30 dark:text-emerald-400 border border-emerald-555/20 uppercase tracking-wider">
                            ✓ Enrollment Active
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 px-3 py-1 text-[10px] font-extrabold text-amber-700 dark:bg-amber-950/30 dark:text-amber-400 border border-amber-500/20 uppercase tracking-wider animate-pulse">
                            ⏱ Under Review
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-10 mt-6 bg-slate-50 dark:bg-slate-950/50 rounded-xl border border-slate-100 dark:border-slate-850">
                <p className="text-xs text-slate-550 dark:text-slate-400 italic">
                  You have not submitted any course purchase transactions yet. Start learning today!
                </p>
                <button
                  type="button"
                  onClick={() => setActiveTab('courses')}
                  className="mt-4 inline-flex items-center gap-1 rounded-full bg-[#10B981] px-4 py-2 text-xs font-black text-black hover:bg-[#059669] transition cursor-pointer"
                >
                  Browse Available Courses 🚀
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
