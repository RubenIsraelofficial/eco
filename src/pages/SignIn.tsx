import React from 'react';
import { useNavigate } from 'react-router-dom';

const SignIn: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="bg-background text-on-background min-h-screen flex flex-col font-body-md relative overflow-hidden">
      {/* Decorative Background Elements */}
      <div className="absolute top-[-10%] left-[-10%] w-[50vw] h-[50vw] bg-primary-container opacity-5 blur-[100px] rounded-full pointer-events-none"></div>
      <div className="absolute bottom-[-20%] right-[-10%] w-[60vw] h-[60vw] bg-tertiary-container opacity-10 blur-[120px] rounded-full pointer-events-none"></div>

      {/* Main Content Canvas */}
      <main className="flex-grow flex flex-col justify-center items-center p-container-margin z-10 w-full max-w-md mx-auto">
        {/* Brand Header */}
        <div className="mb-12 text-center">
          <h1 className="font-h1 text-h1 text-primary-container mb-2">Ecostar</h1>
          <p className="font-body-md text-body-md text-on-surface-variant">The future of urban mobility.</p>
        </div>

        {/* Auth Card */}
        <div className="w-full bg-surface-container-lowest/80 backdrop-blur-xl rounded-xl p-spacing-md shadow-[0_4px_24px_rgba(57,103,86,0.08)] border border-white/40">
          <h2 className="font-h3 text-h3 text-on-surface mb-8">Welcome Back</h2>

          {/* Form */}
          <form className="space-y-6">
            {/* Email / Phone Input */}
            <div className="relative input-underline">
              <input
                className="floating-input w-full bg-transparent border-0 border-b border-outline-variant py-spacing-sm px-0 text-on-surface font-body-md text-body-md focus:ring-0 focus:border-transparent transition-colors peer outline-none"
                id="contact"
                placeholder=" "
                type="text"
              />
              <label
                className="floating-label absolute left-0 top-spacing-sm font-body-md text-body-md text-on-surface-variant transition-all duration-200 pointer-events-none origin-left"
                htmlFor="contact"
              >
                Email or Phone Number
              </label>
            </div>

            {/* Password Input */}
            <div className="relative input-underline">
              <input
                className="floating-input w-full bg-transparent border-0 border-b border-outline-variant py-spacing-sm px-0 text-on-surface font-body-md text-body-md focus:ring-0 focus:border-transparent transition-colors peer outline-none"
                id="password"
                placeholder=" "
                type="password"
              />
              <label
                className="floating-label absolute left-0 top-spacing-sm font-body-md text-body-md text-on-surface-variant transition-all duration-200 pointer-events-none origin-left"
                htmlFor="password"
              >
                Password
              </label>
            </div>

            <div className="flex justify-end">
              <a className="font-label-caps text-label-caps text-primary-container hover:text-primary transition-colors" href="#">Forgot Password?</a>
            </div>

            {/* Primary Button */}
            <button
              className="w-full bg-gradient-to-r from-primary-container to-primary text-on-primary font-body-lg text-body-lg font-bold py-spacing-sm rounded-lg shadow-[0_4px_12px_rgba(22,196,127,0.3)] hover:shadow-[0_4px_20px_rgba(22,196,127,0.5)] transition-all flex items-center justify-center gap-spacing-xs cursor-pointer"
              type="button"
              onClick={() => navigate('/onboarding')}
            >
              <span>Continue</span>
              <span className="material-symbols-outlined text-[20px]">arrow_forward</span>
            </button>
          </form>

          {/* Divider */}
          <div className="flex items-center my-6">
            <div className="flex-grow h-px bg-outline-variant/30"></div>
            <span className="px-spacing-sm font-label-caps text-label-caps text-on-surface-variant">or</span>
            <div className="flex-grow h-px bg-outline-variant/30"></div>
          </div>

          {/* Social Logins */}
          <div className="space-y-sm">
            <button className="w-full bg-surface text-on-surface border border-outline-variant/50 font-body-md text-body-md font-semibold py-spacing-sm rounded-lg hover:bg-surface-container-low transition-colors flex items-center justify-center gap-spacing-sm cursor-pointer">
              {/* Google G */}
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"></path>
                <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"></path>
                <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"></path>
                <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"></path>
              </svg>
              Continue with Google
            </button>
            <button className="w-full bg-surface text-on-surface border border-outline-variant/50 font-body-md text-body-md font-semibold py-spacing-sm rounded-lg hover:bg-surface-container-low transition-colors flex items-center justify-center gap-spacing-sm cursor-pointer">
              {/* Apple Logo */}
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path d="M16.365 7.915c-.035-2.29 1.865-3.415 1.96-3.47-1.07-1.56-2.73-1.78-3.32-1.81-1.41-.145-2.755.83-3.475.83-.73 0-1.835-.8-3.005-.78-1.51.025-2.91.88-3.685 2.23-1.57 2.73-.4 6.78 1.13 8.985.75 1.075 1.625 2.28 2.775 2.235 1.11-.045 1.545-.725 2.89-.725 1.34 0 1.745.725 2.915.695 1.185-.025 1.93-1.11 2.67-2.185.855-1.25 1.21-2.46 1.23-2.525-.03-.015-2.365-.91-2.085-3.48M14.935 3.33c.61-.74 1.025-1.77.915-2.795-.88.035-1.95.59-2.585 1.32-.56.64-.1.025-1.685 1.025 2.715.86.135 1.92-.375 2.51.995.065-2.12-.475-2.675-1.22z"></path>
              </svg>
              Continue with Apple
            </button>
          </div>

          {/* Sign Up Link */}
          <p className="mt-8 text-center font-body-md text-body-md text-on-surface-variant">
            New to Ecostar? <a className="font-semibold text-primary-container hover:text-primary transition-colors" href="#">Create an account</a>
          </p>
        </div>
      </main>
    </div>
  );
};

export default SignIn;
