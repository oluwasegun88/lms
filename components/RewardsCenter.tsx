import React from 'react';
import { 
  Trophy, 
  Zap, 
  Award, 
  Users, 
  Star, 
  TrendingUp,
  ChevronRight,
  Medal
} from 'lucide-react';
import { MOCK_BADGES } from '../mockData';

export function RewardsCenter() {
  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Rewards & Achievements</h2>
          <p className="text-slate-500">Track your progress and earn exclusive rewards</p>
        </div>
        <div className="bg-white px-6 py-3 rounded-2xl border border-slate-200 shadow-sm flex items-center gap-6">
          <div className="flex items-center gap-2">
            <Zap className="w-5 h-5 text-amber-500" />
            <div>
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Total Points</p>
              <p className="text-xl font-bold text-slate-900">2,450</p>
            </div>
          </div>
          <div className="w-px h-8 bg-slate-200" />
          <div className="flex items-center gap-2">
            <Trophy className="w-5 h-5 text-emerald-500" />
            <div>
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Rank</p>
              <p className="text-xl font-bold text-slate-900">#42</p>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Badges Gallery */}
        <div className="lg:col-span-2 space-y-6">
          <section className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm">
            <h3 className="text-xl font-bold text-slate-900 mb-6 flex items-center gap-2">
              <Award className="w-6 h-6 text-emerald-500" />
              Badge Gallery
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6">
              {MOCK_BADGES.map((badge) => (
                <div key={badge.id} className={cn(
                  "flex flex-col items-center text-center p-4 rounded-2xl border transition-all group cursor-pointer",
                  badge.earnedAt ? "bg-emerald-50/50 border-emerald-100 hover:bg-emerald-50" : "bg-slate-50 border-slate-100 opacity-50 grayscale hover:grayscale-0"
                )}>
                  <div className={cn(
                    "w-16 h-16 rounded-2xl flex items-center justify-center mb-3 transition-transform group-hover:scale-110",
                    badge.earnedAt ? "bg-emerald-500 text-white shadow-lg shadow-emerald-500/20" : "bg-slate-200 text-slate-400"
                  )}>
                    <Award className="w-8 h-8" />
                  </div>
                  <h4 className="text-sm font-bold text-slate-900 mb-1">{badge.name}</h4>
                  <p className="text-[10px] text-slate-500 leading-tight">{badge.description}</p>
                  {badge.earnedAt && (
                    <span className="mt-3 text-[9px] font-bold text-emerald-600 uppercase tracking-widest">
                      Earned {new Date(badge.earnedAt).toLocaleDateString()}
                    </span>
                  )}
                </div>
              ))}
              {/* Locked Badges */}
              {Array.from({ length: 5 }).map((_, i) => (
                <div key={i} className="flex flex-col items-center text-center p-4 rounded-2xl border bg-slate-50 border-slate-100 opacity-50 grayscale">
                  <div className="w-16 h-16 rounded-2xl bg-slate-200 text-slate-400 flex items-center justify-center mb-3">
                    <Medal className="w-8 h-8" />
                  </div>
                  <h4 className="text-sm font-bold text-slate-900 mb-1">Locked</h4>
                  <p className="text-[10px] text-slate-500 leading-tight">Keep learning to unlock</p>
                </div>
              ))}
            </div>
          </section>

          <section className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm">
            <h3 className="text-xl font-bold text-slate-900 mb-6 flex items-center gap-2">
              <TrendingUp className="w-6 h-6 text-blue-500" />
              Milestone Progress
            </h3>
            <div className="space-y-6">
              {[
                { label: 'Course Completionist', progress: 80, target: 'Complete 10 courses', current: '8/10' },
                { label: 'Quiz Champion', progress: 45, target: 'Score 100% on 20 quizzes', current: '9/20' },
                { label: 'Community Leader', progress: 20, target: 'Get 50 upvotes on forum', current: '10/50' },
              ].map((m, i) => (
                <div key={i} className="space-y-2">
                  <div className="flex justify-between items-end">
                    <div>
                      <h4 className="text-sm font-bold text-slate-900">{m.label}</h4>
                      <p className="text-xs text-slate-500">{m.target}</p>
                    </div>
                    <span className="text-sm font-bold text-emerald-600">{m.current}</span>
                  </div>
                  <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-emerald-500 rounded-full transition-all duration-1000"
                      style={{ width: `${m.progress}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* Leaderboard */}
        <div className="space-y-6">
          <section className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                <Users className="w-5 h-5 text-blue-500" />
                Leaderboard
              </h3>
              <select className="text-xs font-bold text-slate-500 bg-slate-50 border-none focus:ring-0 cursor-pointer">
                <option>This Week</option>
                <option>This Month</option>
                <option>All Time</option>
              </select>
            </div>
            <div className="space-y-4">
              {[
                { name: 'Sarah Miller', points: '4,850', rank: 1, avatar: 'SM' },
                { name: 'James Wilson', points: '4,200', rank: 2, avatar: 'JW' },
                { name: 'Emily Chen', points: '3,950', rank: 3, avatar: 'EC' },
                { name: 'Alex Johnson', points: '2,450', rank: 42, avatar: 'AJ', isMe: true },
                { name: 'Michael Ross', points: '3,100', rank: 4, avatar: 'MR' },
              ].sort((a, b) => a.rank - b.rank).map((user, i) => (
                <div key={i} className={cn(
                  "flex items-center justify-between p-3 rounded-2xl transition-all",
                  user.isMe ? "bg-emerald-50 border border-emerald-100" : "hover:bg-slate-50"
                )}>
                  <div className="flex items-center gap-3">
                    <span className={cn(
                      "w-6 text-xs font-bold",
                      user.rank === 1 ? "text-amber-500" : 
                      user.rank === 2 ? "text-slate-400" :
                      user.rank === 3 ? "text-amber-700" : "text-slate-400"
                    )}>
                      #{user.rank}
                    </span>
                    <div className="w-8 h-8 rounded-full bg-slate-200 flex items-center justify-center text-[10px] font-bold">
                      {user.avatar}
                    </div>
                    <span className={cn("text-sm font-bold", user.isMe ? "text-emerald-700" : "text-slate-900")}>
                      {user.name} {user.isMe && "(You)"}
                    </span>
                  </div>
                  <span className="text-xs font-bold text-slate-600">{user.points} pts</span>
                </div>
              ))}
            </div>
            <button className="w-full mt-6 py-2 text-sm font-bold text-blue-600 hover:bg-blue-50 rounded-xl transition-all flex items-center justify-center gap-1">
              View Full Standings <ChevronRight className="w-4 h-4" />
            </button>
          </section>

          <section className="bg-gradient-to-br from-indigo-600 to-violet-700 p-6 rounded-3xl text-white shadow-xl shadow-indigo-500/20">
            <Star className="w-8 h-8 text-amber-400 mb-4" />
            <h3 className="text-lg font-bold mb-2">Weekly Challenge</h3>
            <p className="text-sm text-indigo-100 mb-6">Complete 3 quizzes with 90%+ score to earn the "Quiz Master" badge and 500 bonus points.</p>
            <div className="flex items-center justify-between text-xs font-bold mb-2">
              <span>Progress</span>
              <span>1/3</span>
            </div>
            <div className="h-2 bg-white/20 rounded-full overflow-hidden mb-6">
              <div className="h-full bg-white rounded-full w-1/3" />
            </div>
            <button className="w-full py-3 bg-white text-indigo-600 rounded-xl font-bold text-sm hover:bg-indigo-50 transition-colors">
              Go to Quizzes
            </button>
          </section>
        </div>
      </div>
    </div>
  );
}

function cn(...inputs: any[]) {
  return inputs.filter(Boolean).join(' ');
}
