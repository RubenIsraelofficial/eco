import React from 'react';
import TopAppBar from '../components/TopAppBar';
import BottomNavBar from '../components/BottomNavBar';

const Impact: React.FC = () => {
  return (
    <div className="bg-background text-on-background font-body-md min-h-screen flex flex-col">
      <TopAppBar showProfile />

      {/* Main Content Canvas */}
      <main className="flex-grow pt-[88px] pb-[120px] px-spacing-container-margin max-w-2xl mx-auto w-full">
        <div className="mb-spacing-lg">
          <h1 className="font-h2 text-h2 text-on-surface mb-spacing-xs">Your Impact</h1>
          <p className="font-body-md text-body-md text-on-surface-variant">See how your rides are helping the planet.</p>
        </div>

        {/* Sustainability Stats (Bento Grid) */}
        <section className="grid grid-cols-2 gap-spacing-sm mb-spacing-lg">
          <div className="soft-neumorphic rounded-[24px] p-4 flex flex-col relative overflow-hidden bg-surface">
            <div className="absolute top-0 right-0 w-24 h-24 bg-primary-container opacity-[0.03] rounded-bl-full -mr-4 -mt-4"></div>
            <span className="material-symbols-outlined text-primary-container mb-2 text-3xl" style={{fontVariationSettings: "'FILL' 1"}}>forest</span>
            <span className="font-h3 text-h3 text-on-surface mb-1">42</span>
            <span className="font-label-caps text-label-caps text-outline">TREES SAVED</span>
          </div>
          <div className="soft-neumorphic rounded-[24px] p-4 flex flex-col relative overflow-hidden bg-surface">
            <div className="absolute top-0 right-0 w-24 h-24 bg-primary-container opacity-[0.03] rounded-bl-full -mr-4 -mt-4"></div>
            <span className="material-symbols-outlined text-primary-container mb-2 text-3xl" style={{fontVariationSettings: "'FILL' 1"}}>co2</span>
            <span className="font-h3 text-h3 text-on-surface mb-1">128<span className="text-sm font-normal text-outline">kg</span></span>
            <span className="font-label-caps text-label-caps text-outline">REDUCED</span>
          </div>
        </section>

        <section className="bg-surface rounded-xl p-spacing-md border border-outline-variant/30 shadow-sm">
           <div className="flex items-center gap-spacing-sm mb-spacing-md">
             <div className="w-12 h-12 rounded-full bg-secondary-container flex items-center justify-center text-on-secondary-container">
               <span className="material-symbols-outlined text-[24px]" style={{fontVariationSettings: "'FILL' 1"}}>workspace_premium</span>
             </div>
             <div>
               <h3 className="font-h3 text-[18px] text-on-surface font-semibold">Eco Champion</h3>
               <p className="font-body-md text-[14px] text-on-surface-variant">Top 10% in your city</p>
             </div>
           </div>

           <p className="font-body-md text-body-md text-on-surface-variant mb-spacing-md">
             Keep taking EV rides to reach the next tier and unlock exclusive Ecostar rewards!
           </p>

           <div className="w-full bg-surface-variant rounded-full h-2 mb-2">
             <div className="bg-primary-container h-2 rounded-full w-[80%]"></div>
           </div>
           <div className="flex justify-between text-on-surface-variant font-label-caps text-label-caps">
             <span>Gold Tier</span>
             <span>Platinum Tier</span>
           </div>
        </section>

      </main>

      <BottomNavBar />
    </div>
  );
};

export default Impact;
