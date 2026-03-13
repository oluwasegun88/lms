import React from 'react';
import { 
  Users, 
  TrendingUp, 
  Target, 
  Briefcase, 
  Download, 
  Filter,
  Map,
  ArrowUpRight,
  ArrowDownRight
} from 'lucide-react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend
} from 'recharts';

const SKILL_UPLIFT_DATA = [
  { name: 'Engineering', before: 45, after: 78 },
  { name: 'Marketing', before: 30, after: 65 },
  { name: 'Sales', before: 55, after: 82 },
  { name: 'HR', before: 40, after: 70 },
  { name: 'Product', before: 50, after: 88 },
];

const ADOPTION_DATA = [
  { name: 'Active', value: 75, color: '#10b981' },
  { name: 'Inactive', value: 15, color: '#f59e0b' },
  { name: 'At Risk', value: 10, color: '#ef4444' },
];

export function CorporateDashboard() {
  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">TechCorp Workforce ROI</h2>
          <p className="text-slate-500">Enterprise learning analytics for 4,500 employees</p>
        </div>
        <div className="flex gap-3">
          <button className="bg-white border border-slate-200 text-slate-600 px-4 py-2.5 rounded-xl font-bold flex items-center gap-2 hover:bg-slate-50 transition-all">
            <Filter className="w-4 h-4" /> Filter by Dept
          </button>
          <button className="bg-slate-900 text-white px-4 py-2.5 rounded-xl font-bold flex items-center gap-2 hover:bg-slate-800 transition-all shadow-lg shadow-slate-900/20">
            <Download className="w-4 h-4" /> Export ROI Report
          </button>
        </div>
      </div>

      {/* ROI Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
          <div className="flex justify-between items-start mb-4">
            <div className="w-12 h-12 bg-emerald-50 text-emerald-600 rounded-xl flex items-center justify-center">
              <TrendingUp className="w-6 h-6" />
            </div>
            <div className="flex items-center gap-1 text-emerald-600 text-xs font-bold">
              <ArrowUpRight className="w-3 h-3" /> 24%
            </div>
          </div>
          <p className="text-xs font-bold text-slate-500 uppercase tracking-wider">Skill Uplift Score</p>
          <p className="text-3xl font-bold text-slate-900 mt-1">72.4</p>
          <p className="text-xs text-slate-400 mt-2">vs 58.2 last quarter</p>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
          <div className="flex justify-between items-start mb-4">
            <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center">
              <Briefcase className="w-6 h-6" />
            </div>
            <div className="flex items-center gap-1 text-emerald-600 text-xs font-bold">
              <ArrowUpRight className="w-3 h-3" /> 12%
            </div>
          </div>
          <p className="text-xs font-bold text-slate-500 uppercase tracking-wider">Training ROI (Est.)</p>
          <p className="text-3xl font-bold text-slate-900 mt-1">$1.2M</p>
          <p className="text-xs text-slate-400 mt-2">Based on productivity metrics</p>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
          <div className="flex justify-between items-start mb-4">
            <div className="w-12 h-12 bg-amber-50 text-amber-600 rounded-xl flex items-center justify-center">
              <Target className="w-6 h-6" />
            </div>
            <div className="flex items-center gap-1 text-red-600 text-xs font-bold">
              <ArrowDownRight className="w-3 h-3" /> 5%
            </div>
          </div>
          <p className="text-xs font-bold text-slate-500 uppercase tracking-wider">Renewal Risk</p>
          <p className="text-3xl font-bold text-slate-900 mt-1">Low</p>
          <p className="text-xs text-slate-400 mt-2">Engagement above target</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Skill Uplift by Department */}
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-lg font-bold text-slate-900">Skill Uplift by Department</h3>
              <p className="text-sm text-slate-500">Comparison of proficiency pre and post training</p>
            </div>
          </div>
          <div className="h-80 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={SKILL_UPLIFT_DATA} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" horizontal={true} vertical={false} stroke="#f1f5f9" />
                <XAxis type="number" hide />
                <YAxis dataKey="name" type="category" axisLine={false} tickLine={false} tick={{fontSize: 12, fill: '#64748b'}} width={100} />
                <Tooltip 
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                />
                <Legend iconType="circle" />
                <Bar dataKey="before" name="Pre-Training" fill="#cbd5e1" radius={[0, 4, 4, 0]} barSize={12} />
                <Bar dataKey="after" name="Post-Training" fill="#10b981" radius={[0, 4, 4, 0]} barSize={12} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Workforce Adoption */}
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-lg font-bold text-slate-900">Workforce Adoption</h3>
              <p className="text-sm text-slate-500">License utilization and engagement status</p>
            </div>
          </div>
          <div className="h-80 w-full flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={ADOPTION_DATA}
                  cx="50%"
                  cy="50%"
                  innerRadius={80}
                  outerRadius={120}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {ADOPTION_DATA.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                />
                <Legend verticalAlign="bottom" height={36}/>
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Capability Heatmap Mockup */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-bold text-slate-900">Workforce Capability Heatmap</h3>
          <button className="text-sm font-bold text-emerald-600">View Full Map</button>
        </div>
        <div className="grid grid-cols-4 md:grid-cols-8 gap-2">
          {Array.from({ length: 32 }).map((_, i) => (
            <div 
              key={i} 
              className={cn(
                "aspect-square rounded-lg flex items-center justify-center text-[10px] font-bold transition-all hover:scale-105 cursor-help",
                i % 5 === 0 ? "bg-emerald-500 text-white" :
                i % 3 === 0 ? "bg-emerald-300 text-emerald-900" :
                i % 7 === 0 ? "bg-amber-400 text-amber-900" : "bg-emerald-100 text-emerald-800"
              )}
              title={`Skill: ${['React', 'Python', 'Cloud', 'Leadership'][i % 4]} - Dept: ${['Eng', 'Sales', 'HR'][i % 3]}`}
            >
              {Math.floor(Math.random() * 40 + 60)}%
            </div>
          ))}
        </div>
        <div className="mt-4 flex items-center gap-4 text-xs text-slate-500">
          <div className="flex items-center gap-1"><div className="w-3 h-3 bg-emerald-500 rounded"></div> Expert</div>
          <div className="flex items-center gap-1"><div className="w-3 h-3 bg-emerald-300 rounded"></div> Proficient</div>
          <div className="flex items-center gap-1"><div className="w-3 h-3 bg-amber-400 rounded"></div> Developing</div>
          <div className="flex items-center gap-1"><div className="w-3 h-3 bg-emerald-100 rounded"></div> Novice</div>
        </div>
      </div>
    </div>
  );
}

function cn(...inputs: any[]) {
  return inputs.filter(Boolean).join(' ');
}
