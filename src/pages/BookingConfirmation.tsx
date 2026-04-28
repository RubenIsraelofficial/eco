import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import TopAppBar from '../components/TopAppBar';

const BookingConfirmation: React.FC = () => {
  const navigate = useNavigate();

  // Simulate finding a driver after a few seconds
  useEffect(() => {
    const timer = setTimeout(() => {
      navigate('/driver-tracking');
    }, 4000);
    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <div className="bg-background text-on-surface h-screen w-full overflow-hidden flex flex-col font-body-md relative">
      <TopAppBar showProfile />

      {/* Map Canvas Area */}
      <main className="relative flex-grow w-full h-full pt-16">
        {/* Map Background Image */}
        <img
          className="absolute inset-0 w-full h-full object-cover opacity-80"
          alt="Minimalist map interface"
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuCVx4JRBMYiYo-B6sCmh4j_gyqhG7YVQIzAzujEj96q3pZtIZuYgA4A_JNgGxsl6Ac4g58udeHOX3xE7rmsLGYEdQdsr4rM7brAeL9E-gB1XeXRfjrsh-R2fINBh9jFI1iK6bK1OZ2I6dj0YpUTBe4PNmqidsGf3GVdxIDOIDJMSNmGLS0P1zwlvKnVegysRgC42H7gmTi3UAOKkV6VNSFDOCJzrs7qJbfCJXxtVsuZB_pg0L5iVDfra6MDD3iexdbGGJpmW_K1iA8"
        />

        {/* Gradient Overlay for map clarity */}
        <div className="absolute inset-0 bg-gradient-to-b from-surface/40 via-transparent to-surface/90"></div>

        {/* Static "Pulsing" Location Indicator */}
        <div className="absolute top-[40%] left-1/2 transform -translate-x-1/2 -translate-y-1/2 flex items-center justify-center z-10">
          {/* Pulse Rings */}
          <div className="absolute w-12 h-12 rounded-full pulse-ring-1 animate-ping" style={{animationDuration: '2s'}}></div>
          <div className="absolute w-12 h-12 rounded-full pulse-ring-2 animate-ping" style={{animationDuration: '2s', animationDelay: '0.5s'}}></div>
          <div className="absolute w-12 h-12 rounded-full pulse-ring-3 border border-primary-container/20"></div>

          {/* Central Pin */}
          <div className="relative w-12 h-12 bg-primary-container rounded-full flex items-center justify-center shadow-[0_0_24px_rgba(22,196,127,0.6)] border-2 border-surface">
            <span className="material-symbols-outlined text-on-primary font-bold" style={{fontVariationSettings: "'FILL' 1"}}>bolt</span>
          </div>

          {/* Floating Status Badge above pin */}
          <div className="absolute -top-12 bg-surface/90 backdrop-blur-md px-spacing-sm py-spacing-xs rounded-full border border-primary-container/30 shadow-md flex items-center gap-spacing-xs whitespace-nowrap">
            <div className="w-2 h-2 rounded-full bg-primary-container animate-pulse"></div>
            <span className="font-label-caps text-label-caps text-on-surface">Searching...</span>
          </div>
        </div>

        {/* Bottom Sheet (Booking Confirmation & Summary) */}
        <div className="absolute bottom-0 left-0 w-full px-container-margin pb-container-margin z-20 md:max-w-md md:left-1/2 md:-translate-x-1/2">
          {/* Glassmorphism Card (Soft Neumorphic base with frosted leaf effect) */}
          <div className="bg-surface/85 backdrop-blur-xl rounded-t-[32px] rounded-b-xl border border-white/60 shadow-[-4px_-4px_12px_rgba(255,255,255,0.7),4px_4px_12px_rgba(57,103,86,0.08)] p-spacing-md flex flex-col gap-spacing-md relative overflow-hidden">

            {/* Simulated Progress Shimmer (Subtle energy accent) */}
            <div className="absolute top-0 left-0 w-full h-1 bg-surface-container-highest">
              <div className="h-full w-full shimmer-bg"></div>
              <div className="absolute top-0 left-0 h-full w-1/3 bg-primary-container rounded-r-full shadow-[0_0_10px_#16C47F] animate-[shimmer_2s_infinite]"></div>
            </div>

            {/* Header */}
            <div className="flex justify-between items-start mt-spacing-xs">
              <div>
                <h2 className="font-h3 text-h3 text-on-surface">Connecting to driver</h2>
                <p className="font-body-md text-body-md text-on-surface-variant opacity-80">Finding the closest Ecostar match...</p>
              </div>
              <div className="w-10 h-10 rounded-full bg-surface-container flex items-center justify-center text-primary border border-outline-variant/30 animate-[spin_3s_linear_infinite]">
                <span className="material-symbols-outlined">radar</span>
              </div>
            </div>

            {/* Divider */}
            <div className="w-full h-px bg-gradient-to-r from-transparent via-outline-variant/40 to-transparent my-spacing-xs"></div>

            {/* Route Summary (Bento-style layout inset) */}
            <div className="bg-surface-container-lowest/50 rounded-xl p-spacing-sm border border-white/40 shadow-inner flex flex-col gap-spacing-sm relative">
              {/* Vertical Timeline Line */}
              <div className="absolute left-[23px] top-[28px] bottom-[28px] w-0.5 bg-outline-variant/30 z-0"></div>

              {/* Pickup */}
              <div className="flex items-center gap-spacing-sm relative z-10">
                <div className="w-4 h-4 rounded-full bg-primary-container border-2 border-surface shadow-sm z-10"></div>
                <div className="flex-grow">
                  <p className="font-label-caps text-label-caps text-outline">PICKUP</p>
                  <p className="font-body-md text-body-md text-on-surface font-semibold truncate">1042 Gana St, Maitama</p>
                </div>
              </div>

              {/* Dropoff */}
              <div className="flex items-center gap-spacing-sm relative z-10">
                <div className="w-4 h-4 rounded-full border-2 border-primary bg-surface shadow-sm flex items-center justify-center z-10">
                  <div className="w-1.5 h-1.5 bg-primary rounded-full"></div>
                </div>
                <div className="flex-grow">
                  <p className="font-label-caps text-label-caps text-outline">DROPOFF</p>
                  <p className="font-body-md text-body-md text-on-surface font-semibold truncate">Central Business District</p>
                </div>
              </div>
            </div>

            {/* Fare Breakdown */}
            <div className="flex flex-col gap-spacing-xs mt-spacing-xs">
              <div className="flex justify-between items-center">
                <span className="font-body-md text-body-md text-on-surface-variant">Estimated Base Fare</span>
                <span className="font-body-md text-body-md text-on-surface">₦14,500</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="font-body-md text-body-md text-tertiary flex items-center gap-spacing-xs">
                  <span className="material-symbols-outlined text-[16px]">energy_savings_leaf</span>
                  Green Offset
                </span>
                <span className="font-body-md text-body-md text-tertiary">+₦500</span>
              </div>
              <div className="w-full h-px bg-outline-variant/20 my-spacing-xs"></div>
              <div className="flex justify-between items-end">
                <span className="font-label-caps text-label-caps text-on-surface">TOTAL FARE</span>
                <span className="font-h2 text-h2 text-primary-container tracking-tight">₦15,000</span>
              </div>
            </div>

            {/* Action Area */}
            <button
              className="mt-spacing-sm w-full py-spacing-sm rounded-lg bg-surface-container-highest/50 text-on-surface-variant font-body-md text-body-md hover:bg-error-container hover:text-on-error-container transition-colors border border-outline-variant/20 flex items-center justify-center gap-spacing-xs cursor-pointer"
              onClick={() => navigate('/select-ride')}
            >
              <span className="material-symbols-outlined" style={{fontSize: '18px'}}>close</span>
              Cancel Request
            </button>
          </div>
        </div>
      </main>

      <style>{`
        .pulse-ring-1 { box-shadow: 0 0 0 10px rgba(22, 196, 127, 0.2); }
        .pulse-ring-2 { box-shadow: 0 0 0 30px rgba(22, 196, 127, 0.1); }
        .pulse-ring-3 { box-shadow: 0 0 0 60px rgba(22, 196, 127, 0.05); }
        .shimmer-bg {
          background: linear-gradient(90deg, rgba(243,252,246,0) 0%, rgba(255,255,255,0.4) 50%, rgba(243,252,246,0) 100%);
          background-size: 200% 100%;
          background-position: center;
        }
        @keyframes shimmer {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(300%); }
        }
      `}</style>
    </div>
  );
};

export default BookingConfirmation;
