import React, { useState } from 'react';
import { 
  Twitter, 
  Linkedin, 
  Youtube, 
  Send, 
  Clock, 
  Calendar, 
  MessageSquare, 
  GraduationCap, 
  CheckCircle,
  TrendingUp,
  BrainCircuit,
  CornerDownLeft
} from 'lucide-react';
import { Mentor } from '../types';
import { mentor as defaultMentor } from '../data';

interface MentorViewProps {
  mentorsList: Mentor[];
}

export default function MentorView({ mentorsList }: MentorViewProps) {
  const [activeMentorIdx, setActiveMentorIdx] = useState(0);
  
  // Dynamic safe index boundary check
  const actualIndex = activeMentorIdx < mentorsList.length ? activeMentorIdx : 0;
  const activeMentor = mentorsList[actualIndex] || mentorsList[0] || defaultMentor;

  // Booking strategy state
  const [bookingDate, setBookingDate] = useState('');
  const [bookingTimeSlot, setBookingTimeSlot] = useState('');
  const [bookingFocus, setBookingFocus] = useState('');
  const [bookingBrief, setBookingBrief] = useState('');
  const [bookingSuccess, setBookingSuccess] = useState('');
  
  // Q&A Simulator state
  const [studentQuestion, setStudentQuestion] = useState('');
  const [alexanderReplying, setAlexanderReplying] = useState(false);
  const [alexanderAnswer, setAlexanderAnswer] = useState('');

  const timeSlots = [
    { value: 'morning_slot', label: 'Morning Session (09:00 AM - 11:00 AM UTC)' },
    { value: 'evening_slot', label: 'Evening Session (07:00 PM - 09:00 PM UTC)' },
    { value: 'night_slot', label: 'Night Session (10:00 PM - 11:30 PM UTC)' }
  ];

  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!bookingDate || !bookingTimeSlot || !bookingFocus) {
      alert('Please fill out all session booking questions.');
      return;
    }

    setBookingSuccess(`Your free live support and portfolio audit session has been booked with ${activeMentor.name}! We will meet with you live on ${bookingDate} to address "${bookingFocus}". Check your email for joining coordinates.`);
    
    // Clear form
    setBookingDate('');
    setBookingTimeSlot('');
    setBookingFocus('');
    setBookingBrief('');

    // Clear alert after some time
    setTimeout(() => {
      setBookingSuccess('');
    }, 6000);
  };

  const handleAskAlexander = (e: React.FormEvent) => {
    e.preventDefault();
    if (!studentQuestion.trim()) return;

    setAlexanderReplying(true);
    setAlexanderAnswer('');

    // Dynamic answer matching selected mentor name
    let reply = `Hello from ${activeMentor.name}! Thank you for the question. Let's simplify: focus heavily on drawing naked support-resistance levels first. Don't clutter your space with unneeded indicator signals. Confidence is built on the hard metrics of screens and discipline.`;

    const qLower = studentQuestion.toLowerCase();
    if (qLower.includes('loss') || qLower.includes('risk') || qLower.includes('drawdown')) {
      reply = `According to ${activeMentor.name}'s strategy, risk protection covers 95% of sustainable trading success. We strongly recommend risking no more than 1% of total account capital on single assets. Use our real-time risk sizing calculator.`;
    } else if (qLower.includes('crypto') || qLower.includes('btc') || qLower.includes('bitcoin')) {
      reply = `Crypto projects are fantastic for learning structure. ${activeMentor.name} recommends beginning with static spot accumulation along higher-timeframe boundaries rather than over-leveraging futures.`;
    } else if (qLower.includes('indicator') || qLower.includes('rsi') || qLower.includes('ema')) {
      reply = `${activeMentor.name} teaches that indicators are delayed derivatives of raw price. Clean price charts, candle components, and breakout zones are the true indicators. Master price action before loading indicators.`;
    }

    setTimeout(() => {
      setAlexanderReplying(false);
      setAlexanderAnswer(reply);
    }, 1100);
  };

  return (
    <div id="mentor-view" className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 bg-slate-50 dark:bg-slate-950 transition-colors duration-200">
      
      {/* SECTION TOP HEADER */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
        <div className="text-left max-w-2xl space-y-3">
          <span className="text-xs font-bold uppercase tracking-widest text-[#10B981] font-mono">
            Instruction Directory & Support Desk
          </span>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-slate-900 dark:text-white">
            Our Mentors & Advisors
          </h1>
          <p className="text-slate-500 dark:text-slate-450 leading-relaxed font-sans text-sm sm:text-base">
            SA Trading Academy veterans and mentors are active daily to streamline your technical analysis journey with zero confusing jargon or assumptions.
          </p>
        </div>

        {/* Dynamic Selector Badges */}
        <div className="flex flex-wrap gap-2 justify-start font-sans">
          <span className="text-[10px] font-bold text-slate-450 uppercase tracking-widest block w-full text-left font-mono">Select Active Instructor:</span>
          {mentorsList.map((m, idx) => (
            <button
              id={`mentor-pill-${idx}`}
              key={idx}
              onClick={() => {
                setActiveMentorIdx(idx);
                setAlexanderAnswer('');
              }}
              className={`cursor-pointer px-4.5 py-2.5 rounded-full text-xs font-bold transition flex items-center gap-2 border ${
                idx === actualIndex
                  ? 'bg-[#10B981] text-black border-[#10B981] shadow-lg shadow-[#10B981]/10'
                  : 'bg-white text-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:border-slate-800'
              }`}
            >
              <div className="h-2 w-2 rounded-full bg-indigo-505 bg-current shrink-0" />
              <span>{m.name}</span>
            </button>
          ))}
        </div>
      </div>

      {/* DETAILED PROFILE AND GRID INFO */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start font-sans">
        
        {/* PROFILE CARD BACKGROUND AND BASICS (LHS) */}
        <div className="lg:col-span-5 space-y-6">
          <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white p-6 shadow-md dark:border-slate-850 dark:bg-slate-900 text-left">
            <div className="relative group overflow-hidden rounded-xl bg-slate-950 h-80">
              <img
                src={activeMentor.images}
                alt={activeMentor.name}
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover transition-all duration-505 scale-100 group-hover:scale-102"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=400";
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent" />
              <div className="absolute bottom-5 left-5 right-5 text-white">
                <span className="text-xs font-mono font-bold text-[#10B981] tracking-widest uppercase">{activeMentor.role}</span>
                <h2 className="text-2.5xl font-black mt-1 leading-none">{activeMentor.name}</h2>
              </div>
            </div>

            <div className="mt-6 space-y-4 text-xs text-slate-600 dark:text-slate-300">
              <div className="flex gap-2 items-center">
                <Clock className="h-4 w-4 text-[#10B981] shrink-0" />
                <span className="font-semibold text-slate-950 dark:text-white">Experience:</span>
                <span>{activeMentor.experience}</span>
              </div>
              
              <div className="flex gap-2 items-center">
                <GraduationCap className="h-4 w-4 text-[#10B981] shrink-0" />
                <span className="font-semibold text-slate-950 dark:text-white">Mission:</span>
                <span>{activeMentor.education}</span>
              </div>

              {/* Verified badges */}
              <div className="flex items-center gap-2 pt-2 border-t border-slate-100 dark:border-slate-800 font-mono">
                <span className="inline-flex items-center gap-1.5 bg-emerald-50 text-emerald-800 px-2 py-0.5 rounded font-bold dark:bg-emerald-950/50 dark:text-emerald-450 uppercase text-[9px]">
                  <CheckCircle className="h-3 w-3" /> Trusted Guide
                </span>
                <span className="inline-flex items-center gap-1.5 bg-emerald-50 text-emerald-800 px-2 py-0.5 rounded font-bold dark:bg-emerald-950/50 dark:text-emerald-450 uppercase text-[9px]">
                  <TrendingUp className="h-3 w-3" /> Market Expert
                </span>
              </div>
            </div>

            {/* Social Links detailed widgets */}
            <div className="mt-6 flex justify-between items-center pt-5 border-t border-slate-100 dark:border-slate-800">
              <span className="text-[10px] font-bold text-slate-450 uppercase tracking-widest font-mono">SOCIAL CHANNELS</span>
              <div className="flex space-x-2">
                <a href={activeMentor.socials.youtube || "https://youtube.com"} target="_blank" rel="noreferrer" className="flex h-8 w-8 items-center justify-center rounded-lg bg-slate-50 text-slate-400 hover:text-[#10B981] hover:bg-slate-100 dark:bg-slate-950 dark:hover:bg-slate-850 dark:hover:text-[#10B981] transition" title="YouTube Channel">
                  <Youtube className="h-4 w-4" />
                </a>
                <a href={activeMentor.socials.telegram || "https://t.me"} target="_blank" rel="noreferrer" className="flex h-8 w-8 items-center justify-center rounded-lg bg-slate-50 text-slate-400 hover:text-[#10B981] hover:bg-slate-100 dark:bg-slate-950 dark:hover:bg-slate-850 dark:hover:text-[#10B981] transition" title="Telegram Channel">
                  <Send className="h-4 w-4" />
                </a>
              </div>
            </div>
          </div>

          {/* BIO ACCORDION / QUOTE BLOCK */}
          <div className="bg-emerald-500/5 dark:bg-emerald-500/5 p-6 rounded-2xl border border-emerald-100 dark:border-emerald-950 text-left">
            <span className="text-[10px] font-bold text-[#10B981] uppercase tracking-widest font-mono">Academic Mindset</span>
            <p className="mt-2 text-sm italic font-medium text-slate-700 dark:text-slate-350 leading-relaxed">
              "{activeMentor.bio || "Observe structural price breaks, define support buffers patiently, and stay detached from emotional market noise."}"
            </p>
            <p className="mt-3 text-right text-xs font-bold text-[#10B981]">— Actionable Advisory</p>
          </div>
        </div>

        {/* SKILLS PROFILE & INTERACTIVE LAB PORTALS (RHS) */}
        <div className="lg:col-span-7 space-y-8 text-left">
          
          {/* SKILLS GAUGES SECTION */}
          <div className="p-6 rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-850 dark:bg-slate-900">
            <h3 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <BrainCircuit className="h-5 w-5 text-[#10B981]" />
              <span>Core Expertise</span>
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">Our primary specializations built directly into weekly student instruction schedules.</p>
            
            <div className="mt-6 space-y-4">
              {activeMentor.skills.map((skill, index) => (
                <div key={index} className="space-y-1.5">
                  <div className="flex justify-between items-center text-xs">
                    <span className="font-semibold text-slate-700 dark:text-slate-350">{skill.name}</span>
                    <span className="font-mono text-[#10B981] font-bold">{skill.percentage}% Mastery</span>
                  </div>
                  {/* Gauge Bar */}
                  <div className="h-2 w-full rounded bg-slate-100 dark:bg-slate-950 overflow-hidden">
                    <div 
                      className="h-full bg-[#10B981] rounded transition-all duration-1000"
                      style={{ width: `${skill.percentage}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* INTERACTIVE ASK ALEXANDER QUESTION LAB */}
          <div className="p-6 rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-850 dark:bg-slate-900">
            <h3 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <MessageSquare className="h-5 w-5 text-[#10B981]" />
              <span>Ask {activeMentor.name}</span>
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              Ask any question regarding leverage risk, spot portfolios, or technical candle strategies below to receive direct guidance:
            </p>

            <form onSubmit={handleAskAlexander} className="mt-4 space-y-3.5">
              <div className="flex gap-2 font-sans">
                <input
                  id="alex-ask-input"
                  type="text"
                  placeholder={`Send a question directly to ${activeMentor.name}...`}
                  required
                  value={studentQuestion}
                  onChange={(e) => setStudentQuestion(e.target.value)}
                  className="flex-grow rounded-lg border border-slate-200 bg-white py-2 px-3 text-xs outline-none focus:border-[#10B981] dark:border-slate-800 dark:bg-slate-950 dark:text-white"
                />
                <button
                  id="btn-alex-ask-submit"
                  type="submit"
                  className="rounded-lg bg-[#10B981] flex items-center justify-center px-4 py-2 text-xs font-bold text-black hover:bg-[#059669] active:scale-98 cursor-pointer"
                >
                  <Send className="h-3.5 w-3.5" />
                </button>
              </div>

              {alexanderReplying && (
                <div className="flex items-center gap-2 text-xs text-slate-500 font-mono italic">
                  <span className="h-2 w-2 rounded-full bg-[#10B981] animate-ping" />
                  <span>Analyzing question...</span>
                </div>
              )}

              {alexanderAnswer && (
                <div className="rounded-lg bg-slate-900/5 dark:bg-slate-950 p-4 border border-slate-200 dark:border-slate-850 animate-fade-in">
                  <div className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-[#10B981] font-mono">
                    <CornerDownLeft className="h-3.5 w-3.5 rotate-180" />
                    <span>Advisor Response</span>
                  </div>
                  <p className="mt-2 text-xs text-left dark:text-slate-300 text-slate-700 leading-relaxed font-sans scrollbar-hide">
                    {alexanderAnswer}
                  </p>
                </div>
              )}
            </form>
          </div>

          {/* INTERACTIVE BOOKING FORM */}
          <div className="p-6 rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-850 dark:bg-slate-900">
            <h3 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <Calendar className="h-5 w-5 text-[#10B981]" />
              <span>Book a Free Support Session with {activeMentor.name}</span>
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              Need direct visual guidance? Request a 1-on-1 support session with us below:
            </p>

            <form onSubmit={handleBookingSubmit} className="mt-6 space-y-4 font-sans">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] font-semibold text-slate-400 uppercase tracking-widest font-mono">Select Date</label>
                  <input
                    id="booking-date-input"
                    required
                    type="date"
                    value={bookingDate}
                    onChange={(e) => setBookingDate(e.target.value)}
                    className="block w-full mt-1.5 rounded-lg border border-slate-200 bg-white py-2 px-3 text-xs font-mono outline-none dark:border-slate-800 dark:bg-slate-950 dark:text-white"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-semibold text-slate-400 uppercase tracking-widest font-mono">Preferable Time Slot</label>
                  <select
                    id="booking-timeslot-select"
                    required
                    value={bookingTimeSlot}
                    onChange={(e) => setBookingTimeSlot(e.target.value)}
                    className="block w-full mt-1.5 rounded-lg border border-slate-200 bg-white py-2 px-3 text-xs outline-none dark:border-slate-800 dark:bg-slate-950 dark:text-white"
                  >
                    <option value="">Choose a comfortable slot...</option>
                    {timeSlots.map((ts) => (
                      <option key={ts.value} value={ts.value}>{ts.label}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-semibold text-slate-400 uppercase tracking-widest font-mono">Support Subject Area</label>
                <select
                  id="booking-focus-select"
                  required
                  value={bookingFocus}
                  onChange={(e) => setBookingFocus(e.target.value)}
                  className="block w-full mt-1.5 rounded-lg border border-slate-200 bg-white py-2 px-3 text-xs outline-none dark:border-slate-800 dark:bg-slate-950 dark:text-white"
                >
                  <option value="">Select subject...</option>
                  <option value="Basic Introduction to Charts">Introduction to Candlestick Reading</option>
                  <option value="Crypto spot balance and safety">Crypto Wallets & Account Security</option>
                  <option value="Technical Trendline Drawing">Support & Resistance Trendlines</option>
                  <option value="Risk and size calculator usage">Leverage & Lot sizing</option>
                </select>
              </div>

              <div>
                <label className="block text-[10px] font-semibold text-slate-400 uppercase tracking-widest font-mono">Add Brief Details (Optionally include WhatsApp ID/Email)</label>
                <textarea
                  id="booking-brief-textarea"
                  rows={2}
                  placeholder="Describe your current bottleneck in a few words..."
                  value={bookingBrief}
                  onChange={(e) => setBookingBrief(e.target.value)}
                  className="block w-full mt-1.5 rounded-lg border border-slate-200 bg-white py-2 px-3 text-xs outline-none dark:border-slate-800 dark:bg-slate-950 dark:text-white"
                />
              </div>

              {bookingSuccess && (
                <div className="rounded-lg bg-emerald-50 p-4 border border-emerald-100 text-xs text-emerald-800 dark:bg-emerald-950/20 dark:border-emerald-900/30 dark:text-emerald-400 flex items-start gap-2 animate-fade-in leading-relaxed">
                  <CheckCircle className="h-4.5 w-4.5 text-emerald-500 shrink-0 mt-0.5" />
                  <span>{bookingSuccess}</span>
                </div>
              )}

              <button
                id="btn-booking-submit"
                type="submit"
                className="w-full text-center py-3 bg-[#10B981] text-black rounded-full text-xs font-black uppercase tracking-wider hover:bg-[#059669] transition active:scale-98 cursor-pointer"
              >
                Request Live Zoom Support with {activeMentor.name}
              </button>
            </form>
          </div>

        </div>
      </div>

    </div>
  );
}
