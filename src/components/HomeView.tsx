import { useState } from 'react';
import { motion } from 'motion/react';
import { 
  TrendingUp, 
  Tv, 
  ShieldAlert, 
  Users, 
  MessageSquare, 
  Award, 
  Check, 
  Star,
  ArrowRight,
  TrendingDown,
  Percent,
  Play
} from 'lucide-react';
import { Feature, Course, Review } from '../types';
import { features, reviews } from '../data';
import SALogo from './SALogo';

interface HomeViewProps {
  onJoinClick: (mode: 'login' | 'signup') => void;
  setActiveTab: (tab: string) => void;
  courses: Course[];
}

// Convert string icon names to Lucide elements
const IconMapper = ({ name, className }: { name: string; className?: string }) => {
  switch (name) {
    case 'Tv': return <Tv className={className} />;
    case 'TrendingUp': return <TrendingUp className={className} />;
    case 'ShieldAlert': return <ShieldAlert className={className} />;
    case 'Users': return <Users className={className} />;
    case 'MessageSquare': return <MessageSquare className={className} />;
    case 'Award': return <Award className={className} />;
    default: return <TrendingUp className={className} />;
  }
};

export default function HomeView({ onJoinClick, setActiveTab, courses }: HomeViewProps) {
  // Simulated live candlestick tickers
  const mockTickers = [
    { symbol: 'BTC/USD', price: '$94,215.50', change: '+3.14%', upward: true },
    { symbol: 'EUR/USD', price: '1.08420', change: '-0.12%', upward: false },
    { symbol: 'XAU/USD', price: '$2,382.40', change: '+1.45%', upward: true },
    { symbol: 'GBP/JPY', price: '198.650', change: '+0.88%', upward: true },
  ];

  return (
    <div id="home-view" className="bg-slate-50 text-slate-800 dark:bg-slate-950 dark:text-slate-100 transition-colors duration-200">
      
      {/* LIVE RATES PREVIEW */}
      <div className="w-full bg-slate-900 border-y border-slate-800 py-2.5 overflow-hidden">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex animate-marquee md:justify-between items-center gap-6 whitespace-nowrap overflow-x-auto scrollbar-hide text-xs font-mono text-slate-400">
            <span className="flex items-center gap-1.5 shrink-0 bg-emerald-950 text-[#10B981] border border-emerald-900 px-2 py-0.5 rounded text-[10px] uppercase font-bold tracking-wider">
              <span className="h-2 w-2 rounded-full bg-[#10B981] animate-ping" />
              Live Rates
            </span>
            {mockTickers.map((ticker, index) => (
              <div key={index} className="flex items-center gap-3 shrink-0">
                <span className="text-slate-300 font-semibold">{ticker.symbol}</span>
                <span className="text-white font-medium">{ticker.price}</span>
                <span className={`flex items-center gap-0.5 font-bold ${ticker.upward ? 'text-emerald-400' : 'text-rose-400'}`}>
                  {ticker.upward ? <TrendingUp className="h-3 w-3" /> : <TrendingDown className="h-3 w-3" />}
                  {ticker.change}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* HERO SECTION */}
      <section className="relative overflow-hidden py-12 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            
            {/* Hero Text */}
            <div className="lg:col-span-7 space-y-6 text-left">
              <div className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50/50 px-3 py-1 text-xs font-semibold text-emerald-600 dark:border-emerald-900/60 dark:bg-emerald-950/30 dark:text-[#10B981]">
                <Percent className="h-3.5 w-3.5 animate-pulse" />
                <span>Beginner-Friendly Trading Lessons (Basic to Advanced)</span>
              </div>
              <h1 className="text-3xl sm:text-4xl lg:text-5.5xl font-black tracking-tight text-slate-900 dark:text-white leading-[1.15]">
                Learn Trading &<br />
                <span className="bg-gradient-to-r from-emerald-500 via-[#10B981] to-teal-500 bg-clip-text text-transparent">
                  Earn With Confidence
                </span>
              </h1>
              
              <div className="bg-slate-100 dark:bg-white/5 border-l-4 border-[#10B981] p-4 rounded-r-xl">
                <p className="text-base font-medium text-slate-800 dark:text-slate-200 leading-relaxed">
                  Start your trading journey with SA Trading and learn everything from Basic to Advanced level in a simple and beginner-friendly way. Our goal is to help you understand market mechanics and execute trades easily without confusion or fear.
                </p>
              </div>


              
              <div className="flex flex-wrap gap-4 items-center">
                <button
                  id="btn-hero-get-started"
                  onClick={() => onJoinClick('signup')}
                  className="group flex cursor-pointer items-center justify-center gap-2 rounded-full bg-[#10B981] px-6 py-3.5 font-bold text-black shadow-lg shadow-[#10B981]/15 transition hover:bg-[#059669] active:scale-98"
                >
                  <span>Join Academy Now</span>
                  <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
                </button>
                <button
                  id="btn-hero-view-courses"
                  onClick={() => setActiveTab('courses')}
                  className="flex cursor-pointer items-center justify-center gap-2 rounded-full border border-slate-200 bg-white px-6 py-3.5 font-bold text-slate-700 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800"
                >
                  <Play className="h-4 w-4 text-[#10B981]" />
                  <span>Explore Courses</span>
                </button>
              </div>

              {/* Quick stats panel */}
              <div className="grid grid-cols-3 gap-4 pt-6 border-t border-slate-200 dark:border-slate-900">
                <div>
                  <p className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white">15,000+</p>
                  <p className="text-xs text-slate-500 dark:text-slate-400 uppercase font-mono font-bold tracking-wider">Active Students</p>
                </div>
                <div>
                  <p className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white">100% Free</p>
                  <p className="text-xs text-slate-500 dark:text-slate-400 uppercase font-mono font-bold tracking-wider">Support Desks</p>
                </div>
                <div>
                  <p className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white font-sans">4.9 / 5</p>
                  <p className="text-xs text-slate-500 dark:text-slate-400 uppercase font-mono font-bold tracking-wider">Student Reviews</p>
                </div>
              </div>
            </div>

            {/* Hero Image Block / SVG Logo Accent */}
            <div className="lg:col-span-5 relative flex flex-col items-center justify-center">
              <div className="absolute -inset-1 rounded-3xl bg-gradient-to-tr from-emerald-500 to-teal-500 opacity-20 blur-xl dark:opacity-30" />
              
              {/* Display the beautiful custom SVG Logo in large layout */}
              <div className="w-full max-w-sm mb-6">
                <SALogo variant="full" />
              </div>

              <div className="relative overflow-hidden rounded-2xl border border-slate-200/65 bg-white p-2 shadow-xl dark:border-slate-800 dark:bg-slate-900 w-full max-w-sm">
                <img
                  src="https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?auto=format&fit=crop&q=80&w=600"
                  alt="SA Trading Platform Showcase"
                  referrerPolicy="no-referrer"
                  className="h-auto w-full object-cover rounded-xl shadow-inner max-h-56 transform hover:scale-102 transition duration-500"
                />
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* WHY JOIN US / FEATURES SECTION */}
      <section className="bg-white py-14 dark:bg-slate-950/60 border-y border-slate-150 dark:border-slate-900">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <div className="max-w-3xl mx-auto space-y-4">
            <span className="text-xs font-bold uppercase tracking-widest text-[#10B981] font-mono">
              The SA Benefits
            </span>
            <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">
              Why Choose SA Trading Academy?
            </h2>
            <p className="text-sm sm:text-base text-slate-500 dark:text-slate-400 font-sans">
              We separate market noise from real price moves, offering structured resources, lifetime support forums, and actionable trading rules.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((feat: Feature) => (
              <motion.div
                key={feat.id}
                whileHover={{ y: -5 }}
                className="group relative flex flex-col items-start p-8 rounded-2xl border border-slate-100 bg-white shadow-sm dark:border-slate-850 dark:bg-slate-900 transition-all duration-300 hover:shadow-md"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-50 text-[#10B981] group-hover:bg-[#10B981] group-hover:text-black dark:bg-emerald-950/40 dark:text-[#10B981] group-hover:dark:bg-[#10B981] group-hover:dark:text-black transition duration-200">
                  <IconMapper name={feat.iconName} className="h-6 w-6" />
                </div>
                <h3 className="mt-6 text-base font-bold text-slate-900 dark:text-white">
                  {feat.title}
                </h3>
                <p className="mt-2 text-xs text-left text-slate-500 dark:text-slate-450 leading-relaxed font-sans">
                  {feat.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS / REVIEWS SECTION */}
      <section className="py-14 bg-slate-50 dark:bg-slate-950 relative overflow-hidden">
        <div className="absolute top-1/2 left-1/4 -translate-y-1/2 -translate-x-1/2 h-96 w-96 rounded-full bg-emerald-500/5 dark:bg-emerald-500/5 blur-3xl pointer-events-none" />
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center relative z-10">
          
          <div className="max-w-2xl mx-auto space-y-4">
            <span className="text-xs font-bold uppercase tracking-widest text-[#10B981] font-mono">
              Student Success
            </span>
            <h2 className="text-2.5xl sm:text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">
              Student Reviews
            </h2>
            <p className="text-sm text-slate-500 dark:text-slate-450 font-sans">
              Hear directly from students who mastered emotional control, controlled drawdowns, and achieved consistent setups in their journey.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
            {reviews.map((rev: Review) => (
              <div
                key={rev.id}
                className="flex flex-col justify-between p-6 rounded-2xl border border-slate-200/60 bg-white/60 dark:border-slate-800 dark:bg-slate-900/60 backdrop-blur shadow-sm text-left font-sans"
              >
                <div>
                  <div className="flex gap-1 text-amber-400">
                    {[...Array(rev.rating)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-current" />
                    ))}
                  </div>
                  <p className="mt-3.5 text-xs font-medium italic text-slate-600 dark:text-slate-350 leading-relaxed">
                    "{rev.content}"
                  </p>
                </div>

                <div className="mt-6 flex items-center gap-3 border-t border-slate-100 dark:border-slate-800 pt-4">
                  <img
                    src={rev.avatar}
                    alt={rev.name}
                    referrerPolicy="no-referrer"
                    className="h-10 w-10 rounded-full border border-slate-200 dark:border-slate-700 font-sans"
                  />
                  <div>
                    <h4 className="text-xs font-bold text-slate-900 dark:text-white">{rev.name}</h4>
                    <p className="text-[10px] font-medium text-slate-400 leading-none">{rev.role}</p>
                    <span className="inline-block mt-1 bg-emerald-50 text-emerald-800 dark:bg-emerald-950/60 dark:text-[#10B981] px-1.5 py-0.5 rounded text-[9px] font-semibold">
                      {rev.courseName}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PRICING & CORE COURSES SECTION */}
      <section id="pricing-portal" className="bg-white py-14 dark:bg-slate-950/60 border-t border-slate-150 dark:border-slate-900">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          
          <div className="max-w-2xl mx-auto space-y-4">
            <span className="text-xs font-bold uppercase tracking-widest text-[#10B981] font-mono">
              Academy Programs
            </span>
            <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">
              Select Your Learning Journey
            </h2>
            <p className="text-sm text-slate-500 dark:text-slate-450 font-sans">
              No subscription fees, or recurring schedules. Acquire lifetime student access licenses for our premium professional price action tracks.
            </p>

          </div>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto items-stretch">
            {courses.map((course) => {
              const isPopular = course.id === 'c1'; // Highlight Binary course
              return (
                <div
                  key={course.id}
                  className={`relative flex flex-col justify-between p-8 rounded-2xl border text-left transition-all duration-300 hover:shadow-lg ${
                    isPopular
                      ? 'border-[#10B981] dark:border-[#10B981] bg-slate-900 text-white dark:bg-slate-900 shadow-md shadow-[#10B981]/5 scale-101 z-10'
                      : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100'
                  }`}
                >
                  {isPopular && (
                    <span className="absolute top-0 -translate-y-1/2 left-1/2 -translate-x-1/2 bg-[#10B981] text-black text-[9px] uppercase font-mono font-black tracking-widest px-3 py-1 rounded-full whitespace-nowrap animate-bounce">
                      ★ Best Seller
                    </span>
                  )}

                  {course.discountPercentage && (
                    <span className="absolute top-4 right-4 bg-red-650 dark:bg-rose-650 text-white font-mono font-black text-[10px] tracking-widest uppercase px-2 py-1 rounded">
                      -{course.discountPercentage}% OFF
                    </span>
                  )}

                  <div>
                    <span className={`text-[9.5px] font-bold font-mono uppercase tracking-widest px-2 py-0.5 rounded ${
                      isPopular ? 'bg-emerald-950 text-[#10B981]' : 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/40 dark:text-[#10B981]'
                    }`}>
                      {course.level} Track
                    </span>

                    <h3 className={`text-xl font-extrabold mt-4 ${isPopular ? 'text-white' : 'text-slate-900 dark:text-white'}`}>
                      {course.title}
                    </h3>
                    <p className={`mt-2 text-xs leading-relaxed ${isPopular ? 'text-slate-400' : 'text-slate-500 dark:text-slate-400'}`}>
                      {course.description}
                    </p>

                    {/* Price structure */}
                    <div className="mt-5 flex items-baseline">
                      <span className={`text-4xl font-black font-sans leading-none ${isPopular ? 'text-[#10B981]' : 'text-slate-900 dark:text-white'}`}>
                        ${course.price}
                      </span>
                      <span className={`ml-2 text-[11px] font-medium ${isPopular ? 'text-slate-400' : 'text-slate-500 dark:text-slate-450'}`}>
                        / lifetime license
                      </span>
                    </div>

                    {/* Features checklist */}
                    <div className="mt-6 border-t border-slate-100 dark:border-slate-800 pt-5">
                      <span className="block text-[10px] uppercase font-bold text-slate-450 tracking-wider mb-3 font-mono">Curricula Highlights</span>
                      <ul className="space-y-2.5">
                        {course.features.map((feat, i) => (
                          <li key={i} className="flex gap-2.5 items-start text-xs leading-normal font-sans">
                            <Check className={`h-4.5 w-4.5 shrink-0 rounded-full p-0.5 ${
                              isPopular 
                                ? 'bg-emerald-950 text-[#10B981]' 
                                : 'bg-emerald-50 text-emerald-600 dark:bg-emerald-950/80 dark:text-[#10B981]'
                            }`} />
                            <span className={isPopular ? 'text-slate-300' : 'text-slate-600 dark:text-slate-300'}>
                              {feat}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="mt-8 pt-4 border-t border-slate-100 dark:border-slate-800">
                    <button
                      id={`btn-pricing-enroll-${course.id}`}
                      onClick={() => setActiveTab('courses')}
                      className={`w-full text-center py-3 rounded-full font-bold text-xs uppercase tracking-widest cursor-pointer transition active:scale-98 ${
                        isPopular
                          ? 'bg-[#10B981] text-black hover:bg-[#059669] shadow-md shadow-[#10B981]/20'
                          : 'bg-slate-100 hover:bg-slate-200 text-slate-800 dark:bg-slate-850 dark:hover:bg-slate-800 dark:text-white'
                      }`}
                    >
                      Get Access Now
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

    </div>
  );
}
