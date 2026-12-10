import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Eye, EyeOff, Lock, Mail } from 'lucide-react';
import { Avatar } from '@/src/components/aria/Avatar';

export function LoginPage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('alex@example.com');
  const [password, setPassword] = useState('••••••••');
  const [showPassword, setShowPassword] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    navigate('/');
  };

  return (
    <div className="flex flex-1 flex-col justify-between bg-[#F8F9F8] px-5 pb-6 pt-4 text-[#050505]">
      {/* Header */}
      <header className="flex items-center justify-between gap-3">
        <div>
          <span className="inline-flex items-center rounded-full bg-[#CFE6BF] px-3 py-1 text-[12px] font-bold text-[#050505]">
            Aria
          </span>
          <h1 className="mt-2.5 font-display text-[30px] font-extrabold leading-[36px] text-[#050505]">
            Log in to Aria
          </h1>
          <p className="mt-1 text-[15px] font-medium text-[#404040]">
            Your calm, 15-minute daily coach.
          </p>
        </div>

        <Avatar state="idle" slot="idle" size="md" />
      </header>

      {/* Main Auth Sections: Email & Password + Google & Facebook */}
      <main className="my-auto flex flex-col gap-5 py-4">
        {/* Email & Password Section */}
        <form
          onSubmit={handleLogin}
          className="rounded-[26px] bg-[#050505] p-5 text-[#F8F9F8] shadow-[0_12px_32px_rgba(5,5,5,0.16)] space-y-4"
        >
          <h2 className="font-display text-[20px] font-extrabold leading-tight text-[#F8F9F8]">
            Sign in with email
          </h2>

          <div className="space-y-3">
            <div>
              <label
                htmlFor="login-email"
                className="mb-1.5 block text-[13px] font-semibold text-[#CFE6BF]"
              >
                Email address
              </label>
              <div className="relative flex items-center">
                <Mail
                  className="pointer-events-none absolute left-3.5 h-4 w-4 text-[#CFE6BF]"
                  strokeWidth={2}
                  aria-hidden="true"
                />
                <input
                  id="login-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="alex@example.com"
                  className="min-h-[52px] w-full rounded-[16px] bg-[#161616] border border-white/15 pl-10 pr-4 text-[16px] text-[#F8F9F8] placeholder:text-[#A3A3A3]"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="login-password"
                className="mb-1.5 block text-[13px] font-semibold text-[#CFE6BF]"
              >
                Password
              </label>
              <div className="relative flex items-center">
                <Lock
                  className="pointer-events-none absolute left-3.5 h-4 w-4 text-[#CFE6BF]"
                  strokeWidth={2}
                  aria-hidden="true"
                />
                <input
                  id="login-password"
                  type={showPassword ? 'text' : 'password'}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  className="min-h-[52px] w-full rounded-[16px] bg-[#161616] border border-white/15 pl-10 pr-12 text-[16px] text-[#F8F9F8] placeholder:text-[#A3A3A3]"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((s) => !s)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  className="absolute right-1.5 flex h-10 w-10 items-center justify-center rounded-full text-[#CFE6BF] hover:bg-white/10 cursor-pointer"
                >
                  {showPassword ? (
                    <EyeOff className="h-4 w-4" strokeWidth={2} />
                  ) : (
                    <Eye className="h-4 w-4" strokeWidth={2} />
                  )}
                </button>
              </div>
            </div>
          </div>

          <button
            type="submit"
            className="mt-2 flex min-h-[56px] w-full items-center justify-between rounded-full bg-[#C3F535] pl-6 pr-2 py-2 text-[#050505] text-[15px] font-extrabold tracking-wide hover:bg-[#CEF855] active:scale-[0.99] transition-all cursor-pointer"
          >
            <span>LOG IN</span>
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#050505] text-[#C3F535]">
              <ArrowRight className="h-4 w-4" strokeWidth={2.5} aria-hidden="true" />
            </span>
          </button>
        </form>

        {/* Divider */}
        <div className="flex items-center gap-3 px-1">
          <div className="h-px flex-1 bg-[#050505]/12" />
          <span className="text-[13px] font-bold text-[#404040]">
            Or continue with
          </span>
          <div className="h-px flex-1 bg-[#050505]/12" />
        </div>

        {/* Google & Facebook Section */}
        <div className="rounded-[24px] bg-[#EDF4E8] border border-[#CFE6BF] p-4 space-y-2.5">
          <button
            type="button"
            onClick={() => navigate('/')}
            className="flex min-h-[54px] w-full items-center justify-center gap-3 rounded-full bg-white border border-[#050505]/14 px-5 text-[15px] font-bold text-[#050505] hover:border-[#050505]/35 active:scale-[0.99] transition-all cursor-pointer shadow-xs"
          >
            <svg
              className="h-5 w-5 shrink-0"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path
                fill="#4285F4"
                d="M23.49 12.27c0-.79-.07-1.54-.2-2.27H12v4.3h6.44a5.51 5.51 0 0 1-2.39 3.62v3h3.87c2.26-2.08 3.57-5.15 3.57-8.65Z"
              />
              <path
                fill="#34A853"
                d="M12 24c3.24 0 5.95-1.07 7.93-2.91l-3.87-3c-1.07.72-2.44 1.15-4.06 1.15-3.12 0-5.76-2.11-6.71-4.95H1.29v3.11A12 12 0 0 0 12 24Z"
              />
              <path
                fill="#FBBC05"
                d="M5.29 14.29A7.2 7.2 0 0 1 4.91 12c0-.8.14-1.57.38-2.29V6.6H1.29A12 12 0 0 0 0 12c0 1.94.46 3.77 1.29 5.4l4-3.11Z"
              />
              <path
                fill="#EA4335"
                d="M12 4.76c1.76 0 3.34.61 4.58 1.79l3.43-3.43C17.95 1.19 15.24 0 12 0A12 12 0 0 0 1.29 6.6l4 3.11c.95-2.84 3.59-4.95 6.71-4.95Z"
              />
            </svg>
            <span>Continue with Google</span>
          </button>

          <button
            type="button"
            onClick={() => navigate('/')}
            className="flex min-h-[54px] w-full items-center justify-center gap-3 rounded-full bg-white border border-[#050505]/14 px-5 text-[15px] font-bold text-[#050505] hover:border-[#050505]/35 active:scale-[0.99] transition-all cursor-pointer shadow-xs"
          >
            <svg
              className="h-5 w-5 shrink-0"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path
                fill="#1877F2"
                d="M24 12.07C24 5.41 18.63 0 12 0S0 5.41 0 12.07C0 18.1 4.39 23.1 10.13 24v-8.44H7.08v-3.49h3.05V9.41c0-3.02 1.79-4.69 4.53-4.69 1.31 0 2.68.24 2.68.24v2.97h-1.51c-1.49 0-1.95.93-1.95 1.88v2.26h3.33l-.53 3.49h-2.8V24C19.61 23.1 24 18.1 24 12.07Z"
              />
            </svg>
            <span>Continue with Facebook</span>
          </button>
        </div>
      </main>

      <div aria-hidden="true" className="h-2" />
    </div>
  );
}
