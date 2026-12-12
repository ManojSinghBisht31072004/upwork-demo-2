import {Lock} from 'lucide-react';
import React from 'react';
import {Link} from 'react-router-dom';
import {useAppState} from '@/context/AppContext';
import type {UserRole} from '@/types';

interface ProtectedRouteProps {
  children: React.ReactNode;
  allowedRoles?: UserRole[];
}

export default function ProtectedRoute({
  children,
  allowedRoles = ['student', 'mentor', 'admin'],
}: ProtectedRouteProps) {
  const {user, loginDemoUser} = useAppState();

  if (!user) {
    return (
      <div className="mx-auto max-w-xl px-4 py-20 text-center">
        <div className="rounded-2xl border border-white/10 bg-[#0D1722] p-8">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl border border-[#39F05A]/30 bg-[#39F05A]/10 text-[#39F05A]">
            <Lock className="h-5 w-5" />
          </div>
          <h1 className="mt-5 font-display text-2xl font-bold text-white">
            Student Sign-In Required
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-slate-400">
            This learning workspace is protected for signed-in learners. Sign in with your
            account or launch the instant Student Demo session to explore the dashboard.
          </p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-center">
            <button
              type="button"
              onClick={() => loginDemoUser()}
              className="rounded-lg bg-[#39F05A] px-5 py-2.5 text-sm font-semibold text-[#041008] hover:bg-[#2CD84C] transition-colors"
            >
              Continue as Demo Student
            </button>
            <Link
              to="/login"
              className="rounded-lg border border-white/15 px-5 py-2.5 text-sm font-medium text-slate-200 hover:border-white/30 hover:text-white transition-colors"
            >
              Go to Login Page
            </Link>
          </div>
        </div>
      </div>
    );
  }

  if (!allowedRoles.includes(user.role)) {
    return (
      <div className="mx-auto max-w-xl px-4 py-20 text-center">
        <div className="rounded-2xl border border-rose-500/30 bg-[#0D1722] p-8">
          <h1 className="font-display text-2xl font-bold text-white">Access Restricted</h1>
          <p className="mt-2 text-sm text-slate-400">
            Your current role ({user.role}) does not have permission to view this section.
          </p>
          <Link
            to="/"
            className="mt-6 inline-block rounded-lg bg-[#39F05A] px-5 py-2.5 text-sm font-semibold text-[#041008]"
          >
            Return Home
          </Link>
        </div>
      </div>
    );
  }

  return <>{children}</>;
}
