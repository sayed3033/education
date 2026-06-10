import { useState } from 'react';
import { Menu, X, Sun, Moon, TrendingUp, LogOut, User as UserIcon } from 'lucide-react';
import { User } from '../types';
import SALogo from './SALogo';

interface NavbarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  user: User;
  onLogout: () => void;
  onOpenAuth: (mode: 'login' | 'signup') => void;
  theme: 'light' | 'dark';
  toggleTheme: () => void;
  isApproved?: boolean;
}

export default function Navbar({
  activeTab,
  setActiveTab,
  user,
  onLogout,
  onOpenAuth,
  theme,
  toggleTheme,
  isApproved,
}: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);

  const tabs = [
    { id: 'home', label: 'Home' },
    { id: 'courses', label: 'Courses' },
    { id: 'mentor', label: 'Mentors' },
    { id: 'contact', label: 'Contact Desk' },
  ];

  const handleTabClick = (tabId: string) => {
    setActiveTab(tabId);
    setIsOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 w-full border-b border-slate-200/80 bg-white/80 backdrop-blur-md dark:border-slate-800/80 dark:bg-slate-950/80 transition-colors duration-200">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* LOGO */}
        <div 
          onClick={() => handleTabClick('home')}
          className="flex cursor-pointer items-center gap-2"
        >
          <SALogo variant="compact" />
          <div className="flex flex-col">
            <span className="font-sans text-base font-black tracking-tight text-slate-900 dark:text-white uppercase leading-none">
              SA TRADING
            </span>
            <span className="text-[9px] font-bold tracking-widest text-[#10B981] uppercase block mt-0.5 leading-none">
              Academy
            </span>
          </div>
        </div>

        {/* DESKTOP NAV */}
        <nav className="hidden md:flex items-center gap-1">
          {tabs.map((tab) => (
            <button
              id={`nav-link-${tab.id}`}
              key={tab.id}
              onClick={() => handleTabClick(tab.id)}
              className={`relative px-4 py-2 text-sm font-medium rounded-lg transition-all cursor-pointer ${
                activeTab === tab.id
                  ? 'bg-slate-100 text-indigo-600 dark:bg-slate-900 dark:text-indigo-400'
                  : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-900/50 dark:hover:text-white'
              }`}
            >
              {tab.label}
              {activeTab === tab.id && (
                <span className="absolute bottom-1 left-4 right-4 h-0.5 rounded bg-indigo-600 dark:bg-indigo-400" />
              )}
            </button>
          ))}
        </nav>

        {/* CONTROLS */}
        <div className="hidden md:flex items-center gap-3">
          {/* Theme Toggle */}
          <button
            id="theme-toggle-desktop"
            onClick={toggleTheme}
            className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition hover:bg-slate-100 dark:border-slate-800 dark:text-slate-300 dark:hover:bg-slate-800"
            title={theme === 'light' ? 'Switch to Dark Mode' : 'Switch to Light Mode'}
          >
            {theme === 'light' ? <Moon className="h-4.5 w-4.5" /> : <Sun className="h-4.5 w-4.5" />}
          </button>

          {/* User Section */}
          {user.isLoggedIn ? (
            <div className="flex items-center gap-3 pl-2 border-l border-slate-200 dark:border-slate-800">
              <button
                onClick={() => handleTabClick('profile')}
                className="flex cursor-pointer items-center gap-2 hover:opacity-85 transition group text-left bg-transparent border-0 outline-none p-0"
                title="View & Edit Profile"
              >
                {user.profilePic ? (
                  <img
                    src={user.profilePic}
                    alt={user.username}
                    className="h-8 w-8 rounded-full border border-indigo-200/50 dark:border-indigo-800/50 object-cover shrink-0"
                    referrerPolicy="no-referrer"
                  />
                ) : (
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-indigo-100 font-bold text-indigo-600 dark:bg-indigo-950 dark:text-indigo-400 border border-indigo-200/50 dark:border-indigo-800/50">
                    <UserIcon className="h-4 w-4" />
                  </div>
                )}
                <div className="flex flex-col text-left">
                  <span className="text-[10px] font-bold text-[#10B981] uppercase tracking-wider leading-none">EDIT PROFILE</span>
                  <span className="text-sm font-bold text-slate-800 dark:text-slate-200 leading-normal group-hover:text-[#10B981] transition">{user.fullName || user.username}</span>
                </div>
              </button>
              <button
                id="btn-logout-desktop"
                onClick={onLogout}
                className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg text-slate-400 hover:bg-rose-50 hover:text-rose-600 dark:hover:bg-rose-950/20 dark:hover:text-rose-400 transition"
                title="Disconnect Terminal"
              >
                <LogOut className="h-4 w-4" />
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-2 pl-2 border-l border-slate-200 dark:border-slate-800">
              <button
                id="btn-login-desktop"
                onClick={() => onOpenAuth('login')}
                className="cursor-pointer px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider text-slate-700 hover:text-[#10B981] dark:text-slate-350 dark:hover:text-[#10B981] transition"
              >
                Sign In
              </button>
              <button
                id="btn-signup-desktop"
                onClick={() => onOpenAuth('signup')}
                className="cursor-pointer rounded-full bg-[#10B981] px-5 py-2 text-xs uppercase tracking-widest font-bold text-black shadow shadow-[#10B981]/15 transition hover:bg-[#059669] active:scale-98"
              >
                Get Started
              </button>
            </div>
          )}
        </div>

        {/* MOBILE TRIGGER & CONTROLS */}
        <div className="flex md:hidden items-center gap-2">
          {/* Theme Toggle Mobile */}
          <button
            id="theme-toggle-mobile"
            onClick={toggleTheme}
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-600 dark:border-slate-800 dark:text-slate-300"
          >
            {theme === 'light' ? <Moon className="h-4.5 w-4.5" /> : <Sun className="h-4.5 w-4.5" />}
          </button>

          {/* Hamburger */}
          <button
            id="hamburger-trigger"
            onClick={() => setIsOpen(!isOpen)}
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-600 dark:border-slate-800 dark:text-slate-300"
          >
            {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* MOBILE NAV PANEL */}
      {isOpen && (
        <div id="mobile-nav-panel" className="md:hidden border-t border-slate-100 bg-white dark:border-slate-900 dark:bg-slate-950 px-4 py-4 space-y-3 transition-all duration-200">
          <div className="flex flex-col space-y-1">
            {tabs.map((tab) => (
              <button
                id={`nav-link-mobile-${tab.id}`}
                key={tab.id}
                onClick={() => handleTabClick(tab.id)}
                className={`w-full text-left px-4 py-2.5 rounded-lg text-sm font-medium transition ${
                  activeTab === tab.id
                    ? 'bg-slate-100 text-indigo-600 dark:bg-slate-900 dark:text-indigo-400'
                    : 'text-slate-600 dark:text-slate-300'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="border-t border-slate-150 pt-3 dark:border-slate-900 space-y-2">
            {user.isLoggedIn ? (
              <div className="flex items-center justify-between px-4 py-2 bg-slate-50 dark:bg-slate-900 rounded-lg">
                <button
                  onClick={() => {
                    handleTabClick('profile');
                    setIsOpen(false);
                  }}
                  className="flex items-center gap-2 text-left hover:opacity-85 transition"
                >
                  {user.profilePic ? (
                    <img
                      src={user.profilePic}
                      alt={user.username}
                      className="h-7 w-7 rounded-full object-cover border border-[#10B981]"
                      referrerPolicy="no-referrer"
                    />
                  ) : (
                    <div className="flex h-7 w-7 items-center justify-center rounded-full bg-indigo-100 text-indigo-600 dark:bg-indigo-950 dark:text-indigo-400">
                      <UserIcon className="h-3.5 w-3.5" />
                    </div>
                  )}
                  <div className="flex flex-col">
                    <span className="text-[8px] font-mono font-bold text-[#10B981] leading-none uppercase">Profile</span>
                    <span className="text-sm font-bold text-slate-800 dark:text-slate-200 leading-tight">{user.fullName || user.username}</span>
                  </div>
                </button>
                <button
                  id="btn-logout-mobile"
                  onClick={() => {
                    onLogout();
                    setIsOpen(false);
                  }}
                  className="flex items-center gap-1 text-xs font-semibold text-rose-500 hover:text-rose-600"
                >
                  <LogOut className="h-3.5 w-3.5" />
                  <span>Exit</span>
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-2 px-2">
                <button
                  id="btn-login-mobile"
                  onClick={() => {
                    onOpenAuth('login');
                    setIsOpen(false);
                  }}
                  className="w-full text-center py-2 text-xs font-bold uppercase tracking-wider text-slate-700 bg-slate-100 dark:bg-white/5 dark:text-white rounded-full"
                >
                  Sign In
                </button>
                <button
                  id="btn-signup-mobile"
                  onClick={() => {
                    onOpenAuth('signup');
                    setIsOpen(false);
                  }}
                  className="w-full text-center py-2 text-xs font-bold uppercase tracking-widest text-black bg-[#10B981] rounded-full"
                >
                  Join Academy
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
