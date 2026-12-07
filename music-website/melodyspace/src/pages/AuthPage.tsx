import React, { useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { ArrowRight, Check } from 'lucide-react';
import { APP_CONFIG } from '@/src/config';
import { useApp } from '@/src/context/AppContext';
import { INSTRUMENT_CATEGORIES } from '@/src/data/mockData';
import type { InstrumentCategory, UserRole } from '@/src/types';
import { Navbar } from '@/src/components/Navbar';
import { SafeImage } from '@/src/components/SafeImage';

type AuthMode = 'signin' | 'signup' | 'forgot';

export function AuthPage() {
  const [searchParams] = useSearchParams();
  const initialMode = (searchParams.get('mode') as AuthMode) || 'signin';
  const initialRole = (searchParams.get('role') as UserRole) || 'student';

  const [mode, setMode] = useState<AuthMode>(initialMode);
  const [role, setRole] = useState<UserRole>(initialRole === 'teacher' ? 'teacher' : 'student');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('clara.bennett@melodyspace.edu');
  const [password, setPassword] = useState('••••••••••••');
  const [instrument, setInstrument] = useState<InstrumentCategory>('Piano');
  const [resetSent, setResetSent] = useState(false);

  const { users, currentUser, signInDemo, signUpDemo, switchDemoRole, showToast } = useApp();
  const navigate = useNavigate();

  const demoAccounts = [
    users.find((u) => u.role === 'student'),
    users.find((u) => u.role === 'teacher'),
    users.find((u) => u.role === 'admin'),
  ].filter(Boolean);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (mode === 'forgot') {
      setResetSent(true);
      showToast('Simulated password reset instructions prepared');
      return;
    }
    if (mode === 'signup') {
      signUpDemo(name, email, role, instrument);
      navigate(role === 'teacher' ? '/dashboard/teacher' : '/dashboard/student');
      return;
    }
    signInDemo(email, role);
    const matched = users.find((u) => u.email.toLowerCase() === email.toLowerCase());
    const targetRole = matched?.role || role;
    navigate(`/dashboard/${targetRole}`);
  };

  const handleQuickSwitch = (targetRole: UserRole) => {
    switchDemoRole(targetRole);
    navigate(`/dashboard/${targetRole}`);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F8F5EF] text-[#202722]">
      <Navbar />

      <main className="mx-auto flex w-full max-w-6xl flex-1 items-center px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid w-full grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          {/* Left: Auth Card */}
          <div className="lg:col-span-6 rounded-2xl border border-[#E5E0D6] bg-white p-7 sm:p-9">
            <div className="flex items-center gap-4 border-b border-[#EFEAE0] pb-4 mb-6 text-sm font-medium">
              <button
                type="button"
                onClick={() => {
                  setMode('signin');
                  setResetSent(false);
                }}
                className={`pb-2 transition-colors ${
                  mode === 'signin'
                    ? 'border-b-2 border-[#C47B50] text-[#102D26]'
                    : 'text-[#555E58] hover:text-[#202722]'
                }`}
              >
                Sign In
              </button>
              <button
                type="button"
                onClick={() => {
                  setMode('signup');
                  setResetSent(false);
                }}
                className={`pb-2 transition-colors ${
                  mode === 'signup'
                    ? 'border-b-2 border-[#C47B50] text-[#102D26]'
                    : 'text-[#555E58] hover:text-[#202722]'
                }`}
              >
                Create Account
              </button>
              <button
                type="button"
                onClick={() => {
                  setMode('forgot');
                  setResetSent(false);
                }}
                className={`pb-2 transition-colors ${
                  mode === 'forgot'
                    ? 'border-b-2 border-[#C47B50] text-[#102D26]'
                    : 'text-[#555E58] hover:text-[#202722]'
                }`}
              >
                Reset Password
              </button>
            </div>

            {mode === 'forgot' && resetSent ? (
              <div className="space-y-4 py-4">
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#DCE7DD] text-[#102D26]">
                  <Check className="h-5 w-5" />
                </div>
                <h1 className="font-serif text-2xl font-medium text-[#102D26]">
                  Reset Link Simulated
                </h1>
                <p className="text-sm text-[#555E58] leading-relaxed">
                  In this local prototype, no email is sent. Use any of the demo studio accounts on the right to enter the platform immediately.
                </p>
                <button
                  type="button"
                  onClick={() => setMode('signin')}
                  className="rounded-lg bg-[#102D26] px-5 py-2.5 text-sm font-medium text-[#F8F5EF]"
                >
                  Return to Sign In
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <h1 className="font-serif text-2xl font-medium text-[#102D26]">
                    {mode === 'signin'
                      ? 'Welcome back to MelodySpace'
                      : mode === 'signup'
                        ? 'Join the MelodySpace Studio'
                        : 'Reset your password'}
                  </h1>
                  <p className="mt-1 text-xs text-[#555E58]">
                    Prototype authentication simulated locally in your browser.
                  </p>
                </div>

                {mode === 'signup' && (
                  <>
                    <div>
                      <span className="block text-xs font-medium text-[#202722] mb-2">
                        I am joining as a
                      </span>
                      <div className="grid grid-cols-2 gap-2.5">
                        {(['student', 'teacher'] as const).map((r) => (
                          <button
                            key={r}
                            type="button"
                            onClick={() => setRole(r)}
                            className={`rounded-lg border px-4 py-2.5 text-sm font-medium capitalize transition-colors ${
                              role === r
                                ? 'border-[#102D26] bg-[#102D26] text-[#F8F5EF]'
                                : 'border-[#E5E0D6] bg-[#F8F5EF] text-[#202722] hover:border-[#102D26]'
                            }`}
                          >
                            {r}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <label htmlFor="auth-name" className="block text-xs font-medium text-[#202722] mb-1.5">
                        Full Name
                      </label>
                      <input
                        id="auth-name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="e.g. Noah Lindholm"
                        className="w-full rounded-lg border border-[#E5E0D6] bg-[#F8F5EF] px-3.5 py-2.5 text-sm focus:border-[#102D26] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label htmlFor="auth-instrument" className="block text-xs font-medium text-[#202722] mb-1.5">
                        Primary Instrument or Discipline
                      </label>
                      <select
                        id="auth-instrument"
                        value={instrument}
                        onChange={(e) => setInstrument(e.target.value as InstrumentCategory)}
                        className="w-full rounded-lg border border-[#E5E0D6] bg-[#F8F5EF] px-3.5 py-2.5 text-sm focus:border-[#102D26] focus:outline-none"
                      >
                        {INSTRUMENT_CATEGORIES.map((cat) => (
                          <option key={cat} value={cat}>
                            {cat}
                          </option>
                        ))}
                      </select>
                    </div>
                  </>
                )}

                <div>
                  <label htmlFor="auth-email" className="block text-xs font-medium text-[#202722] mb-1.5">
                    Email Address
                  </label>
                  <input
                    id="auth-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@melodyspace.edu"
                    className="w-full rounded-lg border border-[#E5E0D6] bg-[#F8F5EF] px-3.5 py-2.5 text-sm focus:border-[#102D26] focus:outline-none"
                  />
                </div>

                {mode !== 'forgot' && (
                  <div>
                    <div className="flex items-center justify-between mb-1.5">
                      <label htmlFor="auth-password" className="text-xs font-medium text-[#202722]">
                        Password
                      </label>
                      {mode === 'signin' && (
                        <button
                          type="button"
                          onClick={() => setMode('forgot')}
                          className="text-xs text-[#C47B50] hover:underline"
                        >
                          Forgot password?
                        </button>
                      )}
                    </div>
                    <input
                      id="auth-password"
                      type="password"
                      required
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="w-full rounded-lg border border-[#E5E0D6] bg-[#F8F5EF] px-3.5 py-2.5 text-sm focus:border-[#102D26] focus:outline-none"
                    />
                  </div>
                )}

                <button
                  type="submit"
                  className="mt-2 flex w-full items-center justify-center gap-2 rounded-lg bg-[#102D26] px-5 py-3 text-sm font-medium text-[#F8F5EF] transition-colors hover:bg-[#1A4238]"
                >
                  {mode === 'signin'
                    ? 'Enter Studio'
                    : mode === 'signup'
                      ? 'Create Demo Account'
                      : 'Send Reset Instructions'}
                  <ArrowRight className="h-4 w-4" />
                </button>
              </form>
            )}
          </div>

          {/* Right: One-Click Demo Account Switcher */}
          <div className="lg:col-span-6 space-y-5">
            <div>
              <p className="text-xs font-medium text-[#C47B50]">Instant Role Preview</p>
              <h2 className="mt-1 font-serif text-2xl font-medium text-[#102D26]">
                Demo Account Selector
              </h2>
              <p className="mt-1.5 text-sm text-[#555E58] leading-relaxed">
                Explore the full Student, Teacher, or Admin workspace immediately with pre-populated courses, enrollments, practice logs, and messaging threads.
              </p>
            </div>

            <div className="space-y-3">
              {demoAccounts.map((acc) => {
                if (!acc) return null;
                const isCurrent = currentUser.id === acc.id;
                return (
                  <button
                    key={acc.id}
                    type="button"
                    onClick={() => handleQuickSwitch(acc.role)}
                    className={`flex w-full items-center justify-between gap-4 rounded-xl border p-4 text-left transition-colors ${
                      isCurrent
                        ? 'border-[#102D26] bg-[#102D26] text-[#F8F5EF]'
                        : 'border-[#E5E0D6] bg-white text-[#202722] hover:border-[#102D26]'
                    }`}
                  >
                    <div className="flex items-center gap-3.5 min-w-0">
                      <SafeImage
                        src={acc.avatar}
                        alt={acc.name}
                        className="h-11 w-11 rounded-full object-cover border border-current/20 shrink-0"
                      />
                      <div className="min-w-0">
                        <div className="flex items-center gap-2 text-xs">
                          <span className="font-medium capitalize text-[#C47B50]">
                            {acc.role}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span className={isCurrent ? 'text-[#DCE7DD]/75' : 'text-[#555E58]'}>
                            {acc.instrumentFocus}
                          </span>
                        </div>
                        <p className="font-serif text-base font-medium truncate mt-0.5">
                          {acc.name}
                        </p>
                        <p
                          className={`text-xs truncate ${
                            isCurrent ? 'text-[#DCE7DD]/75' : 'text-[#555E58]'
                          }`}
                        >
                          {acc.email}
                        </p>
                      </div>
                    </div>

                    <span
                      className={`text-xs font-medium whitespace-nowrap shrink-0 ${
                        isCurrent ? 'text-[#DCE7DD]' : 'text-[#102D26]'
                      }`}
                    >
                      Open →
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="rounded-xl border border-[#E5E0D6] bg-[#DCE7DD]/40 p-4 text-xs text-[#202722]/85 leading-relaxed">
              <strong>Local prototype note:</strong> All enrollments, newly created courses, lesson notes, messages, and practice timer sessions persist locally via <code className="font-mono">localStorage</code> in this browser.{' '}
              <Link to="/" className="font-medium text-[#102D26] underline">
                Return to {APP_CONFIG.name} homepage
              </Link>
              .
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
