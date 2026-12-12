import {
  Bookmark,
  BookOpen,
  LayoutDashboard,
  LineChart,
  LogOut,
  Settings,
} from 'lucide-react';
import {useState} from 'react';
import {Link} from 'react-router-dom';
import CourseCard from '@/components/CourseCard';
import MarketAreaChart from '@/components/MarketAreaChart';
import {useAppState} from '@/context/AppContext';
import {COURSES} from '@/data/coursesData';
import {formatCurrency, formatSignedCurrency, sanitizeText} from '@/utils/formatters';

type SidebarSection = 'overview' | 'learning' | 'saved' | 'portfolio' | 'settings';

export default function DashboardPage() {
  const {
    user,
    enrolledCourseIds,
    savedCourseIds,
    completedLessonIds,
    quizScores,
    activities,
    virtualCash,
    positions,
    transactions,
    stocks,
    updateProfile,
    logout,
  } = useAppState();

  const [section, setSection] = useState<SidebarSection>('overview');
  const [learningTab, setLearningTab] = useState<'enrolled' | 'lessons' | 'activity'>(
    'enrolled'
  );
  const [portfolioTab, setPortfolioTab] = useState<'positions' | 'history'>('positions');

  const [profileName, setProfileName] = useState(user?.name || '');
  const [profileGoal, setProfileGoal] = useState(user?.learningGoal || '');
  const [profileSavedMsg, setProfileSavedMsg] = useState('');

  const enrolledCourses = COURSES.filter((c) => enrolledCourseIds.includes(c.id));
  const savedCourses = COURSES.filter((c) => savedCourseIds.includes(c.id));

  const totalLessonsCount = COURSES.reduce((acc, c) => acc + c.lessons.length, 0);
  const scoreValues = Object.values(quizScores);
  const avgQuizScore =
    scoreValues.length > 0
      ? Math.round(scoreValues.reduce((a, b) => a + b, 0) / scoreValues.length)
      : 0;

  const positionsValue = positions.reduce((acc, pos) => {
    const st = stocks.find((s) => s.symbol === pos.symbol);
    const px = st
      ? st.candles[st.candles.length - 1]?.close || st.basePrice
      : pos.avgPrice;
    return acc + pos.shares * px;
  }, 0);
  const costBasis = positions.reduce((acc, pos) => acc + pos.shares * pos.avgPrice, 0);
  const unrealizedPnl = positionsValue - costBasis;
  const totalSimEquity = virtualCash + positionsValue;

  const completedLessonDetails = COURSES.flatMap((course) =>
    course.lessons
      .filter((lesson) => completedLessonIds.includes(lesson.id))
      .map((lesson) => ({
        courseId: course.id,
        courseTitle: course.title,
        ...lesson,
      }))
  );

  const sidebarItems: Array<{
    id: SidebarSection;
    label: string;
    icon: typeof LayoutDashboard;
  }> = [
    {id: 'overview', label: 'Overview', icon: LayoutDashboard},
    {id: 'learning', label: 'My Learning', icon: BookOpen},
    {id: 'saved', label: 'Saved Courses', icon: Bookmark},
    {id: 'portfolio', label: 'Paper Portfolio', icon: LineChart},
    {id: 'settings', label: 'Profile Settings', icon: Settings},
  ];

  const handleSaveSettings = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanName = sanitizeText(profileName);
    if (!cleanName) return;
    updateProfile({
      name: cleanName,
      learningGoal: sanitizeText(profileGoal),
    });
    setProfileSavedMsg('Profile preferences updated.');
    window.setTimeout(() => setProfileSavedMsg(''), 3000);
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Clean 5-Item Sidebar */}
        <aside className="lg:col-span-3">
          <div className="rounded-2xl border border-white/10 bg-[#0D1722] p-4">
            <div className="border-b border-white/10 pb-4 px-2">
              <div className="text-xs font-medium text-[#39F05A]">
                Student Workspace ({user?.role})
              </div>
              <div className="mt-1 font-display text-lg font-bold text-white truncate">
                {user?.name}
              </div>
              <div className="text-xs text-slate-400 truncate">{user?.email}</div>
            </div>

            <nav aria-label="Dashboard navigation" className="mt-4 space-y-1">
              {sidebarItems.map((item) => {
                const Icon = item.icon;
                const active = section === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setSection(item.id)}
                    className={`flex w-full items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors ${
                      active
                        ? 'bg-[#39F05A] text-[#041008] font-semibold'
                        : 'text-slate-300 hover:bg-white/5 hover:text-white'
                    }`}
                  >
                    <Icon className="h-4 w-4 shrink-0" />
                    <span className="truncate">{item.label}</span>
                  </button>
                );
              })}
            </nav>

            <div className="mt-6 border-t border-white/10 pt-4">
              <button
                type="button"
                onClick={logout}
                className="flex w-full items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium text-slate-400 hover:bg-white/5 hover:text-rose-300 transition-colors"
              >
                <LogOut className="h-4 w-4 shrink-0" />
                <span>Sign Out</span>
              </button>
            </div>
          </div>
        </aside>

        {/* Main Content Viewport */}
        <div className="lg:col-span-9 space-y-6">
          {/* Section 1: Overview */}
          {section === 'overview' && (
            <>
              <div className="rounded-2xl border border-white/10 bg-[#0D1722] p-6 sm:p-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <h1 className="font-display text-2xl font-bold text-white sm:text-3xl">
                    Welcome back, {user?.name.split(' ')[0]}
                  </h1>
                  <p className="mt-1 text-sm text-slate-400">
                    Goal: {user?.learningGoal}
                  </p>
                </div>
                <div className="flex flex-wrap gap-3 shrink-0">
                  <Link
                    to="/courses"
                    className="rounded-lg bg-[#39F05A] px-4 py-2 text-xs font-semibold text-[#041008] hover:bg-[#2CD84C]"
                  >
                    Resume Courses
                  </Link>
                  <Link
                    to="/simulator"
                    className="rounded-lg border border-white/15 px-4 py-2 text-xs font-medium text-slate-200 hover:border-white/30"
                  >
                    Open Simulator
                  </Link>
                </div>
              </div>

              {/* 4 KPI Cards */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                <div className="rounded-xl border border-white/10 bg-[#0D1722] p-5">
                  <div className="text-xs text-slate-400">Courses Enrolled</div>
                  <div className="mt-1.5 font-mono text-2xl font-bold text-white tabular-nums">
                    {enrolledCourses.length}
                  </div>
                </div>
                <div className="rounded-xl border border-white/10 bg-[#0D1722] p-5">
                  <div className="text-xs text-slate-400">Lessons Completed</div>
                  <div className="mt-1.5 font-mono text-2xl font-bold text-[#39F05A] tabular-nums">
                    {completedLessonIds.length} / {totalLessonsCount}
                  </div>
                </div>
                <div className="rounded-xl border border-white/10 bg-[#0D1722] p-5">
                  <div className="text-xs text-slate-400">Avg Quiz Score</div>
                  <div className="mt-1.5 font-mono text-2xl font-bold text-[#16C8F5] tabular-nums">
                    {avgQuizScore}%
                  </div>
                </div>
                <div className="rounded-xl border border-white/10 bg-[#0D1722] p-5">
                  <div className="text-xs text-slate-400">Sim Portfolio Equity</div>
                  <div className="mt-1.5 font-mono text-2xl font-bold text-white tabular-nums">
                    {formatCurrency(totalSimEquity)}
                  </div>
                </div>
              </div>

              {/* Progress + Activity Split */}
              <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
                <div className="lg:col-span-7 rounded-2xl border border-white/10 bg-[#0D1722] p-6">
                  <div className="flex items-center justify-between">
                    <h2 className="font-display text-lg font-bold text-white">
                      Simulated Equity Curve Preview
                    </h2>
                    <span className="font-mono text-xs text-[#39F05A] tabular-nums">
                      {formatSignedCurrency(unrealizedPnl)} open P&amp;L
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-slate-400">
                    Track paper trading progress alongside curriculum completion.
                  </p>
                  <div className="mt-4">
                    <MarketAreaChart
                      points={[98400, 99100, 98950, 99600, 100250, 100120, totalSimEquity]}
                      height={140}
                      positive={totalSimEquity >= 100000}
                    />
                  </div>
                </div>

                <div className="lg:col-span-5 rounded-2xl border border-white/10 bg-[#0D1722] p-6">
                  <h2 className="font-display text-lg font-bold text-white">
                    Recent Learning Activity
                  </h2>
                  <ul className="mt-4 space-y-3">
                    {activities.slice(0, 4).map((act) => (
                      <li
                        key={act.id}
                        className="border-b border-white/10 pb-3 last:border-b-0 last:pb-0"
                      >
                        <div className="flex items-center justify-between gap-2 text-xs">
                          <span className="font-semibold text-white">{act.title}</span>
                          <span className="text-slate-500">{act.timestamp}</span>
                        </div>
                        <p className="mt-0.5 text-xs text-slate-400">{act.detail}</p>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </>
          )}

          {/* Section 2: My Learning (Horizontal Tabs) */}
          {section === 'learning' && (
            <div className="rounded-2xl border border-white/10 bg-[#0D1722] p-6">
              <h1 className="font-display text-2xl font-bold text-white">My Learning</h1>
              <div className="mt-4 flex flex-wrap gap-2 border-b border-white/10 pb-3">
                {(
                  [
                    {id: 'enrolled', label: `Enrolled Courses (${enrolledCourses.length})`},
                    {
                      id: 'lessons',
                      label: `Completed Lessons (${completedLessonDetails.length})`,
                    },
                    {id: 'activity', label: 'Recent Activity'},
                  ] as const
                ).map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setLearningTab(tab.id)}
                    className={`rounded-lg px-4 py-2 text-xs font-semibold transition-colors ${
                      learningTab === tab.id
                        ? 'bg-[#39F05A] text-[#041008]'
                        : 'text-slate-300 hover:bg-white/5'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              {learningTab === 'enrolled' && (
                <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
                  {enrolledCourses.length === 0 ? (
                    <div className="col-span-full py-10 text-center text-sm text-slate-400">
                      You have not enrolled in any courses yet.{' '}
                      <Link to="/courses" className="text-[#39F05A] underline">
                        Browse Catalogue
                      </Link>
                    </div>
                  ) : (
                    enrolledCourses.map((course) => (
                      <CourseCard key={course.id} course={course} showProgress />
                    ))
                  )}
                </div>
              )}

              {learningTab === 'lessons' && (
                <div className="mt-6 space-y-3">
                  {completedLessonDetails.length === 0 ? (
                    <p className="py-8 text-center text-sm text-slate-400">
                      No completed lessons recorded yet.
                    </p>
                  ) : (
                    completedLessonDetails.map((lesson) => (
                      <div
                        key={lesson.id}
                        className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-white/10 bg-[#070D14] p-4"
                      >
                        <div>
                          <div className="text-xs text-[#39F05A]">{lesson.courseTitle}</div>
                          <div className="text-sm font-semibold text-white">
                            {lesson.title}
                          </div>
                        </div>
                        <Link
                          to={`/courses/${lesson.courseId}`}
                          className="text-xs font-semibold text-[#16C8F5] hover:underline"
                        >
                          Review Module →
                        </Link>
                      </div>
                    ))
                  )}
                </div>
              )}

              {learningTab === 'activity' && (
                <ul className="mt-6 space-y-3">
                  {activities.map((act) => (
                    <li
                      key={act.id}
                      className="flex items-center justify-between rounded-xl border border-white/10 bg-[#070D14] p-4 text-xs"
                    >
                      <div>
                        <div className="font-semibold text-white">{act.title}</div>
                        <div className="mt-0.5 text-slate-400">{act.detail}</div>
                      </div>
                      <span className="text-slate-500">{act.timestamp}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          )}

          {/* Section 3: Saved Courses */}
          {section === 'saved' && (
            <div className="rounded-2xl border border-white/10 bg-[#0D1722] p-6">
              <div className="flex items-center justify-between">
                <h1 className="font-display text-2xl font-bold text-white">
                  Saved Courses
                </h1>
                <Link to="/courses" className="text-xs font-semibold text-[#39F05A]">
                  Explore More →
                </Link>
              </div>
              {savedCourses.length === 0 ? (
                <p className="py-12 text-center text-sm text-slate-400">
                  Your saved courses list is empty. Bookmark any course card to store it
                  here.
                </p>
              ) : (
                <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
                  {savedCourses.map((course) => (
                    <CourseCard key={course.id} course={course} showProgress />
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Section 4: Virtual Trading Portfolio */}
          {section === 'portfolio' && (
            <div className="rounded-2xl border border-white/10 bg-[#0D1722] p-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h1 className="font-display text-2xl font-bold text-white">
                    Virtual Trading Portfolio (Simulated)
                  </h1>
                  <p className="mt-1 text-xs text-slate-400">
                    Cash: {formatCurrency(virtualCash)} · Equity:{' '}
                    {formatCurrency(totalSimEquity)}
                  </p>
                </div>
                <Link
                  to="/simulator"
                  className="rounded-lg bg-[#39F05A] px-4 py-2 text-xs font-semibold text-[#041008]"
                >
                  Open Simulator
                </Link>
              </div>

              <div className="mt-5 flex gap-2 border-b border-white/10 pb-3">
                <button
                  type="button"
                  onClick={() => setPortfolioTab('positions')}
                  className={`rounded-lg px-4 py-2 text-xs font-semibold ${
                    portfolioTab === 'positions'
                      ? 'bg-[#39F05A] text-[#041008]'
                      : 'text-slate-300 hover:bg-white/5'
                  }`}
                >
                  Open Positions ({positions.length})
                </button>
                <button
                  type="button"
                  onClick={() => setPortfolioTab('history')}
                  className={`rounded-lg px-4 py-2 text-xs font-semibold ${
                    portfolioTab === 'history'
                      ? 'bg-[#39F05A] text-[#041008]'
                      : 'text-slate-300 hover:bg-white/5'
                  }`}
                >
                  Trade History ({transactions.length})
                </button>
              </div>

              {portfolioTab === 'positions' ? (
                positions.length === 0 ? (
                  <p className="py-10 text-center text-sm text-slate-400">
                    No open simulated holdings right now.
                  </p>
                ) : (
                  <div className="mt-4 overflow-x-auto">
                    <table className="w-full text-left text-xs">
                      <thead>
                        <tr className="border-b border-white/10 text-slate-400">
                          <th className="py-2.5 pr-4">Symbol</th>
                          <th className="py-2.5 px-4 text-right">Shares</th>
                          <th className="py-2.5 px-4 text-right">Avg Price</th>
                          <th className="py-2.5 pl-4 text-right">Unrealized P&amp;L</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-white/5 font-mono tabular-nums">
                        {positions.map((p) => {
                          const st = stocks.find((s) => s.symbol === p.symbol);
                          const px = st
                            ? st.candles[st.candles.length - 1]?.close || st.basePrice
                            : p.avgPrice;
                          const pnl = (px - p.avgPrice) * p.shares;
                          return (
                            <tr key={p.symbol}>
                              <td className="py-3 pr-4 font-semibold text-white">
                                {p.symbol}
                              </td>
                              <td className="py-3 px-4 text-right text-slate-200">
                                {p.shares}
                              </td>
                              <td className="py-3 px-4 text-right text-slate-300">
                                {formatCurrency(p.avgPrice)}
                              </td>
                              <td
                                className={`py-3 pl-4 text-right font-semibold ${
                                  pnl >= 0 ? 'text-[#39F05A]' : 'text-rose-400'
                                }`}
                              >
                                {formatSignedCurrency(pnl)}
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                )
              ) : (
                <div className="mt-4 overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead>
                      <tr className="border-b border-white/10 text-slate-400">
                        <th className="py-2.5 pr-4">Time</th>
                        <th className="py-2.5 px-4">Side</th>
                        <th className="py-2.5 px-4">Ticker</th>
                        <th className="py-2.5 px-4 text-right">Shares</th>
                        <th className="py-2.5 pl-4 text-right">Total</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/5 font-mono tabular-nums">
                      {transactions.map((tx) => (
                        <tr key={tx.id}>
                          <td className="py-3 pr-4 text-slate-400">{tx.timestamp}</td>
                          <td
                            className={`py-3 px-4 font-semibold ${
                              tx.side === 'BUY' ? 'text-[#39F05A]' : 'text-rose-400'
                            }`}
                          >
                            {tx.side}
                          </td>
                          <td className="py-3 px-4 text-white">{tx.symbol}</td>
                          <td className="py-3 px-4 text-right text-slate-200">
                            {tx.shares}
                          </td>
                          <td className="py-3 pl-4 text-right text-white">
                            {formatCurrency(tx.total)}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          )}

          {/* Section 5: Profile Settings */}
          {section === 'settings' && (
            <div className="rounded-2xl border border-white/10 bg-[#0D1722] p-6 sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h1 className="font-display text-2xl font-bold text-white">
                    Profile Settings
                  </h1>
                  <p className="mt-1 text-xs text-slate-400">
                    Quick learner configuration. Visit full profile page for account
                    controls.
                  </p>
                </div>
                <Link
                  to="/profile"
                  className="text-xs font-semibold text-[#16C8F5] hover:underline"
                >
                  Open Full Profile Page →
                </Link>
              </div>

              <form onSubmit={handleSaveSettings} className="mt-6 max-w-lg space-y-4">
                <div>
                  <label
                    htmlFor="dash-name"
                    className="block text-xs font-medium text-slate-300"
                  >
                    Display Name
                  </label>
                  <input
                    id="dash-name"
                    type="text"
                    value={profileName}
                    onChange={(e) => setProfileName(e.target.value)}
                    className="mt-1.5 w-full rounded-lg border border-white/15 bg-[#070D14] px-3.5 py-2.5 text-sm text-white focus:border-[#39F05A] focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="dash-goal"
                    className="block text-xs font-medium text-slate-300"
                  >
                    Learning Objective
                  </label>
                  <input
                    id="dash-goal"
                    type="text"
                    value={profileGoal}
                    onChange={(e) => setProfileGoal(e.target.value)}
                    className="mt-1.5 w-full rounded-lg border border-white/15 bg-[#070D14] px-3.5 py-2.5 text-sm text-white focus:border-[#39F05A] focus:outline-none"
                  />
                </div>
                {profileSavedMsg && (
                  <p className="text-xs font-medium text-[#39F05A]">{profileSavedMsg}</p>
                )}
                <button
                  type="submit"
                  className="rounded-lg bg-[#39F05A] px-5 py-2.5 text-sm font-semibold text-[#041008] hover:bg-[#2CD84C]"
                >
                  Save Changes
                </button>
              </form>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
