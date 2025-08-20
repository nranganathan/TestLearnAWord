import React from 'react';
import { Outlet } from 'react-router-dom';
import { Navbar } from './components/Navbar';
export function App() {
  return <div className="flex flex-col w-full min-h-screen bg-slate-50">
      <Navbar />
      <main className="flex-1 container mx-auto p-4 md:p-6">
        <Outlet />
      </main>
    </div>;
}