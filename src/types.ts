/**
 * Types and interfaces for the SA Trading Academy
 */

export interface Course {
  id: string;
  title: string;
  description: string;
  price: number;
  category: 'Forex' | 'Crypto' | 'Technical Analysis' | 'Risk Management';
  duration: string;
  lessons: number;
  level: 'Beginner' | 'Intermediate' | 'Advanced';
  rating: number;
  students: number;
  thumbnail: string;
  features: string[];
  discountPercentage?: number;
}

export interface Review {
  id: string;
  name: string;
  role: string;
  content: string;
  rating: number;
  avatar: string;
  courseName: string;
}

export interface Skill {
  name: string;
  percentage: number;
  category: string;
}

export interface Mentor {
  name: string;
  role: string;
  bio: string;
  experience: string;
  education: string;
  images: string;
  skills: Skill[];
  socials: {
    twitter?: string;
    linkedin?: string;
    youtube?: string;
    telegram?: string;
  };
}

export interface Feature {
  id: string;
  title: string;
  description: string;
  iconName: string;
}

export interface PricingPlan {
  id: string;
  name: string;
  price: number;
  period: 'month' | 'lifetime';
  description: string;
  features: string[];
  isPopular?: boolean;
}

export interface User {
  email: string;
  username: string;
  isLoggedIn: boolean;
  phoneNumber?: string;
  profilePic?: string;
  status?: 'pending' | 'approved';
  fullName?: string;
  address?: string;
}

export interface LiveClass {
  id: string;
  topic: string;
  description: string;
  date: string;
  time: string;
  meetUrl: string;
  durationMinutes: number;
  status: 'upcoming' | 'live' | 'completed';
  thumbnailUrl?: string;
  mentorName?: string;
}

export interface CourseTransaction {
  id: string;
  studentEmail: string;
  studentUsername: string;
  courseId: string;
  courseTitle: string;
  price: number;
  paymentMethod: 'bKash' | 'Nagad';
  senderNumber: string;
  transactionId: string;
  status: 'pending' | 'approved';
  requestDate: string;
  paymentScreenshot?: string;
}



