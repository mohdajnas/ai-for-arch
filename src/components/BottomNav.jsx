import React from 'react';
import { NavLink } from 'react-router-dom';

export default function BottomNav() {
  const getNavClass = ({ isActive }) => {
    const baseClass = "group flex flex-col items-center justify-center flex-1 h-full min-w-[44px] transition-all ";
    const activeClass = "text-on-surface font-label-lg font-semibold [&_.active-pill]:bg-surface-container-high [&_.active-pill]:scale-100";
    const inactiveClass = "text-on-surface-variant hover:text-on-surface";
    return baseClass + (isActive ? activeClass : inactiveClass);
  };

  return (
    <nav className="fixed bottom-0 w-full z-50 pb-safe bg-surface-container-lowest/85 backdrop-blur-xl shadow-[0_-2px_12px_rgba(15,23,42,0.04)]">
      <div className="h-16 px-space-xs flex items-center justify-around">
        <NavLink to="/homedashboard" className={getNavClass}>
          <div className="active-pill relative flex items-center justify-center w-12 h-7 rounded-full transition-all duration-200">
            <span className="material-symbols-outlined text-[22px]">home</span>
          </div>
          <span className="font-label-md text-label-md mt-0.5 tracking-tight">Home</span>
        </NavLink>
        
        <NavLink to="/projectdetails" className={getNavClass}>
          <div className="active-pill relative flex items-center justify-center w-12 h-7 rounded-full transition-all duration-200">
            <span className="material-symbols-outlined text-[22px]">domain</span>
          </div>
          <span className="font-label-md text-label-md mt-0.5 tracking-tight">Project</span>
        </NavLink>
        
        <NavLink to="/dailyupdatesfeed" className={getNavClass}>
          <div className="active-pill relative flex items-center justify-center w-12 h-7 rounded-full transition-all duration-200">
            <span className="material-symbols-outlined text-[22px]">newspaper</span>
            <span className="absolute top-1 right-2.5 w-1.5 h-1.5 rounded-full bg-secondary"></span>
          </div>
          <span className="font-label-md text-label-md mt-0.5 tracking-tight">Updates</span>
        </NavLink>
        
        <NavLink to="/paymentmanagement" className={getNavClass}>
          <div className="active-pill relative flex items-center justify-center w-12 h-7 rounded-full transition-all duration-200">
            <span className="material-symbols-outlined text-[22px]">account_balance_wallet</span>
          </div>
          <span className="font-label-md text-label-md mt-0.5 tracking-tight">Payments</span>
        </NavLink>
        
        <NavLink to="/documentsandvault" className={getNavClass}>
          <div className="active-pill relative flex items-center justify-center w-12 h-7 rounded-full transition-all duration-200">
            <span className="material-symbols-outlined text-[22px]">folder</span>
          </div>
          <span className="font-label-md text-label-md mt-0.5 tracking-tight">Vault</span>
        </NavLink>
      </div>
    </nav>
  );
}
