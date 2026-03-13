export type UserRole = 
  | 'LEARNER' 
  | 'INSTRUCTOR' 
  | 'ADMIN' 
  | 'CORPORATE_ADMIN' 
  | 'PRODUCT_MANAGER' 
  | 'COMPLIANCE_OFFICER' 
  | 'FINANCE_OFFICER';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar?: string;
  organization?: string;
  department?: string;
}

export interface Course {
  id: string;
  title: string;
  description: string;
  instructorId: string;
  category: string;
  level: 'Beginner' | 'Intermediate' | 'Advanced';
  thumbnail: string;
  enrolledCount: number;
  rating: number;
  duration: string;
  skills: string[];
  status: 'Draft' | 'Published' | 'Archived';
}

export interface Enrollment {
  id: string;
  userId: string;
  courseId: string;
  progress: number;
  startDate: string;
  lastAccessed: string;
  status: 'Active' | 'Completed' | 'Dropped';
}

export interface Skill {
  id: string;
  name: string;
  category: string;
  proficiency: number; // 0-100
}

export interface Badge {
  id: string;
  name: string;
  description: string;
  icon: string;
  earnedAt?: string;
}

export interface AuditLog {
  id: string;
  userId: string;
  userName: string;
  action: string;
  resource: string;
  timestamp: string;
  ipAddress: string;
}

export interface Metric {
  label: string;
  value: string | number;
  change: number;
  trend: 'up' | 'down' | 'neutral';
}
