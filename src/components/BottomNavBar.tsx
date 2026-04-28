import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';

interface NavItemProps {
  icon: string;
  label: string;
  path: string;
  isActive: boolean;
  onClick: () => void;
}

const NavItem: React.FC<NavItemProps> = ({ icon, label, isActive, onClick }) => {
  if (isActive) {
    return (
      <button
        onClick={onClick}
        className="flex flex-col items-center text-emerald-500 dark:text-emerald-400 drop-shadow-[0_0_12px_rgba(22,196,127,0.6)] transform scale-90 duration-300 ease-in-out gap-1 w-16 relative"
      >
        <div className="absolute -top-4 w-12 h-1 bg-emerald-500 rounded-full shadow-[0_0_8px_rgba(22,196,127,0.8)]"></div>
        <span className="material-symbols-outlined text-[28px]" style={{fontVariationSettings: "'FILL' 1"}}>{icon}</span>
        <span className="text-[10px] font-semibold tracking-wide uppercase">{label}</span>
      </button>
    );
  }

  return (
    <button
      onClick={onClick}
      className="flex flex-col items-center text-slate-400 dark:text-slate-500 opacity-60 hover:opacity-100 transition-opacity gap-1 w-16"
    >
      <span className="material-symbols-outlined text-[28px]" style={{fontVariationSettings: "'FILL' 0"}}>{icon}</span>
      <span className="text-[10px] font-semibold tracking-wide uppercase">{label}</span>
    </button>
  );
};

const BottomNavBar: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const navItems = [
    { icon: 'home', label: 'Home', path: '/home-map' },
    { icon: 'explore', label: 'Ride', path: '/select-ride' },
    { icon: 'energy_savings_leaf', label: 'Impact', path: '/impact' },
    { icon: 'history', label: 'History', path: '/ride-history' },
    { icon: 'person', label: 'Profile', path: '/profile-settings' },
  ];

  return (
    <nav className="flex justify-around items-center h-24 px-6 pb-6 w-full fixed bottom-0 left-0 bg-white/70 dark:bg-slate-900/70 backdrop-blur-xl z-50 rounded-t-[32px] border-t border-white/20 shadow-[0_-8px_30px_rgb(22,196,127,0.12)]">
      {navItems.map((item) => (
        <NavItem
          key={item.path}
          icon={item.icon}
          label={item.label}
          path={item.path}
          isActive={location.pathname === item.path}
          onClick={() => navigate(item.path)}
        />
      ))}
    </nav>
  );
};

export default BottomNavBar;
