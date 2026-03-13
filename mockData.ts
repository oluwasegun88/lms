import { User, Course, Enrollment, Skill, Badge, AuditLog } from './types';

export const MOCK_USERS: User[] = [
  { id: 'u1', name: 'Alex Johnson', email: 'alex@example.com', role: 'LEARNER', organization: 'TechCorp', department: 'Engineering' },
  { id: 'u2', name: 'Dr. Sarah Smith', email: 'sarah@example.com', role: 'INSTRUCTOR' },
  { id: 'u3', name: 'Admin Master', email: 'admin@skillbridge.com', role: 'ADMIN' },
  { id: 'u4', name: 'Robert Chen', email: 'robert@techcorp.com', role: 'CORPORATE_ADMIN', organization: 'TechCorp' },
  { id: 'u5', name: 'Elena Rodriguez', email: 'elena@skillbridge.com', role: 'PRODUCT_MANAGER' },
  { id: 'u6', name: 'Marcus Thorne', email: 'marcus@skillbridge.com', role: 'COMPLIANCE_OFFICER' },
];

export const MOCK_COURSES: Course[] = [
  {
    id: 'c1',
    title: 'Advanced Data Science with Python',
    description: 'Master complex data analysis and machine learning models.',
    instructorId: 'u2',
    category: 'IT & Data',
    level: 'Advanced',
    thumbnail: 'https://picsum.photos/seed/datascience/400/250',
    enrolledCount: 1250,
    rating: 4.8,
    duration: '24h 30m',
    skills: ['Python', 'Machine Learning', 'Statistics'],
    status: 'Published'
  },
  {
    id: 'c2',
    title: 'Strategic Leadership in 2024',
    description: 'Lead teams effectively in a remote-first world.',
    instructorId: 'u2',
    category: 'Business',
    level: 'Intermediate',
    thumbnail: 'https://picsum.photos/seed/leadership/400/250',
    enrolledCount: 850,
    rating: 4.6,
    duration: '12h 15m',
    skills: ['Leadership', 'Management', 'Communication'],
    status: 'Published'
  },
  {
    id: 'c3',
    title: 'Cloud Architecture Fundamentals',
    description: 'Learn the basics of AWS, Azure, and GCP.',
    instructorId: 'u2',
    category: 'IT & Data',
    level: 'Beginner',
    thumbnail: 'https://picsum.photos/seed/cloud/400/250',
    enrolledCount: 3200,
    rating: 4.9,
    duration: '18h 00m',
    skills: ['Cloud Computing', 'AWS', 'Infrastructure'],
    status: 'Published'
  }
];

export const MOCK_ENROLLMENTS: Enrollment[] = [
  { id: 'e1', userId: 'u1', courseId: 'c1', progress: 65, startDate: '2024-01-15', lastAccessed: '2024-03-10', status: 'Active' },
  { id: 'e2', userId: 'u1', courseId: 'c2', progress: 100, startDate: '2023-11-20', lastAccessed: '2023-12-15', status: 'Completed' },
];

export const MOCK_SKILLS: Skill[] = [
  { id: 's1', name: 'Python', category: 'Technical', proficiency: 85 },
  { id: 's2', name: 'Machine Learning', category: 'Technical', proficiency: 45 },
  { id: 's3', name: 'Leadership', category: 'Soft Skills', proficiency: 70 },
  { id: 's4', name: 'Communication', category: 'Soft Skills', proficiency: 90 },
];

export const MOCK_BADGES: Badge[] = [
  { id: 'b1', name: 'Fast Learner', description: 'Completed 5 lessons in one day', icon: 'Zap', earnedAt: '2024-02-10' },
  { id: 'b2', name: 'Quiz Master', description: 'Scored 100% on 3 consecutive quizzes', icon: 'Award', earnedAt: '2024-02-25' },
  { id: 'b3', name: 'Community Pillar', description: 'Helped 10 peers in discussion forums', icon: 'Users' },
];

export const MOCK_AUDIT_LOGS: AuditLog[] = [
  { id: 'l1', userId: 'u3', userName: 'Admin Master', action: 'ROLE_CHANGE', resource: 'User: Alex Johnson (LEARNER -> INSTRUCTOR)', timestamp: '2024-03-11 10:30:00', ipAddress: '192.168.1.1' },
  { id: 'l2', userId: 'u3', userName: 'Admin Master', action: 'COURSE_PUBLISH', resource: 'Course: Advanced Data Science', timestamp: '2024-03-11 09:15:00', ipAddress: '192.168.1.1' },
];
