import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const TripInProgress: React.FC = () => {
  const navigate = useNavigate();

  // Simulate trip finishing to auto-navigate to payment
  useEffect(() => {
    const timer = setTimeout(() => {
      navigate('/payment');
    }, 5000);
    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <div className="bg-surface-container font-body-md text-on-surface antialiased overflow-hidden">
      {/* Map Canvas Background */}
      <div className="relative h-screen w-full overflow-hidden flex flex-col justify-between">

        {/* Base Map Image */}
        <img
          className="absolute inset-0 w-full h-full object-cover object-center z-0"
          alt="Map interface showing active route"
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuDQgSKYxX4wcpHzRY6gou1sJhGP1A9GsmXq0Y0X8ZUoD_1gM7bvjq2dx_bXumNq209kZCl0e74wWN_EOJ7l3yEoFplhGwx6EIYImsRs3Xyf3DLb7fB6rIdoqGTi3dI4PeTlw1u4rtDIa6ATQgbKfHQWAlufNcNvyDHE60UJeF3abYMt9FTq2VcMNIotsrGWXeCCzDY1EU56m2lO3uHx4D0dOqTn6Sr8sQpPDkImMcp2mlf1fd8gM6arTM9DIf_8_GrczCG9AAJ6m4U"
        />

        {/* Bottom Gradient for Legibility */}
        <div className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-surface-container-lowest via-surface-container-lowest/60 to-transparent z-10 pointer-events-none"></div>

        {/* Top Safe Area Overlay */}
        <div className="relative z-20 pt-spacing-lg px-container-margin flex justify-between items-start pointer-events-auto max-w-md mx-auto w-full">
          {/* Safety Badge */}
          <button className="bg-surface/80 backdrop-blur-md border border-surface-container-highest rounded-full px-spacing-sm py-spacing-base flex items-center gap-spacing-xs shadow-sm hover:bg-surface transition-colors">
            <span className="material-symbols-outlined text-secondary" style={{fontVariationSettings: "'FILL' 1", fontSize: '18px'}}>security</span>
            <span className="font-label-caps text-label-caps text-secondary uppercase">Ecostar Secure</span>
          </button>

          {/* SOS Button */}
          <button className="bg-error-container/90 backdrop-blur-md text-on-error-container rounded-full w-12 h-12 flex items-center justify-center shadow-sm border border-error-container hover:bg-error-container transition-colors">
            <span className="material-symbols-outlined" style={{fontVariationSettings: "'FILL' 1"}}>emergency</span>
          </button>
        </div>

        {/* Central Map Elements (Simulated active route) */}
        <div className="absolute top-1/3 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-20 pointer-events-none">
          {/* Floating ETA Countdown */}
          <div className="relative flex flex-col items-center mb-spacing-xl">
            {/* Glowing Aura */}
            <div className="absolute inset-0 bg-primary-container rounded-full blur-xl opacity-60 transform scale-150"></div>
            {/* Pill Base */}
            <div className="relative bg-surface text-on-surface px-spacing-md py-spacing-base rounded-full border border-primary-container/20 shadow-lg flex items-baseline gap-spacing-base backdrop-blur-md">
              <span className="font-h2 text-h2 text-primary-container">7</span>
              <span className="font-label-caps text-label-caps text-on-surface-variant uppercase tracking-wider">Min Away</span>
            </div>
          </div>

          {/* Custom Vehicle Marker */}
          <div className="relative flex justify-center items-center">
            {/* Ripple Effect Static Representation */}
            <div className="absolute w-24 h-24 bg-primary-container/20 rounded-full border border-primary-container/30"></div>
            {/* Leaf/Car Pin */}
            <div className="relative bg-surface p-spacing-base rounded-full shadow-md border-2 border-primary-container flex items-center justify-center z-10">
              <span className="material-symbols-outlined text-primary-container" style={{fontVariationSettings: "'FILL' 1"}}>electric_car</span>
            </div>
          </div>
        </div>

        {/* Bottom Floating Details Card (Glassmorphism) */}
        <div className="relative z-30 m-container-margin mb-spacing-lg bg-surface/85 backdrop-blur-xl rounded-xl shadow-[0_-8px_30px_rgb(22,196,127,0.1)] border border-surface-container-highest p-spacing-md flex flex-col gap-spacing-sm pointer-events-auto md:max-w-md md:mx-auto">
          {/* Trip Status Header */}
          <div className="flex justify-between items-center">
            <div className="flex flex-col">
              <span className="font-h3 text-h3 text-on-surface">En route</span>
              <span className="font-body-md text-body-md text-on-surface-variant">Drop-off at 1424 Tech Blvd</span>
            </div>
            <div className="bg-secondary-fixed text-on-secondary-fixed px-spacing-sm py-spacing-xs rounded font-label-caps text-label-caps flex items-center gap-spacing-xs">
              <span className="material-symbols-outlined" style={{fontSize: '14px', fontVariationSettings: "'FILL' 1"}}>energy_savings_leaf</span>
              <span>Zero Emission</span>
            </div>
          </div>

          {/* Electric Pulse Progress Bar */}
          <div className="py-spacing-base">
            <div className="h-1.5 w-full bg-surface-container-high rounded-full overflow-hidden relative">
              {/* Progress Fill */}
              <div className="absolute top-0 left-0 h-full bg-gradient-to-r from-secondary to-primary-container w-[70%] rounded-full shadow-[0_0_8px_#16c47f]"></div>
            </div>
          </div>

          <hr className="border-surface-container-highest my-spacing-xs" />

          {/* Driver & Vehicle Profile */}
          <div className="flex items-center gap-spacing-sm">
            {/* Avatar */}
            <div className="relative w-14 h-14 rounded-full overflow-hidden border-2 border-surface flex-shrink-0 shadow-sm">
              <img
                className="w-full h-full object-cover"
                alt="Driver profile"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuApdiLExPrr-NA_dMy4ERgINfBG6QiFD719rp7qlfDAC3BbCHFw9WvwI7QTvSGl89GnQzNKr5qO42uPQvdvUQ2fSw864BF4d-tJzPoOVvUoCrkPpHF7P31yKCv4RUba8CVg7zN5nTE86qFhTy831QIono3Oisjd6rLBqhytL5-cTlOTR6QavhkcdLHCbnztsNmnpk33Nvo5EVJuGOV179VInpYFUK6jAt6_ww4Ihz_4uB5cexRNvp8oAt_4tQD3BZBzN4NIe8jHxC4"
              />
              <div className="absolute bottom-0 right-0 bg-surface rounded-full p-0.5 flex items-center justify-center border border-surface-container-highest">
                <span className="material-symbols-outlined text-primary-container" style={{fontSize: '12px', fontVariationSettings: "'FILL' 1"}}>verified</span>
              </div>
            </div>

            {/* Info */}
            <div className="flex-1 flex flex-col">
              <div className="flex items-center gap-spacing-xs">
                <span className="font-h3 text-h3 text-on-surface text-[20px]">Elena R.</span>
                <div className="flex items-center gap-0.5 bg-surface-container text-on-surface-variant px-1.5 py-0.5 rounded font-label-caps text-label-caps text-[10px]">
                  <span className="material-symbols-outlined text-primary-container" style={{fontSize: '12px', fontVariationSettings: "'FILL' 1"}}>star</span>
                  <span>4.9</span>
                </div>
              </div>
              <span className="font-body-md text-body-md text-on-surface-variant text-[14px]">Tesla Model 3 • Pearl White</span>
            </div>

            {/* License Plate Badge */}
            <div className="bg-surface-container-high border border-surface-variant text-on-surface font-label-caps text-label-caps px-spacing-sm py-spacing-base rounded flex items-center justify-center tracking-widest uppercase">
              XYZ-987
            </div>
          </div>

          {/* Quick Actions */}
          <div className="flex gap-spacing-sm mt-spacing-xs">
            <button className="flex-1 bg-surface-container text-on-surface font-body-md text-body-md font-semibold py-spacing-sm rounded-lg flex items-center justify-center gap-spacing-xs hover:bg-surface-container-highest transition-colors">
              <span className="material-symbols-outlined" style={{fontSize: '20px'}}>chat_bubble</span>
              Message
            </button>
            <button className="flex-1 bg-surface-container text-on-surface font-body-md text-body-md font-semibold py-spacing-sm rounded-lg flex items-center justify-center gap-spacing-xs hover:bg-surface-container-highest transition-colors">
              <span className="material-symbols-outlined" style={{fontSize: '20px'}}>share</span>
              Share Trip
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TripInProgress;
