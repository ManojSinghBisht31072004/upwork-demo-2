import {useState} from 'react';

export default function LegalPage() {
  const [tab, setTab] = useState<'privacy' | 'terms' | 'security'>('privacy');

  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
      <p className="text-sm font-semibold text-[#39F05A]">Governance &amp; Policies</p>
      <h1 className="mt-1 font-display text-3xl font-bold text-white sm:text-4xl">
        Privacy Policy, Terms &amp; Security Architecture
      </h1>

      <div className="mt-6 flex flex-wrap gap-2 border-b border-white/10 pb-3">
        {(
          [
            {id: 'privacy', label: 'Privacy Policy'},
            {id: 'terms', label: 'Terms & Educational Disclaimer'},
            {id: 'security', label: 'Backend Security Requirements'},
          ] as const
        ).map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setTab(t.id)}
            className={`rounded-lg px-4 py-2 text-xs font-semibold transition-colors ${
              tab === t.id
                ? 'bg-[#39F05A] text-[#041008]'
                : 'text-slate-300 hover:bg-white/5'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div className="mt-8 rounded-2xl border border-white/10 bg-[#0D1722] p-6 sm:p-8 space-y-5 text-sm leading-relaxed text-slate-300">
        {tab === 'privacy' && (
          <>
            <h2 className="font-display text-xl font-bold text-white">Privacy Policy</h2>
            <p>
              In this frontend prototype, TradeMind AI stores learner preferences,
              completed lesson progress, and simulated trading balances exclusively in your
              browser’s localStorage. No personal data or financial credentials are
              transmitted to external servers.
            </p>
            <p>
              When deploying with a connected backend, only minimal profile metadata
              (display name, email, and course progress) should be collected under explicit
              user consent, encrypted in transit over HTTPS/TLS, and hashed securely at rest.
            </p>
          </>
        )}

        {tab === 'terms' && (
          <>
            <h2 className="font-display text-xl font-bold text-white">
              Terms of Service &amp; Educational Disclaimer
            </h2>
            <p>
              TradeMind AI is strictly an educational software platform. Nothing presented in
              our courses, AI Learning Assistant explanations, Market Education articles, or
              Trading Simulator constitutes personalized financial, investment, tax, or legal
              advice.
            </p>
            <p>
              All prices, charts, candlestick series, and virtual cash balances ($100,000
              starting paper funds) in the Trading Simulator are simulated for educational
              practice. Past simulated results never guarantee real-market performance.
            </p>
          </>
        )}

        {tab === 'security' && (
          <>
            <h2 className="font-display text-xl font-bold text-white">
              Production Backend Security Requirements
            </h2>
            <p>
              This frontend prototype implements client-side validation, input
              sanitization, role-ready route structure, and zero embedded secrets—it does not
              claim production-grade server security on its own. Before launching a live
              multi-user deployment, implement the following backend controls:
            </p>
            <ul className="list-disc pl-5 space-y-2 text-xs text-slate-300">
              <li>
                <strong>Authentication &amp; Session Management:</strong> Issue short-lived
                JWTs or HttpOnly, Secure, SameSite cookies with bcrypt/Argon2 password
                hashing and email verification.
              </li>
              <li>
                <strong>Role-Based Authorization (RBAC):</strong> Enforce server-side role
                checks (<code className="font-mono">student</code>,{' '}
                <code className="font-mono">mentor</code>,{' '}
                <code className="font-mono">admin</code>) on every protected API endpoint;
                never rely solely on UI route guards.
              </li>
              <li>
                <strong>Secure AI API Proxy:</strong> Store LLM API keys exclusively in
                server environment variables behind an authenticated{' '}
                <code className="font-mono">/api/assistant</code> proxy route.
              </li>
              <li>
                <strong>Rate Limiting &amp; Abuse Protection:</strong> Apply IP and
                per-user sliding-window rate limits to login, registration, and AI endpoints.
              </li>
              <li>
                <strong>Input Validation &amp; Database Protection:</strong> Validate all
                payloads with schema validators (e.g. Zod), use parameterized SQL/ORM queries,
                and enforce Content-Security-Policy (CSP) headers.
              </li>
            </ul>
          </>
        )}
      </div>
    </div>
  );
}
