import React from 'react';
import { 
  Search, 
  Filter, 
  Star, 
  Clock, 
  Users, 
  ArrowRight,
  BookOpen,
  LayoutGrid,
  List
} from 'lucide-react';
import { MOCK_COURSES } from '../mockData';

export function CourseCatalog() {
  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Course Catalog</h2>
          <p className="text-slate-500">Explore 1,200+ courses across various domains</p>
        </div>
        <div className="flex gap-3">
          <div className="flex bg-white border border-slate-200 rounded-xl p-1">
            <button className="p-2 bg-slate-100 text-slate-900 rounded-lg"><LayoutGrid className="w-4 h-4" /></button>
            <button className="p-2 text-slate-400 hover:text-slate-600 transition-colors"><List className="w-4 h-4" /></button>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-4 items-center bg-white p-4 rounded-2xl border border-slate-200 shadow-sm">
        <div className="flex-1 min-w-[240px] relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input 
            type="text" 
            placeholder="Search by title, instructor, or skill..." 
            className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-100 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
          />
        </div>
        <div className="flex gap-2">
          {['All Categories', 'Business', 'IT & Data', 'Healthcare', 'Design'].map((cat, i) => (
            <button 
              key={i}
              className={cn(
                "px-4 py-2 rounded-lg text-sm font-medium transition-all",
                i === 0 ? "bg-emerald-600 text-white" : "bg-slate-50 text-slate-600 hover:bg-slate-100"
              )}
            >
              {cat}
            </button>
          ))}
        </div>
        <button className="flex items-center gap-2 px-4 py-2 text-sm font-bold text-slate-600 border border-slate-200 rounded-lg hover:bg-slate-50">
          <Filter className="w-4 h-4" /> More Filters
        </button>
      </div>

      {/* Course Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {MOCK_COURSES.map((course) => (
          <div key={course.id} className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden group hover:shadow-xl transition-all duration-300 flex flex-col">
            <div className="relative h-48 overflow-hidden">
              <img 
                src={course.thumbnail} 
                alt={course.title} 
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute top-4 left-4 flex gap-2">
                <span className="bg-white/90 backdrop-blur px-2 py-1 rounded-lg text-[10px] font-bold text-slate-900 uppercase tracking-wider">
                  {course.level}
                </span>
                <span className="bg-emerald-500 px-2 py-1 rounded-lg text-[10px] font-bold text-white uppercase tracking-wider">
                  {course.category}
                </span>
              </div>
            </div>
            <div className="p-6 flex-1 flex flex-col">
              <div className="flex items-center gap-1 text-amber-500 mb-2">
                <Star className="w-4 h-4 fill-current" />
                <span className="text-sm font-bold text-slate-900">{course.rating}</span>
                <span className="text-xs text-slate-400">({course.enrolledCount} learners)</span>
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-2 group-hover:text-emerald-600 transition-colors">
                {course.title}
              </h3>
              <p className="text-sm text-slate-500 mb-4 line-clamp-2">
                {course.description}
              </p>
              <div className="flex flex-wrap gap-2 mb-6">
                {course.skills.map((skill, i) => (
                  <span key={i} className="bg-slate-50 text-slate-600 text-[10px] font-bold px-2 py-1 rounded-md">
                    {skill}
                  </span>
                ))}
              </div>
              <div className="mt-auto pt-4 border-t border-slate-100 flex items-center justify-between">
                <div className="flex items-center gap-2 text-xs text-slate-500">
                  <Clock className="w-4 h-4" /> {course.duration}
                </div>
                <button className="flex items-center gap-2 text-sm font-bold text-emerald-600 hover:text-emerald-700">
                  Enroll Now <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function cn(...inputs: any[]) {
  return inputs.filter(Boolean).join(' ');
}
