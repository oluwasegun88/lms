import React from 'react';
import { 
  Search, 
  Bell, 
  ChevronDown, 
  User as UserIcon,
  ShieldAlert
} from 'lucide-react';
import { useAuth } from '../AuthContext';
import { UserRole } from '../types';

export function Header() {
  const { user, login } = useAuth();

  const roles: UserRole[] = [
    'LEARNER', 'INSTRUCTOR', 'ADMIN', 'CORPORATE_ADMIN', 
    'PRODUCT_MANAGER', 'COMPLIANCE_OFFICER', 'FINANCE_OFFICER'
  ];

  return (
    <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-8 sticky top-0 z-10">
      <div className="flex items-center gap-4 flex-1">
        <div className="relative w-96">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input 
            type="text" 
            placeholder="Search courses, skills, reports..." 
            className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all"
          />
        </div>
      </div>

      <div className="flex items-center gap-6">
        {/* Role Switcher for Demo */}
        <div className="flex items-center gap-2 bg-slate-100 px-3 py-1.5 rounded-full border border-slate-200">
          <ShieldAlert className="w-4 h-4 text-amber-500" />
          <select 
            className="bg-transparent text-xs font-medium text-slate-600 focus:outline-none cursor-pointer"
            value={user?.role}
            onChange={(e) => login(e.target.value as UserRole)}
          >
            {roles.map(role => (
              <option key={role} value={role}>{role.replace('_', ' ')}</option>
            ))}
          </select>
        </div>

        <button className="relative p-2 text-slate-500 hover:bg-slate-50 rounded-lg transition-colors">
          <Bell className="w-5 h-5" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
        </button>

        <div className="flex items-center gap-3 pl-6 border-l border-slate-200">
          <div className="text-right hidden sm:block">
            <p className="text-sm font-semibold text-slate-900">{user?.name}</p>
            <p className="text-xs text-slate-500">{user?.organization || 'SkillBridge Academy'}</p>
          </div>
          <div className="w-9 h-9 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-700 font-bold border border-emerald-200">
            {user?.name.charAt(0)}
          </div>
        </div>
      </div>
    </header>
  );
}
