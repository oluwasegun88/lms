import React, { useEffect, useState } from 'react';
import { 
  BookOpen, 
  Zap, 
  Trophy, 
  Clock, 
  ArrowRight,
  CheckCircle2,
  TrendingUp,
  Target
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
import { MOCK_ENROLLMENTS, MOCK_COURSES, MOCK_SKILLS } from '../mockData';
import { getLearningRecommendations, LearningRecommendation } from '../lib/gemini';

const SKILL_DATA = [
  { name: 'Mon', proficiency: 45 },
  { name: 'Tue', proficiency: 52 },
  { name: 'Wed', proficiency: 48 },
  { name: 'Thu', proficiency: 61 },
  { name: 'Fri', proficiency: 55 },
  { name: 'Sat', proficiency: 67 },
  { name: 'Sun', proficiency: 72 },
];

export function LearnerDashboard() {
  const [recommendation, setRecommendation] = useState<LearningRecommendation | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function fetchRecommendation() {
      const data = await getLearningRecommendations({
        enrollments: MOCK_ENROLLMENTS,
        skills: MOCK_SKILLS
      });
      setRecommendation(data);
      setIsLoading(false);
    }
    fetchRecommendation();
  }, []);

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      {/* Welcome Section */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Welcome back, Alex! 👋</h2>
          <p className="text-slate-500">You're on a <span className="text-amber-600 font-bold">12-day streak</span>. Keep it up!</p>
        </div>
        <div className="flex gap-3">
          <div className="bg-white p-3 rounded-xl border border-slate-200 flex items-center gap-3 shadow-sm">
            <div className="w-10 h-10 bg-amber-50 rounded-lg flex items-center justify-center text-amber-600">
              <Zap className="w-6 h-6" />
            </div>
            <div>
              <p className="text-xs text-slate-500 uppercase font-bold tracking-wider">Points</p>
              <p className="text-lg font-bold text-slate-900">2,450</p>
            </div>
          </div>
          <div className="bg-white p-3 rounded-xl border border-slate-200 flex items-center gap-3 shadow-sm">
            <div className="w-10 h-10 bg-emerald-50 rounded-lg flex items-center justify-center text-emerald-600">
              <Trophy className="w-6 h-6" />
            </div>
            <div>
              <p className="text-xs text-slate-500 uppercase font-bold tracking-wider">Badges</p>
              <p className="text-lg font-bold text-slate-900">12</p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column: Courses & Progress */}
        <div className="lg:col-span-2 space-y-8">
          <section>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                <BookOpen className="w-5 h-5 text-emerald-500" />
                Continue Learning
              </h3>
              <button className="text-sm font-medium text-emerald-600 hover:text-emerald-700 flex items-center gap-1">
                View All <ArrowRight className="w-4 h-4" />
              </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {MOCK_ENROLLMENTS.map((enrollment) => {
                const course = MOCK_COURSES.find(c => c.id === enrollment.courseId);
                return (
                  <div key={enrollment.id} className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow group cursor-pointer">
                    <div className="flex items-start justify-between mb-4">
                      <div className="w-12 h-12 rounded-xl overflow-hidden">
                        <img src={course?.thumbnail} alt="" className="w-full h-full object-cover" />
                      </div>
                      <span className={cn(
                        "text-[10px] font-bold px-2 py-1 rounded-full uppercase tracking-wider",
                        enrollment.status === 'Completed' ? "bg-emerald-100 text-emerald-700" : "bg-blue-100 text-blue-700"
                      )}>
                        {enrollment.status}
                      </span>
                    </div>
                    <h4 className="font-bold text-slate-900 mb-1 group-hover:text-emerald-600 transition-colors">{course?.title}</h4>
                    <p className="text-xs text-slate-500 mb-4 flex items-center gap-1">
                      <Clock className="w-3 h-3" /> {course?.duration} • {course?.category}
                    </p>
                    <div className="space-y-2">
                      <div className="flex justify-between text-xs font-bold">
                        <span className="text-slate-600">Progress</span>
                        <span className="text-emerald-600">{enrollment.progress}%</span>
                      </div>
                      <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                        <div 
                          className="h-full bg-emerald-500 rounded-full transition-all duration-1000" 
                          style={{ width: `${enrollment.progress}%` }}
                        />
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          <section className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-lg font-bold text-slate-900">Skill Proficiency Trend</h3>
                <p className="text-sm text-slate-500">Your growth across core competencies this week</p>
              </div>
              <div className="flex items-center gap-2 text-emerald-600 bg-emerald-50 px-3 py-1 rounded-full text-sm font-bold">
                <TrendingUp className="w-4 h-4" /> +12%
              </div>
            </div>
            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={SKILL_DATA}>
                  <defs>
                    <linearGradient id="colorProf" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#10b981" stopOpacity={0.1}/>
                      <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fontSize: 12, fill: '#94a3b8'}} dy={10} />
                  <YAxis hide />
                  <Tooltip 
                    contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                  />
                  <Area type="monotone" dataKey="proficiency" stroke="#10b981" strokeWidth={3} fillOpacity={1} fill="url(#colorProf)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </section>
        </div>

        {/* Right Column: AI Insights & Gamification */}
        <div className="space-y-8">
          <section className="bg-slate-900 text-white p-6 rounded-2xl shadow-xl relative overflow-hidden">
            <div className="absolute top-0 right-0 p-4 opacity-10">
              <Target className="w-24 h-24" />
            </div>
            <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
              <Zap className="w-5 h-5 text-amber-400" />
              AI Learning Path
            </h3>
            <div className="space-y-4 relative z-10">
              {isLoading ? (
                <div className="animate-pulse space-y-4">
                  <div className="h-20 bg-white/5 rounded-xl" />
                  <div className="h-10 bg-white/5 rounded-xl" />
                </div>
              ) : recommendation ? (
                <>
                  <div className="bg-white/10 p-4 rounded-xl border border-white/10">
                    <p className="text-xs text-emerald-400 font-bold uppercase tracking-wider mb-1">Recommended Next</p>
                    <p className="text-sm font-medium mb-2">{recommendation.title}</p>
                    <p className="text-xs text-slate-400 italic">"{recommendation.description}"</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-emerald-500 flex items-center justify-center font-bold">{recommendation.readinessScore}</div>
                    <div>
                      <p className="text-xs text-slate-400">Readiness Score</p>
                      <p className="text-sm font-bold">Advanced Content Unlocked</p>
                    </div>
                  </div>
                </>
              ) : (
                <p className="text-sm text-slate-400">Could not load recommendation</p>
              )}
              <button className="w-full py-3 bg-emerald-500 hover:bg-emerald-600 text-white rounded-xl font-bold transition-colors text-sm">
                Resume Path
              </button>
            </div>
          </section>

          <section className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
            <h3 className="text-lg font-bold text-slate-900 mb-4">Skill Gaps</h3>
            <div className="space-y-4">
              {MOCK_SKILLS.map(skill => (
                <div key={skill.id} className="space-y-1.5">
                  <div className="flex justify-between text-xs font-bold">
                    <span className="text-slate-700">{skill.name}</span>
                    <span className="text-slate-400">{skill.proficiency}%</span>
                  </div>
                  <div className="h-1.5 bg-slate-100 rounded-full overflow-hidden">
                    <div 
                      className={cn(
                        "h-full rounded-full",
                        skill.proficiency > 80 ? "bg-emerald-500" : 
                        skill.proficiency > 50 ? "bg-blue-500" : "bg-amber-500"
                      )}
                      style={{ width: `${skill.proficiency}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
            <button className="w-full mt-6 py-2 text-sm font-bold text-slate-600 hover:text-slate-900 border border-slate-200 rounded-xl hover:bg-slate-50 transition-all">
              View Career Roadmap
            </button>
          </section>

          <section className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
            <h3 className="text-lg font-bold text-slate-900 mb-4">Upcoming Deadlines</h3>
            <div className="space-y-4">
              <div className="flex gap-4 items-start">
                <div className="w-10 h-10 rounded-lg bg-red-50 text-red-600 flex flex-col items-center justify-center shrink-0">
                  <span className="text-[10px] font-bold">MAR</span>
                  <span className="text-sm font-bold">15</span>
                </div>
                <div>
                  <p className="text-sm font-bold text-slate-900">Final Project Submission</p>
                  <p className="text-xs text-slate-500">Data Science Fundamentals</p>
                </div>
              </div>
              <div className="flex gap-4 items-start">
                <div className="w-10 h-10 rounded-lg bg-blue-50 text-blue-600 flex flex-col items-center justify-center shrink-0">
                  <span className="text-[10px] font-bold">MAR</span>
                  <span className="text-sm font-bold">18</span>
                </div>
                <div>
                  <p className="text-sm font-bold text-slate-900">Peer Review Session</p>
                  <p className="text-xs text-slate-500">Strategic Leadership</p>
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}

function cn(...inputs: any[]) {
  return inputs.filter(Boolean).join(' ');
}
