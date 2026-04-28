import React from 'react';
import TopAppBar from '../components/TopAppBar';
import BottomNavBar from '../components/BottomNavBar';

const RideHistory: React.FC = () => {
  return (
    <div className="bg-background text-on-background font-body-md min-h-screen flex flex-col">
      <TopAppBar showProfile />

      {/* Main Content Canvas */}
      <main className="flex-grow pt-[88px] pb-[120px] px-container-margin max-w-2xl mx-auto w-full">
        <div className="mb-spacing-lg">
          <h1 className="font-h2 text-h2 text-on-surface mb-spacing-xs">Ride History</h1>
          <p className="font-body-md text-body-md text-on-surface-variant">Review your past journeys and environmental impact.</p>
        </div>

        <div className="space-y-md">
          {/* Ride Card 1 */}
          <article className="glass-card rounded-xl p-spacing-md flex flex-col sm:flex-row gap-spacing-md relative overflow-hidden transition-transform duration-150 hover:scale-[1.01]">
            {/* decorative side pulse */}
            <div className="absolute left-0 top-0 bottom-0 w-1 bg-primary-container opacity-50"></div>

            <div className="flex-grow flex flex-col gap-spacing-sm">
              <div className="flex items-center justify-between sm:justify-start gap-spacing-sm mb-spacing-xs">
                <span className="font-label-caps text-label-caps text-on-surface-variant uppercase tracking-wide">Today, 2:30 PM</span>
                <div className="bg-surface-container-high text-on-surface px-2 py-1 rounded-full flex items-center gap-1">
                  <span className="material-symbols-outlined text-[14px]">electric_car</span>
                  <span className="font-label-caps text-[10px] uppercase font-bold">Eco Plus</span>
                </div>
              </div>

              <div className="flex flex-col gap-2 relative pl-6">
                {/* timeline line */}
                <div className="absolute left-[9px] top-2 bottom-2 w-[2px] bg-outline-variant/30 rounded-full"></div>

                <div className="relative flex items-center gap-spacing-sm">
                  <div className="absolute -left-6 w-5 h-5 bg-surface border-2 border-primary-container rounded-full flex items-center justify-center z-10 shadow-[0_0_8px_rgba(22,196,127,0.4)]"></div>
                  <span className="font-body-md text-body-md text-on-surface truncate">101 Garki, Abuja</span>
                </div>

                <div className="relative flex items-center gap-spacing-sm">
                  <div className="absolute -left-6 w-5 h-5 bg-surface border-2 border-outline-variant rounded-full flex items-center justify-center z-10"></div>
                  <span className="font-body-md text-body-md text-on-surface-variant truncate">Wuse II, Abuja</span>
                </div>
              </div>
            </div>

            {/* Right / Impact Column */}
            <div className="flex flex-row sm:flex-col items-center sm:items-end justify-between sm:justify-center pt-spacing-sm sm:pt-0 border-t sm:border-t-0 sm:border-l border-outline-variant/20 sm:pl-spacing-md gap-2">
              <div className="flex flex-col items-start sm:items-end">
                <div className="flex items-center gap-1 text-primary-container font-h3 text-h3 drop-shadow-[0_0_8px_rgba(22,196,127,0.3)]">
                  <span className="material-symbols-outlined" style={{fontVariationSettings: "'FILL' 1"}}>energy_savings_leaf</span>
                  <span>1.2kg</span>
                </div>
                <span className="font-label-caps text-label-caps text-on-surface-variant">CO2 Saved</span>
              </div>

              <div className="flex flex-col items-end">
                <span className="font-h3 text-h3 text-on-surface">₦14,500</span>
                <span className="font-label-caps text-label-caps text-on-surface-variant">2.4 mi</span>
              </div>
            </div>
          </article>

          {/* Ride Card 2 */}
          <article className="glass-card rounded-xl p-spacing-md flex flex-col sm:flex-row gap-spacing-md relative overflow-hidden transition-transform duration-150 hover:scale-[1.01]">
            <div className="absolute left-0 top-0 bottom-0 w-1 bg-outline-variant opacity-30"></div>

            <div className="flex-grow flex flex-col gap-spacing-sm">
              <div className="flex items-center justify-between sm:justify-start gap-spacing-sm mb-spacing-xs">
                <span className="font-label-caps text-label-caps text-on-surface-variant uppercase tracking-wide">Yesterday, 9:15 AM</span>
                <div className="bg-surface-container-high text-on-surface px-2 py-1 rounded-full flex items-center gap-1">
                  <span className="material-symbols-outlined text-[14px]">electric_car</span>
                  <span className="font-label-caps text-[10px] uppercase font-bold">Eco Standard</span>
                </div>
              </div>

              <div className="flex flex-col gap-2 relative pl-6">
                <div className="absolute left-[9px] top-2 bottom-2 w-[2px] bg-outline-variant/30 rounded-full"></div>

                <div className="relative flex items-center gap-spacing-sm">
                  <div className="absolute -left-6 w-5 h-5 bg-surface border-2 border-primary-container rounded-full flex items-center justify-center z-10 shadow-[0_0_8px_rgba(22,196,127,0.4)]"></div>
                  <span className="font-body-md text-body-md text-on-surface truncate">Central Business District</span>
                </div>

                <div className="relative flex items-center gap-spacing-sm">
                  <div className="absolute -left-6 w-5 h-5 bg-surface border-2 border-outline-variant rounded-full flex items-center justify-center z-10"></div>
                  <span className="font-body-md text-body-md text-on-surface-variant truncate">Maitama District</span>
                </div>
              </div>
            </div>

            {/* Right / Impact Column */}
            <div className="flex flex-row sm:flex-col items-center sm:items-end justify-between sm:justify-center pt-spacing-sm sm:pt-0 border-t sm:border-t-0 sm:border-l border-outline-variant/20 sm:pl-spacing-md gap-2">
              <div className="flex flex-col items-start sm:items-end">
                <div className="flex items-center gap-1 text-primary-container font-h3 text-h3 drop-shadow-[0_0_8px_rgba(22,196,127,0.3)]">
                  <span className="material-symbols-outlined" style={{fontVariationSettings: "'FILL' 1"}}>energy_savings_leaf</span>
                  <span>3.8kg</span>
                </div>
                <span className="font-label-caps text-label-caps text-on-surface-variant">CO2 Saved</span>
              </div>

              <div className="flex flex-col items-end">
                <span className="font-h3 text-h3 text-on-surface">₦28,000</span>
                <span className="font-label-caps text-label-caps text-on-surface-variant">5.1 mi</span>
              </div>
            </div>
          </article>
        </div>
      </main>

      <BottomNavBar />

      <style>{`
        .glass-card {
          background: linear-gradient(135deg, rgba(255,255,255,0.8) 0%, rgba(243,252,246,0.6) 100%);
          backdrop-filter: blur(20px);
          box-shadow: -4px -4px 12px rgba(255,255,255,0.9), 4px 4px 12px rgba(57,103,86,0.08);
          border: 1px solid rgba(255,255,255,0.5);
        }
      `}</style>
    </div>
  );
};

export default RideHistory;
