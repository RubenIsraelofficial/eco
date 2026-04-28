import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import TopAppBar from '../components/TopAppBar';

const Payment: React.FC = () => {
  const navigate = useNavigate();
  const [selectedMethod, setSelectedMethod] = useState('ecowallet');
  const [selectedTip, setSelectedTip] = useState('2000');

  return (
    <div className="bg-surface text-on-surface antialiased min-h-screen flex flex-col items-center pt-16 pb-32">
      <TopAppBar showBack showHelp />

      <main className="w-full max-w-md px-container-margin mt-8 flex flex-col gap-6">
        {/* Total Amount */}
        <div className="text-center mb-4">
          <h2 className="font-body-md text-body-md text-on-surface-variant mb-2">Total Amount</h2>
          <h1 className="font-h1 text-h1 text-on-surface">₦24,500</h1>
          <p className="font-label-caps text-label-caps text-primary mt-2">Eco-Ride Completed</p>
        </div>

        {/* Payment Methods Grid */}
        <div className="grid grid-cols-1 gap-4">
          {/* EcoWallet */}
          <button
            className={`glass-panel rounded-xl p-4 flex items-center justify-between neumorphic-soft transition-transform active:scale-95 border-2 ${selectedMethod === 'ecowallet' ? 'border-primary-container bg-surface-container-low' : 'border-transparent hover:border-white/50'}`}
            onClick={() => setSelectedMethod('ecowallet')}
          >
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-on-surface shadow-sm">
                <span className="material-symbols-outlined" style={{fontVariationSettings: "'FILL' 1"}}>account_balance_wallet</span>
              </div>
              <div className="text-left">
                <p className="font-body-lg text-body-lg text-on-surface font-semibold">EcoWallet</p>
                <p className="font-body-md text-body-md text-on-surface-variant text-sm">Balance: ₦120,000</p>
              </div>
            </div>
            <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${selectedMethod === 'ecowallet' ? 'border-primary-container bg-primary-container text-on-primary' : 'border-outline-variant'}`}>
              {selectedMethod === 'ecowallet' && <span className="material-symbols-outlined text-[16px]" style={{fontVariationSettings: "'FILL' 1"}}>check</span>}
            </div>
          </button>

          {/* Credit Card */}
          <button
            className={`glass-panel rounded-xl p-4 flex items-center justify-between neumorphic-soft transition-transform active:scale-95 border ${selectedMethod === 'card' ? 'border-2 border-primary-container bg-surface-container-low' : 'border-transparent hover:border-white/50'}`}
            onClick={() => setSelectedMethod('card')}
          >
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-full bg-surface-container-high flex items-center justify-center text-on-surface-variant shadow-sm">
                <span className="material-symbols-outlined">credit_card</span>
              </div>
              <div className="text-left">
                <p className="font-body-lg text-body-lg text-on-surface font-semibold">•••• 4242</p>
                <p className="font-body-md text-body-md text-on-surface-variant text-sm">Expires 12/25</p>
              </div>
            </div>
            <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${selectedMethod === 'card' ? 'border-primary-container bg-primary-container text-on-primary' : 'border-outline-variant'}`}>
               {selectedMethod === 'card' && <span className="material-symbols-outlined text-[16px]" style={{fontVariationSettings: "'FILL' 1"}}>check</span>}
            </div>
          </button>

          {/* Cash */}
          <button
            className={`glass-panel rounded-xl p-4 flex items-center justify-between neumorphic-soft transition-transform active:scale-95 border ${selectedMethod === 'cash' ? 'border-2 border-primary-container bg-surface-container-low' : 'border-transparent hover:border-white/50'}`}
            onClick={() => setSelectedMethod('cash')}
          >
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-full bg-surface-container-high flex items-center justify-center text-on-surface-variant shadow-sm">
                <span className="material-symbols-outlined">payments</span>
              </div>
              <div className="text-left">
                <p className="font-body-lg text-body-lg text-on-surface font-semibold">Cash</p>
                <p className="font-body-md text-body-md text-on-surface-variant text-sm">Pay driver directly</p>
              </div>
            </div>
            <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${selectedMethod === 'cash' ? 'border-primary-container bg-primary-container text-on-primary' : 'border-outline-variant'}`}>
               {selectedMethod === 'cash' && <span className="material-symbols-outlined text-[16px]" style={{fontVariationSettings: "'FILL' 1"}}>check</span>}
            </div>
          </button>
        </div>

        {/* Tip Section */}
        <div className="glass-panel rounded-xl p-4 mt-4">
          <p className="font-body-md text-body-md text-on-surface-variant mb-3 text-center">Add a tip for Alex</p>
          <div className="flex justify-between gap-2">
            <button
              className={`flex-1 py-2 rounded-lg font-body-md text-body-md transition-colors ${selectedTip === '0' ? 'bg-primary-container/20 text-on-primary-container border border-primary-container font-semibold' : 'bg-surface-container-high text-on-surface hover:bg-surface-variant'}`}
              onClick={() => setSelectedTip('0')}
            >
              No Tip
            </button>
            <button
              className={`flex-1 py-2 rounded-lg font-body-md text-body-md transition-colors ${selectedTip === '2000' ? 'bg-primary-container/20 text-on-primary-container border border-primary-container font-semibold' : 'bg-surface-container-high text-on-surface hover:bg-surface-variant'}`}
              onClick={() => setSelectedTip('2000')}
            >
              ₦2,000
            </button>
            <button
              className={`flex-1 py-2 rounded-lg font-body-md text-body-md transition-colors ${selectedTip === '5000' ? 'bg-primary-container/20 text-on-primary-container border border-primary-container font-semibold' : 'bg-surface-container-high text-on-surface hover:bg-surface-variant'}`}
              onClick={() => setSelectedTip('5000')}
            >
              ₦5,000
            </button>
            <button
              className={`flex-1 py-2 rounded-lg font-body-md text-body-md transition-colors ${selectedTip === 'custom' ? 'bg-primary-container/20 text-on-primary-container border border-primary-container font-semibold' : 'bg-surface-container-high text-on-surface hover:bg-surface-variant'}`}
              onClick={() => setSelectedTip('custom')}
            >
              Custom
            </button>
          </div>
        </div>

        {/* Confirm Button */}
        <div className="mt-8">
          <button
            className="w-full h-14 rounded-full energy-glow text-on-primary font-body-lg text-body-lg font-semibold flex items-center justify-center gap-2 transition-transform active:scale-95 cursor-pointer"
            onClick={() => navigate('/ride-history')}
          >
            <span>Confirm Payment</span>
            <span className="material-symbols-outlined">arrow_forward</span>
          </button>
          <p className="text-center font-label-caps text-label-caps text-on-surface-variant mt-4 opacity-70">Secured by Stripe</p>
        </div>
      </main>

      <style>{`
        .glass-panel {
          background: rgba(255, 255, 255, 0.4);
          backdrop-filter: blur(20px);
          -webkit-backdrop-filter: blur(20px);
          border: 1px solid rgba(255, 255, 255, 0.6);
        }
        .neumorphic-soft {
          box-shadow: -4px -4px 12px rgba(255, 255, 255, 0.8), 4px 4px 12px rgba(57, 103, 86, 0.1);
        }
        .energy-glow {
          background: linear-gradient(135deg, #16c47f 0%, #006d44 100%);
          box-shadow: 0 0 15px rgba(22, 196, 127, 0.5);
        }
      `}</style>
    </div>
  );
};

export default Payment;
