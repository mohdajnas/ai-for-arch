import React from 'react';
import { Outlet } from 'react-router-dom';
import Header from './components/Header';
import BottomNav from './components/BottomNav';

export default function Layout() {
  return (
    <div className="bg-surface font-body-md text-on-surface antialiased min-h-screen flex flex-col selection:bg-secondary-container">
      <Header />
      <Outlet />
      <BottomNav />
    </div>
  );
}
