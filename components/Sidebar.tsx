import React from 'react';
import { 
  LayoutDashboard, 
  BookOpen, 
  Users, 
  Trophy, 
  BarChart3, 
  ShieldCheck, 
  Settings, 
  LogOut,
  GraduationCap,
  Briefcase,
  FileText,
  MessageSquare,
  Bell
} from 'lucide-react';
import { useAuth } from '../AuthContext';
import { UserRole } from '../types';
import { cn } from '../lib/utils';

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export function Sidebar({ activeTab, setActiveTab }: SidebarProps) {
  const { user, logout } = useAuth();

  const getNavItems = (role: UserRole) => {
    const common = [
      { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
      { id: 'courses', label: 'Courses', icon: BookOpen },
    ];

    const roleSpecific: Record<UserRole, any[]> = {
      LEARNER: [
        { id: 'skills', label: 'Skills & Career', icon: Briefcase },
        { id: 'community', label: 'Community', icon: Users },
        { id: 'gamification', label: 'Rewards', icon: Trophy },
      ],
      INSTRUCTOR: [
        { id: 'my-courses', label: 'My Courses', icon: GraduationCap },
        { id: 'students', label: 'Students', icon: Users },
        { id: 'grading', label: 'Grading', icon: FileText },
      ],
      ADMIN: [
        { id: 'users', label: 'User Management', icon: Users },
        { id: 'reports', label: 'System Reports', icon: BarChart3 },
        { id: 'audit', label: 'Audit Logs', icon: ShieldCheck },
      ],
      CORPORATE_ADMIN: [
        { id: 'workforce', label: 'Workforce ROI', icon: BarChart3 },
        { id: 'departments', label: 'Departments', icon: Users },
      ],
      PRODUCT_MANAGER: [
        { id: 'adoption', label: 'Feature Adoption', icon: BarChart3 },
        { id: 'feedback', label: 'User Feedback', icon: MessageSquare },
      ],
      COMPLIANCE_OFFICER: [
        { id: 'compliance', label: 'Compliance', icon: ShieldCheck },
        { id: 'audit', label: 'Audit Logs', icon: ShieldCheck },
      ],
      FINANCE_OFFICER: [
        { id: 'billing', label: 'Billing', icon: BarChart3 },
        { id: 'revenue', label: 'Revenue', icon: BarChart3 },
      ],
    };

    return [...common, ...(roleSpecific[role] || [])];
  };

  const navItems = user ? getNavItems(user.role) : [];

  return (
    <aside className="w-64 bg-slate-900 text-slate-300 flex flex-col h-screen sticky top-0 border-r border-slate-800">
      <div className="p-6 flex items-center gap-3">
        <div className="w-10 h-10 bg-emerald-500 rounded-xl flex items-center justify-center text-white font-bold text-xl shadow-lg shadow-emerald-500/20">
          SB
        </div>
        <div>
          <h1 className="font-bold text-white leading-tight">SkillBridge</h1>
          <p className="text-[10px] uppercase tracking-widest text-slate-500 font-semibold">Academy</p>
        </div>
      </div>

      <nav className="flex-1 px-4 space-y-1 mt-4">
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setActiveTab(item.id)}
            className={cn(
              "w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 group",
              activeTab === item.id 
                ? "bg-emerald-500/10 text-emerald-400 font-medium" 
                : "hover:bg-slate-800 hover:text-white"
            )}
          >
            <item.icon className={cn(
              "w-5 h-5 transition-colors",
              activeTab === item.id ? "text-emerald-400" : "text-slate-500 group-hover:text-slate-300"
            )} />
            {item.label}
          </button>
        ))}
      </nav>

      <div className="p-4 border-t border-slate-800">
        <div className="flex items-center gap-3 px-4 py-3 mb-4">
          <div className="w-8 h-8 rounded-full bg-slate-700 flex items-center justify-center text-xs font-bold text-white">
            {user?.name.charAt(0)}
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-white truncate">{user?.name}</p>
            <p className="text-xs text-slate-500 truncate">{user?.role.replace('_', ' ')}</p>
          </div>
        </div>
        <button 
          onClick={logout}
          className="w-full flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-red-500/10 hover:text-red-400 transition-colors text-slate-500"
        >
          <LogOut className="w-5 h-5" />
          Sign Out
        </button>
      </div>
    </aside>
  );
}
