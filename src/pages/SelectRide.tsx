import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import TopAppBar from '../components/TopAppBar';
import BottomNavBar from '../components/BottomNavBar';

const SelectRide: React.FC = () => {
  const navigate = useNavigate();
  const [selectedRide, setSelectedRide] = useState('comfort');

  return (
    <div className="bg-background text-on-background font-body-md antialiased overflow-hidden h-screen w-full relative flex flex-col">
      {/* Map Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          alt="Map background"
          className="w-full h-full object-cover opacity-80 mix-blend-luminosity"
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuAfv9xxEISvNi-kdDH4JrRIWg_5MNnce5bcGSrWodXzyAlCT96HmjpHFTeaK7O0Ty-g-lWMVM6IRyHDS8qIHZJYJAWbRj1EvTKrNBn6UvN2tXjff3ktCSzD4GEvprSAwqeeUw2t0PRMBVO9gj1U8FHPTojVZ0IkiEIv4PTSJ0QBkVcv82umgTtMGXiq6q-qHuANejEwpBdcsFolAHIUv0UDbAkYFRhDzoMrJScq7PYvstZAzkGtVzT8m9wijoyip36fDP5jv3nG6TQ"
        />
        {/* Overlay to ensure readability and green-tech feel */}
        <div className="absolute inset-0 bg-surface/30 backdrop-blur-[2px]"></div>
      </div>

      <TopAppBar showProfile />

      {/* Main Content Area / Ride Selection Bottom Sheet */}
      <main className="relative z-10 flex-1 flex flex-col justify-end pb-[110px] pointer-events-none">
        {/* Container for interactivity */}
        <div className="pointer-events-auto w-full max-w-2xl mx-auto">

          {/* Map Markers Simulation */}
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 flex flex-col items-center">
            <div className="bg-primary-container text-on-primary font-label-caps text-label-caps px-spacing-sm py-spacing-xs rounded-full shadow-lg mb-2 whitespace-nowrap">
              2 min away
            </div>
            <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-[0_0_20px_rgba(22,196,127,0.4)] border-2 border-primary-container relative">
              <span className="material-symbols-outlined text-primary-container text-[28px]" style={{fontVariationSettings: "'FILL' 1"}}>electric_car</span>
              <div className="absolute -inset-2 bg-primary-container/20 rounded-full animate-ping z-[-1]"></div>
            </div>
          </div>

          {/* Glassmorphic Bottom Sheet */}
          <div className="bg-surface-container-lowest/85 backdrop-blur-2xl border border-white/60 rounded-t-[32px] shadow-[0_-10px_40px_rgba(0,0,0,0.08)] px-container-margin pt-spacing-md pb-spacing-lg mx-2 md:mx-auto relative overflow-hidden">
            {/* Subtle Top Highlight */}
            <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-white to-transparent opacity-80"></div>

            {/* Drag Handle */}
            <div className="w-12 h-[4px] bg-outline-variant/40 rounded-full mx-auto mb-spacing-md"></div>

            <h2 className="font-h3 text-h3 text-on-surface mb-spacing-md">Select a ride</h2>

            {/* Ride Options List */}
            <div className="flex flex-col gap-spacing-sm">
              {/* EV Lite */}
              <button
                className={`w-full flex items-center justify-between p-spacing-sm rounded-xl border transition-all shadow-sm ${
                  selectedRide === 'lite'
                    ? 'bg-primary-container/10 border-2 border-primary-container shadow-[0_4px_20px_rgba(22,196,127,0.15)] transform scale-[1.02]'
                    : 'bg-surface border-outline-variant/20 hover:border-outline-variant/50 opacity-80'
                }`}
                onClick={() => setSelectedRide('lite')}
              >
                <div className="flex items-center gap-spacing-sm relative z-10">
                  <div className="w-14 h-14 bg-surface-container rounded-lg flex items-center justify-center shadow-sm">
                    <span className="material-symbols-outlined text-on-surface-variant text-[32px]">electric_car</span>
                  </div>
                  <div className="text-left">
                    <div className="font-body-md text-body-md text-on-surface font-semibold flex items-center gap-spacing-xs">
                      EV Lite <span className="material-symbols-outlined text-[16px] text-tertiary-container" style={{fontVariationSettings: "'FILL' 1"}}>bolt</span>
                    </div>
                    <div className="font-label-caps text-label-caps text-on-surface-variant mt-spacing-xs">4 mins • 1-3 <span className="material-symbols-outlined text-[14px] align-middle">person</span></div>
                  </div>
                </div>
                <div className="text-right relative z-10">
                  <div className="font-h3 text-[20px] text-on-surface font-semibold">₦12,500</div>
                </div>
              </button>

              {/* EV Comfort */}
              <button
                className={`w-full flex items-center justify-between p-spacing-sm rounded-xl border transition-all relative overflow-hidden ${
                  selectedRide === 'comfort'
                    ? 'bg-primary-container/10 border-2 border-primary-container shadow-[0_4px_20px_rgba(22,196,127,0.15)] transform scale-[1.02]'
                    : 'bg-surface border border-outline-variant/20 hover:border-outline-variant/50 shadow-sm opacity-80'
                }`}
                onClick={() => setSelectedRide('comfort')}
              >
                {selectedRide === 'comfort' && <div className="absolute inset-0 bg-gradient-to-r from-primary-container/5 to-transparent pointer-events-none"></div>}
                <div className="flex items-center gap-spacing-sm relative z-10">
                  <div className="w-14 h-14 bg-surface-container-lowest rounded-lg flex items-center justify-center shadow-sm">
                    <span className="material-symbols-outlined text-primary-container text-[32px]" style={{fontVariationSettings: "'FILL' 1"}}>directions_car</span>
                  </div>
                  <div className="text-left">
                    <div className="font-body-md text-body-md text-on-surface font-bold flex items-center gap-spacing-xs">
                      EV Comfort
                      <span className="bg-[#A8F0C6] text-[#0B3D2E] font-label-caps text-[10px] px-2 py-[2px] rounded-full ml-1">ECO</span>
                    </div>
                    <div className="font-label-caps text-label-caps text-on-surface-variant mt-spacing-xs text-primary-container font-semibold">2 mins • 1-4 <span className="material-symbols-outlined text-[14px] align-middle">person</span></div>
                  </div>
                </div>
                <div className="text-right relative z-10">
                  <div className="font-h3 text-[20px] text-on-surface font-bold">₦16,800</div>
                </div>
              </button>

              {/* EV Premium */}
              <button
                className={`w-full flex items-center justify-between p-spacing-sm rounded-xl border transition-all shadow-sm ${
                  selectedRide === 'premium'
                    ? 'bg-primary-container/10 border-2 border-primary-container shadow-[0_4px_20px_rgba(22,196,127,0.15)] transform scale-[1.02]'
                    : 'bg-surface border-outline-variant/20 hover:border-outline-variant/50 opacity-80'
                }`}
                onClick={() => setSelectedRide('premium')}
              >
                <div className="flex items-center gap-spacing-sm relative z-10">
                  <div className="w-14 h-14 bg-surface-container rounded-lg flex items-center justify-center">
                    <span className="material-symbols-outlined text-on-surface-variant text-[32px]">airport_shuttle</span>
                  </div>
                  <div className="text-left">
                    <div className="font-body-md text-body-md text-on-surface font-semibold flex items-center gap-spacing-xs">
                      EV Premium <span className="material-symbols-outlined text-[16px] text-tertiary-container" style={{fontVariationSettings: "'FILL' 1"}}>bolt</span>
                    </div>
                    <div className="font-label-caps text-label-caps text-on-surface-variant mt-spacing-xs">6 mins • 1-6 <span className="material-symbols-outlined text-[14px] align-middle">person</span></div>
                  </div>
                </div>
                <div className="text-right relative z-10">
                  <div className="font-h3 text-[20px] text-on-surface font-semibold">₦24,000</div>
                </div>
              </button>
            </div>

            {/* Payment & Action */}
            <div className="mt-spacing-md flex items-center justify-between px-spacing-xs mb-spacing-sm">
              <div className="flex items-center gap-2 text-on-surface-variant font-body-md text-[14px]">
                <span className="material-symbols-outlined text-[20px]">credit_card</span>
                •••• 4242
              </div>
              <button className="text-primary-container font-semibold text-[14px] cursor-pointer">Change</button>
            </div>

            <button
              className="w-full bg-primary-container text-on-primary font-h3 text-[18px] py-4 rounded-xl shadow-[0_4px_16px_rgba(22,196,127,0.4)] hover:bg-primary-container/90 transition-colors flex items-center justify-center gap-2 relative overflow-hidden group cursor-pointer"
              onClick={() => navigate('/booking-confirmation')}
            >
              <div className="absolute inset-0 bg-white/20 w-full translate-x-[-100%] group-hover:animate-[shimmer_1.5s_infinite] skew-x-[-20deg]"></div>
              Choose {selectedRide === 'lite' ? 'EV Lite' : selectedRide === 'comfort' ? 'EV Comfort' : 'EV Premium'}
            </button>
          </div>
        </div>
      </main>

      <BottomNavBar />

      <style>{`
        @keyframes shimmer {
          100% { transform: translateX(200%); }
        }
      `}</style>
    </div>
  );
};

export default SelectRide;
