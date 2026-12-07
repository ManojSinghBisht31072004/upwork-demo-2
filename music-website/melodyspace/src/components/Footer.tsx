import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Check } from 'lucide-react';
import { APP_CONFIG } from '@/src/config';
import { useApp } from '@/src/context/AppContext';

export function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const { showToast } = useApp();

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !email.includes('@')) {
      showToast('Please enter a valid email address');
      return;
    }
    setSubscribed(true);
    setEmail('');
    showToast('Subscribed to the MelodySpace Studio Dispatch');
  };

  return (
    <footer className="border-t border-[#1A4238] bg-[#102D26] text-[#F8F5EF]">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4 space-y-4">
            <Link to="/" className="inline-flex items-center gap-2.5">
              <img
                src={APP_CONFIG.images.logo}
                alt="MelodySpace"
                className="h-8 w-8 rounded-lg border border-[#F8F5EF]/20"
                referrerPolicy="no-referrer"
              />
              <span className="font-serif text-xl font-semibold tracking-tight text-[#F8F5EF]">
                {APP_CONFIG.name}
              </span>
            </Link>
            <p className="text-sm leading-relaxed text-[#DCE7DD]/85 max-w-sm">
              {APP_CONFIG.tagline} Conservatory-inspired online music education connecting dedicated learners with performing artists worldwide.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-4">
            <div>
              <h3 className="font-sans text-sm font-semibold text-[#F8F5EF] mb-4">Explore</h3>
              <ul className="space-y-2.5 text-sm text-[#DCE7DD]/80">
                <li><Link to="/courses" className="hover:text-[#F8F5EF] transition-colors">Course Catalog</Link></li>
                <li><Link to="/courses?category=Piano" className="hover:text-[#F8F5EF] transition-colors">Piano Studio</Link></li>
                <li><Link to="/courses?category=Guitar" className="hover:text-[#F8F5EF] transition-colors">Guitar Studio</Link></li>
                <li><Link to="/courses?category=Music+Theory" className="hover:text-[#F8F5EF] transition-colors">Music Theory</Link></li>
              </ul>
            </div>

            <div>
              <h3 className="font-sans text-sm font-semibold text-[#F8F5EF] mb-4">Workspaces</h3>
              <ul className="space-y-2.5 text-sm text-[#DCE7DD]/80">
                <li><Link to="/dashboard/student" className="hover:text-[#F8F5EF] transition-colors">Student Dashboard</Link></li>
                <li><Link to="/dashboard/student?section=practice" className="hover:text-[#F8F5EF] transition-colors">Practice Room</Link></li>
                <li><Link to="/dashboard/teacher" className="hover:text-[#F8F5EF] transition-colors">Teacher Studio</Link></li>
                <li><Link to="/dashboard/admin" className="hover:text-[#F8F5EF] transition-colors">Admin Console</Link></li>
              </ul>
            </div>

            <div>
              <h3 className="font-sans text-sm font-semibold text-[#F8F5EF] mb-4">Account</h3>
              <ul className="space-y-2.5 text-sm text-[#DCE7DD]/80">
                <li><Link to="/auth" className="hover:text-[#F8F5EF] transition-colors">Sign In</Link></li>
                <li><Link to="/auth?mode=signup&role=teacher" className="hover:text-[#F8F5EF] transition-colors">Become a Teacher</Link></li>
                <li><Link to="/#pricing" className="hover:text-[#F8F5EF] transition-colors">Membership Plans</Link></li>
              </ul>
            </div>
          </div>

          <div className="lg:col-span-4 space-y-4">
            <h3 className="font-serif text-lg font-medium text-[#F8F5EF]">
              Weekly Studio Dispatch
            </h3>
            <p className="text-sm text-[#DCE7DD]/80 leading-relaxed">
              Practice routines, annotated sheet music excerpts, and upcoming masterclass invitations delivered every Sunday.
            </p>
            {subscribed ? (
              <div className="flex items-center gap-2 rounded-lg border border-[#C47B50]/50 bg-[#1A4238] px-4 py-3 text-sm text-[#F8F5EF]">
                <Check className="h-4 w-4 text-[#C47B50] shrink-0" />
                <span>You are subscribed to the Weekly Studio Dispatch.</span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-2.5">
                <label htmlFor="footer-newsletter" className="sr-only">
                  Email address
                </label>
                <input
                  id="footer-newsletter"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="flex-1 rounded-lg border border-[#DCE7DD]/25 bg-[#0A1E19] px-3.5 py-2.5 text-sm text-[#F8F5EF] placeholder:text-[#DCE7DD]/45 focus:border-[#C47B50] focus:outline-none"
                />
                <button
                  type="submit"
                  className="rounded-lg bg-[#C47B50] px-4 py-2.5 text-sm font-medium text-[#F8F5EF] transition-colors hover:bg-[#A86239] whitespace-nowrap shrink-0"
                >
                  Subscribe
                </button>
              </form>
            )}
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-[#DCE7DD]/15 pt-8 text-xs text-[#DCE7DD]/65 sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} MelodySpace Music Education Inc. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <Link to="/courses" className="hover:text-[#F8F5EF]">Academic Standards</Link>
            <Link to="/auth" className="hover:text-[#F8F5EF]">Demo Accounts</Link>
            <span>Vienna · Boston · London</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
