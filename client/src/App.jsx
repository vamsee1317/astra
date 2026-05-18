import React, { useEffect, useState } from 'react';
import Register from './components/auth/Register';
import Login from './components/auth/Login';
import Dashboard from './components/dashboard/Dashboard';


export default function App() {
  const [currentPage, setCurrentPage] = useState('register');

  useEffect(() => {
    const registeredUser = localStorage.getItem('astraUser');
    const isLoggedIn = localStorage.getItem('isLoggedIn');

    if (isLoggedIn === 'true') {
      setCurrentPage('dashboard');
    } else if (registeredUser) {
      setCurrentPage('login');
    } else {
      setCurrentPage('register');
    }
  }, []);

  return (
    <div className="min-h-screen bg-gray-50">
      {currentPage === 'register' && (
        <Register onRegisterSuccess={() => setCurrentPage('login')} />
      )}

      {currentPage === 'login' && (
        <Login onLoginSuccess={() => setCurrentPage('dashboard')} />
      )}

      {currentPage === 'dashboard' && (
        <Dashboard onLogout={() => setCurrentPage('login')} />
      )}
    </div>
  );
}