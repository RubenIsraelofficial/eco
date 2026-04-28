import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import TopAppBar from '../components/TopAppBar';

const DriverTracking: React.FC = () => {
  const navigate = useNavigate();

  // Simulate driver arrival to auto-navigate to in-progress
  useEffect(() => {
    const timer = setTimeout(() => {
      navigate('/trip-in-progress');
    }, 5000);
    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <div className="bg-surface text-on-surface font-body-md h-screen w-screen overflow-hidden relative antialiased selection:bg-primary-container selection:text-on-primary-container">
      {/* Map Canvas (Background) */}
      <div className="absolute inset-0 z-0 bg-surface-container-high">
        <img
          alt="Map Background"
          className="w-full h-full object-cover opacity-70 mix-blend-multiply"
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuC5blmjz2QiVjFaTPSZwtZFfjzVADbCPfzXVL7ycjH9IWXrgzIjL8T6AjVdGU3K9CxFJ527EYpXhrXvbUTnmgTsxhKtZU_-qICryaJnKtp7Sxbr82gg2ExKcxdFKj5b-tqfT_jmHyOQaKgTb1GhSXlJH4Ea0CEsVldn9E_FsjHSUbunGAPVQCkrnvgvoIIZ2gUHzmh1RDSqWMNF79s-ZKpKrjUZCh6K4r9ONfrPKAGKX4JOhj7VRzMmtNVmLhtg6fb5f2L7fK0oVeA"
        />
        {/* Subtle Map Gradient Overlay for Depth */}
        <div className="absolute inset-0 bg-gradient-to-t from-surface via-transparent to-surface/20 pointer-events-none"></div>

        {/* Simulated Route Line (SVG overlay) */}
        <svg className="absolute inset-0 w-full h-full pointer-events-none" preserveAspectRatio="none" viewBox="0 0 400 800">
          <path d="M 200 600 Q 250 450, 150 300 T 220 150" fill="none" stroke="#16c47f" strokeDasharray="1 12" strokeLinecap="round" strokeWidth="6" style={{opacity: 0.8, filter: 'drop-shadow(0 0 4px rgba(22,196,127,0.5))'}}></path>
        </svg>

        {/* User Location Pin */}
        <div className="absolute top-[20%] left-[55%] -translate-x-1/2 -translate-y-1/2 flex flex-col items-center z-10">
          <div className="w-12 h-12 bg-primary-container rounded-full flex items-center justify-center shadow-[0_0_20px_rgba(22,196,127,0.6)] relative">
            <div className="absolute inset-0 bg-primary-container rounded-full animate-ping opacity-30"></div>
            <span className="material-symbols-outlined text-on-primary-container" style={{fontVariationSettings: "'FILL' 1"}}>eco</span>
          </div>
        </div>

        {/* Driver Location Pin (Moving towards user) */}
        <div className="absolute top-[50%] left-[40%] -translate-x-1/2 -translate-y-1/2 flex flex-col items-center z-20">
          <div className="bg-surface rounded-full p-2 shadow-lg border-2 border-primary-container relative">
            <span className="material-symbols-outlined text-primary-container text-[28px]" style={{fontVariationSettings: "'FILL' 1"}}>electric_car</span>
            {/* Directional indicator */}
            <div className="absolute -top-1 -right-1 w-3 h-3 bg-primary-fixed rounded-full shadow-[0_0_8px_#68fdb2]"></div>
          </div>
          <div className="mt-2 bg-surface/90 backdrop-blur-sm px-3 py-1 rounded-full text-label-caps font-label-caps text-on-surface shadow-sm border border-outline-variant/30">
            3 MIN
          </div>
        </div>
      </div>

      <TopAppBar showProfile />

      {/* Bottom Action Card (Driver Details) */}
      <div className="fixed bottom-0 left-0 w-full z-40 bg-surface/85 backdrop-blur-2xl rounded-t-[32px] border-t border-white/40 shadow-[0_-8px_30px_rgba(22,196,127,0.12)] pb-spacing-lg pt-spacing-sm px-container-margin transition-transform duration-300 md:max-w-md md:left-1/2 md:-translate-x-1/2">
        {/* Drag Handle / Notch */}
        <div className="w-12 h-1.5 bg-outline-variant/50 rounded-full mx-auto mb-spacing-md"></div>

        {/* Progress Indicator */}
        <div className="flex items-center justify-between mb-spacing-sm">
          <h2 className="font-h3 text-h3 text-on-surface">Arriving shortly</h2>
          <div className="px-3 py-1 bg-secondary-container text-on-secondary-container rounded-full font-label-caps text-label-caps shadow-inner flex items-center gap-1">
            <span className="w-2 h-2 rounded-full bg-primary-container shadow-[0_0_6px_#16c47f]"></span>
            On Time
          </div>
        </div>

        {/* Progress Bar */}
        <div className="w-full h-1 bg-surface-variant rounded-full mb-spacing-md overflow-hidden">
          <div className="h-full bg-primary-container rounded-full w-[85%] relative shadow-[0_0_10px_#16c47f]">
            <div className="absolute right-0 top-0 h-full w-4 bg-white/50 blur-[2px]"></div>
          </div>
        </div>

        {/* Driver Profile Section */}
        <div className="flex items-center justify-between bg-surface-container-lowest/50 rounded-2xl p-spacing-sm border border-outline-variant/20 shadow-sm mb-spacing-md backdrop-blur-md">
          <div className="flex items-center gap-spacing-sm">
            <div className="relative">
              <img
                alt="Driver Marcus"
                className="w-14 h-14 rounded-full object-cover border-2 border-surface-container-lowest shadow-md"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuA7X8GMIoUo_m-0IMRAJ4GlVwYn5rz8ljPzwarfx01hq4roKJTbMJSL6tnh-p6YnmxN8TvMUMOklgShIN7dUQvYZypFNe12-Fr4j7k1rtH2QF1W87rmvLCvFvxy58PHa0srlgrHbCVIZmlUJHbFRHW6wRo3bD0HLI_dYoaRo12xj55qlsV3yyehc1_Bfz1201X5jOUyTqHyQ0Stb0kOxfQc_BVIvwd0zm7Or5_i4nbo1Z1ZjArHzn0dxIl90TN-m7xoJ4btyepWXhI"
              />
              <div className="absolute -bottom-1 -right-1 bg-surface rounded-full p-0.5 shadow-sm border border-outline-variant/20">
                <div className="bg-primary-container text-on-primary-container rounded-full px-1.5 py-0.5 flex items-center gap-0.5 text-[10px] font-bold">
                  4.9 <span className="material-symbols-outlined text-[10px]" style={{fontVariationSettings: "'FILL' 1"}}>star</span>
                </div>
              </div>
            </div>
            <div>
              <h3 className="font-h3 text-[18px] text-on-surface leading-tight">Marcus T.</h3>
              <p className="font-body-md text-[14px] text-on-surface-variant">Polestar 2 • Silver</p>
            </div>
          </div>
          <div className="text-right flex flex-col items-end">
            <div className="bg-surface-container text-on-surface px-3 py-1.5 rounded-lg border border-outline-variant/30 font-label-caps text-[14px] tracking-widest shadow-inner mb-1">
              ECO 849
            </div>
          </div>
        </div>

        {/* Eco Badges Bento Row */}
        <div className="flex gap-spacing-sm mb-spacing-lg">
          <div className="flex-1 bg-tertiary-fixed/30 border border-tertiary-fixed text-on-tertiary-fixed rounded-xl p-spacing-sm flex items-center justify-center gap-2 backdrop-blur-sm shadow-[inset_0_2px_4px_rgba(255,255,255,0.4)]">
            <span className="material-symbols-outlined text-tertiary">bolt</span>
            <span className="font-label-caps text-label-caps">100% Electric</span>
          </div>
          <div className="flex-1 bg-secondary-container/40 border border-secondary-container text-on-secondary-container rounded-xl p-spacing-sm flex items-center justify-center gap-2 backdrop-blur-sm shadow-[inset_0_2px_4px_rgba(255,255,255,0.4)]">
            <span className="material-symbols-outlined text-secondary">battery_charging_80</span>
            <span className="font-label-caps text-label-caps">85% Charge</span>
          </div>
        </div>

        {/* Actions Row */}
        <div className="flex items-center gap-spacing-sm">
          <button
            className="w-14 h-14 rounded-full bg-surface-container flex items-center justify-center text-on-surface-variant hover:bg-error-container hover:text-on-error-container transition-colors shadow-sm border border-outline-variant/20 cursor-pointer"
            onClick={() => navigate('/select-ride')}
          >
            <span className="material-symbols-outlined">close</span>
          </button>
          <button className="flex-1 h-14 rounded-2xl bg-primary-container/10 border border-primary-container text-on-surface font-body-lg flex items-center justify-center gap-2 hover:bg-primary-container/20 transition-colors shadow-[0_4px_12px_rgba(22,196,127,0.05)] cursor-pointer">
            <span className="material-symbols-outlined text-primary-container">chat</span>
            Message
          </button>
          <button className="w-14 h-14 rounded-full bg-primary-container text-on-primary-container flex items-center justify-center shadow-[0_4px_16px_rgba(22,196,127,0.4)] hover:scale-105 transition-transform cursor-pointer">
            <span className="material-symbols-outlined" style={{fontVariationSettings: "'FILL' 1"}}>call</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default DriverTracking;
