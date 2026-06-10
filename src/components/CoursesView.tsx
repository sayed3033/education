import React, { useState, useEffect } from 'react';
import { 
  Search, 
  BookOpen, 
  ShieldAlert, 
  CheckCircle, 
  CreditCard,
  ArrowRight,
  Smartphone,
  Hash
} from 'lucide-react';
import { Course, CourseTransaction } from '../types';

interface CoursesViewProps {
  onJoinClick: (mode: 'login' | 'signup') => void;
  isLoggedIn: boolean;
  username: string;
  courses: Course[];
}

// Procedural SVG Mini-charts representing simplified trading tools
const RenderThumbnail = ({ type }: { type: string }) => {
  if (type === 'order_flow') {
    return (
      <div className="relative h-48 w-full bg-slate-950 flex flex-col justify-between p-4 overflow-hidden rounded-t-xl group-hover:scale-101 transition duration-300">
        <div className="absolute inset-0 opacity-10 flex flex-col justify-between py-2">
          {[...Array(6)].map((_, i) => <div key={i} className="border-t border-slate-500 w-full" />)}
        </div>
        <div className="space-y-1 z-10">
          <div className="flex justify-between text-[10px] font-mono"><span className="text-[#10B981]">SELL LEVEL: 104.50</span><span className="text-[#10B981] font-bold bg-emerald-950/40 px-1 rounded">Active</span></div>
          <div className="flex justify-between text-[10px] font-mono opacity-80"><span className="text-slate-305">Basic Candlesticks</span><span className="text-slate-400">Stable</span></div>
        </div>
        <div className="border-y border-dashed border-[#10B981]/50 py-1 text-center z-10">
          <span className="text-xs font-mono font-bold text-[#10B981] py-0.5 px-2 bg-emerald-950/80 rounded">TREND: ASCENDING</span>
        </div>
        <div className="space-y-1 z-10">
          <div className="flex justify-between text-[10px] font-mono opacity-80"><span className="text-emerald-400">SUPPORT LEVEL: 102.10</span><span className="text-emerald-305">Perfect</span></div>
          <div className="flex justify-between text-[10px] font-mono"><span className="text-[#10B981]">BUY ACTION</span><span className="text-[#10B981] font-bold bg-emerald-950/40 px-1 rounded">Complete</span></div>
        </div>
      </div>
    );
  }

  if (type === 'forex') {
    return (
      <div className="relative h-48 w-full bg-slate-950 flex flex-col justify-between p-4 overflow-hidden rounded-t-xl">
        <div className="absolute inset-0 opacity-5">
          <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
            <path d="M0,80 Q25,30 50,60 T100,20" fill="none" stroke="white" strokeWidth="2" />
          </svg>
        </div>
        
        <div className="flex justify-between items-center z-10 font-sans">
          <span className="bg-slate-900 font-mono text-[10px] text-[#10B981] px-2 py-1 rounded border border-slate-800">GBP / USD</span>
          <span className="text-slate-400 font-bold font-mono text-xs">MARKET: LIVE UTC</span>
        </div>
        
        <div className="flex justify-around items-end h-24 px-4 z-10">
          <div className="flex flex-col items-center"><div className="w-0.5 h-16 bg-emerald-500 relative"><div className="absolute top-4 left-1/2 -translate-x-1/2 w-3.5 h-8 bg-emerald-600 rounded-sm" /></div><span className="text-[9px] text-slate-500 font-mono mt-2">D1</span></div>
          <div className="flex flex-col items-center"><div className="w-0.5 h-12 bg-rose-500 relative"><div className="absolute top-2 left-1/2 -translate-x-1/2 w-3.5 h-6 bg-rose-600 rounded-sm" /></div><span className="text-[9px] text-slate-500 font-mono mt-2">D2</span></div>
          <div className="flex flex-col items-center"><div className="w-0.5 h-20 bg-emerald-500 relative"><div className="absolute top-2 left-1/2 -translate-x-1/2 w-3.5 h-14 bg-emerald-600 rounded-sm" /></div><span className="text-[9px] text-slate-350 font-mono font-bold mt-2">M5</span></div>
        </div>
      </div>
    );
  }

  // Check if type is a custom image url or base64 data string
  if (type && (type.startsWith('http://') || type.startsWith('https://') || type.startsWith('data:image/'))) {
    return (
      <div className="relative h-48 w-full bg-slate-950 overflow-hidden rounded-t-xl">
        <img 
          src={type} 
          alt="Course Thumbnail" 
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover transition-transform duration-500 scale-100 group-hover:scale-105"
          onError={(e) => {
            // If image fails, hide image and show placeholder text
            const el = e.currentTarget;
            el.style.display = 'none';
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent pointer-events-none" />
      </div>
    );
  }

  // default thumbnail layout
  return (
    <div className="relative h-48 w-full bg-slate-950 flex flex-col justify-between p-4 overflow-hidden rounded-t-xl">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_right,_var(--tw-gradient-stops))] from-emerald-950/20 via-slate-950 to-slate-950" />
      <div className="flex justify-between items-center z-10">
        <span className="bg-emerald-950/50 border border-emerald-900/50 font-mono text-[10px] text-[#10B981] px-2.5 py-0.5 rounded font-bold uppercase tracking-wider">
          Mindset Safeguard
        </span>
        <span className="text-[10px] font-mono text-[#10B981]">R:R Rules</span>
      </div>
      
      <div className="flex flex-col items-center justify-center py-4 z-10">
        <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-slate-900 border border-slate-800 shadow-xl group-hover:rotate-12 transition duration-300">
          <ShieldAlert className="h-7 w-7 text-[#10B981] fill-[#10B981]/15 animate-pulse" />
        </div>
        <div className="mt-3 flex gap-2 font-mono text-[9px] text-slate-400">
          <span>Emotional Stop</span>
          <span>•</span>
          <span className="text-emerald-400">100% Controlled</span>
        </div>
      </div>
    </div>
  );
};export default function CoursesView({ onJoinClick, isLoggedIn, username, courses }: CoursesViewProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);
  
  // Real Transactions state
  const [transactions, setTransactions] = useState<CourseTransaction[]>([]);
  
  // Interactive Enrollment state
  const [enrollAgree, setEnrollAgree] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState<'bKash' | 'Nagad'>('bKash');
  const [senderNumber, setSenderNumber] = useState('');
  const [transactionId, setTransactionId] = useState('');
  const [paymentScreenshot, setPaymentScreenshot] = useState<string>('');
  const [isSubmittingEnroll, setIsSubmittingEnroll] = useState(false);
  const [enrollSuccessMessage, setEnrollSuccessMessage] = useState('');

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setPaymentScreenshot(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  // Sync user info and transactions
  const loadTransactions = () => {
    const raw = localStorage.getItem('sa-academy-transactions');
    if (raw) {
      try {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) {
          setTransactions(parsed);
        }
      } catch (e) {
        console.error(e);
      }
    } else {
      setTransactions([]);
    }
  };

  useEffect(() => {
    loadTransactions();
    window.addEventListener('storage', loadTransactions);
    window.addEventListener('user-sync', loadTransactions);
    return () => {
      window.removeEventListener('storage', loadTransactions);
      window.removeEventListener('user-sync', loadTransactions);
    };
  }, []);

  const loggedInUserStr = localStorage.getItem('sa-academy-user');
  let loggedInUser: any = null;
  if (loggedInUserStr) {
    try {
      loggedInUser = JSON.parse(loggedInUserStr);
    } catch (e) {
      console.error(e);
    }
  }

  const categories = [
    { id: 'All', label: 'All Courses' },
    { id: 'Technical Analysis', label: 'Technical Analysis' },
    { id: 'Forex', label: 'Forex Trading' }
  ];

  // Search & Filter mapping
  const filteredCourses = courses.filter((course) => {
    const matchesSearch = course.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          course.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = activeCategory === 'All' || course.category === activeCategory;
    return matchesSearch && matchesCategory;
  });

  const handleEnrollClick = (course: Course) => {
    if (!isLoggedIn) {
      onJoinClick('signup');
      return;
    }
    setSelectedCourse(course);
    setEnrollAgree(false);
    setPaymentMethod('bKash');
    setSenderNumber('');
    setTransactionId('');
    setPaymentScreenshot('');
    setEnrollSuccessMessage('');
  };

  const handleEnrollSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!enrollAgree) {
      alert('You must accept the strict risk and discipline guidelines to proceed.');
      return;
    }
    if (!senderNumber.trim()) {
      alert('Please specify the phone number you sent the money from.');
      return;
    }
    if (!transactionId.trim()) {
      alert('Please provide the Payment Transaction ID (TrxID) for verification.');
      return;
    }
    
    setIsSubmittingEnroll(true);
    setTimeout(() => {
      const newTx: CourseTransaction = {
        id: `trx-${Date.now()}`,
        studentEmail: loggedInUser?.email || 'unknown@student.com',
        studentUsername: loggedInUser?.username || username || 'unknown_student',
        courseId: selectedCourse?.id || '',
        courseTitle: selectedCourse?.title || '',
        price: selectedCourse?.price || 0,
        paymentMethod,
        senderNumber: senderNumber.trim(),
        transactionId: transactionId.trim(),
        status: 'pending',
        requestDate: new Date().toISOString().split('T')[0],
        paymentScreenshot
      };

      const existingTxsRaw = localStorage.getItem('sa-academy-transactions');
      let txList: CourseTransaction[] = [];
      if (existingTxsRaw) {
        try {
          const parsed = JSON.parse(existingTxsRaw);
          if (Array.isArray(parsed)) txList = parsed;
        } catch (e) {
          console.error(e);
        }
      }

      txList.push(newTx);
      setTransactions(txList);
      localStorage.setItem('sa-academy-transactions', JSON.stringify(txList));

      setIsSubmittingEnroll(false);
      setEnrollSuccessMessage(`Thank you! Your payment is submitted now. Once verified by the administrators, this course will unlock in your student desk.`);
      
      // Dispatch sync event so navbar or profile views re-read transaction states
      window.dispatchEvent(new Event('user-sync'));
      
      // Clear after action
      setTimeout(() => {
        setSelectedCourse(null);
        setEnrollSuccessMessage('');
        setSenderNumber('');
        setTransactionId('');
        setPaymentScreenshot('');
      }, 4500);
    }, 1500);
  };

  return (
    <div id="courses-view" className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 bg-slate-50 dark:bg-slate-950 transition-colors duration-200">
      
      {/* HEADER PORTAL */}
      <div className="text-left max-w-3xl space-y-4">
        <span className="text-xs font-bold uppercase tracking-widest text-[#10B981] font-mono">
          Tuition Curriculums
        </span>
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-tight">
          Academy Trading Courses
        </h1>
        <p className="text-slate-500 dark:text-slate-400 text-sm sm:text-base font-sans">
          Forget about hyper-complex indicators or guessing strategies. Master pure structural price action, trendline layouts, and tight money management keys.
        </p>
      </div>

      {/* FILTER & SEARCH TERMINAL */}
      <div className="mt-10 flex flex-col lg:flex-row gap-4 items-stretch lg:items-center justify-between border-b border-slate-200 dark:border-slate-850 pb-6">
        
        {/* Category Filters Switches */}
        <div className="flex flex-wrap gap-1.5 scrollbar-hide overflow-x-auto">
          {categories.map((cat) => (
            <button
              id={`category-filter-${cat.id.replace(/\s+/g, '-').toLowerCase()}`}
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`cursor-pointer px-4 py-2.5 text-[11px] font-bold uppercase tracking-wider rounded-full border transition ${
                activeCategory === cat.id
                  ? 'bg-[#10B981] border-[#10B981] text-black shadow'
                  : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50 dark:bg-slate-900 dark:border-slate-800 dark:text-slate-300 dark:hover:bg-slate-800'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Search Input bar */}
        <div className="relative w-full lg:max-w-xs font-sans">
          <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-slate-400">
            <Search className="h-4.5 w-4.5" />
          </span>
          <input
            id="course-search-input"
            type="text"
            placeholder="Search curricula..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full rounded-full border border-slate-200 bg-white py-2.5 pr-3 pl-10 text-xs font-mono outline-none focus:border-[#10B981] focus:ring-1 focus:ring-[#10B981] dark:border-slate-800 dark:bg-slate-900 dark:text-white"
          />
        </div>
      </div>

      {/* COURSES CARD GRID */}
      {filteredCourses.length > 0 ? (
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-8">
          {filteredCourses.map((course) => (
            <div
              key={course.id}
              className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm hover:shadow-lg hover:border-slate-350 dark:border-slate-850 dark:bg-slate-900 dark:hover:border-slate-800 transition duration-300"
            >
              {/* Card visual banner */}
              <div className="relative">
                <RenderThumbnail type={course.thumbnail} />
                {course.discountPercentage && (
                  <span className="absolute top-4 right-4 z-20 bg-red-600 text-white font-mono font-extrabold text-[11px] tracking-wider uppercase px-3 py-1 rounded-md shadow-md shadow-red-900/20">
                    🔥 {course.discountPercentage}% OFF
                  </span>
                )}

                {/* Card content bodies */}
                <div className="p-6 text-left space-y-4">
                  
                  {/* Category badges */}
                  <div className="flex gap-2 font-sans">
                    <span className="bg-emerald-50 text-emerald-800 px-2.5 py-0.5 rounded-full text-[9px] font-bold dark:bg-emerald-950/40 dark:text-[#10B981] uppercase font-mono tracking-wider">
                      {course.category}
                    </span>
                    <span className={`px-2.5 py-0.5 rounded-full text-[9px] font-bold font-mono tracking-wider uppercase ${
                      course.level === 'Advanced' 
                        ? 'bg-rose-50 text-rose-600 dark:bg-rose-950/40 dark:text-rose-400' 
                        : course.level === 'Intermediate' 
                          ? 'bg-amber-50 text-amber-600 dark:bg-amber-950/40 dark:text-amber-400'
                          : 'bg-emerald-50 text-emerald-600 dark:bg-emerald-950/40 dark:text-emerald-400'
                    }`}>
                      {course.level} Level
                    </span>
                  </div>

                  {/* Title and descriptions */}
                  <h3 className="text-lg font-black text-slate-950 dark:text-white leading-snug group-hover:text-[#10B981] dark:group-hover:text-[#10B981] transition">
                    {course.title}
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed font-sans min-h-[3rem]">
                    {course.description}
                  </p>

                  {/* Features list bullet pointers */}
                  <div className="grid grid-cols-2 gap-2 pb-2">
                    {course.features.map((feat, i) => (
                      <span key={i} className="flex gap-1.5 items-center text-[11px] text-slate-600 dark:text-slate-350 font-medium">
                        <CheckCircle className="h-3.5 w-3.5 text-[#10B981] shrink-0" />
                        <span className="truncate">{feat}</span>
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Card Footer pricing stats & buttons */}
              <div className="p-6 pt-4 border-t border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/40 flex items-center justify-between font-sans">
                <div className="flex flex-col text-left">
                  <span className="text-[9px] font-bold uppercase tracking-wider text-slate-400 font-mono">TUITION CHARGE</span>
                  <span className="text-xl font-black text-slate-900 dark:text-white font-sans">${course.price}</span>
                </div>

                {isLoggedIn && loggedInUser && transactions.some(t => t.courseId === course.id && t.studentEmail.toLowerCase() === loggedInUser.email.toLowerCase()) ? (
                  (() => {
                    const matchedTx = transactions.find(t => t.courseId === course.id && t.studentEmail.toLowerCase() === loggedInUser.email.toLowerCase());
                    if (matchedTx?.status === 'approved') {
                      return (
                        <div className="flex items-center gap-1.5 rounded-full bg-emerald-500/10 text-[#10B981] border border-[#10B981]/20 px-4 py-2 text-xs font-black uppercase font-mono tracking-wider">
                          <CheckCircle className="h-4 w-4" /> Enrolled
                        </div>
                      );
                    } else {
                      return (
                        <div className="flex items-center gap-1.5 rounded-full bg-amber-500/10 text-amber-500 border border-amber-500/20 px-4 py-2 text-xs font-black uppercase font-mono tracking-wider animate-pulse">
                          Under Review
                        </div>
                      );
                    }
                  })()
                ) : (
                  <button
                    id={`btn-course-enroll-${course.id}`}
                    onClick={() => handleEnrollClick(course)}
                    className="flex cursor-pointer items-center gap-1.5 rounded-full bg-[#10B981] px-5 py-2.5 text-xs font-bold text-black hover:bg-[#059669] transition active:scale-98"
                  >
                    <span>{isLoggedIn ? 'Enroll Now' : 'Join Academy'}</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>

            </div>
          ))}
        </div>
      ) : (
        <div className="mt-12 text-center py-16 bg-white dark:bg-slate-900 rounded-2xl border border-slate-150 dark:border-slate-850">
          <BookOpen className="mx-auto h-12 w-12 text-slate-400" />
          <h3 className="mt-4 text-base font-bold text-slate-900 dark:text-white font-sans">No curricula found</h3>
          <p className="text-slate-500 text-sm mt-1">Try resetting your search query or filters.</p>
          <button
            id="btn-reset-filters"
            onClick={() => { setActiveCategory('All'); setSearchTerm(''); }}
            className="mt-4 cursor-pointer text-xs font-bold text-[#10B981] hover:underline"
          >
            Reset Filters
          </button>
        </div>
      )}

      {/* ENROLLMENT INTERACTIVE MODAL */}
      {selectedCourse && (
        <div id="enrollment-modal-overlay" className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div 
            className="absolute inset-0 bg-slate-950/70 backdrop-blur-md" 
            onClick={() => {if (!isSubmittingEnroll) setSelectedCourse(null);}}
          />
          
          <div className="relative z-10 w-full max-w-lg overflow-hidden rounded-2xl border border-slate-200 bg-white p-8 shadow-2xl dark:border-slate-800 dark:bg-slate-900 text-left font-sans">
            <h2 className="text-xl font-black tracking-tight text-slate-950 dark:text-white">
              Buy this course
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              You are about to unlock full member-portal access to the curriculum below:
            </p>
            
            <div className="mt-4 bg-slate-50 dark:bg-slate-950 p-4 rounded-xl border border-slate-200/50 dark:border-slate-850">
              <span className="text-[9px] font-bold uppercase tracking-widest text-[#10B981] font-mono">{selectedCourse.category} Masterclass</span>
              <h3 className="font-bold text-slate-900 dark:text-white text-sm.5 mt-0.5">{selectedCourse.title}</h3>
              <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1">Duration: {selectedCourse.duration} • {selectedCourse.lessons} Core Lessons included</p>
            </div>

            {/* Standard Warning Checklist */}
            <div className="mt-5 space-y-3">
              <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest font-mono flex items-center gap-1.5">
                <ShieldAlert className="h-4 w-4 text-amber-500 shrink-0" />
                Diligence & Risk Acceptance
              </h4>
              <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed font-mono">
                Trading requires maximum self-discipline, robust stop losses, and strictly planned capital risk management. Over-leveraging or trading while emotionally compromised is strictly forbidden at SA Academy.
              </p>
              
              <div className="flex items-start bg-amber-50/50 dark:bg-amber-950/20 p-3 rounded border border-amber-200/40 dark:border-amber-900/30">
                <input
                  id="enroll-agree-checkbox"
                  type="checkbox"
                  checked={enrollAgree}
                  onChange={(e) => setEnrollAgree(e.target.checked)}
                  className="mt-0.5 h-4 w-4 rounded border-slate-300 text-black focus:ring-[#10B981] dark:border-slate-805"
                />
                <label htmlFor="enroll-agree-checkbox" className="ml-2 text-[10.5px] leading-tight text-amber-950 dark:text-amber-300 font-sans">
                  I solemnly promise to abide by strict position sizing rules, set hard stop losses on every single trade, and avoid unchecked greed. I accept 100% accountability for my risks.
                </label>
              </div>
            </div>

            {/* bKash/Nagad payment details form */}
            <form onSubmit={handleEnrollSubmit} className="mt-6 space-y-4">
              <div className="bg-slate-50 dark:bg-slate-950 p-4 rounded-xl border border-slate-205 dark:border-slate-850 space-y-3">
                <span className="block text-[10px] font-bold uppercase tracking-wider text-slate-400 font-mono">Select Payment Wallet Provider</span>
                <div className="flex gap-3">
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('bKash')}
                    className={`flex-grow py-2 px-4 rounded-lg font-sans text-xs font-extrabold border transition cursor-pointer text-center ${
                      paymentMethod === 'bKash'
                        ? 'bg-[#E2125A]/10 text-[#E2125A] border-[#E2125A]/40'
                        : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-400 border-slate-200 dark:border-slate-800 hover:bg-slate-100'
                    }`}
                  >
                    bkash
                  </button>
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('Nagad')}
                    className={`flex-grow py-2 px-4 rounded-lg font-sans text-xs font-extrabold border transition cursor-pointer text-center ${
                      paymentMethod === 'Nagad'
                        ? 'bg-[#F15A22]/10 text-[#F15A22] border-[#F15A22]/40'
                        : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-400 border-slate-200 dark:border-slate-800 hover:bg-slate-100'
                    }`}
                  >
                    nagad
                  </button>
                </div>

                <div className="border-t border-slate-200/50 dark:border-slate-800 pt-3 text-xs leading-relaxed dark:text-slate-300">
                  <p className="font-bold">
                    {paymentMethod === 'bKash' ? 'bKash Number (Personal)' : 'Nagad Number (Personal)'}:{' '}
                    <span className="text-[#10B981] font-mono tracking-wider font-black">
                      01772146528
                    </span>
                  </p>
                  <p className="text-[11px] text-slate-500 mt-1">
                    Send Money: <span className="font-extrabold dark:text-white">${selectedCourse.price} USD</span> (approx.{' '}
                    <span className="font-extrabold dark:text-white font-mono">{selectedCourse.price * 120} BDT</span> at @120 rate) to the above Personal account.
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-450 font-mono">Sender Mobile Number</label>
                  <div className="relative mt-1">
                    <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-slate-400">
                      <Smartphone className="h-4 w-4" />
                    </span>
                    <input
                      id="sender-number-input"
                      required
                      type="text"
                      placeholder="e.g., 01712345678"
                      value={senderNumber}
                      onChange={(e) => setSenderNumber(e.target.value)}
                      className="block w-full rounded-lg border border-slate-200 bg-white py-2 px-3 pl-10 text-xs font-mono outline-none dark:border-slate-800 dark:bg-slate-950 dark:text-white"
                    />
                  </div>
                </div>
                
                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-400 font-mono">Transaction ID (TrxID)</label>
                  <div className="relative mt-1">
                    <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-slate-400">
                      <Hash className="h-4 w-4" />
                    </span>
                    <input
                      id="transaction-id-input"
                      required
                      type="text"
                      placeholder="e.g., A7B8C9D0"
                      value={transactionId}
                      onChange={(e) => setTransactionId(e.target.value)}
                      className="block w-full rounded-lg border border-slate-200 bg-white py-2 px-3 pl-10 text-xs font-mono outline-none dark:border-slate-800 dark:bg-slate-950 dark:text-white"
                    />
                  </div>
                </div>
              </div>

              {/* Direct image upload box */}
              <div className="space-y-1">
                <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-400 font-mono">
                  Transaction Screenshot (Direct File Upload)
                </label>
                <div className="mt-1 flex items-center gap-3 bg-slate-50 dark:bg-slate-950 p-3 rounded-lg border border-dashed border-slate-200 dark:border-slate-850">
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleFileChange}
                    className="block w-full text-xs text-slate-500 file:mr-3 file:py-1.5 file:px-3 file:rounded-md file:border-0 file:text-[10px] file:font-extrabold file:uppercase file:bg-[#10B981]/15 file:text-[#10B981] hover:file:bg-[#10B981]/25 cursor-pointer outline-none"
                  />
                  {paymentScreenshot && (
                    <div className="relative h-10 w-10 shrink-0 rounded border border-slate-200 dark:border-slate-800 bg-white overflow-hidden">
                      <img 
                        src={paymentScreenshot} 
                        alt="Preview" 
                        referrerPolicy="no-referrer"
                        className="h-full w-full object-cover" 
                      />
                    </div>
                  )}
                </div>
              </div>

              {enrollSuccessMessage && (
                <div className="rounded-xl bg-emerald-50 p-4 border border-emerald-200 text-xs text-emerald-805 dark:bg-emerald-950/20 dark:border-emerald-900/40 dark:text-emerald-400 font-sans leading-relaxed flex items-start gap-2 animate-fade-in">
                  <CheckCircle className="h-4.5 w-4.5 shrink-0 text-emerald-500 mt-0.5" />
                  <span>{enrollSuccessMessage}</span>
                </div>
              )}

              <div className="mt-6 flex justify-end gap-3 pt-4 border-t border-slate-150 dark:border-slate-850">
                <button
                  id="btn-cancel-enroll"
                  type="button"
                  disabled={isSubmittingEnroll}
                  onClick={() => setSelectedCourse(null)}
                  className="rounded-full px-4 py-2 text-xs font-bold text-slate-500 hover:text-slate-800 dark:hover:text-white transition disabled:opacity-50 cursor-pointer"
                >
                  Dismiss
                </button>
                <button
                  id="btn-confirm-enroll"
                  type="submit"
                  disabled={isSubmittingEnroll || !enrollAgree}
                  className="rounded-full bg-[#10B981] px-5 py-2.5 text-xs font-extrabold text-black hover:bg-[#059669] transition disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
                >
                  {isSubmittingEnroll ? 'Activating License...' : `Unlock Full Course Now`}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
