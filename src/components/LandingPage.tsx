import { Button } from './ui/button';
import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Briefcase, Target, Zap, TrendingUp, Users, Award, PlayCircle, CheckCircle, Sparkles } from 'lucide-react';

interface LandingPageProps {
  onNavigate: (page: 'landing' | 'login' | 'signup' | 'practice') => void;
}

export function LandingPage({ onNavigate }: LandingPageProps) {
  return (
    <div className="min-h-screen bg-slate-950">
      {/* Navigation */}
      <nav className="border-b border-slate-800 bg-slate-950/80 backdrop-blur-sm fixed w-full top-0 z-50">
        <div className="container mx-auto px-4 py-5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-cyan-500 to-purple-500 blur-lg opacity-50"></div>
              <Briefcase className="size-8 text-cyan-400 relative" />
            </div>
            <span className="text-xl text-white">Interview Simulation</span>
          </div>
          <div className="flex items-center gap-3">
            <Button variant="ghost" className="text-slate-300 hover:text-white hover:bg-slate-800" onClick={() => onNavigate('login')}>
              Login
            </Button>
            <Button className="bg-gradient-to-r from-cyan-500 to-purple-500 hover:from-cyan-600 hover:to-purple-600 text-white border-0" onClick={() => onNavigate('signup')}>
              Get Started
            </Button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-cyan-500/10 via-purple-500/10 to-transparent"></div>
        <div className="absolute top-20 left-1/4 w-96 h-96 bg-cyan-500/20 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl"></div>
        
        <div className="container mx-auto text-center max-w-4xl relative">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slate-800/50 border border-slate-700 mb-6">
            <Sparkles className="size-4 text-cyan-400" />
            <span className="text-sm text-slate-300">AI-Powered Interview Training</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl mb-6 text-white">
            Master Your
            <span className="block bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
              Interview Skills
            </span>
          </h1>
          <p className="text-xl text-slate-400 mb-8 max-w-2xl mx-auto">
            Practice real-world job interviews with AI-powered simulations. Build confidence, 
            get instant feedback, and land your dream job.
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <Button size="lg" className="bg-gradient-to-r from-cyan-500 to-purple-500 hover:from-cyan-600 hover:to-purple-600 text-white border-0" onClick={() => onNavigate('practice')}>
              Start Practicing Free
            </Button>
            <Button size="lg" variant="outline" className="border-slate-700 text-slate-300 hover:bg-slate-800 hover:text-white">
              <PlayCircle className="size-5 mr-2" />
              Watch Demo
            </Button>
          </div>

          {/* Stats Pills */}
          <div className="flex gap-6 justify-center mt-12 flex-wrap">
            <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-slate-800/50 border border-slate-700">
              <CheckCircle className="size-4 text-cyan-400" />
              <span className="text-slate-300">50K+ Users</span>
            </div>
            <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-slate-800/50 border border-slate-700">
              <CheckCircle className="size-4 text-purple-400" />
              <span className="text-slate-300">1M+ Sessions</span>
            </div>
            <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-slate-800/50 border border-slate-700">
              <CheckCircle className="size-4 text-pink-400" />
              <span className="text-slate-300">95% Success Rate</span>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4 relative">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl mb-4 text-white">Why Choose Interview Simulation?</h2>
            <p className="text-slate-400 max-w-2xl mx-auto">
              Our platform provides everything you need to excel in your next interview
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            <Card className="bg-slate-900/50 border-slate-800 backdrop-blur-sm hover:border-cyan-500/50 transition-all">
              <CardHeader>
                <div className="size-12 rounded-lg bg-gradient-to-br from-cyan-500/20 to-cyan-500/5 flex items-center justify-center mb-4">
                  <Target className="size-6 text-cyan-400" />
                </div>
                <CardTitle className="text-white">Realistic Scenarios</CardTitle>
                <CardDescription className="text-slate-400">
                  Practice with industry-specific interview questions tailored to your target role
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="bg-slate-900/50 border-slate-800 backdrop-blur-sm hover:border-purple-500/50 transition-all">
              <CardHeader>
                <div className="size-12 rounded-lg bg-gradient-to-br from-purple-500/20 to-purple-500/5 flex items-center justify-center mb-4">
                  <Zap className="size-6 text-purple-400" />
                </div>
                <CardTitle className="text-white">Instant Feedback</CardTitle>
                <CardDescription className="text-slate-400">
                  Get real-time analysis of your responses, body language, and communication skills
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="bg-slate-900/50 border-slate-800 backdrop-blur-sm hover:border-green-500/50 transition-all">
              <CardHeader>
                <div className="size-12 rounded-lg bg-gradient-to-br from-green-500/20 to-green-500/5 flex items-center justify-center mb-4">
                  <TrendingUp className="size-6 text-green-400" />
                </div>
                <CardTitle className="text-white">Track Progress</CardTitle>
                <CardDescription className="text-slate-400">
                  Monitor your improvement over time with detailed analytics and performance metrics
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="bg-slate-900/50 border-slate-800 backdrop-blur-sm hover:border-orange-500/50 transition-all">
              <CardHeader>
                <div className="size-12 rounded-lg bg-gradient-to-br from-orange-500/20 to-orange-500/5 flex items-center justify-center mb-4">
                  <Users className="size-6 text-orange-400" />
                </div>
                <CardTitle className="text-white">Multiple Formats</CardTitle>
                <CardDescription className="text-slate-400">
                  Practice behavioral, technical, and case interviews across various industries
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="bg-slate-900/50 border-slate-800 backdrop-blur-sm hover:border-red-500/50 transition-all">
              <CardHeader>
                <div className="size-12 rounded-lg bg-gradient-to-br from-red-500/20 to-red-500/5 flex items-center justify-center mb-4">
                  <Award className="size-6 text-red-400" />
                </div>
                <CardTitle className="text-white">Expert Resources</CardTitle>
                <CardDescription className="text-slate-400">
                  Access curated tips, templates, and best practices from industry professionals
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="bg-slate-900/50 border-slate-800 backdrop-blur-sm hover:border-indigo-500/50 transition-all">
              <CardHeader>
                <div className="size-12 rounded-lg bg-gradient-to-br from-indigo-500/20 to-indigo-500/5 flex items-center justify-center mb-4">
                  <Briefcase className="size-6 text-indigo-400" />
                </div>
                <CardTitle className="text-white">Job-Ready Skills</CardTitle>
                <CardDescription className="text-slate-400">
                  Build the confidence and competence needed to ace any interview situation
                </CardDescription>
              </CardHeader>
            </Card>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 px-4 relative">
        <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/10 to-purple-500/10"></div>
        <div className="container mx-auto relative">
          <div className="grid md:grid-cols-3 gap-8 text-center max-w-4xl mx-auto">
            <div className="p-8 rounded-2xl bg-slate-900/50 border border-slate-800 backdrop-blur-sm">
              <div className="text-5xl mb-2 bg-gradient-to-r from-cyan-400 to-cyan-300 bg-clip-text text-transparent">50K+</div>
              <div className="text-slate-400">Successful Candidates</div>
            </div>
            <div className="p-8 rounded-2xl bg-slate-900/50 border border-slate-800 backdrop-blur-sm">
              <div className="text-5xl mb-2 bg-gradient-to-r from-purple-400 to-purple-300 bg-clip-text text-transparent">1M+</div>
              <div className="text-slate-400">Practice Sessions</div>
            </div>
            <div className="p-8 rounded-2xl bg-slate-900/50 border border-slate-800 backdrop-blur-sm">
              <div className="text-5xl mb-2 bg-gradient-to-r from-pink-400 to-pink-300 bg-clip-text text-transparent">95%</div>
              <div className="text-slate-400">Success Rate</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 relative">
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent"></div>
        <div className="container mx-auto text-center max-w-3xl relative">
          <h2 className="text-4xl mb-6 text-white">Ready to Ace Your Next Interview?</h2>
          <p className="text-xl text-slate-400 mb-8">
            Join thousands of job seekers who have successfully prepared with Interview Simulation
          </p>
          <Button size="lg" className="bg-gradient-to-r from-cyan-500 to-purple-500 hover:from-cyan-600 hover:to-purple-600 text-white border-0" onClick={() => onNavigate('practice')}>
            Get Started Now
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-800 py-8 px-4 bg-slate-950">
        <div className="container mx-auto text-center text-slate-500">
          <p>&copy; 2025 Interview Simulation. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}