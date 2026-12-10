import { useState, type FormEvent } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  Heart,
  ShieldCheck,
  Users,
} from 'lucide-react';
import {
  PEOPLE_RISK_PROBLEMS,
  PEOPLE_RISK_SERVICES,
} from '../data/siteData';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

const ICONS = {
  users: Users,
  heart: Heart,
  alert: AlertTriangle,
  shield: ShieldCheck,
};

export function PeopleBenefitsRiskPage() {
  useDocumentTitle('People, Benefits & Risk');

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [hotelCity, setHotelCity] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !email.includes('@')) {
      setError('Please enter your name and a valid email address.');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  return (
    <div>
      {/* Hero */}
      <section className="bg-[#2A365A] text-white">
        <div className="max-w-[1160px] mx-auto px-5 sm:px-8 py-16 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-center">
              <div className="text-[11.5px] font-semibold uppercase tracking-[0.14em] text-[#A8C2AE]">
                People, Benefits &amp; Risk
              </div>
              <h1 className="mt-3 font-display text-[36px] sm:text-[46px] lg:text-[50px] font-extrabold tracking-[-0.025em] leading-[1.09] text-white">
                Your biggest costs aren&apos;t on the rate sheet.
              </h1>
              <p className="mt-5 text-[16px] leading-[1.65] text-[#CBD4E6] max-w-xl">
                Turnover, workplace injuries, claims and coverage gaps quietly
                erode hotel profit. Popli manages them as part of running your
                hotel.
              </p>
              <div className="mt-8">
                <a
                  href="#assessment-form"
                  className="inline-flex items-center justify-center px-6 py-3 rounded-md bg-[#4B5CC4] hover:bg-[#3D4DB0] text-white text-[14px] font-semibold transition-colors whitespace-nowrap"
                >
                  Contact us for a complimentary risk and benefits assessment
                </a>
              </div>
            </div>

            <div className="lg:col-span-6 flex">
              <div className="w-full rounded-2xl overflow-hidden border border-white/10 bg-[#324069] flex items-center justify-center">
                <img
                  src="/images/service-risk.jpg"
                  alt="Hotel operations and housekeeping supervisors conducting a safety walkthrough"
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* The problems owners tell us about */}
      <section className="bg-white py-20 border-b border-[#E3E6EC]">
        <div className="max-w-[1160px] mx-auto px-5 sm:px-8">
          <h2 className="font-display text-[28px] sm:text-[32px] font-extrabold tracking-[-0.02em] text-[#141C30]">
            The problems owners tell us about
          </h2>

          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {PEOPLE_RISK_PROBLEMS.map((problem) => (
              <div
                key={problem.title}
                className="rounded-xl border border-[#E3E6EC] bg-white p-6"
              >
                <h3 className="font-display text-[17px] font-bold text-[#141C30]">
                  {problem.title}
                </h3>
                <p className="mt-2.5 text-[14px] leading-[1.6] text-[#4E5970]">
                  {problem.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* What Popli does */}
      <section className="bg-white py-20 border-b border-[#E3E6EC]">
        <div className="max-w-[1160px] mx-auto px-5 sm:px-8">
          <h2 className="font-display text-[28px] sm:text-[32px] font-extrabold tracking-[-0.02em] text-[#141C30]">
            What Popli does
          </h2>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-x-10 gap-y-10">
            {PEOPLE_RISK_SERVICES.map((item) => {
              const Icon = ICONS[item.iconKey];
              return (
                <div key={item.title} className="flex items-start gap-3.5">
                  <span className="mt-0.5 w-9 h-9 rounded-lg bg-[#EEF3EF] text-[#4C6753] flex items-center justify-center shrink-0">
                    <Icon className="w-4 h-4" strokeWidth={1.9} />
                  </span>
                  <div>
                    <h3 className="font-display text-[17px] font-bold text-[#141C30]">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-[14px] leading-[1.6] text-[#4E5970]">
                      {item.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Sample Outcome */}
          <div className="mt-16 pt-12 border-t border-[#E3E6EC]">
            <div className="text-[11.5px] font-semibold uppercase tracking-[0.14em] text-[#5B657A]">
              Sample outcome
            </div>
            <h3 className="mt-2 font-display text-[24px] sm:text-[28px] font-extrabold tracking-[-0.02em] text-[#141C30]">
              Grande Prairie Full-Service Hotel: Lost-time WCB claims reduced by
              42% in 12 months
            </h3>
            <p className="mt-2.5 text-[15px] leading-[1.65] text-[#4E5970] max-w-3xl">
              Our initial risk and benefits audit uncovered three recurring
              housekeeping injury drivers, missing modified-duty protocols, and
              overlapping commercial policy endorsements. After introducing
              ergonomic training, day-one return-to-work plans and a structured
              renewal review, lost-time claims fell by 42% and annual insurance
              terms stabilized.
            </p>
          </div>
        </div>
      </section>

      {/* Inline Assessment Form */}
      <section id="assessment-form" className="bg-[#1D2742] text-white py-20">
        <div className="max-w-[1160px] mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5">
            <h2 className="font-display text-[30px] sm:text-[34px] font-extrabold tracking-[-0.02em] leading-[1.15] text-white">
              Complimentary risk and benefits assessment and benchmarking
            </h2>
            <p className="mt-4 text-[15px] leading-[1.65] text-[#C5CEE0]">
              A no-cost review of your hotel&apos;s safety record, claims
              history, insurance coverage and employee benefits, benchmarked
              against comparable hotels so you can see where you stand. You keep
              the findings, whoever manages your hotel.
            </p>
          </div>

          <div className="lg:col-span-7">
            {submitted ? (
              <div className="rounded-xl bg-[#253152] border border-[#A8C2AE]/40 p-8">
                <div className="flex items-center gap-3 text-[#C8DACB]">
                  <CheckCircle2 className="w-6 h-6 shrink-0" />
                  <h3 className="font-display text-[20px] font-bold text-white">
                    Assessment request received
                  </h3>
                </div>
                <p className="mt-3 text-[14.5px] text-[#C5CEE0] leading-relaxed">
                  Thank you, {name}. Our leadership team will reply to{' '}
                  <strong className="text-white">{email}</strong> within one
                  business day to schedule your complimentary risk and benefits
                  benchmarking review.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setName('');
                    setEmail('');
                    setHotelCity('');
                  }}
                  className="mt-5 text-[13.5px] font-semibold text-[#C8DACB] hover:text-white underline underline-offset-4 cursor-pointer"
                >
                  Submit another property
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="pbr-name"
                      className="block text-[13px] font-medium text-[#CBD4E6] mb-1.5"
                    >
                      Name
                    </label>
                    <input
                      id="pbr-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your full name"
                      className="w-full rounded-md bg-[#263356] border border-white/15 px-3.5 py-2.5 text-[14.5px] text-white placeholder:text-[#8E9BB8] focus:outline-none focus:border-[#A8C2AE]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="pbr-email"
                      className="block text-[13px] font-medium text-[#CBD4E6] mb-1.5"
                    >
                      Email
                    </label>
                    <input
                      id="pbr-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@hotelgroup.com"
                      className="w-full rounded-md bg-[#263356] border border-white/15 px-3.5 py-2.5 text-[14.5px] text-white placeholder:text-[#8E9BB8] focus:outline-none focus:border-[#A8C2AE]"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="pbr-hotel"
                    className="block text-[13px] font-medium text-[#CBD4E6] mb-1.5"
                  >
                    Hotel and city
                  </label>
                  <input
                    id="pbr-hotel"
                    type="text"
                    value={hotelCity}
                    onChange={(e) => setHotelCity(e.target.value)}
                    placeholder="e.g. Best Western Plus, Red Deer AB"
                    className="w-full rounded-md bg-[#263356] border border-white/15 px-3.5 py-2.5 text-[14.5px] text-white placeholder:text-[#8E9BB8] focus:outline-none focus:border-[#A8C2AE]"
                  />
                </div>

                {error && (
                  <p className="text-[13.5px] text-amber-300" role="alert">
                    {error}
                  </p>
                )}

                <button
                  type="submit"
                  className="inline-flex items-center justify-center px-6 py-3 rounded-md bg-[#4B5CC4] hover:bg-[#3D4DB0] text-white text-[14px] font-semibold transition-colors cursor-pointer"
                >
                  Request my assessment
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
