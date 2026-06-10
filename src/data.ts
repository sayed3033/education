import { Course, Review, Mentor, Feature, PricingPlan } from './types';

export const features: Feature[] = [
  {
    id: 'f1',
    title: 'Live Q&A Sessions',
    description: 'Join daily live webinars to dissect live markets and real-time chart movements directly with experts.',
    iconName: 'Tv',
  },
  {
    id: 'f2',
    title: '24/7 Student Support',
    description: 'We are here for you round-the-clock. Resolve any doubts or queries with immediate help.',
    iconName: 'MessageSquare',
  },
  {
    id: 'f3',
    title: 'Course Completion Certificates',
    description: 'Get a formal certificate of training completion after passing each test module.',
    iconName: 'Award',
  },
  {
    id: 'f4',
    title: 'Basic To Advanced Learning',
    description: 'Every component was designed step-by-step with absolute beginners in mind.',
    iconName: 'TrendingUp',
  },
  {
    id: 'f5',
    title: 'Live Class',
    description: 'Regular interactive live sessions and interactive setups.',
    iconName: 'Users',
  },
  {
    id: 'f6',
    title: 'Recorded Video',
    description: 'Watch back any session with premium high-definition video recordings on demand.',
    iconName: 'ShieldAlert',
  }
];

export const courses: Course[] = [
  {
    id: 'c1',
    title: 'Basic to Advanced Binary Trading Course',
    description: 'Learn binary trading mechanics, fast-paced candlestick strategy, key level breakouts, and execution disciplines.',
    price: 50,
    category: 'Technical Analysis',
    duration: '14 Hours',
    lessons: 18,
    level: 'Beginner',
    rating: 4.9,
    students: 1840,
    thumbnail: 'order_flow',
    discountPercentage: 70,
    features: [
      'Fast Candle Breakout Rules',
      'Spot Level Support & Resistance',
      'Daily Target Execution Guide',
      'Strict Risk-to-Reward Formulas'
    ]
  },
  {
    id: 'c2',
    title: 'Forex Basic to Advanced Course',
    description: 'Master global currency movements, major sessions, lot calculations, leverage math, and advanced price action systems.',
    price: 80,
    category: 'Forex',
    duration: '18 Hours',
    lessons: 22,
    level: 'Intermediate',
    rating: 4.85,
    students: 2190,
    thumbnail: 'forex',
    discountPercentage: 50,
    features: [
      'Currency Pair Correlations',
      'Macroeconomic Calendar Tracking',
      'Lot Sizing & Leverage Maths',
      'Advanced Stop Loss Protection'
    ]
  }
];

export const mentor: Mentor = {
  name: 'SA Support & Mentors',
  role: 'Senior Trading Advisors',
  bio: 'Our dedicated mentors guide you step-by-step to master technical charting, risk control, and emotional balance with zero confusing jargon or assumptions.',
  experience: '8+ Years of Collective Market Experience',
  education: 'Committed to Equipping Global and Local Speculators',
  images: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=600',
  skills: [
    { name: 'Simple Price Action Analysis', percentage: 98, category: 'Technical Analysis' },
    { name: 'Advanced Risk Management', percentage: 96, category: 'Risk Management' },
    { name: 'Global Forex Market Structure', percentage: 92, category: 'Market Structures' },
    { name: 'Interactive Student Support', percentage: 95, category: 'Support Desk' },
    { name: 'Trader Emotion & Psychology', percentage: 94, category: 'Mindset' }
  ],
  socials: {
    twitter: 'https://twitter.com/sa_trading',
    linkedin: 'https://linkedin.com/company/sa-trading',
    youtube: 'https://youtube.com/@satrading',
    telegram: 'https://t.me/satradingchannel'
  }
};

export const reviews: Review[] = [
  {
    id: 'r1',
    name: 'Arif Ahmed',
    role: 'Part-time Trader & Student',
    content: 'Candlesticks and charts used to look like a random maze. Since completing the Binary Course, my chart interpretation has become fully systematic. I can confidently establish clean trade setups now.',
    rating: 5,
    avatar: 'https://picsum.photos/seed/arif/100/100',
    courseName: 'Basic to Advanced Binary Trading Course'
  },
  {
    id: 'r2',
    name: 'Farzana Yasmin',
    role: 'Home Maker & Trader',
    content: 'Initially, I viewed trading with lots of fear and skepticism. The risk management classes completely changed that. My risk is strictly defined, making it a peaceful, disciplined sport.',
    rating: 5,
    avatar: 'https://picsum.photos/seed/farzana/100/100',
    courseName: 'Forex Basic to Advanced Course'
  },
  {
    id: 'r3',
    name: 'Mehedi Hasan',
    role: 'Full-time Currency Analyst',
    content: 'The session timing rules and macroeconomic calendar guidelines were game-changing. The live Q&A rooms are extremely high-yield, even for people with standard background knowledge.',
    rating: 5,
    avatar: 'https://picsum.photos/seed/mehedi/100/100',
    courseName: 'Forex Basic to Advanced Course'
  }
];

export const pricingPlans: PricingPlan[] = [
  {
    id: 'p1',
    name: 'SA Free Trial',
    price: 0,
    period: 'month',
    description: 'Get started with our basic strategy guides, candlestick cheat-sheet, and intro webinars.',
    features: [
      '2 Mock Strategy Webinars',
      'Daily Macro market Updates',
      'PDF Candlestick Quick Cheat-Sheets',
      'Public Chat Group Access'
    ]
  },
  {
    id: 'p2',
    name: 'SA Premium Pass',
    price: 35,
    period: 'month',
    description: 'Our most popular plan. Access full high-tech video guides, weekly live rooms, interactive tools, and chat support.',
    features: [
      'Access to Premium Masterclasses',
      'Weekly Live Interactive Market Analysis',
      'Full Interactive Simulator Usage',
      'Direct Support Desk & Mentor Forums',
      'Official Completion Certificate'
    ],
    isPopular: true
  },
  {
    id: 'p3',
    name: 'SA Ultimate Club',
    price: 299,
    period: 'lifetime',
    description: 'Lifetime mentor desk access. Live portfolio audits, periodic zoom check-ins, custom psych sheets, and private channel.',
    features: [
      'Lifetime Access to all future curricula',
      'Direct WhatsApp Advisory line',
      'Exclusive VIP trading rooms & alerts',
      'Monthly Private 1-on-1 Zoom Support',
      'Specialist offline events invites'
    ]
  }
];
