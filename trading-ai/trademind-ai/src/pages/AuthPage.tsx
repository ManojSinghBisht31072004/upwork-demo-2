import {Info} from 'lucide-react';
import {useState} from 'react';
import {useLocation, useNavigate} from 'react-router-dom';
import {useAppState} from '@/context/AppContext';
import type {CourseLevel} from '@/types';
import {isValidEmail, sanitizeText} from '@/utils/formatters';

export default function AuthPage() {
  const location = useLocation();
  const navigate = useNavigate();
  const {loginDemoUser, registerUser} = useAppState();

  const initialMode = location.pathname === '/register' ? 'register' : 'login';
  const [mode, setMode] = useState<'login' | 'register'>(initialMode);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [level, setLevel] = useState<CourseLevel>('Beginner');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!isValidEmail(email)) {
      setError('Please enter a valid email address.');
      return;
    }
    if (password.length < 8) {
      setError('Password must be at least 8 characters long.');
      return;
    }

    if (mode === 'register') {
      const cleanName = sanitizeText(name);
      if (cleanName.length < 2) {
        setError('Please enter your full name (at least 2 characters).');
        return;
      }
      registerUser(cleanName, email.trim(), level);
    } else {
      const inferredName = email.split('@')[0] || 'Student Learner';
      loginDemoUser(inferredName, email.trim());
    }

    navigate('/dashboard');
  };

  const handleInstantDemo = () => {
    loginDemoUser();
    navigate('/dashboard');
  };

  return (
    <div className="mx-auto max-w-md px-4 py-14 sm:px-6">
      <div className="rounded-2xl border border-white/10 bg-[#0D1722] p-6 sm:p-8">
        <div className="grid grid-cols-2 gap-1.5 rounded-lg border border-white/10 bg-[#070D14] p-1">
          <button
            type="button"
            onClick={() => {
              setMode('login');
              setError('');
            }}
            className={`rounded-md py-2 text-xs font-semibold transition-colors ${
              mode === 'login'
                ? 'bg-[#39F05A] text-[#041008]'
                : 'text-slate-300 hover:text-white'
            }`}
          >
            Login
          </button>
          <button
            type="button"
            onClick={() => {
              setMode('register');
              setError('');
            }}
            className={`rounded-md py-2 text-xs font-semibold transition-colors ${
              mode === 'register'
                ? 'bg-[#39F05A] text-[#041008]'
                : 'text-slate-300 hover:text-white'
            }`}
          >
            Create Account
          </button>
        </div>

        <h1 className="mt-6 font-display text-2xl font-bold text-white">
          {mode === 'login' ? 'Sign In to TradeMind AI' : 'Start Learning Free'}
        </h1>
        <p className="mt-1.5 text-xs text-slate-400">
          {mode === 'login'
            ? 'Access your enrolled courses, saved lessons, and simulated portfolio.'
            : 'Create a learner profile to track progress across courses and quizzes.'}
        </p>

        <div className="mt-4 flex items-start gap-2.5 rounded-xl border border-[#16C8F5]/30 bg-[#070D14] p-3 text-xs text-slate-300">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#16C8F5]" />
          <span>
            Prototype Demo Auth: Credentials validate locally in the browser. See README for
            production server authentication setup.
          </span>
        </div>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          {mode === 'register' && (
            <div>
              <label
                htmlFor="auth-name"
                className="block text-xs font-medium text-slate-300"
              >
                Full Name
              </label>
              <input
                id="auth-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Alex Morgan"
                className="mt-1.5 w-full rounded-lg border border-white/15 bg-[#070D14] px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:border-[#39F05A] focus:outline-none"
              />
            </div>
          )}

          <div>
            <label
              htmlFor="auth-email"
              className="block text-xs font-medium text-slate-300"
            >
              Email Address
            </label>
            <input
              id="auth-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="student@example.com"
              className="mt-1.5 w-full rounded-lg border border-white/15 bg-[#070D14] px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:border-[#39F05A] focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="auth-password"
              className="block text-xs font-medium text-slate-300"
            >
              Password (min 8 characters)
            </label>
            <input
              id="auth-password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="mt-1.5 w-full rounded-lg border border-white/15 bg-[#070D14] px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:border-[#39F05A] focus:outline-none"
            />
          </div>

          {mode === 'register' && (
            <div>
              <label
                htmlFor="auth-level"
                className="block text-xs font-medium text-slate-300"
              >
                Current Trading Knowledge
              </label>
              <select
                id="auth-level"
                value={level}
                onChange={(e) => setLevel(e.target.value as CourseLevel)}
                className="mt-1.5 w-full rounded-lg border border-white/15 bg-[#070D14] px-3.5 py-2.5 text-sm text-white focus:border-[#39F05A] focus:outline-none"
              >
                <option value="Beginner">Beginner</option>
                <option value="Intermediate">Intermediate</option>
                <option value="Advanced">Advanced</option>
              </select>
            </div>
          )}

          {error && (
            <p className="text-xs font-medium text-rose-400" role="alert">
              {error}
            </p>
          )}

          <button
            type="submit"
            className="w-full rounded-lg bg-[#39F05A] py-2.5 text-sm font-semibold text-[#041008] hover:bg-[#2CD84C] transition-colors"
          >
            {mode === 'login' ? 'Sign In' : 'Create Student Account'}
          </button>
        </form>

        <div className="mt-5 border-t border-white/10 pt-5">
          <button
            type="button"
            onClick={handleInstantDemo}
            className="w-full rounded-lg border border-white/15 bg-[#070D14] py-2.5 text-xs font-semibold text-slate-200 hover:border-[#39F05A]/50 hover:text-[#39F05A] transition-colors"
          >
            One-Click Demo Student Login
          </button>
        </div>
      </div>
    </div>
  );
}
