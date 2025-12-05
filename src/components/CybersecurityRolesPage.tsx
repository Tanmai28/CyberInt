import React from 'react';

export default function CybersecurityRolesPage() {
  const jobRoles = [
    {
      name: 'SOC Analyst',
      description: 'Monitor security alerts, analyze threats, and respond to security incidents in real-time.',
    },
    {
      name: 'Security Analyst',
      description: 'Assess vulnerabilities, conduct security audits, and recommend protective measures.',
    },
    {
      name: 'Penetration Tester',
      description: 'Simulate cyber attacks to identify security weaknesses before malicious actors exploit them.',
    },
    {
      name: 'Incident Responder',
      description: 'Lead response efforts during security breaches, contain threats, and recover systems.',
    },
    {
      name: 'Security Engineer',
      description: 'Design and implement security infrastructure, develop security tools, and automate defenses.',
    },
    {
      name: 'Cybersecurity Consultant',
      description: 'Advise organizations on security strategy, compliance requirements, and risk management.',
    },
  ];

  return (
    <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 bg-slate-900 min-h-screen">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-cyan-400 mb-4">
          Cybersecurity Job Roles – Interview Simulations
        </h1>
        <p className="text-slate-300 mb-12">
          Choose a role to practice tailored interview questions and scenarios.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {jobRoles.map((role, index) => (
            <div
              key={index}
              className="bg-slate-800 border border-cyan-500/20 rounded-lg p-6 hover:border-cyan-500/50 transition-colors"
            >
              <h3 className="text-cyan-400 mb-3">{role.name}</h3>
              <p className="text-slate-300 mb-6">{role.description}</p>
              <button className="px-4 py-2 bg-cyan-500 text-slate-950 rounded-lg hover:bg-cyan-400 transition-colors w-full">
                Start Role Simulation
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}