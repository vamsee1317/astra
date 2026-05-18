import React from 'react';

export default function Dashboard({ onLogout }) {
  const user = JSON.parse(localStorage.getItem('astraUser'));

  const handleLogout = () => {
    localStorage.removeItem('isLoggedIn');
    onLogout();
  };

  return (
    <div className="flex min-h-screen flex-col items-center justify-center">
      <h1 className="mb-4 text-4xl font-bold text-indigo-600">
        Welcome to Astra
      </h1>

      <p className="mb-6 text-lg text-gray-600">
        Hello, {user?.fullName}
      </p>

      <button
        onClick={handleLogout}
        className="rounded bg-red-500 px-6 py-3 font-semibold text-white hover:bg-red-600"
      >
        Logout
      </button>
    </div>
  );
}