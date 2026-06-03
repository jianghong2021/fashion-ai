import React from 'react';
import { Routes, Route } from 'react-router-dom';
import { HomePage } from './pages/HomePage';
import { TryOnPage } from './pages/TryOnPage';
import { TryMakeupPage } from './pages/TryMakeupPage';
import { ProfilePage } from './pages/ProfilePage';
import { BottomNav } from './components/BottomNav';
import { useLayout } from './contexts/LayoutContext';

export default function App() {
  const { showBottomNav } = useLayout();

  return (
    <div className="flex flex-col h-full bg-[#F8F9FA] text-[#2D3436]">
      <div className={`flex-1 overflow-y-auto no-scrollbar ${showBottomNav ? 'pb-20' : ''}`}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/try-on" element={<TryOnPage />} />
          <Route path="/try-makeup" element={<TryMakeupPage />} />
          <Route path="/profile" element={<ProfilePage />} />
        </Routes>
      </div>
      {showBottomNav && <BottomNav />}
    </div>
  );
}
