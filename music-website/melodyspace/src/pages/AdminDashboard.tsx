import { useMemo, useState } from 'react';
import {
  BarChart3,
  BookOpen,
  Check,
  Download,
  LayoutDashboard,
  Users,
  X,
} from 'lucide-react';
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { useApp } from '@/src/context/AppContext';
import { INSTRUMENT_CATEGORIES, PLATFORM_REVENUE_DATA } from '@/src/data/mockData';
import { DashboardShell, type SidebarSectionItem } from '@/src/components/DashboardShell';
import { HorizontalTabs } from '@/src/components/HorizontalTabs';

const ADMIN_SECTIONS: SidebarSectionItem[] = [
  { id: 'overview', label: 'Overview', icon: LayoutDashboard },
  { id: 'courses', label: 'Courses', icon: BookOpen },
  { id: 'directory', label: 'Directory', icon: Users },
  { id: 'reports', label: 'Reports', icon: BarChart3 },
];

export function AdminDashboard() {
  const {
    users,
    courses,
    enrollments,
    setCourseApprovalStatus,
    toggleCourseFeatured,
    toggleTeacherVerification,
    showToast,
  } = useApp();

  const [activeSection, setActiveSection] = useState('overview');
  const [coursesTab, setCoursesTab] = useState('approvals');
  const [directoryTab, setDirectoryTab] = useState('teachers');
  const [reportsTab, setReportsTab] = useState('revenue');

  const teachers = useMemo(() => users.filter((u) => u.role === 'teacher'), [users]);
  const students = useMemo(() => users.filter((u) => u.role === 'student'), [users]);
  const pendingCourses = useMemo(
    () => courses.filter((c) => c.status === 'pending_approval'),
    [courses]
  );

  const categoryChartData = useMemo(
    () =>
      INSTRUMENT_CATEGORIES.map((cat) => ({
        category: cat.replace('Music ', '').replace(' Training', ''),
        enrollments: courses
          .filter((c) => c.category === cat)
          .reduce((sum, c) => sum + c.enrolledCount, 0),
      })),
    [courses]
  );

  const sectionMeta: Record<string, { title: string; subtitle: string }> = {
    overview: {
      title: 'Platform Operations Overview',
      subtitle: 'Monitor registered members, course quality reviews, and recurring platform revenue.',
    },
    courses: {
      title: 'Course Governance',
      subtitle: 'Review newly submitted courses and curate featured homepage selections.',
    },
    directory: {
      title: 'Faculty & Student Directory',
      subtitle: 'Verify professional music teachers and review student engagement.',
    },
    reports: {
      title: 'Reports & Analytics',
      subtitle: 'Financial performance and instrument discipline demand across MelodySpace.',
    },
  };

  return (
    <DashboardShell
      roleLabel="Admin Console"
      sections={ADMIN_SECTIONS}
      activeSection={activeSection}
      onSelectSection={setActiveSection}
      pageTitle={sectionMeta[activeSection].title}
      pageSubtitle={sectionMeta[activeSection].subtitle}
      headerAction={
        <button
          type="button"
          onClick={() => showToast('Exported MelodySpace Q4 Operations Report (CSV)')}
          className="hidden sm:inline-flex items-center gap-1.5 rounded-lg border border-[#102D26] px-3.5 py-2 text-xs font-medium text-[#102D26] hover:bg-[#102D26] hover:text-[#F8F5EF] whitespace-nowrap"
        >
          <Download className="h-3.5 w-3.5" />
          Export Report
        </button>
      }
    >
      {/* SECTION 1: OVERVIEW */}
      {activeSection === 'overview' && (
        <div className="space-y-8">
          <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
            <div className="rounded-xl border border-[#E5E0D6] bg-white p-5">
              <p className="text-xs text-[#555E58]">Registered Users</p>
              <p className="mt-2 font-serif text-3xl font-medium text-[#102D26] tabular-nums">
                18,540
              </p>
              <p className="mt-1 text-xs text-[#555E58]">
                {students.length} demo students · {teachers.length} faculty
              </p>
            </div>
            <div className="rounded-xl border border-[#E5E0D6] bg-white p-5">
              <p className="text-xs text-[#555E58]">Active Courses</p>
              <p className="mt-2 font-serif text-3xl font-medium text-[#102D26] tabular-nums">
                {courses.filter((c) => c.status === 'published').length}
              </p>
              <p className="mt-1 text-xs text-[#C47B50]">
                {pendingCourses.length} awaiting approval
              </p>
            </div>
            <div className="rounded-xl border border-[#E5E0D6] bg-white p-5">
              <p className="text-xs text-[#555E58]">Monthly Revenue</p>
              <p className="mt-2 font-serif text-3xl font-medium text-[#102D26] tabular-nums">
                $79,200
              </p>
              <p className="mt-1 text-xs text-[#555E58]">+12.5% month-over-month</p>
            </div>
            <div className="rounded-xl border border-[#E5E0D6] bg-white p-5">
              <p className="text-xs text-[#555E58]">Verified Teachers</p>
              <p className="mt-2 font-serif text-3xl font-medium text-[#102D26] tabular-nums">
                {teachers.filter((t) => t.verified).length}/{teachers.length}
              </p>
              <p className="mt-1 text-xs text-[#555E58]">Conservatory vetted</p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div className="rounded-xl border border-[#E5E0D6] bg-white p-6 lg:col-span-7">
              <h2 className="font-serif text-lg font-medium text-[#102D26] mb-1">
                Platform Revenue Growth
              </h2>
              <p className="text-xs text-[#555E58] mb-5">Gross monthly subscriptions & course tuition (USD)</p>
              <div className="h-60 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={PLATFORM_REVENUE_DATA}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#EFEAE0" vertical={false} />
                    <XAxis dataKey="month" tick={{ fontSize: 12, fill: '#555E58' }} axisLine={false} tickLine={false} />
                    <YAxis tick={{ fontSize: 12, fill: '#555E58' }} axisLine={false} tickLine={false} width={52} />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: '#102D26',
                        border: 'none',
                        borderRadius: '8px',
                        color: '#F8F5EF',
                        fontSize: '12px',
                      }}
                    />
                    <Area
                      type="monotone"
                      dataKey="revenue"
                      stroke="#102D26"
                      strokeWidth={2}
                      fill="#DCE7DD"
                      name="Revenue ($)"
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="rounded-xl border border-[#E5E0D6] bg-white p-6 lg:col-span-5 flex flex-col">
              <h2 className="font-serif text-lg font-medium text-[#102D26] mb-4">
                Course Approval Queue
              </h2>
              {pendingCourses.length === 0 ? (
                <p className="text-sm text-[#555E58] my-auto">
                  All submitted courses have been reviewed.
                </p>
              ) : (
                <div className="space-y-4">
                  {pendingCourses.map((c) => (
                    <div key={c.id} className="rounded-lg border border-[#EFEAE0] bg-[#F8F5EF]/60 p-4 space-y-2.5">
                      <p className="text-xs text-[#C47B50] font-medium">
                        {c.category} · {c.level}
                      </p>
                      <p className="font-serif text-base font-medium text-[#102D26]">{c.title}</p>
                      <p className="text-xs text-[#555E58]">Submitted by {c.instructorName}</p>
                      <div className="flex gap-2 pt-1">
                        <button
                          type="button"
                          onClick={() => setCourseApprovalStatus(c.id, 'published')}
                          className="inline-flex items-center gap-1 rounded-md bg-[#102D26] px-3 py-1.5 text-xs font-medium text-[#F8F5EF] hover:bg-[#1A4238]"
                        >
                          <Check className="h-3.5 w-3.5" />
                          Approve & Publish
                        </button>
                        <button
                          type="button"
                          onClick={() => setCourseApprovalStatus(c.id, 'rejected')}
                          className="inline-flex items-center gap-1 rounded-md border border-[#D8D1C5] bg-white px-3 py-1.5 text-xs font-medium text-[#202722]"
                        >
                          <X className="h-3.5 w-3.5" />
                          Return
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* SECTION 2: COURSES (Approvals | All Courses) */}
      {activeSection === 'courses' && (
        <div>
          <HorizontalTabs
            tabs={[
              { id: 'approvals', label: 'Pending Approval', count: pendingCourses.length },
              { id: 'all', label: 'All Courses', count: courses.length },
            ]}
            activeTab={coursesTab}
            onChange={setCoursesTab}
          />

          {coursesTab === 'approvals' && (
            pendingCourses.length === 0 ? (
              <div className="rounded-xl border border-[#E5E0D6] bg-white p-10 text-center text-sm text-[#555E58]">
                No courses pending editorial review.
              </div>
            ) : (
              <div className="space-y-4">
                {pendingCourses.map((c) => (
                  <div
                    key={c.id}
                    className="flex flex-col justify-between gap-4 rounded-xl border border-[#E5E0D6] bg-white p-5 sm:flex-row sm:items-center"
                  >
                    <div>
                      <p className="text-xs font-medium text-[#C47B50]">
                        {c.category} · {c.level} · ${c.price}
                      </p>
                      <h3 className="mt-1 font-serif text-lg font-medium text-[#102D26]">{c.title}</h3>
                      <p className="mt-1 text-xs text-[#555E58]">
                        Instructor: {c.instructorName} · {c.modules.length} modules
                      </p>
                    </div>
                    <div className="flex gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => setCourseApprovalStatus(c.id, 'published')}
                        className="rounded-lg bg-[#102D26] px-4 py-2 text-xs font-medium text-[#F8F5EF]"
                      >
                        Approve & Publish
                      </button>
                      <button
                        type="button"
                        onClick={() => setCourseApprovalStatus(c.id, 'rejected')}
                        className="rounded-lg border border-[#E5E0D6] px-4 py-2 text-xs font-medium text-[#202722]"
                      >
                        Request Revisions
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )
          )}

          {coursesTab === 'all' && (
            <div className="overflow-x-auto rounded-xl border border-[#E5E0D6] bg-white">
              <table className="w-full text-left text-sm">
                <thead className="border-b border-[#EFEAE0] bg-[#F8F5EF] text-xs text-[#555E58]">
                  <tr>
                    <th className="px-5 py-3.5 font-medium">Course</th>
                    <th className="px-5 py-3.5 font-medium">Instructor</th>
                    <th className="px-5 py-3.5 font-medium">Status</th>
                    <th className="px-5 py-3.5 font-medium text-right">Students</th>
                    <th className="px-5 py-3.5 font-medium text-right">Homepage</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#EFEAE0]">
                  {courses.map((c) => (
                    <tr key={c.id} className="hover:bg-[#F8F5EF]/50">
                      <td className="px-5 py-3.5">
                        <p className="font-medium text-[#102D26]">{c.title}</p>
                        <p className="text-xs text-[#555E58]">{c.category} · ${c.price}</p>
                      </td>
                      <td className="px-5 py-3.5 text-xs text-[#202722]">{c.instructorName}</td>
                      <td className="px-5 py-3.5 text-xs capitalize text-[#555E58]">
                        {c.status.replace('_', ' ')}
                      </td>
                      <td className="px-5 py-3.5 text-right font-mono text-xs tabular-nums">
                        {c.enrolledCount.toLocaleString()}
                      </td>
                      <td className="px-5 py-3.5 text-right">
                        <button
                          type="button"
                          onClick={() => toggleCourseFeatured(c.id)}
                          className={`text-xs font-medium ${
                            c.featured ? 'text-[#C47B50]' : 'text-[#555E58] hover:text-[#102D26]'
                          }`}
                        >
                          {c.featured ? 'Featured' : 'Feature'}
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      {/* SECTION 3: DIRECTORY (Teachers | Students) */}
      {activeSection === 'directory' && (
        <div>
          <HorizontalTabs
            tabs={[
              { id: 'teachers', label: 'Teachers', count: teachers.length },
              { id: 'students', label: 'Students', count: students.length },
            ]}
            activeTab={directoryTab}
            onChange={setDirectoryTab}
          />

          {directoryTab === 'teachers' && (
            <div className="overflow-x-auto rounded-xl border border-[#E5E0D6] bg-white">
              <table className="w-full text-left text-sm">
                <thead className="border-b border-[#EFEAE0] bg-[#F8F5EF] text-xs text-[#555E58]">
                  <tr>
                    <th className="px-5 py-3.5 font-medium">Instructor</th>
                    <th className="px-5 py-3.5 font-medium">Discipline</th>
                    <th className="px-5 py-3.5 font-medium">Location</th>
                    <th className="px-5 py-3.5 font-medium">Verification</th>
                    <th className="px-5 py-3.5 font-medium text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#EFEAE0]">
                  {teachers.map((t) => (
                    <tr key={t.id}>
                      <td className="px-5 py-3.5">
                        <p className="font-medium text-[#102D26]">{t.name}</p>
                        <p className="text-xs text-[#555E58]">{t.email}</p>
                      </td>
                      <td className="px-5 py-3.5 text-xs">{t.instrumentFocus}</td>
                      <td className="px-5 py-3.5 text-xs text-[#555E58]">{t.location}</td>
                      <td className="px-5 py-3.5 text-xs font-medium text-[#102D26]">
                        {t.verified ? 'Verified Faculty' : 'Pending Review'}
                      </td>
                      <td className="px-5 py-3.5 text-right">
                        <button
                          type="button"
                          onClick={() => toggleTeacherVerification(t.id)}
                          className="text-xs font-medium text-[#C47B50] hover:underline"
                        >
                          {t.verified ? 'Revoke' : 'Verify'}
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {directoryTab === 'students' && (
            <div className="overflow-x-auto rounded-xl border border-[#E5E0D6] bg-white">
              <table className="w-full text-left text-sm">
                <thead className="border-b border-[#EFEAE0] bg-[#F8F5EF] text-xs text-[#555E58]">
                  <tr>
                    <th className="px-5 py-3.5 font-medium">Student</th>
                    <th className="px-5 py-3.5 font-medium">Focus</th>
                    <th className="px-5 py-3.5 font-medium">Joined</th>
                    <th className="px-5 py-3.5 font-medium text-right">Enrollments</th>
                    <th className="px-5 py-3.5 font-medium text-right">Streak</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#EFEAE0]">
                  {students.map((st) => {
                    const count = enrollments.filter((e) => e.studentId === st.id).length;
                    return (
                      <tr key={st.id}>
                        <td className="px-5 py-3.5">
                          <p className="font-medium text-[#102D26]">{st.name}</p>
                          <p className="text-xs text-[#555E58]">{st.email}</p>
                        </td>
                        <td className="px-5 py-3.5 text-xs">{st.instrumentFocus}</td>
                        <td className="px-5 py-3.5 text-xs text-[#555E58]">{st.joinedDate}</td>
                        <td className="px-5 py-3.5 text-right font-mono text-xs tabular-nums">{count}</td>
                        <td className="px-5 py-3.5 text-right font-mono text-xs tabular-nums">
                          {st.streakDays || 0} days
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      {/* SECTION 4: REPORTS & ANALYTICS */}
      {activeSection === 'reports' && (
        <div>
          <HorizontalTabs
            tabs={[
              { id: 'revenue', label: 'Revenue & Demand' },
              { id: 'summary', label: 'Executive Summary' },
            ]}
            activeTab={reportsTab}
            onChange={setReportsTab}
          />

          {reportsTab === 'revenue' && (
            <div className="rounded-xl border border-[#E5E0D6] bg-white p-6">
              <h2 className="font-serif text-lg font-medium text-[#102D26] mb-1">
                Student Enrollments by Discipline
              </h2>
              <p className="text-xs text-[#555E58] mb-5">Total active learners across all published instrument studios</p>
              <div className="h-72 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={categoryChartData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#EFEAE0" vertical={false} />
                    <XAxis dataKey="category" tick={{ fontSize: 12, fill: '#555E58' }} axisLine={false} tickLine={false} />
                    <YAxis tick={{ fontSize: 12, fill: '#555E58' }} axisLine={false} tickLine={false} width={44} />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: '#102D26',
                        border: 'none',
                        borderRadius: '8px',
                        color: '#F8F5EF',
                        fontSize: '12px',
                      }}
                    />
                    <Bar dataKey="enrollments" fill="#C47B50" radius={[6, 6, 0, 0]} name="Enrolled Students" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          )}

          {reportsTab === 'summary' && (
            <div className="rounded-xl border border-[#E5E0D6] bg-white p-6 space-y-4 max-w-3xl">
              <h2 className="font-serif text-xl font-medium text-[#102D26]">
                Q4 2026 Academic Operations Digest
              </h2>
              <p className="text-sm text-[#555E58] leading-relaxed">
                Platform monthly recurring revenue reached $79,200 in December across 4,320 active monthly subscribers. Piano, Vocal Training, and Acoustic Guitar represent 64% of total enrollments, while live studio attendance increased 22% following small-group schedule expansion.
              </p>
              <button
                type="button"
                onClick={() => showToast('Downloaded Q4 2026 Executive Report (PDF)')}
                className="inline-flex items-center gap-2 rounded-lg bg-[#102D26] px-4 py-2.5 text-xs font-medium text-[#F8F5EF]"
              >
                <Download className="h-4 w-4" />
                Download Full PDF Summary
              </button>
            </div>
          )}
        </div>
      )}
    </DashboardShell>
  );
}
