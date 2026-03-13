import React from 'react';
import { 
  Users, 
  ShieldCheck, 
  AlertTriangle, 
  Activity,
  ArrowUpRight,
  Search,
  MoreVertical
} from 'lucide-react';
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  AreaChart,
  Area
} from 'recharts';
import { MOCK_AUDIT_LOGS } from '../mockData';

const SYSTEM_HEALTH = [
  { time: '00:00', load: 12, uptime: 99.9 },
  { time: '04:00', load: 8, uptime: 99.9 },
  { time: '08:00', load: 45, uptime: 99.8 },
  { time: '12:00', load: 85, uptime: 99.5 },
  { time: '16:00', load: 65, uptime: 99.7 },
  { time: '20:00', load: 35, uptime: 99.9 },
];

export function AdminDashboard() {
  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">System Administration</h2>
          <p className="text-slate-500">Global overview of SkillBridge Academy infrastructure</p>
        </div>
        <div className="flex gap-3">
          <div className="flex items-center gap-2 bg-emerald-50 text-emerald-700 px-4 py-2 rounded-xl text-sm font-bold border border-emerald-100">
            <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
            System Status: Healthy
          </div>
        </div>
      </div>

      {/* Admin Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { label: 'Total Learners', value: '450,000', icon: Users, color: 'text-blue-600', bg: 'bg-blue-50' },
          { label: 'Active Sessions', value: '12,450', icon: Activity, color: 'text-emerald-600', bg: 'bg-emerald-50' },
          { label: 'Security Alerts', value: '0', icon: ShieldCheck, color: 'text-emerald-600', bg: 'bg-emerald-50' },
          { label: 'Compliance Score', value: '98%', icon: ShieldCheck, color: 'text-purple-600', bg: 'bg-purple-50' },
        ].map((stat, i) => (
          <div key={i} className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
            <div className="flex items-center gap-4">
              <div className={`w-12 h-12 ${stat.bg} ${stat.color} rounded-xl flex items-center justify-center`}>
                <stat.icon className="w-6 h-6" />
              </div>
              <div>
                <p className="text-xs font-bold text-slate-500 uppercase tracking-wider">{stat.label}</p>
                <p className="text-2xl font-bold text-slate-900">{stat.value}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* System Load Chart */}
        <div className="lg:col-span-2 bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-lg font-bold text-slate-900">System Load & Uptime</h3>
              <p className="text-sm text-slate-500">Real-time server performance metrics</p>
            </div>
            <div className="flex items-center gap-2 text-xs font-bold text-slate-400">
              <span className="flex items-center gap-1"><div className="w-2 h-2 bg-emerald-500 rounded-full" /> Load</span>
              <span className="flex items-center gap-1"><div className="w-2 h-2 bg-blue-500 rounded-full" /> Uptime</span>
            </div>
          </div>
          <div className="h-80 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={SYSTEM_HEALTH}>
                <defs>
                  <linearGradient id="colorLoad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="time" axisLine={false} tickLine={false} tick={{fontSize: 12, fill: '#94a3b8'}} />
                <YAxis axisLine={false} tickLine={false} tick={{fontSize: 12, fill: '#94a3b8'}} />
                <Tooltip 
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                />
                <Area type="monotone" dataKey="load" stroke="#10b981" strokeWidth={3} fillOpacity={1} fill="url(#colorLoad)" />
                <Line type="monotone" dataKey="uptime" stroke="#3b82f6" strokeWidth={2} dot={false} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Critical Audit Logs */}
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-bold text-slate-900">Critical Audit Logs</h3>
            <AlertTriangle className="w-5 h-5 text-amber-500" />
          </div>
          <div className="space-y-4">
            {MOCK_AUDIT_LOGS.map((log) => (
              <div key={log.id} className="p-3 border border-slate-100 rounded-xl hover:bg-slate-50 transition-colors cursor-pointer">
                <div className="flex justify-between items-start mb-1">
                  <span className="text-[10px] font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded uppercase tracking-wider">
                    {log.action}
                  </span>
                  <span className="text-[10px] text-slate-400">{log.timestamp}</span>
                </div>
                <p className="text-sm font-medium text-slate-900 mb-1">{log.resource}</p>
                <p className="text-xs text-slate-500">By {log.userName} • {log.ipAddress}</p>
              </div>
            ))}
          </div>
          <button className="w-full mt-6 py-2 text-sm font-bold text-slate-600 hover:text-slate-900 border border-slate-200 rounded-xl hover:bg-slate-50 transition-all">
            View Full Audit Trail
          </button>
        </div>
      </div>
    </div>
  );
}
