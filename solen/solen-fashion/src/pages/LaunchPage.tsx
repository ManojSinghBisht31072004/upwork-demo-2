import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check } from 'lucide-react';
import { BRAND_CONFIG } from '../config/brand';
import { PRODUCTS } from '../data/products';
import { SafeImage } from '../components/SafeImage';

interface CountdownParts {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

function getCountdown(): CountdownParts {
  const target = new Date(BRAND_CONFIG.launchDateIso).getTime();
  const now = Date.now();
  const diff = Math.max(0, target - now);

  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

export function LaunchPage() {
  const [countdown, setCountdown] = useState<CountdownParts>(getCountdown);
  const [email, setEmail] = useState('');
  const [firstName, setFirstName] = useState('');
  const [joined, setJoined] = useState(false);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setCountdown(getCountdown());
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  const handleJoin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !email.includes('@')) return;
    setJoined(true);
  };

  const previewPieces = PRODUCTS.slice(0, 3);

  return (
    <div>
      {/* Mobile-First Full-Width Launch Hero */}
      <section className="relative min-h-[78vh] flex items-center bg-[#1C1B19] text-[#F7F5F0] overflow-hidden">
        <div className="absolute inset-0">
          <SafeImage
            src="/images/hero-socal-editorial.jpg"
            alt="SOLEN Capsule 01 California Coastal Launch"
            loading="eager"
            className="w-full h-full object-cover"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-b from-black/65 via-black/55 to-black/80"
          />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center space-y-8">
          <p className="text-xs tracking-[0.22em] uppercase text-[#DDD5C7]">
            {BRAND_CONFIG.name} · Founding Drop · {BRAND_CONFIG.location}
          </p>

          <h1 className="font-editorial text-4xl sm:text-5xl lg:text-6xl leading-[1.08]">
            Capsule 01: Built for Quiet Strength.
          </h1>

          <p className="text-base sm:text-lg text-[#EDE8DF]/90 max-w-xl mx-auto leading-relaxed">
            Small-batch heavyweight tees, brushed French terry, and daily wellness
            essentials. Founding waitlist members receive 48-hour private access and
            15% off launch orders.
          </p>

          {/* Visual Countdown Demonstration */}
          <div className="pt-2">
            <p className="text-[11px] tracking-[0.2em] uppercase text-[#A8844C] mb-3">
              Public Release Countdown (Demonstration)
            </p>
            <div className="inline-grid grid-cols-4 gap-3 sm:gap-5 bg-black/45 backdrop-blur-md border border-white/15 px-5 sm:px-8 py-4">
              {[
                { label: 'Days', value: countdown.days },
                { label: 'Hours', value: countdown.hours },
                { label: 'Mins', value: countdown.minutes },
                { label: 'Secs', value: countdown.seconds },
              ].map((unit) => (
                <div key={unit.label} className="text-center min-w-[54px] sm:min-w-[68px]">
                  <div className="font-editorial text-3xl sm:text-4xl text-[#F7F5F0] tabular-nums">
                    {String(unit.value).padStart(2, '0')}
                  </div>
                  <div className="text-[10px] tracking-[0.16em] uppercase text-[#A69C8D] mt-1">
                    {unit.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Early Access Waitlist Form */}
          <div className="max-w-lg mx-auto pt-2">
            {joined ? (
              <div className="bg-[#F7F5F0] text-[#1C1B19] p-6 text-left flex items-start gap-3.5 shadow-xl">
                <Check className="w-5 h-5 text-[#4F5E4E] shrink-0 mt-0.5" />
                <div className="space-y-1.5">
                  <p className="text-sm font-semibold">
                    Welcome{firstName ? `, ${firstName}` : ''}. Your early access is reserved.
                  </p>
                  <p className="text-xs text-[#575148]">
                    Demo Founding Code:{' '}
                    <span className="font-mono font-semibold text-[#1C1B19]">
                      SOLEN15
                    </span>
                    . You can preview and test the prototype collection right now.
                  </p>
                  <Link
                    to="/shop"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-[#1C1B19] underline pt-1"
                  >
                    <span>Preview Capsule 01</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            ) : (
              <form
                onSubmit={handleJoin}
                className="bg-black/45 backdrop-blur-md border border-white/15 p-4 sm:p-5 space-y-3"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <input
                    type="text"
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}
                    placeholder="First name"
                    aria-label="First name"
                    className="bg-white/10 border border-white/20 px-4 py-3 text-sm text-[#F7F5F0] placeholder:text-[#A69C8D] focus:outline-none focus:border-[#A8844C] min-h-[44px]"
                  />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Email address"
                    aria-label="Email address"
                    className="bg-white/10 border border-white/20 px-4 py-3 text-sm text-[#F7F5F0] placeholder:text-[#A69C8D] focus:outline-none focus:border-[#A8844C] min-h-[44px]"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full py-3.5 px-6 bg-[#F7F5F0] text-[#1C1B19] text-xs font-semibold tracking-[0.16em] uppercase hover:bg-[#DDD5C7] transition-colors cursor-pointer min-h-[44px]"
                >
                  Request Private Launch Access
                </button>
                <p className="text-[11px] text-[#A69C8D]">
                  Prototype waitlist demonstration · No spam, unsubscribe anytime.
                </p>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* Capsule Preview Strip */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 space-y-10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[#1C1B19]/10 pb-5">
          <div>
            <p className="text-xs tracking-[0.18em] uppercase text-[#8C8275]">
              First Release Preview
            </p>
            <h2 className="font-editorial text-3xl text-[#1C1B19] mt-1">
              Inside Capsule 01
            </h2>
          </div>
          <Link
            to="/shop"
            className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.14em] uppercase text-[#1C1B19] hover:text-[#A8844C]"
          >
            <span>Explore Full Catalog</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {previewPieces.map((item) => (
            <Link
              key={item.id}
              to={`/product/${item.slug}`}
              className="group block bg-[#EDE8DF] border border-[#1C1B19]/8 overflow-hidden"
            >
              <div className="aspect-[4/3] overflow-hidden">
                <SafeImage
                  src={item.colors[0].image}
                  alt={item.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </div>
              <div className="p-5 flex items-baseline justify-between gap-3">
                <div>
                  <h3 className="text-sm font-semibold text-[#1C1B19]">
                    {item.name}
                  </h3>
                  <p className="text-xs text-[#6B645B] mt-0.5">{item.subtitle}</p>
                </div>
                <span className="text-sm font-semibold tabular-nums text-[#1C1B19]">
                  ${item.price}
                </span>
              </div>
            </Link>
          ))}
        </div>

        <div className="pt-4 flex flex-wrap items-center justify-between gap-4 border-t border-[#1C1B19]/10 text-xs text-[#6B645B]">
          <span>Follow launch teasers: {BRAND_CONFIG.socialHandle}</span>
          <Link
            to="/brand?tab=social"
            className="font-semibold text-[#1C1B19] underline underline-offset-4 hover:text-[#A8844C]"
          >
            View Instagram & Canva Launch Assets
          </Link>
        </div>
      </section>
    </div>
  );
}
