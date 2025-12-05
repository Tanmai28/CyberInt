import React, { useState, useEffect } from 'react';
import { LandingPage } from './components/LandingPage.tsx';
import { LoginPage } from './components/LoginPage.tsx';
import { SignupPage } from './components/SignupPage.tsx';
import HelloPage from './components/HelloPage.tsx';
import { getAuthToken, removeAuthToken, api, User } from './services/api.ts';
import UserPage from './components/UserPage.tsx';
export default function App() {
  const [currentPage, setCurrentPage] = useState<'landing' | 'login' | 'signup' | 'hello' | 'user'>('landing');
  const [currentUser, setCurrentUser] = useState<User | null>(null);

  useEffect(() => {
    const checkAuth = async () => {
      const token = getAuthToken();
      if (token) {
        try {
          const user = await api.getCurrentUser();
          setCurrentUser(user);
        } catch (error) {
          console.error('Failed to fetch current user:', error);
          removeAuthToken(); // Clear invalid token
          setCurrentUser(null);
        }
      } else {
        setCurrentUser(null);
      }
    };
    checkAuth();
  }, []); // Run only on initial mount

  const handleLogout = () => {
    removeAuthToken();
    setCurrentUser(null);
    setCurrentPage('landing'); // Redirect to landing page after logout
  };

  const handleNavigate = (page: 'landing' | 'login' | 'signup' | 'practice' | 'hello' | 'user') => {
    if (page === 'practice') {
      if (currentUser) {
        setCurrentPage('hello'); // Authenticated users go to HelloPage directly
      } else {
        setCurrentPage('signup'); // Unauthenticated users go to signup
      }
      return;
    }
    if (page === 'user') {
        setCurrentPage('user');
        return;
    }
    setCurrentPage(page);
  };

  return (
    <div className="min-h-screen">
      {currentPage === 'landing' && <LandingPage onNavigate={handleNavigate} />}
      {currentPage === 'login' && <LoginPage onNavigate={handleNavigate} />}
      {currentPage === 'signup' && <SignupPage onNavigate={handleNavigate} />}
      {currentPage === 'hello' && <HelloPage currentPage={currentPage} setCurrentPage={setCurrentPage} currentUser={currentUser} handleLogout={handleLogout} />}
      {currentPage === 'user' && currentUser && <UserPage setCurrentPage={setCurrentPage} currentUser={currentUser} />}
    </div>
  );
}