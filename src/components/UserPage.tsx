import React from 'react';
import { CheckCircle, Lock } from 'lucide-react';
import { User } from '../services/api'; // Import User type

interface UserPageProps {
  setCurrentPage: (page: string) => void;
  currentUser: User | null; // Add currentUser prop
}

export default function UserPage({ setCurrentPage, currentUser }: UserPageProps) {
  return (
    <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 bg-slate-950 min-h-screen">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-cyan-400 mb-8">User Page</h1>

        <div className="bg-slate-800 border border-cyan-500/20 rounded-lg p-6 sm:p-8">
          <div className="mb-8">
            <h2 className="text-slate-100 mb-2">Welcome, {currentUser?.email || 'Guest'}</h2>
            <p className="text-slate-400">Track your progress and continue your learning journey</p>
          </div>

          <div className="space-y-6 mb-8">
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-slate-300">Written Test</span>
                <span className="text-cyan-400 flex items-center gap-2">
                  <CheckCircle className="w-4 h-4" />
                  In Progress
                </span>
              </div>
              <div className="h-2 bg-slate-700 rounded-full overflow-hidden">
                <div className="h-full bg-cyan-500 w-1/3"></div>
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-slate-300">Interview Rounds</span>
                <span className="text-amber-400 flex items-center gap-2">
                  <Lock className="w-4 h-4" />
                  Round 1 Completed, Round 2 Locked
                </span>
              </div>
              <div className="h-2 bg-slate-700 rounded-full overflow-hidden">
                <div className="h-full bg-cyan-500 w-1/4"></div>
              </div>
            </div>

            <div className="pt-4 border-t border-cyan-500/20">
              <div className="flex items-center justify-between">
                <span className="text-slate-300">Overall Progress</span>
                <span className="text-cyan-400">40%</span>
              </div>
              <div className="h-2 bg-slate-700 rounded-full overflow-hidden mt-2">
                <div className="h-full bg-gradient-to-r from-cyan-500 to-blue-500 w-2/5"></div>
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4">
            <button
              onClick={() => setCurrentPage('written-test')}
              className="flex-1 px-6 py-3 bg-cyan-500 text-slate-950 rounded-lg hover:bg-cyan-400 transition-colors"
            >
              Continue Written Test
            </button>
            <button
              onClick={() => setCurrentPage('interview-rounds')}
              className="flex-1 px-6 py-3 bg-slate-700 border border-cyan-500/50 rounded-lg hover:bg-slate-600 transition-colors"
            >
              Continue Interview Rounds
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}