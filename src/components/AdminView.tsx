import React, { useState, useEffect } from 'react';
import { 
  Users, 
  BookOpen, 
  UserPlus, 
  Plus, 
  Trash2, 
  Edit3, 
  Image as ImageIcon, 
  Check, 
  BadgeAlert, 
  TrendingUp, 
  Award,
  Sparkles,
  Search,
  CheckCircle2,
  Bookmark,
  Lock,
  Video,
  HelpCircle,
  MessageSquare,
  Mail
} from 'lucide-react';
import { Course, Mentor, User, CourseTransaction, LiveClass } from '../types';

interface AdminViewProps {
  courses: Course[];
  setCourses: React.Dispatch<React.SetStateAction<Course[]>>;
  mentors: Mentor[];
  setMentors: React.Dispatch<React.SetStateAction<Mentor[]>>;
}

interface StudentRecord {
  id: string;
  username: string;
  email: string;
  experience: string;
  signupDate: string;
  enrolledCoursesCount: number;
  phoneNumber?: string;
  profilePic?: string;
  status?: 'pending' | 'approved';
}

interface NoticeBoardItem {
  id: string;
  title: string;
  content: string;
  date: string;
  category: 'urgent' | 'announcement' | 'daily-analysis';
}

export default function AdminView({ courses, setCourses, mentors, setMentors }: AdminViewProps) {
  const [activeSubTab, setActiveSubTab] = useState<'students' | 'courses' | 'mentors' | 'transactions' | 'live-classes' | 'student-questions' | 'contact-messages'>('students');
  const [students, setStudents] = useState<StudentRecord[]>([]);
  const [adminTransactions, setAdminTransactions] = useState<CourseTransaction[]>([]);
  const [liveClasses, setLiveClasses] = useState<LiveClass[]>([]);
  const [notices, setNotices] = useState<NoticeBoardItem[]>([]);
  const [studentQuestions, setStudentQuestions] = useState<any[]>([]);
  const [contactMessages, setContactMessages] = useState<any[]>([]);
  const [studentSearch, setStudentSearch] = useState('');

  // Form answer fields
  const [answeringQuestionId, setAnsweringQuestionId] = useState<string | null>(null);
  const [questionAnswerText, setQuestionAnswerText] = useState('');

  // Admin passcode lock states
  const [passcode, setPasscode] = useState('');
  const [isAuthorized, setIsAuthorized] = useState(false);
  const [passcodeError, setPasscodeError] = useState('');

  // Course Form States
  const [courseTitle, setCourseTitle] = useState('');
  const [courseDesc, setCourseDesc] = useState('');
  const [coursePrice, setCoursePrice] = useState(60);
  const [courseCategory, setCourseCategory] = useState<'Forex' | 'Crypto' | 'Technical Analysis' | 'Risk Management'>('Technical Analysis');
  const [courseDuration, setCourseDuration] = useState('12 Hours');
  const [courseLessons, setCourseLessons] = useState(15);
  const [courseLevel, setCourseLevel] = useState<'Beginner' | 'Intermediate' | 'Advanced'>('Beginner');
  const [courseThumbnailType, setCourseThumbnailType] = useState('order_flow');
  const [courseFeatures, setCourseFeatures] = useState<string>('Live Webinar Support, Candlestick Handouts, Risk Sizing Sheet, Final Test Certificates');

  // Course Edit States
  const [editingCourseId, setEditingCourseId] = useState<string | null>(null);
  const [editThumbnailValue, setEditThumbnailValue] = useState('');
  const [editTitle, setEditTitle] = useState('');
  const [editDesc, setEditDesc] = useState('');
  const [editPrice, setEditPrice] = useState(0);

  // Live Class Form States
  const [liveTopic, setLiveTopic] = useState('');
  const [liveDesc, setLiveDesc] = useState('');
  const [liveDate, setLiveDate] = useState('');
  const [liveTime, setLiveTime] = useState('');
  const [liveUrl, setLiveUrl] = useState('https://meet.google.com/abc-defg-hij');
  const [liveDuration, setLiveDuration] = useState(60);
  const [liveThumbnailUrl, setLiveThumbnailUrl] = useState('');
  const [liveMentorName, setLiveMentorName] = useState('');

  // Classroom Notices States
  const [noticeTitle, setNoticeTitle] = useState('');
  const [noticeContent, setNoticeContent] = useState('');
  const [noticeCategory, setNoticeCategory] = useState<'urgent' | 'announcement' | 'daily-analysis'>('announcement');

  // Mentor Form States
  const [mentorName, setMentorName] = useState('');
  const [mentorRole, setMentorRole] = useState('Senior Price Action Advisor');
  const [mentorBio, setMentorBio] = useState('');
  const [mentorExperience, setMentorExperience] = useState('5+ Years of market charting');
  const [mentorEdu, setMentorEdu] = useState('Registered Professional Instructor');
  const [mentorAvatarUrl, setMentorAvatarUrl] = useState('https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=300');
  const [newMentorSkills, setNewMentorSkills] = useState('Structural Support Mapping, Tight Stop Loss control');

  // Interactive feedback
  const [successMsg, setSuccessMsg] = useState('');
  
  // Custom non-blocking visual confirmation modal state
  const [deleteDialog, setDeleteDialog] = useState<{
    type: 'student' | 'all-students' | 'course' | 'mentor';
    idOrIndex: string | number;
    description: string;
  } | null>(null);

  // Initialize and load registered students + courses & mentors from localStorage
  const syncAdminData = () => {
    // 1. Load compiled students directory
    const savedUserRecords = localStorage.getItem('sa-academy-all-users');
    let studentList: StudentRecord[] = [];
    
    if (savedUserRecords) {
      try {
        const parsed = JSON.parse(savedUserRecords);
        if (Array.isArray(parsed)) {
          studentList = parsed.map((item: any, idx) => ({
            id: item.id || `st-${idx}`,
            username: item.username || 'unknown_student',
            email: item.email || 'student@example.com',
            experience: item.experience || 'Beginner',
            signupDate: item.signupDate || '2026-05-25',
            enrolledCoursesCount: item.enrolledCoursesCount || 1,
            phoneNumber: item.phoneNumber || 'N/A',
            profilePic: item.profilePic || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=150',
            status: item.status || 'approved'
          }));
        }
      } catch (e) {
        console.error('Error fetching students records:', e);
      }
    }

    setStudents(studentList);

    // 2. Load transactions logs
    const rawTx = localStorage.getItem('sa-academy-transactions');
    if (rawTx) {
      try {
        const parsed = JSON.parse(rawTx);
        if (Array.isArray(parsed)) {
          setAdminTransactions(parsed);
        }
      } catch (e) {
        console.error(e);
      }
    }

    // 3. Load live classes (initialized clean without default placeholder seed to satisfy user request)
    const rawLive = localStorage.getItem('sa-academy-live-classes');
    if (rawLive) {
      try {
        const parsed = JSON.parse(rawLive);
        if (Array.isArray(parsed)) {
          // Filter out live-1 ("ICT Order Block Analysis & NY Session Execution Masterclass")
          const cleaned = parsed.filter((c: any) => c.topic !== 'ICT Order Block Analysis & NY Session Execution Masterclass' && c.Topic !== 'ICT Order Block Analysis & NY Session Execution Masterclass' && c.id !== 'live-1');
          setLiveClasses(cleaned);
          localStorage.setItem('sa-academy-live-classes', JSON.stringify(cleaned));
        }
      } catch (e) {
        console.error(e);
      }
    } else {
      setLiveClasses([]);
      localStorage.setItem('sa-academy-live-classes', JSON.stringify([]));
    }

    // 4. Load notices
    const rawNotices = localStorage.getItem('sa-academy-notices');
    if (rawNotices) {
      try {
        const parsed = JSON.parse(rawNotices);
        if (Array.isArray(parsed)) {
          setNotices(parsed);
        }
      } catch (e) {
        console.error(e);
      }
    }

    // 5. Load student questions
    const rawQuestions = localStorage.getItem('sa-academy-questions');
    if (rawQuestions) {
      try {
        const parsed = JSON.parse(rawQuestions);
        if (Array.isArray(parsed)) {
          setStudentQuestions(parsed);
        }
      } catch (e) {
        console.error(e);
      }
    }

    // 6. Load contact message feedback logs
    const rawContacts = localStorage.getItem('sa-academy-contacts');
    if (rawContacts) {
      try {
        const parsed = JSON.parse(rawContacts);
        if (Array.isArray(parsed)) {
          setContactMessages(parsed);
        }
      } catch (e) {
        console.error(e);
      }
    }
  };

  useEffect(() => {
    syncAdminData();
    window.addEventListener('user-sync', syncAdminData);
    return () => {
      window.removeEventListener('user-sync', syncAdminData);
    };
  }, []);

  const handleApproveTransaction = (trxId: string) => {
    const targetTx = adminTransactions.find(t => t.id === trxId);
    if (!targetTx) return;

    if (targetTx.status === 'approved') return;

    const updatedTxs = adminTransactions.map(t => {
      if (t.id === trxId) {
        return { ...t, status: 'approved' as const };
      }
      return t;
    });
    setAdminTransactions(updatedTxs);
    localStorage.setItem('sa-academy-transactions', JSON.stringify(updatedTxs));

    // Update students score count
    const updatedStudents = students.map(s => {
      if (s.email?.toLowerCase() === targetTx.studentEmail.toLowerCase() || s.username === targetTx.studentUsername) {
        return { ...s, enrolledCoursesCount: (s.enrolledCoursesCount || 0) + 1 };
      }
      return s;
    });
    setStudents(updatedStudents);
    localStorage.setItem('sa-academy-all-users', JSON.stringify(updatedStudents));

    // Sync logged in student count if applicable
    const loggedInUserStr = localStorage.getItem('sa-academy-user');
    if (loggedInUserStr) {
      try {
        const loggedInUser = JSON.parse(loggedInUserStr);
        if (loggedInUser && (loggedInUser.email?.toLowerCase() === targetTx.studentEmail.toLowerCase() || loggedInUser.username === targetTx.studentUsername)) {
          loggedInUser.enrolledCoursesCount = (loggedInUser.enrolledCoursesCount || 0) + 1;
          localStorage.setItem('sa-academy-user', JSON.stringify(loggedInUser));
        }
      } catch (e) {
        console.error(e);
      }
    }

    window.dispatchEvent(new Event('user-sync'));
    triggerNotify(`Payment Transaction ID ${targetTx.transactionId} Approved! Course is unlocked in their student portal.`);
  };

  const handleDeleteTransaction = (trxId: string) => {
    const updatedTxs = adminTransactions.filter(t => t.id !== trxId);
    setAdminTransactions(updatedTxs);
    localStorage.setItem('sa-academy-transactions', JSON.stringify(updatedTxs));
    triggerNotify('Transaction has been deleted successfully.');
    window.dispatchEvent(new Event('user-sync'));
  };

  const handleAddLiveClass = (e: React.FormEvent) => {
    e.preventDefault();
    if (!liveTopic || !liveDate || !liveTime) {
      alert('Please fill out the Topic, Date and Scheduled Time.');
      return;
    }
    const defaultThumbnail = 'https://images.unsplash.com/photo-1590283603385-17ffb3a7f29f?auto=format&fit=crop&q=80&w=600';
    const newSession: LiveClass = {
      id: `live-${Date.now()}`,
      topic: liveTopic.trim(),
      description: liveDesc.trim(),
      date: liveDate,
      time: liveTime,
      meetUrl: liveUrl.trim() || 'https://meet.google.com/abc-defg-hij',
      durationMinutes: Number(liveDuration) || 60,
      status: 'upcoming',
      thumbnailUrl: liveThumbnailUrl.trim() || defaultThumbnail,
      mentorName: liveMentorName.trim() || 'Senior Advisor'
    };
    const updated = [...liveClasses, newSession];
    setLiveClasses(updated);
    localStorage.setItem('sa-academy-live-classes', JSON.stringify(updated));
    setLiveTopic('');
    setLiveDesc('');
    setLiveDate('');
    setLiveTime('');
    setLiveUrl('https://meet.google.com/abc-defg-hij');
    setLiveDuration(60);
    setLiveThumbnailUrl('');
    setLiveMentorName('');
    triggerNotify('New Live interactive session broadcasted successfully! 🟢');
    window.dispatchEvent(new Event('user-sync'));
  };

  const handleDeleteLiveClass = (id: string) => {
    const updated = liveClasses.filter(c => c.id !== id);
    setLiveClasses(updated);
    localStorage.setItem('sa-academy-live-classes', JSON.stringify(updated));
    triggerNotify('Live class deleted and removed.');
    window.dispatchEvent(new Event('user-sync'));
  };

  const handleAddNotice = (e: React.FormEvent) => {
    e.preventDefault();
    if (!noticeTitle.trim() || !noticeContent.trim()) {
      alert('Please fill out Notice Title and Content.');
      return;
    }
    const newNotice: NoticeBoardItem = {
      id: `notice-${Date.now()}`,
      title: noticeTitle.trim(),
      content: noticeContent.trim(),
      category: noticeCategory,
      date: new Date().toISOString().split('T')[0]
    };
    const updated = [newNotice, ...notices];
    setNotices(updated);
    localStorage.setItem('sa-academy-notices', JSON.stringify(updated));
    setNoticeTitle('');
    setNoticeContent('');
    triggerNotify('Premium Scholar notice published successfully! 📡');
    window.dispatchEvent(new Event('user-sync'));
  };

  const handleDeleteNotice = (id: string) => {
    const updated = notices.filter(n => n.id !== id);
    setNotices(updated);
    localStorage.setItem('sa-academy-notices', JSON.stringify(updated));
    triggerNotify('Notice deleted from Scholars noticeboard.');
    window.dispatchEvent(new Event('user-sync'));
  };

  const handleChangeLiveStatus = (id: string, newStatus: 'upcoming' | 'live' | 'completed') => {
    const updated = liveClasses.map(c => {
      if (c.id === id) {
        return { ...c, status: newStatus };
      }
      return c;
    });
    setLiveClasses(updated);
    localStorage.setItem('sa-academy-live-classes', JSON.stringify(updated));
    triggerNotify(`Session status updated to: ${newStatus === 'live' ? '🔴 LIVE NOW' : newStatus.toUpperCase()}`);
    window.dispatchEvent(new Event('user-sync'));
  };

  const handleSaveQuestionAnswer = (id: string, answerText: string) => {
    if (!answerText.trim()) {
      alert('Please enter a valid answer before saving.');
      return;
    }
    const updated = studentQuestions.map(q => {
      if (q.id === id) {
        return { ...q, answer: answerText.trim(), status: 'resolved' as const };
      }
      return q;
    });
    setStudentQuestions(updated);
    localStorage.setItem('sa-academy-questions', JSON.stringify(updated));
    setAnsweringQuestionId(null);
    setQuestionAnswerText('');
    triggerNotify('Student trading query answered and published successfully! 💬');
    window.dispatchEvent(new Event('user-sync'));
  };

  const handleDeleteQuestion = (id: string) => {
    if (window.confirm("Are you sure you want to delete this student question permanently?")) {
      const updated = studentQuestions.filter(q => q.id !== id);
      setStudentQuestions(updated);
      localStorage.setItem('sa-academy-questions', JSON.stringify(updated));
      triggerNotify('Student question record deleted from system.');
      window.dispatchEvent(new Event('user-sync'));
    }
  };

  const handleDeleteContactMessage = (id: string) => {
    if (window.confirm("Are you sure you want to delete this contact inquiry message permanently?")) {
      const updated = contactMessages.filter(m => m.id !== id);
      setContactMessages(updated);
      localStorage.setItem('sa-academy-contacts', JSON.stringify(updated));
      triggerNotify('Contact form inquiry dismissed and deleted.');
      window.dispatchEvent(new Event('user-sync'));
    }
  };

  const triggerNotify = (msg: string) => {
    setSuccessMsg(msg);
    setTimeout(() => {
      setSuccessMsg('');
    }, 4500);
  };

  const handleDeleteStudent = (id: string) => {
    const student = students.find(s => s.id === id);
    setDeleteDialog({
      type: 'student',
      idOrIndex: id,
      description: `Are you absolutely sure you want to permanently delete student account "${student?.username || id}"? This action is irreversible.`
    });
  };

  const confirmDeleteStudent = (id: string) => {
    const updated = students.filter(s => s.id !== id);
    setStudents(updated);
    localStorage.setItem('sa-academy-all-users', JSON.stringify(updated));
    triggerNotify('Student account successfully removed! 🗑️');
    setDeleteDialog(null);
  };

  const handleApproveStudent = (id: string) => {
    const targetStudent = students.find(s => s.id === id);
    const updated = students.map(s => {
      if (s.id === id) {
        return { ...s, status: 'approved' as const };
      }
      return s;
    });
    setStudents(updated);
    localStorage.setItem('sa-academy-all-users', JSON.stringify(updated));

    // Also check if this is the currently logged-in user and update their status in session
    const loggedInUserStr = localStorage.getItem('sa-academy-user');
    if (loggedInUserStr && targetStudent) {
      try {
        const loggedInUser = JSON.parse(loggedInUserStr);
        if (loggedInUser && (loggedInUser.email?.toLowerCase() === targetStudent.email?.toLowerCase() || loggedInUser.username === targetStudent.username)) {
          loggedInUser.status = 'approved';
          localStorage.setItem('sa-academy-user', JSON.stringify(loggedInUser));
          window.dispatchEvent(new Event('user-sync'));
        }
      } catch (e) {
        console.error(e);
      }
    }

    triggerNotify('Student account verification approved successfully! 🎉');
  };

  const handleClearAllStudents = () => {
    setDeleteDialog({
      type: 'all-students',
      idOrIndex: '',
      description: 'Are you absolutely sure you want to permanently delete ALL student accounts from the workspace? This cannot be undone.'
    });
  };

  const confirmClearAllStudents = () => {
    setStudents([]);
    localStorage.setItem('sa-academy-all-users', JSON.stringify([]));
    triggerNotify('All student records have been permanently cleared! 🗑️');
    setDeleteDialog(null);
  };

  // ADD NEW COURSE ACTION
  const handleAddCourse = (e: React.FormEvent) => {
    e.preventDefault();
    if (!courseTitle || !courseDesc) {
      triggerNotify('❌ Error: Please fill out all required fields correctly.');
      return;
    }

    const newCourse: Course = {
      id: `c-${Date.now()}`,
      title: courseTitle,
      description: courseDesc,
      price: Number(coursePrice),
      category: courseCategory,
      duration: courseDuration,
      lessons: Number(courseLessons),
      level: courseLevel,
      rating: 4.9,
      students: 1,
      thumbnail: courseThumbnailType, // 'order_flow' | 'forex' | URL String
      features: courseFeatures.split(',').map(f => f.trim()).filter(Boolean)
    };

    const updatedCourses = [...courses, newCourse];
    setCourses(updatedCourses);
    localStorage.setItem('sa-academy-all-courses', JSON.stringify(updatedCourses));

    // Clear form
    setCourseTitle('');
    setCourseDesc('');
    setCoursePrice(60);
    setCourseLessons(15);
    setCourseDuration('12 Hours');
    setCourseFeatures('Live Webinar Support, Candlestick Handouts, Risk Sizing Sheet, Final Test Certificates');
    
    triggerNotify('Course has been successfully created and published live on the dashboard! 🎉');
  };

  // INITIATE EDIT COURSE MODE
  const startEditCourse = (course: Course) => {
    setEditingCourseId(course.id);
    setEditTitle(course.title);
    setEditDesc(course.description);
    setEditPrice(course.price);
    setEditThumbnailValue(course.thumbnail);
  };

  // SAVE COURSE EDITS
  const saveCourseEdits = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingCourseId) return;

    const updated = courses.map(c => {
      if (c.id === editingCourseId) {
        return {
          ...c,
          title: editTitle,
          description: editDesc,
          price: Number(editPrice),
          thumbnail: editThumbnailValue
        };
      }
      return c;
    });

    setCourses(updated);
    localStorage.setItem('sa-academy-all-courses', JSON.stringify(updated));
    setEditingCourseId(null);
    triggerNotify('Course details and thumbnail assets have been successfully updated! 🖼️✨');
  };

  // REMOVE COURSE
  const deleteCourse = (id: string) => {
    const target = courses.find(c => c.id === id);
    setDeleteDialog({
      type: 'course',
      idOrIndex: id,
      description: `Are you sure you want to permanently delete course "${target?.title || id}" from the registry? This action is irreversible.`
    });
  };

  const confirmDeleteCourse = (id: string) => {
    const updated = courses.filter(c => c.id !== id);
    setCourses(updated);
    localStorage.setItem('sa-academy-all-courses', JSON.stringify(updated));
    triggerNotify('Course has been successfully removed.');
    setDeleteDialog(null);
  };

  // ADD NEW MENTOR ACTION
  const handleAddMentor = (e: React.FormEvent) => {
    e.preventDefault();
    if (!mentorName || !mentorBio) {
      triggerNotify('❌ Error: Please provide both the name and bio description.');
      return;
    }

    const parsedSkills = newMentorSkills
      .split(',')
      .map(s => ({
        name: s.trim(),
        percentage: 90 + Math.floor(Math.random() * 9),
        category: 'Trading Specialty'
      }))
      .filter(s => s.name);

    const newMentor: Mentor = {
      name: mentorName,
      role: mentorRole,
      bio: mentorBio,
      experience: mentorExperience,
      education: mentorEdu,
      images: mentorAvatarUrl,
      skills: parsedSkills,
      socials: {
        youtube: 'https://youtube.com',
        telegram: 'https://t.me'
      }
    };

    const updatedMentors = [...mentors, newMentor];
    setMentors(updatedMentors);
    localStorage.setItem('sa-academy-all-mentors', JSON.stringify(updatedMentors));

    // Clear form
    setMentorName('');
    setMentorBio('');
    setMentorExperience('6+ Years of technical charting');
    setMentorAvatarUrl('https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=300');
    setNewMentorSkills('Structural Support Mapping, Tight Stop Loss control');

    triggerNotify('New mentor profile successfully added to the academy portal list! 🎓✨');
  };

  // DELETE MENTOR
  const deleteMentor = (idx: number) => {
    const target = mentors[idx];
    setDeleteDialog({
      type: 'mentor',
      idOrIndex: idx,
      description: `Are you sure you want to permanently delete mentor profile "${target?.name || idx}"? This action is irreversible.`
    });
  };

  const confirmDeleteMentor = (idx: number) => {
    const updated = mentors.filter((_, i) => i !== idx);
    setMentors(updated);
    localStorage.setItem('sa-academy-all-mentors', JSON.stringify(updated));
    triggerNotify('Mentor has been successfully removed.');
    setDeleteDialog(null);
  };

  const handlePasscodeSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setPasscodeError('');
    const inputVal = passcode.trim();
    if (inputVal === '2208' || inputVal === '222208' || inputVal === '22208') {
      setIsAuthorized(true);
    } else {
      setPasscodeError('Error! Please input the valid administrator security passcode (2208).');
    }
  };

  if (!isAuthorized) {
    return (
      <div id="admin-passcode-gate" className="mx-auto max-w-md px-4 py-24 font-sans text-left">
        <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-xl dark:border-slate-800 dark:bg-slate-900">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-amber-50 text-amber-600 dark:bg-amber-955/40 dark:text-amber-400">
            <Lock className="h-6 w-6" />
          </div>
          
          <h2 className="mt-4 text-center text-xl font-black text-slate-900 dark:text-white">
            Secure Administrator Authorization
          </h2>
          <p className="mt-2 text-center text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
            Please provide the secure administrator password to enter the admin control center.
          </p>

          <form onSubmit={handlePasscodeSubmit} className="mt-6 space-y-4">
            <div>
              <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-400">
                Security Passcode
              </label>
              <input
                id="admin-passcode-input"
                type="password"
                required
                placeholder="••••"
                value={passcode}
                onChange={(e) => setPasscode(e.target.value)}
                className="mt-1 block w-full rounded-lg border border-slate-200 bg-white py-2.5 px-3 text-center text-lg font-mono tracking-widest outline-none transition focus:border-[#10B981] dark:border-slate-800 dark:bg-slate-950 dark:text-white"
              />
            </div>

            {passcodeError && (
              <p className="rounded-lg bg-rose-50 dark:bg-rose-955/30 text-rose-600 dark:text-rose-400 p-2.5 text-xs text-center font-semibold">
                {passcodeError}
              </p>
            )}

            <button
              id="btn-submit-passcode"
              type="submit"
              className="w-full text-center py-2.5 bg-[#10B981] text-black font-extrabold rounded-lg text-xs uppercase tracking-widest hover:bg-[#059669] transition active:scale-98 cursor-pointer"
            >
              Verify & Enter Desk
            </button>
          </form>
        </div>
      </div>
    );
  }

  // Filters students by search keyword
  const filteredStudents = (students || []).filter(student => {
    if (!student) return false;
    const username = (student.username || '').toLowerCase();
    const email = (student.email || '').toLowerCase();
    const experience = (student.experience || '').toLowerCase();
    const query = (studentSearch || '').toLowerCase();
    return username.includes(query) || email.includes(query) || experience.includes(query);
  });

  return (
    <div id="admin-panel-view" className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 bg-slate-50 dark:bg-slate-950 transition-colors duration-200">
      
      {/* SECTION TOP HEADER WITH SECURE SESSION LOCK */}
      <div className="flex flex-col md:flex-row md:items-start justify-between gap-6 mb-10">
        <div className="text-left max-w-3xl space-y-4 border-l-4 border-[#059669] pl-4">
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold uppercase tracking-widest text-[#10B981] font-mono flex items-center gap-1.5">
              <Sparkles className="h-3.5 w-3.5" /> Core Command Desk
            </span>
            <span className="bg-emerald-950 text-[#10B981] text-[9px] font-mono font-bold px-2 py-0.5 rounded leading-none">
              Secure Administrator View
            </span>
          </div>
          
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-slate-900 dark:text-white leading-tight">
            SA Academy Admin Panel
          </h1>
          <p className="text-slate-500 dark:text-slate-450 leading-relaxed font-sans text-sm sm:text-base">
            Verify registered student accounts, manage specialized training courses, and update academic mentor profiles.
          </p>
        </div>
        <div className="flex items-center">
          <button
            onClick={() => {
              setIsAuthorized(false);
              setPasscode('');
            }}
            className="flex items-center gap-2 px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-rose-500 bg-rose-500/10 hover:bg-rose-500/20 border border-rose-500/20 rounded-xl transition cursor-pointer font-sans"
            title="Lock active session instantly"
          >
            <Lock className="h-4 w-4" /> Lock Desk Session
          </button>
        </div>
      </div>

      {/* DASHBOARD SUMMARY MINI CARDS */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8 font-sans">
        <div className="p-5 rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-850 dark:bg-slate-900 flex items-center gap-4 text-left">
          <div className="p-3.5 rounded-xl bg-emerald-50 text-emerald-600 dark:bg-emerald-950/40 dark:text-[#10B981]">
            <Users className="h-6 w-6" />
          </div>
          <div>
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest font-mono">Registered Students</span>
            <p className="text-2xl font-black text-slate-900 dark:text-white mt-1">{students.length} Users</p>
          </div>
        </div>

        <div className="p-5 rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-850 dark:bg-slate-900 flex items-center gap-4 text-left">
          <div className="p-3.5 rounded-xl bg-indigo-50 text-indigo-600 dark:bg-indigo-950/40 dark:text-indigo-400">
            <BookOpen className="h-6 w-6" />
          </div>
          <div>
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest font-mono">Active Curricula</span>
            <p className="text-2xl font-black text-slate-900 dark:text-white mt-1">{courses.length} Courses</p>
          </div>
        </div>

        <div className="p-5 rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-850 dark:bg-slate-900 flex items-center gap-4 text-left">
          <div className="p-3.5 rounded-xl bg-amber-50 text-amber-600 dark:bg-amber-950/40 dark:text-amber-400">
            <UserPlus className="h-6 w-6" />
          </div>
          <div>
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest font-mono">Advisory Instructors</span>
            <p className="text-2xl font-black text-slate-900 dark:text-white mt-1">{mentors.length} Mentors</p>
          </div>
        </div>
      </div>

      {/* GLOBAL FEEDBACK MESSAGE ALERT */}
      {successMsg && (
        <div className="mb-6 p-4 rounded-xl bg-emerald-50 border border-emerald-250 text-emerald-800 dark:bg-emerald-950/30 dark:border-emerald-900/40 dark:text-emerald-450 leading-relaxed font-sans text-xs flex items-center gap-2.5 animate-fade-in text-left">
          <CheckCircle2 className="h-5 w-5 text-emerald-500 shrink-0" />
          <span className="font-semibold">{successMsg}</span>
        </div>
      )}

      {/* MAIN NAVIGATION TAB CONTROLLER */}
      <div className="flex border-b border-slate-200 dark:border-slate-855 mb-8 overflow-hidden font-sans">
        <button
          id="btn-admin-subtab-students"
          onClick={() => setActiveSubTab('students')}
          className={`cursor-pointer pb-4 px-6 text-xs uppercase tracking-wider font-extrabold flex items-center gap-2 transition ${
            activeSubTab === 'students' 
              ? 'border-b-2 border-[#10B981] text-[#10B981]' 
              : 'text-slate-400 hover:text-slate-800 dark:hover:text-white'
          }`}
        >
          <Users className="h-4 w-4" />
          <span>Students Directory ({filteredStudents.length})</span>
        </button>

        <button
          id="btn-admin-subtab-courses"
          onClick={() => {
            setActiveSubTab('courses');
            setEditingCourseId(null);
          }}
          className={`cursor-pointer pb-4 px-6 text-xs uppercase tracking-wider font-extrabold flex items-center gap-2 transition ${
            activeSubTab === 'courses' 
              ? 'border-b-2 border-[#10B981] text-[#10B981]' 
              : 'text-slate-400 hover:text-slate-800 dark:hover:text-white'
          }`}
        >
          <BookOpen className="h-4 w-4" />
          <span>Courses Manager ({courses.length})</span>
        </button>

        <button
          id="btn-admin-subtab-mentors"
          onClick={() => setActiveSubTab('mentors')}
          className={`cursor-pointer pb-4 px-6 text-xs uppercase tracking-wider font-extrabold flex items-center gap-2 transition ${
            activeSubTab === 'mentors' 
              ? 'border-b-2 border-[#10B981] text-[#10B981]' 
              : 'text-slate-400 hover:text-slate-800 dark:hover:text-white'
          }`}
        >
          <UserPlus className="h-4 w-4" />
          <span>Mentor Registrar ({mentors.length})</span>
        </button>

        <button
          id="btn-admin-subtab-transactions"
          onClick={() => setActiveSubTab('transactions')}
          className={`cursor-pointer pb-4 px-6 text-xs uppercase tracking-wider font-extrabold flex items-center gap-2 transition ${
            activeSubTab === 'transactions' 
              ? 'border-b-2 border-[#10B981] text-[#10B981]' 
              : 'text-slate-400 hover:text-slate-800 dark:hover:text-white'
          }`}
        >
          <TrendingUp className="h-4 w-4" />
          <span>Course Requests ({adminTransactions.filter(t => t.status === 'pending').length})</span>
        </button>

        <button
          id="btn-admin-subtab-live-classes"
          onClick={() => setActiveSubTab('live-classes')}
          className={`cursor-pointer pb-4 px-6 text-xs uppercase tracking-wider font-extrabold flex items-center gap-2 transition ${
            activeSubTab === 'live-classes' 
              ? 'border-b-2 border-[#10B981] text-[#10B981]' 
              : 'text-slate-400 hover:text-slate-800 dark:hover:text-white'
          }`}
        >
          <Video className="h-4 w-4" />
          <span>Interactive Live Sessions ({liveClasses.length})</span>
        </button>

        <button
          id="btn-admin-subtab-student-questions"
          onClick={() => setActiveSubTab('student-questions')}
          className={`cursor-pointer pb-4 px-6 text-xs uppercase tracking-wider font-extrabold flex items-center gap-2 transition ${
            activeSubTab === 'student-questions' 
              ? 'border-b-2 border-[#10B981] text-[#10B981]' 
              : 'text-slate-400 hover:text-slate-800 dark:hover:text-white'
          }`}
        >
          <HelpCircle className="h-4 w-4" />
          <span>Student Q&A ({studentQuestions.length})</span>
        </button>

        <button
          id="btn-admin-subtab-contact-messages"
          onClick={() => setActiveSubTab('contact-messages')}
          className={`cursor-pointer pb-4 px-6 text-xs uppercase tracking-wider font-extrabold flex items-center gap-2 transition ${
            activeSubTab === 'contact-messages' 
              ? 'border-b-2 border-[#10B981] text-[#10B981]' 
              : 'text-slate-400 hover:text-slate-800 dark:hover:text-white'
          }`}
        >
          <Mail className="h-4 w-4" />
          <span>Contact Desk ({contactMessages.length})</span>
        </button>
      </div>

      {/************************* TAB 1: STUDENTS DIRECTORY *************************/}
      {activeSubTab === 'students' && (
        <div className="space-y-6 animate-fade-in font-sans">
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
            <h2 className="text-xl font-black text-slate-800 dark:text-white text-left flex items-center gap-2">
              <Users className="h-5 w-5 text-[#10B981]" />
              <span>Registered Accounts List</span>
            </h2>

            <div className="flex flex-wrap items-center gap-3">
              {/* Reset Database uploader */}
              {students.length > 0 && (
                <button
                  onClick={handleClearAllStudents}
                  className="px-4 py-2 bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs rounded-full uppercase tracking-wider transition cursor-pointer"
                >
                  Clear All ({students.length})
                </button>
              )}

              {/* Student Search */}
              <div className="relative w-full sm:max-w-xs">
                <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-slate-400">
                  <Search className="h-4 w-4" />
                </span>
                <input
                  id="student-filter"
                  type="text"
                  placeholder="Search by name, email, level..."
                  value={studentSearch}
                  onChange={(e) => setStudentSearch(e.target.value)}
                  className="w-full rounded-full border border-slate-200 bg-white py-2 px-3 pl-9 text-xs outline-none focus:border-[#10B981] dark:border-slate-800 dark:bg-slate-900 dark:text-white"
                />
              </div>
            </div>
          </div>

          {/* TABLE */}
          <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-850 bg-white dark:bg-slate-900 shadow-sm">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-100 dark:bg-slate-950 text-slate-500 text-[10px] font-bold uppercase tracking-widest font-mono border-b border-slate-200 dark:border-slate-855">
                  <th className="py-3 px-4">User ID</th>
                  <th className="py-3 px-4">User Details</th>
                  <th className="py-3 px-4">Email Address</th>
                  <th className="py-3 px-4 font-mono text-[10px] uppercase">Phone Number</th>
                  <th className="py-3 px-4 font-mono text-[10px] uppercase">Level Rank</th>
                  <th className="py-3 px-4 font-mono text-[10px] uppercase">Status</th>
                  <th className="py-3 px-4">Signup Date</th>
                  <th className="py-3 px-4 text-center">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800/85 text-xs text-slate-655 dark:text-slate-300">
                {filteredStudents.length > 0 ? (
                  filteredStudents.map((st) => (
                    <tr key={st.id} className="hover:bg-slate-100/50 dark:hover:bg-slate-850/30 transition duration-150">
                      <td className="py-3.5 px-4 font-mono text-slate-400">{st.id}</td>
                      <td className="py-3.5 px-4">
                        <div className="flex items-center gap-3">
                          <img
                            src={st.profilePic || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=150'}
                            alt={st.username}
                            className="h-8 w-8 rounded-full border border-slate-205 dark:border-slate-800 bg-slate-100 object-cover shrink-0"
                            referrerPolicy="no-referrer"
                          />
                          <div>
                            <p className="font-bold text-slate-900 dark:text-white leading-tight">{st.username}</p>
                            <span className="text-[10px] font-bold text-emerald-500 font-mono uppercase">User</span>
                          </div>
                        </div>
                      </td>
                      <td className="py-3.5 px-4 font-mono">{st.email}</td>
                      <td className="py-3.5 px-4 font-mono">{st.phoneNumber || 'N/A'}</td>
                      <td className="py-3.5 px-4">
                        <span className="px-2 py-0.5 rounded font-bold font-mono text-[9px] uppercase bg-emerald-50 text-emerald-800 dark:bg-emerald-950/40 dark:text-[#10B981]">
                          {st.experience}
                        </span>
                      </td>
                      <td className="py-3.5 px-4">
                        {st.status === 'pending' ? (
                          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-rose-550/10 text-rose-500 border border-rose-500/20 font-extrabold font-mono text-[9px] uppercase tracking-wider">
                            Unverified
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-emerald-500/10 text-[#10B981] border border-[#10B981]/20 font-extrabold font-mono text-[9px] uppercase tracking-wider">
                            Verified Student
                          </span>
                        )}
                      </td>
                      <td className="py-3.5 px-4 font-mono text-slate-450">{st.signupDate}</td>
                      <td className="py-3.5 px-4 text-center">
                        <div className="flex items-center justify-center gap-1.5 font-mono">
                          {st.status === 'pending' && (
                            <button
                              onClick={() => handleApproveStudent(st.id)}
                              className="px-2.5 py-1 bg-[#10B981] hover:bg-emerald-650 text-black font-extrabold text-[9.5px] rounded uppercase transition cursor-pointer"
                              title="Verify/Approve student account"
                            >
                              Approve
                            </button>
                          )}
                          <button
                            onClick={() => handleDeleteStudent(st.id)}
                            className="p-1 px-2 text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-955/20 rounded transition cursor-pointer"
                            title="Delete student account"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={8} className="text-center py-10 text-slate-400 font-sans italic">
                      No registered student accounts found. All mock template lists have been successfully cleared.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          <p className="text-[11px] text-slate-400 text-left font-mono">
            💡 *Note: For student account safety, security tokens and credential strings are fully hashes in local databases.
          </p>
        </div>
      )}


      {/************************* TAB 2: COURSE MANAGER *************************/}
      {activeSubTab === 'courses' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start animate-fade-in font-sans">
          
          {/* COURSE LISTING (LHS) */}
          <div className="lg:col-span-7 space-y-6">
            <h2 className="text-xl font-black text-slate-800 dark:text-white text-left flex items-center gap-2">
              <BookOpen className="h-5 w-5 text-[#10B981]" />
              <span>Current Academy Courses ({courses.length})</span>
            </h2>

            {/* Course Card Iteration in Admin */}
            <div className="space-y-4">
              {courses.map((course) => (
                <div 
                  key={course.id} 
                  className="p-5 rounded-2xl border border-slate-200 bg-white dark:border-slate-850 dark:bg-slate-900 text-left flex flex-col md:flex-row gap-5 hover:shadow-md transition"
                >
                  {/* Miniature Thumbnail Preview Slot */}
                  <div className="w-full md:w-36 shrink-0 h-24 rounded-lg bg-slate-950 border border-slate-850 flex flex-col items-center justify-center relative p-2 overflow-hidden select-none">
                    {course.thumbnail === 'order_flow' ? (
                      <div className="text-center text-[#10B981] font-mono text-[9px]">
                        <span className="font-bold underline block text-[8px] tracking-wider text-slate-400">ORDER_FLOW</span>
                        <span>BID/ASK SEC</span>
                      </div>
                    ) : course.thumbnail === 'forex' ? (
                      <div className="text-center text-indigo-400 font-mono text-[9px]">
                        <span className="font-bold underline block text-[8px] tracking-wider text-slate-400">FOREX</span>
                        <span>CANDLES D1</span>
                      </div>
                    ) : (
                      <img 
                        src={course.thumbnail} 
                        alt="Thumbnail" 
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover rounded"
                        onError={(e) => {
                          // fallback
                          (e.target as HTMLElement).style.display = 'none';
                        }}
                      />
                    )}
                    <span className="absolute bottom-1 right-1 bg-black/60 text-[8px] font-bold text-slate-350 px-1 py-0.2 rounded font-mono">
                      {course.thumbnail.length > 15 ? 'External URL' : 'Template: ' + course.thumbnail}
                    </span>
                  </div>

                  {/* Course Details info text */}
                  <div className="grid-grow space-y-2 text-left">
                    <div className="flex flex-wrap gap-2">
                      <span className="text-[9px] font-bold font-mono px-2 py-0.5 bg-slate-100 rounded text-slate-655 dark:bg-slate-950 dark:text-slate-300">
                        {course.category}
                      </span>
                      <span className="text-[9px] font-bold font-mono px-2 py-0.5 bg-emerald-50 rounded text-emerald-800 dark:bg-emerald-950/30 dark:text-[#10B981]">
                        {course.level} Track
                      </span>
                    </div>

                    <h3 className="text-sm.5 font-extrabold text-slate-900 dark:text-white leading-normal">
                      {course.title}
                    </h3>
                    
                    <p className="text-[11px] text-slate-400 font-sans line-clamp-2 leading-relaxed">
                      {course.description}
                    </p>

                    <div className="pt-2 flex items-center justify-between gap-4 border-t border-slate-100 dark:border-slate-805/40">
                      <div className="flex items-center gap-3 text-[10.5px] font-mono text-slate-400">
                        <span>Price: <strong className="text-slate-900 dark:text-white">${course.price}</strong></span>
                        <span>•</span>
                        <span>Lessons: <strong className="text-slate-900 dark:text-white">{course.lessons}</strong></span>
                      </div>

                      {/* ACTIONS */}
                      <div className="flex gap-2.5">
                        <button
                          id={`btn-edit-course-${course.id}`}
                          onClick={() => startEditCourse(course)}
                          className="cursor-pointer text-xs font-bold text-emerald-500 hover:text-emerald-700 underline flex items-center gap-1"
                        >
                          <Edit3 className="h-3 w-3" />
                          <span>Edit & Thumbnail</span>
                        </button>
                        <button
                          id={`btn-delete-course-${course.id}`}
                          onClick={() => deleteCourse(course.id)}
                          className="cursor-pointer text-xs font-bold text-rose-500 hover:text-rose-700 flex items-center gap-1"
                        >
                          <Trash2 className="h-3 w-3" />
                          <span>Delete</span>
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>


          {/* ADD / EDIT FORM PORTLET (RHS) */}
          <div className="lg:col-span-5">
            {editingCourseId ? (
              /* ================== EDIT COURSE SUB-FORM ================== */
              <div id="course-editor-portlet" className="p-6 rounded-2xl border border-emerald-400 bg-white dark:border-[#10B981] dark:bg-slate-900/90 text-left shadow-lg">
                <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
                  <h3 className="text-base font-black text-slate-900 dark:text-white flex items-center gap-1.5">
                    <Edit3 className="h-4.5 w-4.5 text-[#10B981]" />
                    <span>Edit Course Details & Thumbnail</span>
                  </h3>
                  <button
                    onClick={() => setEditingCourseId(null)}
                    className="text-xs font-semibold text-slate-400 hover:text-slate-800 dark:hover:text-white cursor-pointer"
                  >
                    Cancel
                  </button>
                </div>

                <form onSubmit={saveCourseEdits} className="mt-4 space-y-4">
                  <div>
                    <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest font-mono">Course Title</label>
                    <input
                      id="edit-course-title"
                      required
                      type="text"
                      value={editTitle}
                      onChange={(e) => setEditTitle(e.target.value)}
                      className="block w-full mt-1.5 rounded-lg border border-slate-205 bg-white py-2 px-3 text-xs outline-none focus:border-[#10B981] dark:border-slate-800 dark:bg-slate-950 dark:text-white"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest font-mono">Course Short Outline Description</label>
                    <textarea
                      id="edit-course-desc"
                      required
                      rows={3}
                      value={editDesc}
                      onChange={(e) => setEditDesc(e.target.value)}
                      className="block w-full mt-1.5 rounded-lg border border-slate-205 bg-white py-2 px-3 text-xs outline-none focus:border-[#10B981] dark:border-slate-800 dark:bg-slate-950 dark:text-white"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest font-mono">Tuition Price ($ USD)</label>
                    <input
                      id="edit-course-price"
                      required
                      type="number"
                      value={editPrice}
                      onChange={(e) => setEditPrice(Number(e.target.value))}
                      className="block w-full mt-1.5 rounded-lg border border-slate-205 bg-white py-2 px-3 text-xs font-mono outline-none focus:border-[#10B981] dark:border-slate-800 dark:bg-slate-950 dark:text-white"
                    />
                  </div>

                  {/* THUMBNAIL EDITING SLOT */}
                  <div className="bg-slate-100 dark:bg-slate-950 p-4 rounded-xl space-y-3 border border-slate-200 dark:border-slate-850 text-left">
                    <div>
                      <label className="block text-[10px] font-bold text-[#10B981] uppercase tracking-wider font-mono flex items-center gap-1">
                        <ImageIcon className="h-3 w-3" /> Course Thumbnail (Upload from Device)
                      </label>
                      <p className="text-[10px] text-slate-400 mt-1">
                        Select a new image from your device to replace this course's cover thumbnail directly:
                      </p>

                      <div className="mt-3 flex gap-3 items-center">
                        <label className="flex-grow flex flex-col items-center justify-center py-2 px-3 border border-dashed border-slate-300 dark:border-slate-800 rounded-lg cursor-pointer bg-white dark:bg-slate-950 hover:bg-slate-55 dark:hover:bg-slate-900 transition text-center">
                          <span className="text-[10px] font-bold text-[#10B981] flex items-center gap-1">
                            <ImageIcon className="h-3.5 w-3.5" /> Upload Cover Image
                          </span>
                          <input 
                            type="file" 
                            accept="image/*" 
                            className="hidden" 
                            onChange={(e) => {
                              const file = e.target.files?.[0];
                              if (file) {
                                if (file.size > 2 * 1024 * 1024) {
                                  triggerNotify('❌ Error: Image size must be less than 2MB.');
                                  return;
                                }
                                const reader = new FileReader();
                                reader.onloadend = () => {
                                  if (typeof reader.result === 'string') {
                                    setEditThumbnailValue(reader.result);
                                  }
                                };
                                reader.readAsDataURL(file);
                              }
                            }}
                          />
                        </label>
                        {editThumbnailValue && (
                          <div className="w-12 h-12 rounded border border-slate-202 dark:border-slate-800 overflow-hidden shrink-0 shadow-sm">
                            {editThumbnailValue === 'order_flow' || editThumbnailValue === 'forex' ? (
                              <div className="text-[8px] text-[#10B981] bg-black h-full flex items-center justify-center font-mono text-center">Preset</div>
                            ) : (
                              <img src={editThumbnailValue} alt="preview" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                            )}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="flex gap-2">
                    <button
                      id="btn-save-course-edits"
                      type="submit"
                      className="cursor-pointer flex-grow text-center py-2.5 bg-[#10B981] hover:bg-[#059669] text-black font-extrabold rounded-lg text-xs uppercase tracking-widest transition"
                    >
                      Save Changes
                    </button>
                    <button
                      type="button"
                      onClick={() => setEditingCourseId(null)}
                      className="cursor-pointer px-4 py-2.5 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 rounded-lg text-xs"
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              </div>
            ) : (
              /* ================== COURSES CREATION FORM ================== */
              <div id="course-creator-portlet" className="p-6 rounded-2xl border border-slate-200 bg-white dark:border-slate-850 dark:bg-slate-900 text-left shadow-sm">
                <h3 className="text-base font-black text-slate-900 dark:text-white flex items-center gap-1.5 border-b border-slate-100 dark:border-slate-800 pb-3">
                  <Plus className="h-5 w-5 text-[#10B981]" />
                  <span>Publish New Course</span>
                </h3>

                <form onSubmit={handleAddCourse} className="mt-4 space-y-4">
                  <div>
                    <label className="block text-[10px] font-bold text-slate-450 uppercase tracking-widest font-mono">Course Name / Title *</label>
                    <input
                      id="course-title-input"
                      required
                      type="text"
                      placeholder="e.g., Ultimate Price Action Scalping Guide"
                      value={courseTitle}
                      onChange={(e) => setCourseTitle(e.target.value)}
                      className="block w-full mt-1.5 rounded-lg border border-slate-200 bg-white py-2 px-3 text-xs outline-none focus:border-[#10B981] dark:border-slate-800 dark:bg-slate-950 dark:text-white"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold text-slate-450 uppercase tracking-widest font-mono">Short Description Outline *</label>
                    <textarea
                      id="course-desc-input"
                      required
                      rows={2}
                      placeholder="Mention the key strategies that students will learn in this dynamic training module."
                      value={courseDesc}
                      onChange={(e) => setCourseDesc(e.target.value)}
                      className="block w-full mt-1.5 rounded-lg border border-slate-200 bg-white py-2 px-3 text-xs outline-none focus:border-[#10B981] dark:border-slate-800 dark:bg-slate-950 dark:text-white"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[10px] font-bold text-slate-450 uppercase tracking-widest font-mono">Course Type</label>
                      <select
                        id="course-category-select"
                        value={courseCategory}
                        onChange={(e: any) => setCourseCategory(e.target.value)}
                        className="block w-full mt-1.5 rounded-lg border border-slate-200 bg-white py-2 px-3 text-xs outline-none dark:border-slate-800 dark:bg-slate-950 dark:text-white"
                      >
                        <option value="Technical Analysis">Technical Analysis</option>
                        <option value="Forex">Forex</option>
                        <option value="Crypto">Crypto</option>
                        <option value="Risk Management">Risk Management</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-[10px] font-bold text-slate-455 uppercase tracking-widest font-mono">Tuition Price ($ USD)</label>
                      <input
                        id="course-price-input"
                        required
                        type="number"
                        min={0}
                        value={coursePrice}
                        onChange={(e) => setCoursePrice(Number(e.target.value))}
                        className="block w-full mt-1.5 rounded-lg border border-slate-200 bg-white py-2 px-3 text-xs font-mono outline-none dark:border-slate-800 dark:bg-slate-950 dark:text-white"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[10px] font-bold text-slate-450 uppercase tracking-widest font-mono">Syllabus Lessons</label>
                      <input
                        id="course-lessons-input"
                        required
                        type="number"
                        min={1}
                        value={courseLessons}
                        onChange={(e) => setCourseLessons(Number(e.target.value))}
                        className="block w-full mt-1.5 rounded-lg border border-slate-200 bg-white py-2 px-3 text-xs font-mono outline-none dark:border-slate-800 dark:bg-slate-950 dark:text-white"
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] font-bold text-slate-450 uppercase tracking-widest font-mono">Overall Duration</label>
                      <input
                        id="course-duration-input"
                        required
                        type="text"
                        placeholder="e.g., 14 Hours"
                        value={courseDuration}
                        onChange={(e) => setCourseDuration(e.target.value)}
                        className="block w-full mt-1.5 rounded-lg border border-slate-200 bg-white py-2 px-3 text-xs outline-none dark:border-slate-800 dark:bg-slate-950 dark:text-white"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[10px] font-bold text-slate-455 uppercase tracking-widest font-mono">Target Level</label>
                      <select
                        id="course-level-select"
                        value={courseLevel}
                        onChange={(e: any) => setCourseLevel(e.target.value)}
                        className="block w-full mt-1.5 rounded-lg border border-slate-200 bg-white py-2 px-3 text-xs outline-none dark:border-slate-800 dark:bg-slate-950 dark:text-white"
                      >
                        <option value="Beginner">Beginner Level</option>
                        <option value="Intermediate">Intermediate Level</option>
                        <option value="Advanced">Advanced Level</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-[10px] font-bold text-slate-450 uppercase tracking-widest font-mono">Course Thumbnail (Upload from Device)</label>
                      <div className="mt-1.5 flex gap-2 items-center">
                        <label className="flex-grow flex flex-col items-center justify-center py-2 px-3 border border-dashed border-slate-300 dark:border-slate-800 rounded-lg cursor-pointer bg-white dark:bg-slate-950 hover:bg-slate-100 dark:hover:bg-slate-900 transition text-center">
                          <span className="text-[10px] font-bold text-[#10B981] flex items-center gap-1">
                            <ImageIcon className="h-3 w-3" /> Select device image
                          </span>
                          <input 
                            type="file" 
                            accept="image/*" 
                            className="hidden" 
                            onChange={(e) => {
                              const file = e.target.files?.[0];
                              if (file) {
                                if (file.size > 2 * 1024 * 1024) {
                                  triggerNotify('❌ Error: Image size must be less than 2MB.');
                                  return;
                                }
                                const reader = new FileReader();
                                reader.onloadend = () => {
                                  if (typeof reader.result === 'string') {
                                    setCourseThumbnailType(reader.result);
                                  }
                                };
                                reader.readAsDataURL(file);
                              }
                            }}
                          />
                        </label>
                        {courseThumbnailType && (
                          <div className="w-10 h-10 rounded border border-slate-200 dark:border-slate-800 overflow-hidden shrink-0">
                            {courseThumbnailType === 'order_flow' || courseThumbnailType === 'forex' ? (
                              <div className="text-[7px] text-[#10B981] bg-black h-full flex items-center justify-center font-mono">Preset</div>
                            ) : (
                              <img src={courseThumbnailType} alt="preview" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                            )}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold text-slate-450 uppercase tracking-widest font-mono">Syllabus Highlights (comma-separated)</label>
                    <input
                      id="course-features-input"
                      type="text"
                      placeholder="Fast Breakouts, Spot Support Levels, Risk Calculus, Leverage Shield"
                      value={courseFeatures}
                      onChange={(e) => setCourseFeatures(e.target.value)}
                      className="block w-full mt-1.5 rounded-lg border border-slate-200 bg-white py-2 px-3 text-xs outline-none focus:border-[#10B981] dark:border-slate-800 dark:bg-slate-950 dark:text-white"
                    />
                  </div>

                  <button
                    id="btn-submit-publish-course"
                    type="submit"
                    className="w-full text-center py-3 bg-[#10B981] hover:bg-[#059669] text-black rounded-lg text-xs font-black uppercase tracking-widest transition active:scale-98 cursor-pointer"
                  >
                    Publish Program Live 🚀
                  </button>
                </form>
              </div>
            )}
          </div>
        </div>
      )}


      {/************************* TAB 3: MENTOR REGISTRAR *************************/}
      {activeSubTab === 'mentors' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start animate-fade-in font-sans">
          
          {/* MENTORS LIST DIRECTORY (LHS) */}
          <div className="lg:col-span-7 space-y-6">
            <h2 className="text-xl font-black text-slate-800 dark:text-white text-left flex items-center gap-2">
              <UserPlus className="h-5 w-5 text-[#10B981]" />
              <span>Registered Mentors Directory ({mentors.length})</span>
            </h2>

            {/* Micro grid of mentors */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {mentors.map((m, index) => (
                <div 
                  key={index} 
                  className="p-5 rounded-2xl border border-slate-200 bg-white dark:border-slate-850 dark:bg-slate-900 flex gap-4 text-left items-start relative hover:shadow"
                >
                  <img
                    src={m.images}
                    alt={m.name}
                    referrerPolicy="no-referrer"
                    className="h-16 w-16 rounded-full object-cover bg-slate-100 shrink-0 border border-slate-200 dark:border-slate-800"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=150";
                    }}
                  />

                  <div className="flex-grow space-y-1.5 text-xs">
                    <span className="text-[9px] font-bold uppercase tracking-wider text-[#10B981] font-mono block">
                      {m.role}
                    </span>
                    <h3 className="font-extrabold text-[#10B981] dark:text-white leading-tight">
                      {m.name}
                    </h3>
                    <p className="text-[11px] text-slate-400 font-sans line-clamp-2 leading-snug">
                      {m.bio}
                    </p>
                    <p className="text-[10px] font-mono text-slate-400">
                      🏅 Experience: {m.experience}
                    </p>
                  </div>

                  {/* Absolute DELETE badge for dynamic items */}
                  <button
                    id={`btn-delete-mentor-${index}`}
                    onClick={() => deleteMentor(index)}
                    className="absolute top-4 right-4 text-rose-500 hover:text-rose-700 cursor-pointer"
                    title="Delete Mentor Profile"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* ADD MENTOR FORM (RHS) */}
          <div className="lg:col-span-5">
            <div id="mentor-creator-portlet" className="p-6 rounded-2xl border border-slate-200 bg-white dark:border-slate-850 dark:bg-slate-900 text-left shadow-sm">
              <h3 className="text-base font-black text-slate-900 dark:text-white flex items-center gap-1.5 border-b border-slate-100 dark:border-slate-800 pb-3">
                <Plus className="h-5 w-5 text-[#10B981]" />
                <span>Register New Mentor Profile</span>
              </h3>

              <form onSubmit={handleAddMentor} className="mt-4 space-y-4">
                <div>
                  <label className="block text-[10px] font-bold text-slate-450 uppercase tracking-widest font-mono font-medium">Mentor Full Name *</label>
                  <input
                    id="mentor-name-input"
                    required
                    type="text"
                    placeholder="e.g., Md. Sazzad Hossain"
                    value={mentorName}
                    onChange={(e) => setMentorName(e.target.value)}
                    className="block w-full mt-1.5 rounded-lg border border-slate-200 bg-white py-2 px-3 text-xs outline-none focus:border-[#10B981] dark:border-slate-800 dark:bg-slate-950 dark:text-white"
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-bold text-slate-450 uppercase tracking-widest font-mono font-medium">Academy Role / Title *</label>
                  <input
                    id="mentor-role-input"
                    required
                    type="text"
                    value={mentorRole}
                    onChange={(e) => setMentorRole(e.target.value)}
                    className="block w-full mt-1.5 rounded-lg border border-slate-200 bg-white py-2 px-3 text-xs outline-none focus:border-[#10B981] dark:border-slate-800 dark:bg-slate-950 dark:text-white"
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-bold text-slate-450 uppercase tracking-widest font-mono font-medium">Mentor Short Bio Outline *</label>
                  <textarea
                    id="mentor-bio-input"
                    required
                    rows={2.5}
                    placeholder="Provide a beginner friendly professional bio statement detailing trading mindset and mentorship goals."
                    value={mentorBio}
                    onChange={(e) => setMentorBio(e.target.value)}
                    className="block w-full mt-1.5 rounded-lg border border-slate-200 bg-white py-2 px-3 text-xs outline-none focus:border-[#10B981] dark:border-slate-800 dark:bg-slate-950 dark:text-white"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[10px] font-bold text-slate-455 uppercase tracking-widest font-mono font-medium">Experience Level</label>
                    <input
                      id="mentor-experience-input"
                      required
                      type="text"
                      className="block w-full mt-1.5 rounded-lg border border-slate-200 bg-white py-2 px-3 text-xs outline-none dark:border-slate-800 dark:bg-slate-950 dark:text-white"
                      value={mentorExperience}
                      onChange={(e) => setMentorExperience(e.target.value)}
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold text-slate-450 uppercase tracking-widest font-mono font-medium">Specialist Focus</label>
                    <input
                      id="mentor-education-input"
                      required
                      type="text"
                      className="block w-full mt-1.5 rounded-lg border border-slate-200 bg-white py-2 px-3 text-xs outline-none dark:border-slate-800 dark:bg-slate-950 dark:text-white"
                      value={mentorEdu}
                      onChange={(e) => setMentorEdu(e.target.value)}
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] font-bold text-slate-450 uppercase tracking-widest font-mono font-medium">Mentor Avatar Photo (Upload from Device)</label>
                  <div className="mt-1.5 flex gap-2 items-center">
                    <label className="flex-grow flex flex-col items-center justify-center py-2 px-3 border border-dashed border-slate-300 dark:border-slate-800 rounded-lg cursor-pointer bg-white dark:bg-slate-950 hover:bg-slate-100 dark:hover:bg-slate-900 transition text-center">
                      <span className="text-[10px] font-bold text-[#10B981] flex items-center gap-1">
                        <ImageIcon className="h-3 w-3" /> Select device photo
                      </span>
                      <input 
                        type="file" 
                        accept="image/*" 
                        className="hidden" 
                        onChange={(e) => {
                          const file = e.target.files?.[0];
                          if (file) {
                            if (file.size > 2 * 1024 * 1024) {
                              triggerNotify('❌ Error: Image size must be less than 2MB.');
                              return;
                            }
                            const reader = new FileReader();
                            reader.onloadend = () => {
                              if (typeof reader.result === 'string') {
                                setMentorAvatarUrl(reader.result);
                              }
                            };
                            reader.readAsDataURL(file);
                          }
                        }}
                      />
                    </label>
                    {mentorAvatarUrl && (
                      <div className="w-10 h-10 rounded-full border border-slate-200 dark:border-slate-800 overflow-hidden shrink-0 shadow-sm">
                        <img src={mentorAvatarUrl} alt="preview" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                      </div>
                    )}
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] font-bold text-slate-450 uppercase tracking-widest font-mono font-medium">Specialties list (comma-separated)</label>
                  <input
                    id="mentor-skills-input"
                    type="text"
                    className="block w-full mt-1.5 rounded-lg border border-slate-200 bg-white py-2 px-3 text-xs outline-none focus:border-[#10B981] dark:border-slate-800 dark:bg-slate-950 dark:text-white"
                    placeholder="Spot Breakouts, Fibonacci levels, Stop Loss calculations"
                    value={newMentorSkills}
                    onChange={(e) => setNewMentorSkills(e.target.value)}
                  />
                </div>

                <button
                  id="btn-submit-publish-mentor"
                  type="submit"
                  className="w-full text-center py-3 bg-[#10B981] hover:bg-[#059669] text-black rounded-lg text-xs font-black uppercase tracking-widest transition active:scale-98 cursor-pointer"
                >
                  Register Mentor live 🚀
                </button>
              </form>
            </div>
          </div>

        </div>
      )}

      {/************************* TAB 4: TRANSACTION REQUESTS *************************/}
      {activeSubTab === 'transactions' && (
        <div className="space-y-6 animate-fade-in font-sans">
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
            <h2 className="text-xl font-black text-slate-800 dark:text-white text-left flex items-center gap-2">
              <TrendingUp className="h-5 w-5 text-[#10B981]" />
              <span>bKash & Nagad Payment Requests</span>
            </h2>
            <div className="flex gap-2">
              {adminTransactions.length > 0 && (
                <button
                  onClick={() => {
                    if (window.confirm("Are you sure you want to clear all transaction history?")) {
                      setAdminTransactions([]);
                      localStorage.setItem('sa-academy-transactions', JSON.stringify([]));
                      triggerNotify('Transaction logs completely cleared.');
                    }
                  }}
                  className="px-4 py-2 bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs rounded-full uppercase tracking-wider transition cursor-pointer font-sans"
                >
                  Clear All History
                </button>
              )}
            </div>
          </div>

          {adminTransactions.length > 0 ? (
            <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white shadow-sm dark:border-slate-850 dark:bg-slate-900">
              <table id="admin-tx-table" className="min-w-full divide-y divide-slate-100 dark:divide-slate-800 text-left text-xs font-sans">
                <thead className="bg-slate-50 dark:bg-slate-950 text-slate-400 font-mono text-[9px] uppercase tracking-wider">
                  <tr>
                    <th className="px-6 py-4">Student</th>
                    <th className="px-6 py-4">Course Curricula</th>
                    <th className="px-6 py-4 text-center">Wallet / Amount</th>
                    <th className="px-6 py-4">Sender Number / TrxID</th>
                    <th className="px-6 py-4 font-mono">Status</th>
                    <th className="px-6 py-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                  {adminTransactions.map((tx) => (
                    <tr key={tx.id} className="hover:bg-slate-50/55 dark:hover:bg-slate-950/20 transition">
                      <td className="px-6 py-4">
                        <p className="font-extrabold text-slate-850 dark:text-slate-200">{tx.studentUsername}</p>
                        <p className="text-[10px] text-slate-400 font-mono mt-0.5">{tx.studentEmail}</p>
                      </td>
                      <td className="px-6 py-4">
                        <p className="font-bold text-slate-800 dark:text-slate-300">{tx.courseTitle}</p>
                        <p className="text-[10px] text-[#10B981] font-mono mt-0.5">${tx.price} Fee</p>
                      </td>
                      <td className="px-6 py-4 text-center">
                        <span className={`inline-block px-2.5 py-1 rounded text-[9.5px] font-mono font-extrabold ${
                          tx.paymentMethod === 'bKash'
                            ? 'bg-[#E2125A]/10 text-[#E2125A]'
                            : 'bg-[#F15A22]/10 text-[#F15A22]'
                        }`}>
                          {tx.paymentMethod}
                        </span>
                        <p className="text-[10px] text-slate-400 mt-1 font-mono">{tx.price * 120} BDT</p>
                      </td>
                      <td className="px-6 py-4">
                        <p className="font-bold text-slate-700 dark:text-slate-300 font-mono flex items-center gap-1">
                          <span className="text-slate-400">📲</span> {tx.senderNumber}
                        </p>
                        <p className="text-[10px] font-mono mt-1 text-slate-450 uppercase flex items-center gap-1">
                          <span className="text-slate-400">🔑 TrxID:</span> <span className="underline decoration-[#10B981]">{tx.transactionId}</span>
                        </p>
                        {(tx as any).paymentScreenshot && (
                          <div className="mt-2 text-left">
                            <p className="text-[9px] uppercase font-mono text-slate-450 mb-1">Receipt Screenshot:</p>
                            <a 
                              href={(tx as any).paymentScreenshot} 
                              target="_blank" 
                              rel="noreferrer" 
                              className="inline-block relative h-12 w-20 rounded border border-slate-200 dark:border-slate-800 overflow-hidden bg-slate-50 dark:bg-slate-950 group/thumb"
                            >
                              <img 
                                src={(tx as any).paymentScreenshot} 
                                alt="Receipt Screenshot" 
                                className="h-full w-full object-cover transition duration-300 group-hover/thumb:scale-110" 
                                referrerPolicy="no-referrer"
                              />
                            </a>
                          </div>
                        )}
                      </td>
                      <td className="px-6 py-4">
                        {tx.status === 'approved' ? (
                          <span className="inline-flex items-center gap-1 rounded bg-emerald-50 px-2 py-0.5 text-[9px] font-bold text-emerald-700 dark:bg-emerald-950/30 dark:text-emerald-400 uppercase tracking-wide">
                            Active / Approved
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 rounded bg-amber-50 px-2 py-0.5 text-[9px] font-bold text-amber-700 dark:bg-amber-950/30 dark:text-amber-400 uppercase tracking-wide animate-pulse">
                            Pending Review
                          </span>
                        )}
                      </td>
                      <td className="px-6 py-4 text-right">
                        {tx.status === 'pending' ? (
                          <div className="flex justify-end gap-2.5">
                            <button
                              onClick={() => handleApproveTransaction(tx.id)}
                              className="px-3 py-1.5 bg-emerald-500 hover:bg-emerald-600 text-white font-extrabold text-[10px] rounded uppercase tracking-wider transition cursor-pointer flex items-center gap-1"
                            >
                              Approve
                            </button>
                            <button
                              onClick={() => handleDeleteTransaction(tx.id)}
                              className="px-3 py-1.5 bg-rose-50/50 hover:bg-rose-100 text-rose-600 dark:bg-rose-950/40 dark:text-rose-400 text-[10px] font-bold rounded uppercase tracking-wider transition cursor-pointer"
                            >
                              Reject
                            </button>
                          </div>
                        ) : (
                          <button
                            onClick={() => handleDeleteTransaction(tx.id)}
                            className="px-2.5 py-1.5 text-slate-400 hover:text-rose-600 text-[10px] font-medium transition cursor-pointer font-mono"
                          >
                            Delete Record
                          </button>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="text-center py-16 bg-white dark:bg-slate-900 rounded-2xl border border-slate-150 dark:border-slate-850">
              <div className="mx-auto h-12 w-12 rounded-xl bg-slate-50 dark:bg-slate-950 flex items-center justify-center text-slate-400 text-lg">📁</div>
              <h3 className="mt-4 text-base font-bold text-slate-900 dark:text-white">No Payment Submissions</h3>
              <p className="text-slate-500 text-sm mt-1 leading-relaxed max-w-sm mx-auto">
                No students have clicked to purchase courses with manual bKash or Nagad yet.
              </p>
            </div>
          )}
        </div>
      )}

      {/************************* TAB 5: LIVE CLASS BROADCASTER *************************/}
      {activeSubTab === 'live-classes' && (
        <div className="space-y-6 animate-fade-in font-sans">
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
            <h2 className="text-xl font-black text-slate-800 dark:text-white text-left flex items-center gap-2">
              <Video className="h-5 w-5 text-[#10B981]" />
              <span>Broadcast Interactive Live Classes & Scheduling</span>
            </h2>
            <p className="text-xs font-mono text-slate-400">Classrooms are accessible only by approved/verified students</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
            {/* Class creator form */}
            <div className="lg:col-span-1 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-850 dark:bg-slate-900 text-left">
              <h3 className="text-sm font-extrabold uppercase tracking-wider text-slate-400 font-mono mb-4 flex items-center gap-2">
                <span>➕</span> Schedule New Session
              </h3>
              <form onSubmit={handleAddLiveClass} className="space-y-4">
                <div className="space-y-1">
                  <label className="block text-[10.5px] font-bold text-slate-500 dark:text-slate-400 uppercase">Class Topic *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g., Candlestick Liquidity Masterclass"
                    value={liveTopic}
                    onChange={(e) => setLiveTopic(e.target.value)}
                    className="w-full rounded-lg border border-slate-200 bg-slate-50/50 p-2.5 text-xs text-slate-900 focus:border-[#10B981] focus:ring-1 focus:ring-[#10B981] outline-none dark:border-slate-800 dark:bg-slate-950 dark:text-white"
                  />
                </div>

                <div className="space-y-1">
                  <label className="block text-[10.5px] font-bold text-slate-500 dark:text-slate-400 uppercase">Agenda / Guidelines</label>
                  <textarea
                    rows={3}
                    placeholder="Provide simple instructions or focus areas for students..."
                    value={liveDesc}
                    onChange={(e) => setLiveDesc(e.target.value)}
                    className="w-full rounded-lg border border-slate-200 bg-slate-50/50 p-2.5 text-xs text-slate-900 focus:border-[#10B981] focus:ring-1 focus:ring-[#10B981] outline-none dark:border-slate-800 dark:bg-slate-950 dark:text-white"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <label className="block text-[10.5px] font-bold text-slate-500 dark:text-slate-400 uppercase">Class Date *</label>
                    <input
                      type="date"
                      required
                      value={liveDate}
                      onChange={(e) => setLiveDate(e.target.value)}
                      className="w-full rounded-lg border border-slate-200 bg-slate-50/50 p-2.5 text-xs text-slate-900 focus:border-[#10B981] focus:ring-1 focus:ring-[#10B981] outline-none dark:border-slate-800 dark:bg-slate-950 dark:text-white"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="block text-[10.5px] font-bold text-slate-500 dark:text-slate-400 uppercase">Start Time *</label>
                    <input
                      type="time"
                      required
                      value={liveTime}
                      onChange={(e) => setLiveTime(e.target.value)}
                      className="w-full rounded-lg border border-slate-200 bg-slate-50/50 p-2.5 text-xs text-slate-900 focus:border-[#10B981] focus:ring-1 focus:ring-[#10B981] outline-none dark:border-slate-800 dark:bg-slate-950 dark:text-white"
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="block text-[10.5px] font-bold text-slate-500 dark:text-slate-400 uppercase">Class Thumbnail URL (থাম্বনেইল লিংক)</label>
                  <input
                    type="url"
                    placeholder="https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?auto=format&fit=crop&q=80&w=600"
                    value={liveThumbnailUrl}
                    onChange={(e) => setLiveThumbnailUrl(e.target.value)}
                    className="w-full rounded-lg border border-slate-200 bg-slate-50/50 p-2.5 text-xs text-slate-900 focus:border-[#10B981] focus:ring-1 focus:ring-[#10B981] outline-none dark:border-slate-800 dark:bg-slate-950 dark:text-white"
                  />
                  <p className="text-[10px] text-slate-400 italic">Leave blank to use default modern educational image</p>
                </div>

                <div className="space-y-1">
                  <label className="block text-[10.5px] font-bold text-slate-500 dark:text-slate-400 uppercase">Class Mentor Name (কোন মেন্টর ক্লাস নিবেন)</label>
                  <input
                    type="text"
                    placeholder="e.g., Sayed Sir"
                    value={liveMentorName}
                    onChange={(e) => setLiveMentorName(e.target.value)}
                    className="w-full rounded-lg border border-slate-200 bg-slate-50/50 p-2.5 text-xs text-slate-900 focus:border-[#10B981] focus:ring-1 focus:ring-[#10B981] outline-none dark:border-slate-800 dark:bg-slate-950 dark:text-white"
                  />
                </div>

                <div className="space-y-1">
                  <label className="block text-[10.5px] font-bold text-slate-500 dark:text-slate-400 uppercase">Meet / Zoom Classroom URL</label>
                  <input
                    type="url"
                    placeholder="https://meet.google.com/abc-defg-hij"
                    value={liveUrl}
                    onChange={(e) => setLiveUrl(e.target.value)}
                    className="w-full rounded-lg border border-slate-200 bg-slate-50/50 p-2.5 text-xs text-slate-900 focus:border-[#10B981] focus:ring-1 focus:ring-[#10B981] outline-none dark:border-slate-800 dark:bg-slate-950 dark:text-white"
                  />
                </div>

                <div className="space-y-1">
                  <label className="block text-[10.5px] font-bold text-slate-500 dark:text-slate-400 uppercase">Duration (Minutes)</label>
                  <input
                    type="number"
                    value={liveDuration}
                    onChange={(e) => setLiveDuration(Number(e.target.value))}
                    className="w-full rounded-lg border border-slate-200 bg-slate-50/50 p-2.5 text-xs text-slate-900 focus:border-[#10B981] focus:ring-1 focus:ring-[#10B981] outline-none dark:border-slate-800 dark:bg-slate-950 dark:text-white"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full cursor-pointer rounded-lg bg-[#10B981] p-3 text-xs font-black uppercase text-black hover:bg-[#059669] transition mt-2 flex justify-center items-center gap-1.5"
                >
                  Broadcast & Save Class ✨
                </button>
              </form>
            </div>

            {/* Class schedule roster lists */}
            <div className="lg:col-span-2 space-y-4">
              <h3 className="text-sm font-extrabold uppercase tracking-wider text-slate-400 font-mono text-left">
                Broadcasted Sessions Archive ({liveClasses.length})
              </h3>

              {liveClasses.length > 0 ? (
                <div className="space-y-4">
                  {liveClasses.map((session) => (
                    <div 
                      key={session.id} 
                      className={`p-5 rounded-2xl border text-left bg-white dark:bg-slate-900 transition flex flex-col md:flex-row justify-between gap-4 ${
                        session.status === 'live' 
                          ? 'border-[2px] border-rose-500 shadow-rose-500/5 shadow-md' 
                          : 'border-slate-200 dark:border-slate-850'
                      }`}
                    >
                      <div className="space-y-2">
                        <div className="flex items-center gap-2.5 flex-wrap">
                          {session.status === 'live' && (
                            <span className="inline-flex items-center gap-1 rounded bg-rose-600 px-2 py-0.5 text-[9px] font-black text-white uppercase tracking-wider animate-pulse font-sans">
                              ● Live Now
                            </span>
                          )}
                          {session.status === 'upcoming' && (
                            <span className="inline-flex items-center gap-1 rounded bg-amber-500/10 px-2 py-0.5 text-[9px] font-bold text-amber-600 dark:text-amber-400 uppercase tracking-wider">
                              ⏱ Scheduled
                            </span>
                          )}
                          {session.status === 'completed' && (
                            <span className="inline-flex items-center gap-1 rounded bg-slate-100 dark:bg-slate-950 px-2 py-0.5 text-[9px] font-bold text-slate-400 uppercase tracking-wider">
                              ✓ Completed
                            </span>
                          )}

                          <span className="text-[10px] text-slate-400 font-mono">ID: {session.id}</span>
                        </div>

                        <h4 className="text-base font-black text-slate-900 dark:text-white font-sans">
                          {session.topic}
                        </h4>

                        <p className="text-xs text-slate-500 dark:text-slate-400 font-sans leading-relaxed">
                          {session.description || 'No specific agenda description declared.'}
                        </p>

                        <div className="flex flex-wrap gap-x-4 gap-y-1.5 pt-1 text-[11px] font-mono text-slate-400">
                          <span className="flex items-center gap-1">📅 {session.date}</span>
                          <span className="flex items-center gap-1">⏱ {session.time} (UTC)</span>
                          <span className="flex items-center gap-1">⏳ {session.durationMinutes} Min Duration</span>
                        </div>

                        {session.meetUrl && (
                          <div className="mt-3 bg-slate-50 dark:bg-slate-950 p-2.5 rounded-lg border border-slate-150 dark:border-slate-850 flex items-center justify-between text-xs font-mono">
                            <span className="text-slate-450 truncate max-w-[200px] sm:max-w-xs">{session.meetUrl}</span>
                            <a 
                              href={session.meetUrl}
                              target="_blank"
                              rel="noreferrer"
                              className="text-[#10B981] font-bold hover:underline shrink-0 flex items-center gap-1"
                            >
                              Open Link 🔗
                            </a>
                          </div>
                        )}
                      </div>

                      {/* Controls state machine changer panel - ONLY Complete Class (কম্প্লিট ক্লাস) option to vanish immediately */}
                      <div className="flex flex-row md:flex-col justify-end md:items-end gap-2 border-t md:border-t-0 pt-3 md:pt-0 border-slate-100 dark:border-slate-850 shrink-0">
                        <button
                          onClick={() => {
                            if (window.confirm("Are you sure you want to complete and remove this class session? It will vanish instantly.")) {
                              handleDeleteLiveClass(session.id);
                            }
                          }}
                          className="px-4 py-2 bg-rose-600 hover:bg-rose-700 text-white font-extrabold text-[11px] rounded uppercase tracking-wider transition cursor-pointer flex items-center gap-1.5 shadow-sm"
                        >
                          Complete Class (কমপ্লিট ক্লাস) ❌
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-16 bg-white dark:bg-slate-900 rounded-2xl border border-slate-150 dark:border-slate-850">
                  <div className="mx-auto h-12 w-12 rounded-xl bg-slate-50 dark:bg-slate-950 flex items-center justify-center text-slate-400 text-lg">📁</div>
                  <h3 className="mt-4 text-sm font-bold text-slate-900 dark:text-white">No Broadcaster Logs</h3>
                  <p className="text-slate-500 text-xs mt-1 leading-relaxed max-w-sm mx-auto">
                    You have not scheduled any daily live tutorial streams yet. Add topics above to notify enrolled scholars.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/************************* TAB 6: STUDENT Q&A MODERATOR *************************/}
      {activeSubTab === 'student-questions' && (
        <div className="space-y-6 animate-fade-in font-sans">
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
            <h2 className="text-xl font-black text-slate-850 dark:text-white text-left flex items-center gap-2">
              <HelpCircle className="h-5 w-5 text-[#10B981]" />
              <span>Student Trading Inquiries & Q&A Board</span>
            </h2>
            <p className="text-xs text-slate-400">Answer inquiries posted by students inside their Classroom tab</p>
          </div>

          {studentQuestions.length > 0 ? (
            <div className="space-y-4 text-left">
              {studentQuestions.map((q) => (
                <div 
                  key={q.id}
                  className="p-6 rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-850 dark:bg-slate-900 space-y-4"
                >
                  <div className="flex items-center justify-between gap-4 flex-wrap pb-3 border-b border-slate-100 dark:border-slate-800">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="px-2 py-0.5 rounded text-[8px] font-mono font-black uppercase tracking-wider bg-emerald-500/10 text-emerald-600 dark:text-[#10B981]">
                          {q.category}
                        </span>
                        <span className="text-[10px] text-slate-400 font-mono">Date: {q.date}</span>
                      </div>
                      <div className="text-xs text-slate-550 dark:text-slate-400">
                        By Student: <strong className="text-slate-800 dark:text-slate-200">{q.studentUsername}</strong> ({q.studentEmail})
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      {q.status === 'resolved' ? (
                        <span className="px-2.5 py-0.5 rounded-full text-[9px] font-bold bg-emerald-100 dark:bg-emerald-950/40 text-emerald-800 dark:text-emerald-400 uppercase">
                          ✓ Answered
                        </span>
                      ) : (
                        <span className="px-2.5 py-0.5 rounded-full text-[9px] font-bold bg-amber-100 dark:bg-amber-950/40 text-amber-850 dark:text-amber-400 uppercase animate-pulse">
                          ● Pending
                        </span>
                      )}

                      <button
                        onClick={() => handleDeleteQuestion(q.id)}
                        className="cursor-pointer inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-rose-200 dark:border-rose-900 bg-rose-50/50 hover:bg-rose-100 dark:bg-rose-950/20 text-rose-600 dark:text-rose-400 text-[10px] font-black uppercase tracking-wider transition"
                        title="Delete Question Permanently"
                      >
                        <Trash2 className="h-4.5 w-4.5" />
                        <span>Delete Q&A Question</span>
                      </button>
                    </div>
                  </div>

                  {/* Question Content */}
                  <div>
                    <h4 className="text-xs font-mono font-bold uppercase text-slate-400 tracking-wider">Student Query Description:</h4>
                    <p className="text-sm font-extrabold text-slate-900 dark:text-white mt-1">{q.subject}</p>
                    <p className="text-xs text-slate-600 dark:text-slate-405 leading-relaxed mt-1">{q.content}</p>
                  </div>

                  {/* Existing Answer reply if any */}
                  {q.answer && (
                    <div className="p-4 rounded-xl bg-emerald-50 dark:bg-emerald-950/20 border-l-4 border-emerald-500 text-xs">
                      <span className="block font-bold text-emerald-800 dark:text-emerald-400 uppercase font-mono text-[9px]">Active Answer Response:</span>
                      <p className="mt-1 text-slate-700 dark:text-slate-300 leading-relaxed">{q.answer}</p>
                    </div>
                  )}

                  {/* Respond button or textbox */}
                  {answeringQuestionId === q.id ? (
                    <div className="space-y-3 pt-3 border-t border-slate-100 dark:border-slate-800 animate-fade-in">
                      <label className="block text-[10.5px] font-bold text-slate-500 dark:text-slate-450 uppercase">Type Mentoring Answer Response</label>
                      <textarea
                        rows={4}
                        required
                        value={questionAnswerText}
                        onChange={(e) => setQuestionAnswerText(e.target.value)}
                        placeholder="Write a clear, explanatory response so the student can easily understand and apply..."
                        className="w-full rounded-lg border border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-950 p-3 text-xs text-slate-900 dark:text-white outline-none focus:border-[#10B981]"
                      />
                      <div className="flex gap-2 font-mono">
                        <button
                          onClick={() => handleSaveQuestionAnswer(q.id, questionAnswerText)}
                          className="px-4 py-2 cursor-pointer bg-[#10B981] text-black text-xs font-black rounded uppercase hover:bg-emerald-600 transition"
                        >
                          Submit Responses & Publish 🚀
                        </button>
                        <button
                          onClick={() => {
                            setAnsweringQuestionId(null);
                            setQuestionAnswerText('');
                          }}
                          className="px-4 py-2 cursor-pointer bg-slate-100 dark:bg-slate-800 text-slate-705 dark:text-slate-305 text-xs font-bold rounded uppercase transition font-sans"
                        >
                          Discard
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div className="pt-2">
                      <button
                        onClick={() => {
                          setAnsweringQuestionId(q.id);
                          setQuestionAnswerText(q.answer || '');
                        }}
                        className="cursor-pointer inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#10B981] text-[#10B981] hover:bg-[#10B981]/10 text-xs font-bold uppercase transition font-sans"
                      >
                        <span>💬 {q.answer ? 'Edit Response' : 'Write Answer Response'}</span>
                      </button>
                    </div>
                  )}

                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-16 bg-white dark:bg-slate-900 rounded-2xl border border-slate-150 dark:border-slate-850">
              <div className="mx-auto h-12 w-12 rounded-xl bg-slate-50 dark:bg-slate-905 flex items-center justify-center text-slate-400 text-lg">📁</div>
              <h3 className="mt-4 text-sm font-bold text-slate-900 dark:text-white">Q&A Queue is Clean</h3>
              <p className="text-slate-500 text-xs mt-1 leading-relaxed max-w-sm mx-auto font-sans">
                No students have submitted questions into the private Classroom Forum yet.
              </p>
            </div>
          )}
        </div>
      )}

      {/************************* TAB 7: CONTACT INQUIRIES *************************/}
      {activeSubTab === 'contact-messages' && (
        <div className="space-y-6 animate-fade-in font-sans">
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
            <h2 className="text-xl font-black text-slate-850 dark:text-white text-left flex items-center gap-2">
              <Mail className="h-5 w-5 text-[#10B981]" />
              <span>Public Contact Desk Inquiries Feed</span>
            </h2>
            <p className="text-xs text-slate-400 font-sans">View messages typed by anonymous users into the public page form</p>
          </div>

          {contactMessages.length > 0 ? (
            <div className="space-y-4 text-left">
              {contactMessages.map((msg) => (
                <div 
                  key={msg.id}
                  className="p-6 rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-850 dark:bg-slate-900 space-y-3"
                >
                  <div className="flex items-center justify-between gap-4 flex-wrap border-b border-slate-100 dark:border-slate-800 pb-3">
                    <div className="space-y-0.5 font-sans">
                      <h4 className="text-sm font-black text-slate-900 dark:text-white">{msg.name}</h4>
                      <p className="text-xs text-[#10B981] font-mono">{msg.email}</p>
                    </div>

                    <div className="flex items-center gap-3">
                      <span className="px-2 py-0.5 text-[9px] rounded font-mono bg-indigo-50 dark:bg-indigo-950/30 text-indigo-600 dark:text-indigo-400 font-bold uppercase font-sans">
                        Experience: {msg.experience}
                      </span>
                      <span className="text-[10px] text-slate-400 font-mono">{msg.date}</span>
                      
                      <button
                        onClick={() => handleDeleteContactMessage(msg.id)}
                        className="text-slate-400 hover:text-rose-500 p-1.5 rounded hover:bg-rose-50 dark:hover:bg-rose-950/20 transition cursor-pointer font-bold"
                        title="Dismiss query permanently"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>

                  <div>
                    <span className="block text-[9px] font-mono text-slate-405 uppercase tracking-widest font-bold">Inquiry Message:</span>
                    <p className="text-xs text-slate-705 dark:text-slate-350 leading-relaxed font-sans mt-1 bg-slate-50 dark:bg-slate-950/40 p-4 rounded-xl border border-slate-100 dark:border-slate-855 whitespace-pre-wrap">
                      {msg.message}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-16 bg-white dark:bg-slate-900 rounded-2xl border border-slate-150 dark:border-slate-850">
              <div className="mx-auto h-12 w-12 rounded-xl bg-slate-50 dark:bg-slate-950 flex items-center justify-center text-slate-400 text-lg">✉️</div>
              <h3 className="mt-4 text-sm font-bold text-slate-900 dark:text-white font-sans">Contact Inbox is Empty</h3>
              <p className="text-slate-505 text-xs mt-1 leading-relaxed max-w-sm mx-auto font-sans">
                No user has submitted any inquiries from the Contact Desk yet.
              </p>
            </div>
          )}
        </div>
      )}

      {/* Reusable premium visual confirmation modal for sandboxed iframe compatibility */}
      {deleteDialog && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div 
            className="absolute inset-0 bg-slate-900/80 backdrop-blur-sm transition-opacity" 
            onClick={() => setDeleteDialog(null)}
          />
          <div className="relative z-10 w-full max-w-sm overflow-hidden rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl dark:border-slate-800 dark:bg-slate-900 text-left font-sans">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-rose-50 text-rose-600 dark:bg-rose-950/45 dark:text-rose-450">
              <Trash2 className="h-6 w-6" />
            </div>
            
            <h3 className="mt-4 text-center text-base font-extrabold text-slate-900 dark:text-white">
              Confirm Action Requirement
            </h3>
            <p className="mt-2 text-center text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
              {deleteDialog.description}
            </p>

            <div className="mt-6 flex gap-3 font-mono">
              <button
                type="button"
                onClick={() => setDeleteDialog(null)}
                className="flex-1 text-center py-2 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-755 text-slate-700 dark:text-slate-200 font-bold text-[10px] rounded uppercase tracking-wider transition cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => {
                  if (deleteDialog.type === 'student') {
                    confirmDeleteStudent(deleteDialog.idOrIndex as string);
                  } else if (deleteDialog.type === 'all-students') {
                    confirmClearAllStudents();
                  } else if (deleteDialog.type === 'course') {
                    confirmDeleteCourse(deleteDialog.idOrIndex as string);
                  } else if (deleteDialog.type === 'mentor') {
                    confirmDeleteMentor(deleteDialog.idOrIndex as number);
                  }
                }}
                className="flex-1 text-center py-2 bg-rose-600 hover:bg-rose-700 text-white font-bold text-[10px] rounded uppercase tracking-wider transition cursor-pointer"
              >
                Yes, Delete
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
