import React from 'react';
import { useNavigate } from 'react-router-dom';

interface TopAppBarProps {
  showBack?: boolean;
  showProfile?: boolean;
  profileImg?: string;
  showHelp?: boolean;
}

const TopAppBar: React.FC<TopAppBarProps> = ({
  showBack = false,
  showProfile = false,
  profileImg = "https://lh3.googleusercontent.com/aida-public/AB6AXuA4MT2oBJ5TvtnX_2TQ0svJK6VYvWtKvbEbkcBS8hWYAb3mqutEBB-kZMTEYvYBg0Ygf71WSd26WhC1lGv7JIDRcfV3EtViqs49BQsGsrb8r7Ps66m7o64VYjIW2Qdz8miepxaMV_n4wrrfaaQTlE-xTZAZSOVUOk3-wk6T3iDHQTH8cUa3ucdlpmFkDL1qYx3f2WBYoQ5LVGPqlz6wYRE2BPZuvU0flz5eLIZwf1keQ_zTy2IjewKndU751h57c-DaR9geTRtjKng",
  showHelp = false
}) => {
  const navigate = useNavigate();

  return (
    <header className="flex justify-between items-center px-5 h-16 w-full fixed top-0 z-50 bg-white/10 dark:bg-black/10 backdrop-blur-lg border-b border-white/10 dark:border-white/5 shadow-sm">
      <div className="flex items-center gap-3">
        {showBack ? (
          <button
            onClick={() => navigate(-1)}
            className="p-2 rounded-full hover:bg-emerald-50/10 transition-colors text-slate-500"
          >
            <span className="material-symbols-outlined">arrow_back</span>
          </button>
        ) : showProfile ? (
          <div className="w-8 h-8 rounded-full bg-surface-container-highest overflow-hidden border border-outline-variant/30 flex-shrink-0 shadow-inner">
            <img alt="User profile" className="w-full h-full object-cover" src={profileImg} />
          </div>
        ) : null}

        {(!showBack && !showProfile) || showProfile ? (
          <h1 className="text-emerald-500 font-black tracking-tighter text-xl">Ecostar</h1>
        ) : null}
      </div>

      {showBack && !showProfile && (
        <div className="text-emerald-500 font-black tracking-tighter text-xl absolute left-1/2 -translate-x-1/2">
          Ecostar
        </div>
      )}

      <div className="flex items-center gap-3">
        {showHelp ? (
          <button className="p-2 rounded-full hover:bg-emerald-50/10 transition-colors text-slate-500">
            <span className="material-symbols-outlined">help_outline</span>
          </button>
        ) : (
          <button className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-emerald-50/10 transition-colors text-emerald-500 dark:text-emerald-400">
            <span className="material-symbols-outlined" style={{fontVariationSettings: "'FILL' 0"}}>notifications</span>
          </button>
        )}
      </div>
    </header>
  );
};

export default TopAppBar;
