export interface User {
  id: string;
  studentId: string;
  name: string;
  avatar: string;
  department: string;
  major: string;
  phone: string;
  points: number;
  level: 'bronze' | 'silver' | 'gold' | 'platinum';
}

export interface ClubMember {
  id: string;
  userId: string;
  name: string;
  avatar: string;
  role: 'president' | 'vice' | 'member';
  joinDate: string;
}

export interface Club {
  id: string;
  name: string;
  logo: string;
  cover: string;
  description: string;
  category: string;
  memberCount: number;
  isFollowed: boolean;
  members: ClubMember[];
}

export interface FormField {
  id: string;
  label: string;
  type: 'text' | 'number' | 'email' | 'phone' | 'select' | 'textarea' | 'checkbox';
  required: boolean;
  options?: string[];
  sort: number;
}

export interface Activity {
  id: string;
  clubId: string;
  clubName: string;
  clubLogo: string;
  title: string;
  cover: string;
  description: string;
  startTime: string;
  endTime: string;
  location: string;
  category: string;
  tags: string[];
  capacity: number;
  registeredCount: number;
  waitlistCount: number;
  hasSignIn: boolean;
  status: 'upcoming' | 'ongoing' | 'ended' | 'cancelled';
  isFavorite: boolean;
  isRegistered: boolean;
  registrationStatus?: 'registered' | 'waitlist' | 'cancelled';
  formFields: FormField[];
}

export interface Registration {
  id: string;
  activityId: string;
  activityTitle: string;
  activityCover: string;
  userId: string;
  userName: string;
  userAvatar: string;
  userStudentId: string;
  userDepartment: string;
  status: 'pending' | 'approved' | 'rejected' | 'waitlist' | 'cancelled' | 'signed_in';
  signInTime?: string;
  formData: Record<string, any>;
  createdAt: string;
  waitlistPosition?: number;
}

export interface PointRecord {
  id: string;
  userId: string;
  points: number;
  reason: string;
  activityId?: string;
  activityTitle?: string;
  createdAt: string;
}

export interface Review {
  id: string;
  activityId: string;
  userId: string;
  userName: string;
  userAvatar: string;
  rating: number;
  content: string;
  createdAt: string;
}

export interface ActivityPhoto {
  id: string;
  activityId: string;
  url: string;
  caption: string;
  createdAt: string;
}

export type ActivityCategory = 'all' | 'academic' | 'sports' | 'art' | 'technology' | 'volunteer' | 'entertainment';

export const categoryLabels: Record<ActivityCategory | string, string> = {
  all: '全部',
  academic: '学术讲座',
  sports: '体育竞技',
  art: '文艺演出',
  technology: '科技创新',
  volunteer: '志愿服务',
  entertainment: '娱乐休闲',
};
