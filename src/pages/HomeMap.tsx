import React from 'react';
import { useNavigate } from 'react-router-dom';
import TopAppBar from '../components/TopAppBar';
import BottomNavBar from '../components/BottomNavBar';

const HomeMap: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="h-screen w-full bg-surface overflow-hidden relative font-body-md text-on-surface">
      <TopAppBar showProfile />

      {/* Map Canvas (Background) */}
      <div className="absolute inset-0 z-0 h-[75%]">
        <img
          alt="City Map Background"
          className="w-full h-full object-cover opacity-80 mix-blend-luminosity"
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuArsFhJ9Ii8dnPFEB2FVwILjqXgaemV8HxEAUe2f_2OzO0lz9EcgP9aHODf1Rfge-1WElI3BeOYCOQMbcQbfXU6UCJmtTRTQKf4UiQD26U3a3qbuXWdMtkLK9j7GUkx-vC3vhsMt8FtSu3Z20hdzQ60zr-GF3OuZoO0nCg6Urx_EBvYxeUlrdXBbtNkw_eot4jm5XxuKw6CrpK-AfXTb6WVTjX5TUbGaz0Hposi18i9ivt5Kv-zDoSCSJYOn08EO71z16Z9r21-YXk"
        />
        {/* Overlay to ensure text readability and eco vibe */}
        <div className="absolute inset-0 bg-surface/40 backdrop-blur-[2px]"></div>
      </div>

      {/* Floating EV Mode Toggle */}
      <div className="absolute top-20 right-container-margin z-40">
        <button className="flex items-center gap-spacing-xs bg-surface/90 backdrop-blur-md px-spacing-sm py-spacing-xs rounded-full shadow-sm border border-outline-variant/30 text-primary transition-all hover:shadow-md cursor-pointer">
          <span className="material-symbols-outlined text-[20px]" style={{fontVariationSettings: "'FILL' 1"}}>electric_bolt</span>
          <span className="font-label-caps text-label-caps text-primary">EV Mode</span>
        </button>
      </div>

      {/* Map Markers (Nearby Cars) */}
      <div className="absolute inset-0 z-10 pointer-events-none">
        {/* Marker 1 */}
        <div className="absolute top-[35%] left-[25%] flex items-center justify-center">
          <div className="absolute w-12 h-12 bg-primary-container rounded-full opacity-30 animate-pulse"></div>
          <div className="relative w-8 h-8 bg-surface rounded-full shadow-md flex items-center justify-center text-primary z-10 border border-surface-container-highest">
            <span className="material-symbols-outlined text-[18px]" style={{fontVariationSettings: "'FILL' 1"}}>electric_car</span>
          </div>
        </div>

        {/* Marker 2 */}
        <div className="absolute top-[45%] right-[30%] flex items-center justify-center">
          <div className="absolute w-12 h-12 bg-primary-container rounded-full opacity-30 animate-pulse" style={{animationDelay: '500ms'}}></div>
          <div className="relative w-8 h-8 bg-surface rounded-full shadow-md flex items-center justify-center text-primary z-10 border border-surface-container-highest">
            <span className="material-symbols-outlined text-[18px]" style={{fontVariationSettings: "'FILL' 1"}}>electric_car</span>
          </div>
        </div>

        {/* Marker 3 (User Location - Central) */}
        <div className="absolute top-[50%] left-[50%] -translate-x-1/2 -translate-y-1/2 flex items-center justify-center">
          <div className="absolute w-16 h-16 bg-tertiary-container rounded-full opacity-20"></div>
          <div className="relative w-5 h-5 bg-tertiary rounded-full shadow-lg border-2 border-surface z-10"></div>
        </div>
      </div>

      {/* Bottom Action Card (Where to?) */}
      <div className="absolute bottom-[110px] inset-x-0 mx-container-margin z-40 max-w-md md:mx-auto">
        <div className="bg-surface-container/80 backdrop-blur-xl rounded-xl p-spacing-md shadow-[0_8px_30px_rgb(0,0,0,0.08)] border border-white/50 relative overflow-hidden">
          {/* Subtle gradient flair */}
          <div className="absolute top-0 right-0 w-32 h-32 bg-primary-container/10 rounded-full blur-2xl -translate-y-1/2 translate-x-1/2"></div>

          <h2 className="font-h3 text-h3 text-on-surface mb-spacing-sm relative z-10">Where to?</h2>

          {/* Input Area */}
          <div
            className="bg-surface-container-lowest rounded-lg p-spacing-sm flex items-center gap-spacing-sm shadow-[inset_0_2px_4px_rgba(0,0,0,0.02)] mb-spacing-md relative z-10 cursor-pointer group border border-transparent hover:border-outline-variant/30 transition-colors"
            onClick={() => navigate('/select-ride')}
          >
            <span className="material-symbols-outlined text-outline">search</span>
            <span className="font-body-md text-body-md text-on-surface-variant flex-grow">Search destination</span>
          </div>

          {/* Recent Destinations */}
          <div className="flex flex-col gap-spacing-xs relative z-10">
            <button
              className="flex items-center gap-spacing-sm p-spacing-sm rounded-lg hover:bg-surface-container-high transition-colors w-full text-left cursor-pointer"
              onClick={() => navigate('/select-ride')}
            >
              <div className="w-10 h-10 rounded-full bg-secondary-container flex items-center justify-center text-on-secondary-container flex-shrink-0">
                <span className="material-symbols-outlined" style={{fontVariationSettings: "'FILL' 1"}}>home</span>
              </div>
              <div>
                <div className="font-body-md text-body-md font-medium text-on-surface">Home</div>
                <div className="font-body-md text-[13px] text-on-surface-variant leading-tight mt-spacing-xs">124 Ademola Adetokunbo Cres, Wuse II</div>
              </div>
            </button>

            <button
              className="flex items-center gap-spacing-sm p-spacing-sm rounded-lg hover:bg-surface-container-high transition-colors w-full text-left cursor-pointer"
              onClick={() => navigate('/select-ride')}
            >
              <div className="w-10 h-10 rounded-full bg-tertiary-container flex items-center justify-center text-on-tertiary-container flex-shrink-0">
                <span className="material-symbols-outlined" style={{fontVariationSettings: "'FILL' 1"}}>work</span>
              </div>
              <div>
                <div className="font-body-md text-body-md font-medium text-on-surface">Work</div>
                <div className="font-body-md text-[13px] text-on-surface-variant leading-tight mt-spacing-xs">NNPC Towers, CBD</div>
              </div>
            </button>
          </div>
        </div>
      </div>

      <BottomNavBar />
    </div>
  );
};

export default HomeMap;
