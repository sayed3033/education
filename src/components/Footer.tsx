import React, { useState } from 'react';
import { Mail, Twitter, Linkedin, Youtube, Send, ShieldAlert, BadgeCheck } from 'lucide-react';
import SALogo from './SALogo';

interface FooterProps {
  setActiveTab: (tab: string) => void;
}

export default function Footer({ setActiveTab }: FooterProps) {
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [error, setError] = useState('');

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!newsletterEmail || !newsletterEmail.includes('@')) {
      setError('Please enter a valid email address.');
      return;
    }
    setSubscribed(true);
    setNewsletterEmail('');
    setTimeout(() => setSubscribed(false), 5000); // Dissolve message
  };

  return (
    <footer className="bg-slate-900 text-slate-305 text-slate-300 border-t border-slate-800 transition-colors">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-4 lg:grid-cols-4">
          
          {/* Column 1: Logo & Vision */}
          <div className="space-y-4 col-span-1 md:col-span-1">
            <div className="flex items-center gap-2">
              <SALogo variant="compact" />
              <span className="font-sans text-base font-black tracking-tight text-white uppercase">
                SA Trading <span className="text-[#10B981] font-bold lowercase text-xs tracking-widest pl-1">academy</span>
              </span>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed font-sans">
              Learn Trading & Earn With Confidence with SA Trading. Start your trading journey and learn everything from Basic to Advanced levels in a direct and beginner-friendly way. Our goal is to make professional price action fully understandable.
            </p>
            <div className="flex space-x-3 pt-2">
              <a href="#" className="flex h-8 w-8 items-center justify-center rounded bg-slate-800 text-slate-400 hover:text-white transition">
                <Twitter className="h-4 w-4" />
              </a>
              <a href="#" className="flex h-8 w-8 items-center justify-center rounded bg-slate-800 text-slate-400 hover:text-white transition">
                <Linkedin className="h-4 w-4" />
              </a>
              <a href="#" className="flex h-8 w-8 items-center justify-center rounded bg-slate-850 bg-slate-800 text-slate-400 hover:text-white transition">
                <Youtube className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Column 2: Hub Navigation */}
          <div className="col-span-1">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 font-mono">Academy Hubs</h3>
            <ul className="mt-4 space-y-2 text-sm">
              <li>
                <button 
                  onClick={() => setActiveTab('home')}
                  className="hover:text-white transition text-slate-400 cursor-pointer text-left"
                >
                  Home Portal
                </button>
              </li>
              <li>
                <button 
                  onClick={() => setActiveTab('courses')}
                  className="hover:text-white transition text-slate-400 cursor-pointer text-left"
                >
                  Trading Courses
                </button>
              </li>
              <li>
                <button 
                  onClick={() => setActiveTab('mentor')}
                  className="hover:text-white transition text-slate-400 cursor-pointer text-left"
                >
                  Our Mentors & Support
                </button>
              </li>
              <li>
                <button 
                  onClick={() => setActiveTab('contact')}
                  className="hover:text-white transition text-slate-400 cursor-pointer text-left"
                >
                  Help Desk Support
                </button>
              </li>
            </ul>
          </div>

          {/* Column 3: Legal Disclosures */}
          <div className="col-span-1">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 font-mono">Risk Disclaimer Notice</h3>
            <ul className="mt-4 space-y-3.5 text-xs text-slate-401 text-slate-400 leading-relaxed">
              <li className="flex gap-1.5 items-start">
                <ShieldAlert className="mt-0.5 h-3.5 w-3.5 text-amber-500 shrink-0" />
                <span>Financial trading in forex, speculative coins, and assets holds high liquidity risk. Never trade with borrowed funds or money you cannot afford to lose.</span>
              </li>
              <li>
                <span>Our candlestick sandbox and calculator tools are for simulated practice only. No real capital loss risk is present during educational training.</span>
              </li>
            </ul>
          </div>

          {/* Column 4: Newsletter */}
          <div className="col-span-1">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 font-mono">Free Weekly Newsletter</h3>
            <p className="mt-2 text-xs text-slate-400 leading-relaxed font-sans">
              Subscribe to receive weekly candlestick cheat sheets, technical market updates, and live webinar schedule alerts directly to your inbox.
            </p>
            <form onSubmit={handleSubscribe} className="mt-4 flex flex-col gap-2">
              <div className="relative">
                <input
                  id="newsletter-email-input"
                  type="email"
                  placeholder="yourname@email.com"
                  required
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  className="w-full rounded bg-slate-800 px-3 py-2 text-xs text-white outline-none placeholder-slate-500 border border-slate-700/80 focus:border-[#10B981]"
                />
                <button
                  id="btn-newsletter-submit"
                  type="submit"
                  className="absolute right-1 top-1 bottom-1 flex items-center justify-center rounded bg-[#10B981] px-2.5 text-black hover:bg-[#059669] transition cursor-pointer"
                >
                  <Send className="h-3 w-3" />
                </button>
              </div>
              {error && <p className="text-[10px] text-rose-400 font-mono">{error}</p>}
              {subscribed && (
                <div className="flex items-center gap-1 text-[11px] text-emerald-400 font-mono animate-fade-in">
                  <BadgeCheck className="h-3.5 w-3.5 shrink-0" />
                  <span>Successfully Subscribed!</span>
                </div>
              )}
            </form>
          </div>
        </div>

        {/* BOTTOM SECTION */}
        <div className="mt-8 border-t border-slate-800 pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 font-sans">
          <p>© 2026 SA Trading Academy. All rights reserved globally.</p>
          <div className="mt-2 sm:mt-0 flex items-center space-x-4">
            <a href="#" className="hover:underline hover:text-slate-400">Risk Disclosure Statement</a>
            <a href="#" className="hover:underline hover:text-slate-400">Privacy Policy</a>
            <a href="#" className="hover:underline hover:text-slate-400">Terms of Use</a>
            <button 
              id="secret-admin-link"
              onClick={() => setActiveTab('admin')} 
              className="text-slate-800 hover:text-slate-500 dark:text-slate-900 dark:hover:text-slate-700 transition duration-150 text-[10px] font-mono leading-none cursor-pointer focus:outline-none"
              title="Core System Access"
            >
              • Access Desk
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
