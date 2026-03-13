import React, { useState } from 'react';
import { Sidebar } from './components/Sidebar';
import { Header } from './components/Header';
import { LearnerDashboard } from './components/LearnerDashboard';
import { InstructorDashboard } from './components/InstructorDashboard';
import { AdminDashboard } from './components/AdminDashboard';
import { CorporateDashboard } from './components/CorporateDashboard';
import { ProductDashboard } from './components/ProductDashboard';
import { CourseCatalog } from './components/CourseCatalog';
import { RewardsCenter } from './components/RewardsCenter';
import { SkillsCareer } from './components/SkillsCareer';
import { useAuth } from './AuthContext';
import { motion, AnimatePresence } from 'motion/react';

export default function App() {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState('dashboard');

  const renderContent = () => {
    // If we're on a specific tab that isn't the dashboard, show that first
    if (activeTab === 'courses') return <CourseCatalog />;
    if (activeTab === 'gamification') return <RewardsCenter />;
    if (activeTab === 'skills') return <SkillsCareer />;

    // Otherwise show role-based dashboard
    if (activeTab === 'dashboard') {
      switch (user?.role) {
        case 'LEARNER': return <LearnerDashboard />;
        case 'INSTRUCTOR': return <InstructorDashboard />;
        case 'ADMIN': return <AdminDashboard />;
        case 'CORPORATE_ADMIN': return <CorporateDashboard />;
        case 'PRODUCT_MANAGER': return <ProductDashboard />;
        case 'COMPLIANCE_OFFICER': return <AdminDashboard />; // Reusing admin for demo
        case 'FINANCE_OFFICER': return <AdminDashboard />; // Reusing admin for demo
        default: return <LearnerDashboard />;
      }
    }

    return (
      <div className="flex flex-col items-center justify-center h-[60vh] text-slate-400">
        <p className="text-lg font-medium">Module "{activeTab}" is under development</p>
        <p className="text-sm">This prototype focuses on Dashboard, Courses, Skills, and Rewards.</p>
      </div>
    );
  };

  return (
    <div className="flex min-h-screen bg-slate-50 font-sans text-slate-900">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
      
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <Header />
        
        <main className="flex-1 overflow-y-auto p-8">
          <div className="max-w-7xl mx-auto">
            <AnimatePresence mode="wait">
              <motion.div
                key={`${user?.role}-${activeTab}`}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
              >
                {renderContent()}
              </motion.div>
            </AnimatePresence>
          </div>
        </main>
      </div>
    </div>
  );
}
