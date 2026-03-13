import React from 'react';
import { 
  TrendingUp, 
  Users, 
  Target, 
  Zap,
  ArrowUpRight,
  BarChart3,
  PieChart as PieChartIcon,
  MousePointer2
} from 'lucide-react';
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  BarChart,
  Bar,
  Cell
} from 'recharts';

const ADOPTION_DATA = [
  { name: 'Adaptive Path', usage: 65, target: 80 },
  { name: 'Gamification', usage: 72, target: 60 },
  { name: 'Collaboration', usage: 48, target: 50 },
  { name: 'Career Path', usage: 55, target: 70 },
  { name: 'Mobile App', usage: 82, target: 75 },
];

const CHURN_DATA = [
  { month: 'Oct', rate: 22 },
  { month: 'Nov', rate: 18 },
  { month: 'Dec', rate: 15 },
  { month: 'Jan', rate: 12 },
  { month: 'Feb', rate: 11 },
  { month: 'Mar', rate: 10 },
];

export function ProductDashboard() {
  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Product & Growth Intelligence</h2>
          <p className="text-slate-500">Tracking feature adoption and learner retention metrics</p>
        </div>
        <div className="flex gap-3">
          <div className="bg-emerald-600 text-white px-4 py-2 rounded-xl text-sm font-bold shadow-lg shadow-emerald-600/20">
            Churn Target: 10% (Achieved)
          </div>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { label: 'Daily Active Users', value: '85,400', icon: Users, color: 'text-blue-600', bg: 'bg-blue-50', trend: '+15%' },
          { label: 'Feature Adoption', value: '64%', icon: MousePointer2, color: 'text-emerald-600', bg: 'bg-emerald-50', trend: '+8%' },
          { label: 'Engagement Rate', value: '82%', icon: Zap, color: 'text-amber-600', bg: 'bg-amber-50', trend: '+12%' },
          { label: 'Avg. Session Time', value: '42m', icon: BarChart3, color: 'text-purple-600', bg: 'bg-purple-50', trend: '+5%' },
        ].map((stat, i) => (
          <div key={i} className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
            <div className="flex justify-between items-start mb-4">
              <div className={`w-12 h-12 ${stat.bg} ${stat.color} rounded-xl flex items-center justify-center`}>
                <stat.icon className="w-6 h-6" />
              </div>
              <div className="text-emerald-600 text-xs font-bold flex items-center gap-0.5">
                <ArrowUpRight className="w-3 h-3" /> {stat.trend}
              </div>
            </div>
            <p className="text-xs font-bold text-slate-500 uppercase tracking-wider">{stat.label}</p>
            <p className="text-2xl font-bold text-slate-900 mt-1">{stat.value}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Feature Adoption Chart */}
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-lg font-bold text-slate-900">Feature Adoption vs Target</h3>
              <p className="text-sm text-slate-500">Usage percentage of core LMS modules</p>
            </div>
          </div>
          <div className="h-80 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={ADOPTION_DATA}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fontSize: 12, fill: '#94a3b8'}} />
                <YAxis axisLine={false} tickLine={false} tick={{fontSize: 12, fill: '#94a3b8'}} />
                <Tooltip 
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                />
                <Bar dataKey="usage" name="Current Usage" fill="#10b981" radius={[6, 6, 0, 0]} />
                <Bar dataKey="target" name="Target" fill="#cbd5e1" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Churn Rate Trend */}
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-lg font-bold text-slate-900">Corporate Churn Rate Trend</h3>
              <p className="text-sm text-slate-500">Monthly reduction in client churn</p>
            </div>
            <div className="flex items-center gap-2 text-emerald-600 bg-emerald-50 px-3 py-1 rounded-full text-sm font-bold">
              <TrendingUp className="w-4 h-4" /> -54% Total
            </div>
          </div>
          <div className="h-80 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={CHURN_DATA}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{fontSize: 12, fill: '#94a3b8'}} />
                <YAxis axisLine={false} tickLine={false} tick={{fontSize: 12, fill: '#94a3b8'}} />
                <Tooltip 
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                />
                <Line 
                  type="monotone" 
                  dataKey="rate" 
                  stroke="#ef4444" 
                  strokeWidth={3} 
                  dot={{ r: 6, fill: '#ef4444', strokeWidth: 2, stroke: '#fff' }} 
                  activeDot={{ r: 8 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}
