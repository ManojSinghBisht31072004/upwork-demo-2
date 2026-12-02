import { ArrowRight, CheckCircle2, ShieldCheck, UserCheck } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { APP_CONFIG } from '../config';
import { useApp } from '../context/AppContext';

export function LoginPage() {
  const { loginAs, resetDemoData } = useApp();
  const navigate = useNavigate();

  const handleWorkerLogin = () => {
    loginAs('worker');
    navigate('/worker/dashboard');
  };

  const handleAdminLogin = () => {
    loginAs('admin');
    navigate('/admin/overview');
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col justify-between">
      {/* Top Bar */}
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
          <div className="flex items-center gap-2.5">
            <img
              src="/images/taskflow-logo.svg"
              alt="TaskFlow"
              className="h-8 w-8 rounded-lg"
            />
            <span className="font-display text-lg font-bold tracking-tight text-slate-900">
              {APP_CONFIG.name}
            </span>
          </div>
          <span className="rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 font-mono text-xs font-semibold text-slate-600">
            {APP_CONFIG.demoLabel}
          </span>
        </div>
      </header>

      {/* Main Selection Hero */}
      <main className="mx-auto w-full max-w-5xl px-4 py-12 sm:px-6 lg:py-16">
        <div className="mx-auto max-w-2xl text-center">
          <h1 className="font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            {APP_CONFIG.tagline}
          </h1>
          <p className="mt-3 text-base leading-relaxed text-slate-600">
            Interactive SaaS prototype demonstrating a synchronized microtask marketplace.
            Choose a demo role below to test task claiming, work submissions, QA approvals,
            and payout workflows across shared local state.
          </p>
        </div>

        {/* Two Demo Account Cards */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          {/* Worker Demo Card */}
          <div className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 transition-colors hover:border-blue-300">
            <div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <img
                    src="/images/avatar-worker.svg"
                    alt="Elena Rostova"
                    className="h-11 w-11 rounded-full"
                  />
                  <div>
                    <h2 className="text-lg font-semibold text-slate-900">
                      Worker Demo
                    </h2>
                    <p className="text-xs text-slate-500">
                      Elena Rostova · Senior Contributor
                    </p>
                  </div>
                </div>
                <UserCheck className="h-5 w-5 text-blue-600" />
              </div>

              <p className="mt-4 text-sm leading-relaxed text-slate-600">
                Browse open tasks, reserve and claim assignments, submit completion evidence,
                track review feedback, and request payouts from your wallet.
              </p>

              <ul className="mt-5 space-y-2 border-t border-slate-100 pt-4 text-xs text-slate-600">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-emerald-600" />
                  <span>Claim tasks with active slot reservation checks</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-emerald-600" />
                  <span>Submit notes, evidence URLs, and file previews</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-emerald-600" />
                  <span>View real-time balance updates and payout status</span>
                </li>
              </ul>
            </div>

            <button
              type="button"
              onClick={handleWorkerLogin}
              className="mt-6 flex w-full items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-700"
            >
              <span>Enter Worker Portal</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>

          {/* Admin Demo Card */}
          <div className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 transition-colors hover:border-slate-400">
            <div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <img
                    src="/images/avatar-admin.svg"
                    alt="Marcus Vance"
                    className="h-11 w-11 rounded-full"
                  />
                  <div>
                    <h2 className="text-lg font-semibold text-slate-900">
                      Admin Demo
                    </h2>
                    <p className="text-xs text-slate-500">
                      Marcus Vance · Operations Lead
                    </p>
                  </div>
                </div>
                <ShieldCheck className="h-5 w-5 text-slate-800" />
              </div>

              <p className="mt-4 text-sm leading-relaxed text-slate-600">
                Publish and manage tasks, review worker submissions with evidence previews,
                approve or reject payouts, manage accounts, and inspect analytics.
              </p>

              <ul className="mt-5 space-y-2 border-t border-slate-100 pt-4 text-xs text-slate-600">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-emerald-600" />
                  <span>Create, pause, activate, and edit marketplace tasks</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-emerald-600" />
                  <span>Approve, reject, or request changes on submissions</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-emerald-600" />
                  <span>Process withdrawal requests and inspect system blueprint</span>
                </li>
              </ul>
            </div>

            <button
              type="button"
              onClick={handleAdminLogin}
              className="mt-6 flex w-full items-center justify-center gap-2 rounded-lg bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-slate-800"
            >
              <span>Enter Admin Dashboard</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-4 text-xs text-slate-500">
          <span>All actions persist locally in your browser via localStorage.</span>
          <button
            type="button"
            onClick={resetDemoData}
            className="font-medium text-blue-600 underline-offset-2 hover:underline"
          >
            Reset demo data to defaults
          </button>
        </div>
      </main>

      <footer className="border-t border-slate-200 bg-white py-4">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 text-xs text-slate-500 sm:px-6">
          <span>TaskFlow Microtask Marketplace Prototype</span>
          <span>Local Demo Authentication · No Backend Required</span>
        </div>
      </footer>
    </div>
  );
}
