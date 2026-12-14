import React, { useState } from 'react';
import { ArrowRight, Lock, ShieldCheck } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { BrandLogo } from '../components/BrandLogo';
import { useAppState } from '../context/AppStateContext';

export function SignInPage() {
  const navigate = useNavigate();
  const { addToast } = useAppState();
  const [email, setEmail] = useState('j.doe@assetflow-demo.example');
  const [password, setPassword] = useState('••••••••••••');
  const [error, setError] = useState('');

  const handleSignIn = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.includes('@')) {
      setError('Please enter a valid demo email address.');
      return;
    }
    setError('');
    addToast('Signed in to AssetFlow Demo', 'Loaded John Doe (Operations Lead) workspace.', 'success');
    navigate('/dashboard');
  };

  return (
    <div className="min-h-screen flex flex-col justify-center bg-[#F6F8FC] px-4 py-12">
      <div className="mx-auto w-full max-w-md">
        <div className="flex justify-center mb-8">
          <Link to="/">
            <BrandLogo variant="light" />
          </Link>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-7 sm:p-8 shadow-sm">
          <div className="flex items-center gap-2 text-xs font-semibold text-[#1D63ED]">
            <Lock className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Prototype Workspace Access</span>
          </div>
          <h1 className="mt-2 text-2xl font-bold text-[#0B1E3D]">Sign in to AssetFlow</h1>
          <p className="mt-1.5 text-xs text-slate-500 leading-relaxed">
            Demonstration sign-in screen. No real Microsoft Entra ID credentials are
            transmitted; use the pre-filled demo profile below.
          </p>

          <form onSubmit={handleSignIn} className="mt-6 space-y-4">
            <div>
              <label htmlFor="signin-email" className="block text-xs font-semibold text-slate-700">
                Work Email
              </label>
              <input
                id="signin-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#1D63ED] focus:outline-none focus:ring-2 focus:ring-[#1D63ED]/20"
              />
            </div>

            <div>
              <label htmlFor="signin-password" className="block text-xs font-semibold text-slate-700">
                Password
              </label>
              <input
                id="signin-password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#1D63ED] focus:outline-none focus:ring-2 focus:ring-[#1D63ED]/20"
              />
            </div>

            {error && (
              <p className="text-xs font-medium text-rose-600" role="alert">
                {error}
              </p>
            )}

            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-2 rounded-lg bg-[#1D63ED] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#154ec4] transition-colors cursor-pointer"
            >
              <span>Continue to Operations Dashboard</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </form>

          <div className="mt-6 rounded-xl border border-slate-200 bg-slate-50 p-3.5 flex items-start gap-2.5">
            <ShieldCheck className="h-4 w-4 text-[#1D63ED] shrink-0 mt-0.5" aria-hidden="true" />
            <p className="text-[11px] text-slate-600 leading-relaxed">
              In production, authentication would integrate with Microsoft Entra ID
              (SSO) and Microsoft Graph delegated permissions.
            </p>
          </div>
        </div>

        <p className="mt-6 text-center text-xs text-slate-500">
          <Link to="/" className="hover:text-[#1D63ED] font-medium">
            ← Return to AssetFlow Homepage
          </Link>
        </p>
      </div>
    </div>
  );
}
