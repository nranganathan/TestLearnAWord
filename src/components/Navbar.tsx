import React from 'react';
import { NavLink } from 'react-router-dom';
import { BookOpenIcon, HistoryIcon } from 'lucide-react';
export const Navbar = () => {
  return <nav className="bg-white shadow-md">
      <div className="container mx-auto px-4">
        <div className="flex justify-center">
          <div className="flex space-x-8">
            <NavLink to="/" className={({
            isActive
          }) => `flex items-center py-4 px-2 text-gray-700 border-b-2 font-medium text-sm transition-all duration-200 ease-in-out ${isActive ? 'border-indigo-500 text-indigo-600' : 'border-transparent hover:border-gray-300'}`} end>
              <BookOpenIcon className="mr-1 h-5 w-5" />
              <span>Today's Word</span>
            </NavLink>
            <NavLink to="/history" className={({
            isActive
          }) => `flex items-center py-4 px-2 text-gray-700 border-b-2 font-medium text-sm transition-all duration-200 ease-in-out ${isActive ? 'border-indigo-500 text-indigo-600' : 'border-transparent hover:border-gray-300'}`}>
              <HistoryIcon className="mr-1 h-5 w-5" />
              <span>History</span>
            </NavLink>
          </div>
        </div>
      </div>
    </nav>;
};