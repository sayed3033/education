import { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import HomeView from './components/HomeView';
import CoursesView from './components/CoursesView';
import MentorView from './components/MentorView';
import ContactView from './components/ContactView';
import AdminView from './components/AdminView';
import AuthModal from './components/AuthModal';
import OnboardingGate from './components/OnboardingGate';
import ProfileView from './components/ProfileView';
import { User, Course, Mentor } from './types';
import { courses as defaultCourses, mentor as defaultMentor } from './data';

export default function App() {
  const [activeTab, setActiveTab] = useState<string>('home');
  const [theme, setTheme] = useState<'light' | 'dark'>('dark'); // Default to modern technical dark look
  
  // Dynamic courses list loaded with localStorage persistence
  const [courses, setCourses] = useState<Course[]>(() => {
    const saved = localStorage.getItem('sa-academy-all-courses');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      } catch (e) {
        console.error('Error loading stored courses', e);
      }
    }
    return defaultCourses;
  });

  // Dynamic mentors list loaded with localStorage persistence
  const [mentors, setMentors] = useState<Mentor[]>(() => {
    const saved = localStorage.getItem('sa-academy-all-mentors');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      } catch (e) {
        console.error('Error loading stored mentors', e);
      }
    }
    return [defaultMentor];
  });

  const [user, setUser] = useState<User>({
    email: '',
    username: '',
    isLoggedIn: false,
  });
  const [authModalMode, setAuthModalMode] = useState<'login' | 'signup' | null>(null);
  const [isApproved, setIsApproved] = useState<boolean>(false);

  // Sync theme with system and localStorage on mount
  useEffect(() => {
    const savedTheme = localStorage.getItem('sa-academy-theme') as 'light' | 'dark' | null;
    const initialTheme = savedTheme || 'dark'; // Dark mode standard for trading dashboards
    setTheme(initialTheme);
    
    if (initialTheme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }

    const checkApproval = (loggedInUser: User) => {
      if (!loggedInUser || !loggedInUser.isLoggedIn) {
        setIsApproved(false);
        return;
      }
      const rawTx = localStorage.getItem('sa-academy-transactions');
      if (rawTx) {
        try {
          const parsed = JSON.parse(rawTx);
          if (Array.isArray(parsed)) {
            const hasApproved = parsed.some(t => 
              t.status === 'approved' && 
              (t.studentUsername === loggedInUser.username || 
               (t.studentEmail && t.studentEmail.toLowerCase() === loggedInUser.email?.toLowerCase()))
            );
            setIsApproved(hasApproved);
            return;
          }
        } catch (e) {
          console.error(e);
        }
      }
      setIsApproved(false);
    };

    // Sync logged in user if stored locally
    const syncUser = () => {
      const savedUser = localStorage.getItem('sa-academy-user');
      if (savedUser) {
        try {
          const parsed = JSON.parse(savedUser);
          if (parsed?.isLoggedIn) {
            setUser(parsed);
            checkApproval(parsed);
          } else {
            setIsApproved(false);
          }
        } catch (e) {
          console.error('Error fetching student credentials:', e);
        }
      } else {
        setIsApproved(false);
      }
    };

    syncUser();
    window.addEventListener('storage', syncUser);
    window.addEventListener('user-sync', syncUser);

    return () => {
      window.removeEventListener('storage', syncUser);
      window.removeEventListener('user-sync', syncUser);
    };
  }, []);

  const toggleTheme = () => {
    const nextTheme = theme === 'light' ? 'dark' : 'light';
    setTheme(nextTheme);
    localStorage.setItem('sa-academy-theme', nextTheme);
    
    if (nextTheme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  };

  const handleLogout = () => {
    const emptyUser = { email: '', username: '', isLoggedIn: false };
    setUser(emptyUser);
    setIsApproved(false);
    localStorage.removeItem('sa-academy-user');
  };

  const handleAuthSuccess = (userData: User) => {
    setUser(userData);
    localStorage.setItem('sa-academy-user', JSON.stringify(userData));
    setAuthModalMode(null);
    
    // Recalculate approval right away
    const rawTx = localStorage.getItem('sa-academy-transactions');
    if (rawTx) {
      try {
        const parsed = JSON.parse(rawTx);
        if (Array.isArray(parsed)) {
          const hasApproved = parsed.some(t => 
            t.status === 'approved' && 
            (t.studentUsername === userData.username || 
             (t.studentEmail && t.studentEmail.toLowerCase() === userData.email?.toLowerCase()))
          );
          setIsApproved(hasApproved);
        }
      } catch (e) {
        console.error(e);
      }
    }
  };

  const handleUpdateUser = (updatedUserData: User) => {
    setUser(updatedUserData);
    localStorage.setItem('sa-academy-user', JSON.stringify(updatedUserData));

    // Recalculate approval
    const rawTx = localStorage.getItem('sa-academy-transactions');
    if (rawTx) {
      try {
        const parsed = JSON.parse(rawTx);
        if (Array.isArray(parsed)) {
          const hasApproved = parsed.some(t => 
            t.status === 'approved' && 
            (t.studentUsername === updatedUserData.username || 
             (t.studentEmail && t.studentEmail.toLowerCase() === updatedUserData.email?.toLowerCase()))
          );
          setIsApproved(hasApproved);
        }
      } catch (e) {
        console.error(e);
      }
    }
  };

  const openAuthModal = (mode: 'login' | 'signup') => {
    const el = document.getElementById('auth-gate-form');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  // Render sub-view dynamically based on active tab
  const renderSubView = () => {
    switch (activeTab) {
      case 'home':
        return <HomeView onJoinClick={openAuthModal} setActiveTab={setActiveTab} courses={courses} />;
      case 'courses':
        return <CoursesView onJoinClick={openAuthModal} isLoggedIn={user.isLoggedIn} username={user.username} courses={courses} />;
      case 'mentor':
        return <MentorView mentorsList={mentors} />;
      case 'contact':
        return <ContactView />;
      case 'admin':
        return <AdminView courses={courses} setCourses={setCourses} mentors={mentors} setMentors={setMentors} />;
      case 'profile':
        return <ProfileView user={user} onUpdateUser={handleUpdateUser} setActiveTab={setActiveTab} />;
      default:
        return <HomeView onJoinClick={openAuthModal} setActiveTab={setActiveTab} courses={courses} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col justify-between bg-slate-50 text-slate-800 dark:bg-slate-950 dark:text-slate-100 transition-colors duration-200 font-sans">
      
      {/* GLOBAL NAVBAR HEADER */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        user={user}
        onLogout={handleLogout}
        onOpenAuth={openAuthModal}
        theme={theme}
        toggleTheme={toggleTheme}
        isApproved={isApproved}
      />

      {/* DYNAMIC HUB CONTAINER */}
      <main className="flex-grow">
        {user.isLoggedIn || activeTab === 'admin' ? (
          renderSubView()
        ) : (
          <OnboardingGate onAuthSuccess={handleAuthSuccess} />
        )}
      </main>

      {/* FOOTER DISCLOSURES & CHANNELS */}
      <Footer setActiveTab={setActiveTab} />



    </div>
  );
}
