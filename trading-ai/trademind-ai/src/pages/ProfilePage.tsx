import {CheckCircle2, Shield, User} from 'lucide-react';
import {useState} from 'react';
import {Link} from 'react-router-dom';
import {useAppState} from '@/context/AppContext';
import type {CourseLevel} from '@/types';
import {isValidEmail, sanitizeText} from '@/utils/formatters';

export default function ProfilePage() {
  const {user, updateProfile, logout, resetAllLocalData} = useAppState();
  const [name, setName] = useState(user?.name || '');
  const [email, setEmail] = useState(user?.email || '');
  const [level, setLevel] = useState<CourseLevel>(user?.experienceLevel || 'Beginner');
  const [goal, setGoal] = useState(user?.learningGoal || '');
  const [emailDigest, setEmailDigest] = useState(Boolean(user?.emailDigest));
  const [error, setError] = useState('');
  const [saved, setSaved] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanName = sanitizeText(name);
    const cleanEmail = email.trim();

    if (cleanName.length < 2) {
      setError('Please enter a display name of at least 2 characters.');
      return;
    }
    if (!isValidEmail(cleanEmail)) {
      setError('Please enter a valid email address.');
      return;
    }

    setError('');
    updateProfile({
      name: cleanName,
      email: cleanEmail,
      experienceLevel: level,
      learningGoal: sanitizeText(goal),
      emailDigest,
    });
    setSaved(true);
    window.setTimeout(() => setSaved(false), 3000);
  };

  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-sm font-semibold text-[#39F05A]">Learner Account</p>
          <h1 className="mt-1 font-display text-3xl font-bold text-white">
            User Profile &amp; Preferences
          </h1>
        </div>
        <Link
          to="/dashboard"
          className="rounded-lg border border-white/15 px-4 py-2 text-xs font-medium text-slate-200 hover:border-white/30"
        >
          Back to Dashboard
        </Link>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-12">
        <aside className="md:col-span-4 space-y-4">
          <div className="rounded-2xl border border-white/10 bg-[#0D1722] p-6">
            <div className="flex h-14 w-14 items-center justify-center rounded-xl border border-[#39F05A]/40 bg-[#39F05A]/10 text-[#39F05A]">
              <User className="h-7 w-7" />
            </div>
            <h2 className="mt-4 font-display text-lg font-bold text-white">
              {user?.name}
            </h2>
            <p className="text-xs text-slate-400">{user?.email}</p>
            <div className="mt-4 border-t border-white/10 pt-4 text-xs text-slate-400 space-y-1.5">
              <div className="flex justify-between">
                <span>Role</span>
                <span className="font-semibold text-[#16C8F5] capitalize">
                  {user?.role}
                </span>
              </div>
              <div className="flex justify-between">
                <span>Track Level</span>
                <span className="text-slate-200">{user?.experienceLevel}</span>
              </div>
              <div className="flex justify-between">
                <span>Member Since</span>
                <span className="font-mono text-slate-200">{user?.joinedAt}</span>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-white/10 bg-[#0D1722] p-5 text-xs text-slate-400 space-y-3">
            <div className="flex items-center gap-2 font-semibold text-white">
              <Shield className="h-4 w-4 text-[#16C8F5]" />
              <span>Local Demo Storage</span>
            </div>
            <p className="leading-relaxed">
              Changes persist in browser storage for this prototype. You can reset all
              courses and simulator data back to defaults below.
            </p>
            <div className="flex flex-col gap-2 pt-1">
              <button
                type="button"
                onClick={resetAllLocalData}
                className="rounded-lg border border-white/15 px-3 py-2 text-left text-xs font-medium text-slate-300 hover:border-amber-400/50 hover:text-amber-300"
              >
                Restore Default Demo Data
              </button>
              <button
                type="button"
                onClick={logout}
                className="rounded-lg border border-rose-500/30 px-3 py-2 text-left text-xs font-medium text-rose-300 hover:bg-rose-500/10"
              >
                Sign Out
              </button>
            </div>
          </div>
        </aside>

        <section className="md:col-span-8 rounded-2xl border border-white/10 bg-[#0D1722] p-6 sm:p-8">
          <h2 className="font-display text-xl font-bold text-white">
            Edit Learner Details
          </h2>

          <form onSubmit={handleSubmit} className="mt-6 space-y-5">
            <div>
              <label
                htmlFor="prof-name"
                className="block text-xs font-medium text-slate-300"
              >
                Full Name
              </label>
              <input
                id="prof-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="mt-1.5 w-full rounded-lg border border-white/15 bg-[#070D14] px-4 py-2.5 text-sm text-white focus:border-[#39F05A] focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="prof-email"
                className="block text-xs font-medium text-slate-300"
              >
                Email Address
              </label>
              <input
                id="prof-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="mt-1.5 w-full rounded-lg border border-white/15 bg-[#070D14] px-4 py-2.5 text-sm text-white focus:border-[#39F05A] focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="prof-level"
                className="block text-xs font-medium text-slate-300"
              >
                Experience Level
              </label>
              <select
                id="prof-level"
                value={level}
                onChange={(e) => setLevel(e.target.value as CourseLevel)}
                className="mt-1.5 w-full rounded-lg border border-white/15 bg-[#070D14] px-4 py-2.5 text-sm text-white focus:border-[#39F05A] focus:outline-none"
              >
                <option value="Beginner">Beginner</option>
                <option value="Intermediate">Intermediate</option>
                <option value="Advanced">Advanced</option>
              </select>
            </div>

            <div>
              <label
                htmlFor="prof-goal"
                className="block text-xs font-medium text-slate-300"
              >
                Primary Learning Goal
              </label>
              <textarea
                id="prof-goal"
                rows={3}
                value={goal}
                onChange={(e) => setGoal(e.target.value)}
                className="mt-1.5 w-full rounded-lg border border-white/15 bg-[#070D14] px-4 py-2.5 text-sm text-white focus:border-[#39F05A] focus:outline-none"
              />
            </div>

            <label className="flex items-center gap-3 text-xs text-slate-300 cursor-pointer">
              <input
                type="checkbox"
                checked={emailDigest}
                onChange={(e) => setEmailDigest(e.target.checked)}
                className="accent-[#39F05A]"
              />
              <span>Receive weekly study summary preferences (demo setting)</span>
            </label>

            {error && (
              <p className="text-xs font-medium text-rose-400" role="alert">
                {error}
              </p>
            )}

            {saved && (
              <div className="flex items-center gap-2 text-xs font-medium text-[#39F05A]">
                <CheckCircle2 className="h-4 w-4" />
                <span>Profile updated successfully.</span>
              </div>
            )}

            <button
              type="submit"
              className="rounded-lg bg-[#39F05A] px-6 py-2.5 text-sm font-semibold text-[#041008] hover:bg-[#2CD84C] transition-colors"
            >
              Save Profile
            </button>
          </form>
        </section>
      </div>
    </div>
  );
}
