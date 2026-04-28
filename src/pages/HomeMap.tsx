import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import TopAppBar from '../components/TopAppBar';
import BottomNavBar from '../components/BottomNavBar';

const HomeMap: React.FC = () => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');

  const allDestinations = [
    { title: 'Home', subtitle: '124 Ademola Adetokunbo Cres, Wuse II', icon: 'home', iconBg: 'bg-secondary-container', iconColor: 'text-on-secondary-container' },
    { title: 'Work', subtitle: 'NNPC Towers, CBD', icon: 'work', iconBg: 'bg-tertiary-container', iconColor: 'text-on-tertiary-container' },
    { title: 'Airport', subtitle: 'Nnamdi Azikiwe International Airport', icon: 'flight', iconBg: 'bg-surface-container-high', iconColor: 'text-on-surface' },
    { title: 'Shopping Mall', subtitle: 'Jabi Lake Mall', icon: 'shopping_bag', iconBg: 'bg-surface-container-high', iconColor: 'text-on-surface' }
  ];

  const filteredDestinations = allDestinations.filter(dest =>
    dest.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    dest.subtitle.toLowerCase().includes(searchQuery.toLowerCase())
  );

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
      <div className="absolute top-20 right-spacing-container-margin z-40">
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
      <div className="absolute bottom-[110px] inset-x-0 mx-spacing-container-margin z-40 max-w-md md:mx-auto">
        <div className="bg-surface-container/80 backdrop-blur-xl rounded-xl p-spacing-md shadow-[0_8px_30px_rgb(0,0,0,0.08)] border border-white/50 relative overflow-hidden flex flex-col h-[300px]">
          {/* Subtle gradient flair */}
          <div className="absolute top-0 right-0 w-32 h-32 bg-primary-container/10 rounded-full blur-2xl -translate-y-1/2 translate-x-1/2"></div>

          <h2 className="font-h3 text-h3 text-on-surface mb-spacing-sm relative z-10">Where to?</h2>

          {/* Input Area */}
          <div className="bg-surface-container-lowest rounded-lg p-spacing-sm flex items-center gap-spacing-sm shadow-[inset_0_2px_4px_rgba(0,0,0,0.02)] mb-spacing-md relative z-10 group border border-transparent focus-within:border-outline-variant/50 transition-colors">
            <span className="material-symbols-outlined text-outline">search</span>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && searchQuery.trim()) {
                  navigate('/select-ride');
                }
              }}
              placeholder="Search destination"
              className="font-body-md text-body-md text-on-surface flex-grow bg-transparent outline-none w-full"
            />
          </div>

          {/* Recent Destinations (Scrollable) */}
          <div className="flex flex-col gap-spacing-xs relative z-10 overflow-y-auto flex-grow pb-2">
            {filteredDestinations.map((dest) => (
              <button
                key={dest.title}
                className="flex items-center gap-spacing-sm p-spacing-sm rounded-lg hover:bg-surface-container-high transition-colors w-full text-left cursor-pointer"
                onClick={() => navigate('/select-ride')}
              >
                <div className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 ${dest.iconBg} ${dest.iconColor}`}>
                  <span className="material-symbols-outlined" style={{fontVariationSettings: "'FILL' 1"}}>{dest.icon}</span>
                </div>
                <div>
                  <div className="font-body-md text-body-md font-medium text-on-surface">{dest.title}</div>
                  <div className="font-body-md text-[13px] text-on-surface-variant leading-tight mt-spacing-xs">{dest.subtitle}</div>
                </div>
              </button>
            ))}
            {filteredDestinations.length === 0 && (
              <div className="text-center text-on-surface-variant py-4 font-body-md">No destinations found</div>
            )}
          </div>
        </div>
      </div>

      <BottomNavBar />
    </div>
  );
};

export default HomeMap;
