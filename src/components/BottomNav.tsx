import React from 'react';
import { NavLink } from 'react-router-dom';
import { Home, Shirt, Sparkles, User } from 'lucide-react';

export const BottomNav: React.FC = () => {
  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-100 flex justify-around items-center h-16 pb-safe z-50">
      <NavLink
        to="/"
        className={({ isActive }) =>
          `flex flex-col items-center justify-center w-full h-full transition-colors ${
            isActive ? 'text-[#FF6B6B]' : 'text-gray-400'
          }`
        }
      >
        <Home size={24} />
        <span className="text-xs mt-1 font-medium">首页</span>
      </NavLink>
      <NavLink
        to="/try-on"
        className={({ isActive }) =>
          `flex flex-col items-center justify-center w-full h-full transition-colors ${
            isActive ? 'text-[#FF6B6B]' : 'text-gray-400'
          }`
        }
      >
        <Shirt size={24} />
        <span className="text-xs mt-1 font-medium">试装</span>
      </NavLink>
      <NavLink
        to="/try-makeup"
        className={({ isActive }) =>
          `flex flex-col items-center justify-center w-full h-full transition-colors ${
            isActive ? 'text-[#FF6B6B]' : 'text-gray-400'
          }`
        }
      >
        <Sparkles size={24} />
        <span className="text-xs mt-1 font-medium">试妆</span>
      </NavLink>
      <NavLink
        to="/profile"
        className={({ isActive }) =>
          `flex flex-col items-center justify-center w-full h-full transition-colors ${
            isActive ? 'text-[#FF6B6B]' : 'text-gray-400'
          }`
        }
      >
        <User size={24} />
        <span className="text-xs mt-1 font-medium">我的</span>
      </NavLink>
    </nav>
  );
};
