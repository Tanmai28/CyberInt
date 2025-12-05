import React from 'react';

interface InterviewRoundsPageProps {
  setCurrentPage: (page: string) => void;
}

export default function InterviewRoundsPage({ setCurrentPage }: InterviewRoundsPageProps) {
  const interviewRounds = [
    {
      title: 'Round 1 – Written Test',
      description: 'Complete a comprehensive written assessment covering cybersecurity fundamentals, best practices, and theoretical knowledge.',
    },
    {
      title: 'Round 2 – Technical Interview',
      description: 'Deep dive into technical knowledge including network security, cryptography, threat analysis, and hands-on problem solving.',
    },
    {
      title: 'Round 3 – Final Round / Panel',
      description: 'Panel interview with senior team members focusing on real-world scenarios, decision-making, and cultural fit.',
    },
  ];

  return (
    <>
      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-slate-950 to-slate-900">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-cyan-400 mb-6">Try a Simple Demo</h1>
          <p className="text-slate-300 mb-12 max-w-2xl mx-auto">
            Practice cybersecurity written tests and multi-round interviews with realistic simulations.
            Prepare yourself for real-world scenarios and boost your confidence.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => setCurrentPage('written-test')}
              className="px-8 py-3 bg-cyan-500 text-slate-950 rounded-lg hover:bg-cyan-400 transition-colors"
            >
              Start Written Test
            </button>
            <button
              onClick={() => setCurrentPage('interview-rounds')}
              className="px-8 py-3 bg-slate-800 border border-cyan-500/50 rounded-lg hover:bg-slate-700 transition-colors"
            >
              Start Interview Rounds
            </button>
          </div>
        </div>
      </section>

      {/* Interview Rounds Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-slate-950">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-cyan-400 mb-4">Interview Rounds Domain</h2>
          <p className="text-slate-300 mb-12">
            Progress through multiple interview rounds just like a real hiring process.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {interviewRounds.map((round, index) => (
              <div
                key={index}
                className="bg-slate-800 border border-cyan-500/20 rounded-lg p-6 hover:border-cyan-500/50 transition-colors"
              >
                <h3 className="text-cyan-400 mb-4">{round.title}</h3>
                <p className="text-slate-300 mb-6">{round.description}</p>
                <button className="px-4 py-2 bg-slate-700 border border-cyan-500/50 rounded-lg hover:bg-slate-600 transition-colors w-full">
                  {index === 0 ? 'Start Test' : 'View Demo'}
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
