import React from 'react';
import { useNavigate } from 'react-router-dom';

const Onboarding: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="bg-background text-on-background h-screen w-full relative overflow-hidden antialiased flex flex-col justify-end">
      {/* Premium Image Background */}
      <div
        className="absolute inset-0 z-0 bg-cover bg-center opacity-80 mix-blend-multiply"
        style={{backgroundImage: "url('https://images.unsplash.com/photo-1593941707882-a5bba14938c7?q=80&w=2072&auto=format&fit=crop')"}}
      ></div>

      {/* Fade to UI Background Gradient */}
      <div className="absolute inset-0 z-0 bg-gradient-to-b from-transparent via-background/60 to-background"></div>

      {/* Abstract Flowing Energy Waves (CSS Gradients) */}
      <div className="absolute inset-0 z-0 opacity-40 bg-[radial-gradient(ellipse_at_bottom_right,_var(--tw-gradient-stops))] from-primary-fixed/40 via-transparent to-transparent mix-blend-multiply"></div>
      <div className="absolute inset-0 z-0 opacity-30 bg-[radial-gradient(circle_at_bottom_left,_var(--tw-gradient-stops))] from-secondary-container via-transparent to-transparent mix-blend-multiply"></div>

      {/* Main Content Canvas */}
      <main className="relative z-10 w-full px-container-margin pb-container-margin md:px-0 md:max-w-md md:mx-auto mb-8">
        {/* Glassmorphic Content Card */}
        <div className="bg-surface/70 backdrop-blur-xl border border-surface-variant/50 rounded-xl p-spacing-md shadow-xl flex flex-col items-center text-center">

          {/* Branding Accent */}
          <div className="w-12 h-12 mb-spacing-base rounded-full bg-primary-container/20 flex items-center justify-center">
            <span className="material-symbols-outlined text-primary-container" style={{fontSize: '24px'}}>electric_car</span>
          </div>

          {/* Typography Canvas */}
          <h1 className="font-h1 text-h1 text-on-surface mb-spacing-xs tracking-tight">Ride Clean. Ride Smart.</h1>
          <p className="font-body-lg text-body-lg text-on-surface-variant mb-spacing-lg px-spacing-base">Book eco-friendly rides powered by electricity</p>

          {/* Energy Glow Button */}
          <button
            className="w-full bg-primary-container text-on-primary-container font-label-caps text-label-caps py-spacing-sm px-spacing-md rounded-full shadow-lg shadow-primary-container/40 hover:bg-primary-fixed transition-colors duration-300 active:scale-95 flex items-center justify-center gap-spacing-base group cursor-pointer"
            onClick={() => navigate('/home-map')}
          >
            <span>Get Started</span>
            <span className="material-symbols-outlined group-hover:translate-x-1 transition-transform" style={{fontSize: '16px'}}>arrow_forward</span>
          </button>
        </div>
      </main>
    </div>
  );
};

export default Onboarding;
