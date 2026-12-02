import {
  Activity,
  CreditCard,
  Database,
  FileLock2,
  Layers,
  Server,
  ShieldCheck,
  Zap,
} from 'lucide-react';

const ARCHITECTURE_LAYERS = [
  {
    title: 'React Frontend',
    detail: 'Role-isolated Worker & Admin portals, optimistic UI, TypeScript strict contracts.',
    icon: Layers,
  },
  {
    title: 'Node.js Backend API',
    detail: 'REST/GraphQL gateway with rate limiting, idempotent mutation keys, and schema validation.',
    icon: Server,
  },
  {
    title: 'PostgreSQL Database',
    detail: 'ACID ledger for tasks, submissions, double-entry worker wallets, and payout records.',
    icon: Database,
  },
  {
    title: 'Redis Cache & Task Reservations',
    detail: 'Atomic TTL locks preventing concurrent double-claims across thousands of active workers.',
    icon: Zap,
  },
  {
    title: 'Background Workers & Queues',
    detail: 'BullMQ / SQS workers for payout batching, webhook retries, and notification dispatch.',
    icon: Activity,
  },
  {
    title: 'Secure File Storage',
    detail: 'Pre-signed S3/R2 uploads with MIME inspection and private signed URLs for QA reviewers.',
    icon: FileLock2,
  },
  {
    title: 'Payment Provider Integration',
    detail: 'Stripe Connect, PayPal Payouts, and Wise APIs with automated KYC & ledger reconciliation.',
    icon: CreditCard,
  },
  {
    title: 'RBAC, Audit Logs & Monitoring',
    detail: 'JWT + scoped permissions, immutable admin action logs, and OpenTelemetry error tracking.',
    icon: ShieldCheck,
  },
];

export function PlatformArchitecture() {
  return (
    <div className="space-y-6">
      <div className="rounded-xl border border-slate-200 bg-white p-6">
        <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-100 pb-4">
          <div>
            <h2 className="text-lg font-semibold text-slate-900">
              Proposed Production Platform Architecture
            </h2>
            <p className="mt-1 max-w-3xl text-sm text-slate-600">
              This interactive MVP runs entirely in browser state. Moving TaskFlow into production
              requires server-side authentication, authorization, concurrency locking, automated
              verification, and real payment settlement infrastructure.
            </p>
          </div>
          <span className="rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 font-mono text-xs font-medium text-slate-600">
            MVP Prototype Blueprint
          </span>
        </div>

        {/* Clean SVG / Flex Architecture Diagram */}
        <div className="mt-6 overflow-x-auto rounded-xl border border-slate-200 bg-slate-50 p-6">
          <div className="min-w-[680px]">
            <div className="grid grid-cols-3 gap-6">
              {/* Column 1: Clients */}
              <div className="space-y-3">
                <p className="text-xs font-semibold tracking-wider text-slate-500">
                  1. Client Layer
                </p>
                <div className="rounded-lg border border-slate-200 bg-white p-4">
                  <p className="text-sm font-semibold text-slate-900">Worker Portal</p>
                  <p className="mt-1 text-xs text-slate-500">
                    Task Marketplace · Submissions · Wallet
                  </p>
                </div>
                <div className="rounded-lg border border-slate-200 bg-white p-4">
                  <p className="text-sm font-semibold text-slate-900">Admin Console</p>
                  <p className="mt-1 text-xs text-slate-500">
                    Task Ops · QA Review · Payout Approvals
                  </p>
                </div>
              </div>

              {/* Column 2: API & Async */}
              <div className="space-y-3">
                <p className="text-xs font-semibold tracking-wider text-slate-500">
                  2. Application & Control
                </p>
                <div className="rounded-lg border border-blue-200 bg-blue-50/60 p-4">
                  <p className="text-sm font-semibold text-blue-950">Node.js API Gateway</p>
                  <p className="mt-1 text-xs text-blue-800">
                    RBAC · JWT Auth · Audit Logging · Rate Limits
                  </p>
                </div>
                <div className="rounded-lg border border-slate-200 bg-white p-4">
                  <p className="text-sm font-semibold text-slate-900">Queue Workers</p>
                  <p className="mt-1 text-xs text-slate-500">
                    Payout Runs · Virus Scan · Email Alerts
                  </p>
                </div>
              </div>

              {/* Column 3: Data & External */}
              <div className="space-y-3">
                <p className="text-xs font-semibold tracking-wider text-slate-500">
                  3. Persistence & Settlement
                </p>
                <div className="rounded-lg border border-slate-200 bg-white p-3">
                  <p className="text-sm font-semibold text-slate-900">PostgreSQL + Redis</p>
                  <p className="mt-0.5 text-xs text-slate-500">
                    Double-entry ledger & atomic task locks
                  </p>
                </div>
                <div className="rounded-lg border border-slate-200 bg-white p-3">
                  <p className="text-sm font-semibold text-slate-900">S3 Storage & Payouts</p>
                  <p className="mt-0.5 text-xs text-slate-500">
                    Signed evidence uploads · Stripe / PayPal API
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Component Specs Grid */}
        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {ARCHITECTURE_LAYERS.map((layer) => {
            const Icon = layer.icon;
            return (
              <div
                key={layer.title}
                className="rounded-lg border border-slate-200 bg-white p-4"
              >
                <div className="flex items-center gap-2.5">
                  <Icon className="h-4 w-4 shrink-0 text-blue-600" />
                  <h3 className="text-sm font-semibold text-slate-900">{layer.title}</h3>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-slate-600">
                  {layer.detail}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
