import React, { useState } from 'react';
import Navbar from './Navbar';
import InterviewRoundsPage from './InterviewRoundsPage';
import WrittenTestPage from './WrittenTestPage';
import CybersecurityRolesPage from './CybersecurityRolesPage';
import UserPage from './UserPage';

export default function HelloPage() {
  const [currentPage, setCurrentPage] = useState('home');

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <InterviewRoundsPage setCurrentPage={setCurrentPage} />;
      case 'written-test':
        return <WrittenTestPage />;
      case 'interview-rounds':
        return <InterviewRoundsPage setCurrentPage={setCurrentPage} />;
      case 'roles':
        return <CybersecurityRolesPage />;
    //   case 'user':
    //     return <UserPage setCurrentPage={setCurrentPage} />;
      default:
        return <InterviewRoundsPage setCurrentPage={setCurrentPage} />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100">
      <Navbar currentPage={currentPage} setCurrentPage={setCurrentPage} />
      {renderPage()}
      
      {/* Footer */}
      <footer className="py-8 px-4 sm:px-6 lg:px-8 bg-slate-950 border-t border-cyan-500/20">
        <div className="max-w-6xl mx-auto text-center text-slate-400">
          <p>© 2025 Interview Simulation. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
