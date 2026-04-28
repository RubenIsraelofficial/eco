import React from 'react';
import TopAppBar from '../components/TopAppBar';
import BottomNavBar from '../components/BottomNavBar';

const ProfileSettings: React.FC = () => {
  return (
    <div className="bg-background text-on-background font-body-md antialiased min-h-screen pt-16 pb-32">
      <TopAppBar />

      {/* Main Content Canvas */}
      <main className="max-w-md mx-auto px-container-margin flex flex-col gap-spacing-md">
        {/* Profile Hero Card (Premium Neumorphic) */}
        <section className="soft-neumorphic rounded-[32px] p-spacing-md flex flex-col items-center mt-4">
          <div className="relative mb-4">
            <div className="w-24 h-24 rounded-full overflow-hidden border-4 border-surface-container-lowest shadow-sm z-10 relative">
              <img
                alt="User Avatar"
                className="w-full h-full object-cover"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDE3f3NHheIjEFjJpOdiKJMGZ920KIn1UtQRDri47luQaHYqV_MUxzz9dsSgMV6FkjkpuLj3yr5ccyJXHBCcD9VxW4aVkhcyqoXv0Jf8XWshLkS41nwoWKtXDhiDM3f4uKM11LShVIqlkb1NDE0SrW-7gjEMaemqeghdOmbG2oCYYupbBBdqmjX1Nu6wlq1gtaWzNH_38JeNBxpZsRWtgb0lKzl-NyuX5nvkKqKpEURcIf8CTN_CKP7nkdBXhxVuxHt86M_2TdVMD4"
              />
            </div>
            <div className="absolute -bottom-2 -right-2 bg-primary-container text-on-primary text-[10px] font-bold px-2 py-1 rounded-full border-2 border-white shadow-sm flex items-center gap-1 z-20">
              <span className="material-symbols-outlined text-[12px]" style={{fontVariationSettings: "'FILL' 1"}}>star</span>
              4.9
            </div>
          </div>

          <h1 className="font-h2 text-h2 text-on-surface mb-1">Alex Rivera</h1>
          <p className="font-body-md text-body-md text-outline mb-6">alex.rivera@eco.star</p>

          <button className="w-full py-3 rounded-full bg-surface-container-low text-primary font-label-caps text-label-caps border border-outline-variant hover:bg-surface-container transition-colors flex items-center justify-center gap-2 cursor-pointer">
            <span className="material-symbols-outlined text-[18px]">edit</span>
            EDIT PROFILE
          </button>
        </section>

        {/* Sustainability Stats (Bento Grid) */}
        <section className="grid grid-cols-2 gap-spacing-sm">
          <div className="soft-neumorphic rounded-[24px] p-4 flex flex-col relative overflow-hidden">
            <div className="absolute top-0 right-0 w-24 h-24 bg-primary-container opacity-[0.03] rounded-bl-full -mr-4 -mt-4"></div>
            <span className="material-symbols-outlined text-primary-container mb-2 text-3xl" style={{fontVariationSettings: "'FILL' 1"}}>forest</span>
            <span className="font-h3 text-h3 text-on-surface mb-1">42</span>
            <span className="font-label-caps text-label-caps text-outline">TREES SAVED</span>
          </div>
          <div className="soft-neumorphic rounded-[24px] p-4 flex flex-col relative overflow-hidden">
            <div className="absolute top-0 right-0 w-24 h-24 bg-primary-container opacity-[0.03] rounded-bl-full -mr-4 -mt-4"></div>
            <span className="material-symbols-outlined text-primary-container mb-2 text-3xl" style={{fontVariationSettings: "'FILL' 1"}}>co2</span>
            <span className="font-h3 text-h3 text-on-surface mb-1">128<span className="text-sm font-normal text-outline">kg</span></span>
            <span className="font-label-caps text-label-caps text-outline">REDUCED</span>
          </div>
        </section>

        {/* Settings List (Glass Cards) */}
        <section className="flex flex-col gap-3 mt-2">
          <h2 className="font-label-caps text-label-caps text-outline px-2 mb-1">ACCOUNT</h2>

          <div className="glass-card rounded-[20px] p-4 flex items-center justify-between cursor-pointer active:scale-[0.98] transition-transform">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-full bg-surface-container flex items-center justify-center text-primary">
                <span className="material-symbols-outlined">credit_card</span>
              </div>
              <div>
                <p className="font-body-md text-body-md text-on-surface font-semibold">Payment Methods</p>
                <p className="font-body-md text-body-md text-outline text-sm">Apple Pay, Visa ending in 4242</p>
              </div>
            </div>
            <span className="material-symbols-outlined text-outline">chevron_right</span>
          </div>

          <div className="glass-card rounded-[20px] p-4 flex items-center justify-between cursor-pointer active:scale-[0.98] transition-transform">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-full bg-surface-container flex items-center justify-center text-primary">
                <span className="material-symbols-outlined">tune</span>
              </div>
              <div>
                <p className="font-body-md text-body-md text-on-surface font-semibold">Ride Preferences</p>
                <p className="font-body-md text-body-md text-outline text-sm">Quiet ride, cool temp</p>
              </div>
            </div>
            <span className="material-symbols-outlined text-outline">chevron_right</span>
          </div>

          <div className="glass-card rounded-[20px] p-4 flex items-center justify-between cursor-pointer active:scale-[0.98] transition-transform">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-full bg-surface-container flex items-center justify-center text-primary">
                <span className="material-symbols-outlined">location_on</span>
              </div>
              <div>
                <p className="font-body-md text-body-md text-on-surface font-semibold">Saved Places</p>
                <p className="font-body-md text-body-md text-outline text-sm">Home, Work</p>
              </div>
            </div>
            <span className="material-symbols-outlined text-outline">chevron_right</span>
          </div>
        </section>

        {/* Danger Zone */}
        <section className="mt-6 mb-8 flex justify-center">
          <button className="font-label-caps text-label-caps text-error opacity-80 hover:opacity-100 py-2 px-4 cursor-pointer">LOG OUT</button>
        </section>
      </main>

      <BottomNavBar />

      <style>{`
        .glass-card {
          background: rgba(255, 255, 255, 0.4);
          backdrop-filter: blur(20px);
          -webkit-backdrop-filter: blur(20px);
          border: 1px solid rgba(255, 255, 255, 0.6);
        }
        .soft-neumorphic {
          background: linear-gradient(135deg, rgba(255,255,255,0.8), rgba(22,196,127,0.05));
          box-shadow: -4px -4px 12px rgba(255,255,255,0.9), 4px 4px 12px rgba(57,103,86,0.08);
          border: 1px solid rgba(255,255,255,0.4);
        }
      `}</style>
    </div>
  );
};

export default ProfileSettings;
