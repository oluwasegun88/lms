import React, { useEffect, useState } from 'react';
import { 
  Briefcase, 
  Target, 
  TrendingUp, 
  Map, 
  ChevronRight, 
  ArrowUpRight,
  Search,
  BookOpen
} from 'lucide-react';
import { 
  Radar, 
  RadarChart, 
  PolarGrid, 
  PolarAngleAxis, 
  PolarRadiusAxis, 
  ResponsiveContainer,
  Tooltip
} from 'recharts';
import { MOCK_SKILLS } from '../mockData';
import { getLearningRecommendations, LearningRecommendation } from '../lib/gemini';

const RADAR_DATA = [
  { subject: 'Python', A: 85, B: 100, fullMark: 150 },
  { subject: 'ML', A: 45, B: 90, fullMark: 150 },
  { subject: 'Cloud', A: 60, B: 85, fullMark: 150 },
  { subject: 'Leadership', A: 70, B: 80, fullMark: 150 },
  { subject: 'Stats', A: 55, B: 95, fullMark: 150 },
  { subject: 'DevOps', A: 30, B: 75, fullMark: 150 },
];

export function SkillsCareer() {
  const [roadmap, setRoadmap] = useState<LearningRecommendation[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function fetchRoadmap() {
      // For demo, we fetch 3 separate recommendations or one that returns a list
      // Here we simulate fetching a list by calling the service multiple times with different focus
      const steps = await Promise.all([
        getLearningRecommendations({ focus: 'Bridge the ML Gap', skills: MOCK_SKILLS }),
        getLearningRecommendations({ focus: 'Master Cloud Infrastructure', skills: MOCK_SKILLS }),
        getLearningRecommendations({ focus: 'Leadership for Tech Lead', skills: MOCK_SKILLS })
      ]);
      setRoadmap(steps);
      setIsLoading(false);
    }
    fetchRoadmap();
  }, []);

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Skills Intelligence & Career Path</h2>
          <p className="text-slate-500">Mapping your learning outcomes to career growth</p>
        </div>
        <button className="bg-emerald-600 text-white px-6 py-2.5 rounded-xl font-bold shadow-lg shadow-emerald-600/20 hover:bg-emerald-700 transition-all flex items-center gap-2">
          <Map className="w-4 h-4" /> Update Career Goal
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Skill Gap Analysis */}
        <div className="lg:col-span-2 bg-white p-8 rounded-3xl border border-slate-200 shadow-sm">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h3 className="text-xl font-bold text-slate-900">Competency Analysis</h3>
              <p className="text-sm text-slate-500">Current proficiency vs. Senior Data Scientist role requirements</p>
            </div>
            <div className="flex items-center gap-4 text-xs font-bold">
              <span className="flex items-center gap-1.5"><div className="w-3 h-3 bg-emerald-500 rounded-full" /> Current</span>
              <span className="flex items-center gap-1.5"><div className="w-3 h-3 bg-slate-200 rounded-full" /> Target</span>
            </div>
          </div>
          <div className="h-[400px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart cx="50%" cy="50%" outerRadius="80%" data={RADAR_DATA}>
                <PolarGrid stroke="#f1f5f9" />
                <PolarAngleAxis dataKey="subject" tick={{ fill: '#64748b', fontSize: 12, fontWeight: 600 }} />
                <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
                <Radar
                   name="Current"
                   dataKey="A"
                   stroke="#10b981"
                   fill="#10b981"
                   fillOpacity={0.5}
                 />
                 <Radar
                   name="Target"
                   dataKey="B"
                   stroke="#e2e8f0"
                   fill="#e2e8f0"
                   fillOpacity={0.3}
                 />
                 <Tooltip 
                   contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                 />
               </RadarChart>
             </ResponsiveContainer>
           </div>
         </div>
 
         {/* Career Readiness */}
         <div className="space-y-6">
           <section className="bg-slate-900 text-white p-8 rounded-3xl shadow-xl relative overflow-hidden">
             <div className="absolute top-0 right-0 p-4 opacity-10">
               <Briefcase className="w-24 h-24" />
             </div>
             <h3 className="text-lg font-bold mb-6 relative z-10">Career Readiness Profile</h3>
             <div className="space-y-6 relative z-10">
               <div className="flex items-center justify-between">
                 <span className="text-sm text-slate-400">Target Role</span>
                 <span className="text-sm font-bold">Senior Data Scientist</span>
               </div>
               <div className="space-y-2">
                 <div className="flex justify-between text-xs font-bold">
                   <span className="text-slate-400">Overall Readiness</span>
                   <span className="text-emerald-400">68%</span>
                 </div>
                 <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                   <div className="h-full bg-emerald-500 rounded-full w-[68%]" />
                 </div>
               </div>
               <div className="pt-4 border-t border-white/10 grid grid-cols-2 gap-4">
                 <div>
                   <p className="text-[10px] text-slate-400 uppercase tracking-wider font-bold">Time to Goal</p>
                   <p className="text-lg font-bold">~4 Months</p>
                 </div>
                 <div>
                   <p className="text-[10px] text-slate-400 uppercase tracking-wider font-bold">Skill Gaps</p>
                   <p className="text-lg font-bold">3 Core</p>
                 </div>
               </div>
             </div>
           </section>
 
           <section className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm">
             <h3 className="text-lg font-bold text-slate-900 mb-4">Top Career Matches</h3>
             <div className="space-y-4">
               {[
                 { role: 'ML Engineer', match: 82, trend: 'High Demand' },
                 { role: 'Data Architect', match: 75, trend: 'Growing' },
                 { role: 'Product Analyst', match: 91, trend: 'Best Fit' },
               ].map((job, i) => (
                 <div key={i} className="flex items-center justify-between p-3 hover:bg-slate-50 rounded-2xl transition-all cursor-pointer group">
                   <div>
                     <p className="text-sm font-bold text-slate-900 group-hover:text-emerald-600 transition-colors">{job.role}</p>
                     <p className="text-[10px] text-emerald-600 font-bold uppercase tracking-wider">{job.trend}</p>
                   </div>
                   <div className="text-right">
                     <p className="text-sm font-bold text-slate-900">{job.match}%</p>
                     <p className="text-[10px] text-slate-400">Match</p>
                   </div>
                 </div>
               ))}
             </div>
           </section>
         </div>
       </div>
 
       {/* Suggested Learning Path */}
       <section className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm">
         <h3 className="text-xl font-bold text-slate-900 mb-6">Personalized Skill-Up Roadmap</h3>
         <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
           {isLoading ? (
             [1, 2, 3].map(i => (
               <div key={i} className="animate-pulse h-48 bg-slate-50 rounded-2xl border border-slate-100" />
             ))
           ) : roadmap.length > 0 ? (
             roadmap.map((item, i) => (
               <div key={i} className="relative p-6 bg-slate-50 rounded-2xl border border-slate-100 group hover:bg-white hover:border-emerald-200 hover:shadow-xl transition-all duration-300">
                 <div className="absolute -top-3 -left-3 w-10 h-10 bg-white border border-slate-200 rounded-xl flex items-center justify-center font-bold text-slate-900 shadow-sm group-hover:bg-emerald-500 group-hover:text-white group-hover:border-emerald-500 transition-colors">
                   {i + 1}
                 </div>
                 <div className="mt-2">
                   <span className="text-[10px] font-bold text-emerald-600 uppercase tracking-widest">Recommended</span>
                   <h4 className="text-lg font-bold text-slate-900 mt-1 mb-2">{item.title}</h4>
                   <p className="text-sm text-slate-500 mb-4">{item.description}</p>
                   <div className="bg-white p-3 rounded-xl border border-slate-200 flex items-center justify-between group-hover:border-emerald-100">
                     <div className="flex items-center gap-2">
                       <BookOpen className="w-4 h-4 text-slate-400" />
                       <span className="text-xs font-medium text-slate-700 truncate max-w-[120px]">Module Readiness: {item.readinessScore}%</span>
                     </div>
                     <ChevronRight className="w-4 h-4 text-slate-300 group-hover:text-emerald-500" />
                   </div>
                 </div>
               </div>
             ))
           ) : (
             <p className="text-sm text-slate-400">Could not generate roadmap</p>
           )}
         </div>
       </section>
    </div>
  );
}

function cn(...inputs: any[]) {
  return inputs.filter(Boolean).join(' ');
}
