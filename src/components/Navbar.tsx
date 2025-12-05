import React, { useState } from 'react';
import { Menu, X, Shield } from 'lucide-react';

interface NavbarProps {
  currentPage: string;
  setCurrentPage: (page: string) => void;
}

export default function Navbar({ currentPage, setCurrentPage }: NavbarProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navigateTo = (page: string) => {
    setCurrentPage(page);
    setIsMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <nav className="fixed top-0 left-0 right-0 bg-slate-950/95 backdrop-blur-sm border-b border-cyan-500/20 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <button
            onClick={() => navigateTo('home')}
            className="flex items-center gap-2 hover:opacity-80 transition-opacity"
          >
            <Shield className="w-6 h-6 text-cyan-400" />
            <span className="text-cyan-400">Interview Simulation</span>
          </button>
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="p-2 rounded-lg hover:bg-slate-800 transition-colors"
            aria-label="Toggle menu"
          >
            {isMenuOpen ? (
              <X className="w-6 h-6 text-cyan-400" />
            ) : (
              <Menu className="w-6 h-6 text-cyan-400" />
            )}
          </button>
        </div>
      </div>

      {/* Dropdown Menu */}
      {isMenuOpen && (
        <div className="bg-slate-950 border-t border-cyan-500/20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
            <div className="flex flex-col gap-2">
              <button
                onClick={() => navigateTo('home')}
                className={`text-left px-4 py-2 rounded-lg transition-colors ${
                  currentPage === 'home' ? 'bg-slate-800 text-cyan-400' : 'hover:bg-slate-800'
                }`}
              >
                Home
              </button>
              <button
                onClick={() => navigateTo('written-test')}
                className={`text-left px-4 py-2 rounded-lg transition-colors ${
                  currentPage === 'written-test' ? 'bg-slate-800 text-cyan-400' : 'hover:bg-slate-800'
                }`}
              >
                Written Test
              </button>
              <button
                onClick={() => navigateTo('interview-rounds')}
                className={`text-left px-4 py-2 rounded-lg transition-colors ${
                  currentPage === 'interview-rounds' ? 'bg-slate-800 text-cyan-400' : 'hover:bg-slate-800'
                }`}
              >
                Interview Rounds
              </button>
              <button
                onClick={() => navigateTo('roles')}
                className={`text-left px-4 py-2 rounded-lg transition-colors ${
                  currentPage === 'roles' ? 'bg-slate-800 text-cyan-400' : 'hover:bg-slate-800'
                }`}
              >
                Cybersecurity Roles
              </button>
              <button
                onClick={() => navigateTo('user')}
                className={`text-left px-4 py-2 rounded-lg transition-colors ${
                  currentPage === 'user' ? 'bg-slate-800 text-cyan-400' : 'hover:bg-slate-800'
                }`}
              >
                User Page
              </button>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
