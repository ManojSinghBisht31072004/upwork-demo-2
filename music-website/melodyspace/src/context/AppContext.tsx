import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import {
  INITIAL_ASSIGNMENTS,
  INITIAL_COURSES,
  INITIAL_ENROLLMENTS,
  INITIAL_LIVE_SESSIONS,
  INITIAL_MESSAGES,
  INITIAL_NOTIFICATIONS,
  INITIAL_PRACTICE_LOGS,
  INITIAL_USERS,
} from '@/src/data/mockData';
import type {
  AppNotification,
  AssignmentSubmission,
  Course,
  CourseStatus,
  Enrollment,
  InstrumentCategory,
  LiveSession,
  MessageItem,
  PracticeSessionLog,
  UserAccount,
  UserRole,
} from '@/src/types';
import { loadFromStorage, saveToStorage } from '@/src/utils/storage';

interface AppContextValue {
  currentUser: UserAccount;
  users: UserAccount[];
  courses: Course[];
  enrollments: Enrollment[];
  savedCourseIds: string[];
  liveSessions: LiveSession[];
  practiceLogs: PracticeSessionLog[];
  assignments: AssignmentSubmission[];
  messages: MessageItem[];
  notifications: AppNotification[];
  lessonNotes: Record<string, string>;
  toastMessage: string | null;

  // Auth & Role Switching
  switchDemoRole: (role: UserRole) => void;
  signInDemo: (email: string, role?: UserRole) => void;
  signUpDemo: (name: string, email: string, role: UserRole, instrument: InstrumentCategory) => void;
  updateCurrentUserProfile: (updates: Partial<UserAccount>) => void;

  // Student Actions
  enrollInCourse: (courseId: string) => void;
  toggleSaveCourse: (courseId: string) => void;
  toggleLessonComplete: (courseId: string, lessonId: string) => void;
  setLastLessonVisited: (courseId: string, lessonId: string) => void;
  saveLessonNote: (lessonId: string, note: string) => void;
  bookLiveSession: (sessionId: string) => void;
  logPracticeSession: (entry: Omit<PracticeSessionLog, 'id' | 'date'>) => void;

  // Teacher Actions
  createCourse: (course: Omit<Course, 'id' | 'createdAt' | 'rating' | 'reviewCount' | 'enrolledCount' | 'reviews'>) => Course;
  updateCourse: (courseId: string, updates: Partial<Course>) => void;
  toggleCoursePublish: (courseId: string) => void;
  scheduleLiveSession: (session: Omit<LiveSession, 'id' | 'seatsBooked' | 'status' | 'bookedByStudentIds'>) => void;
  gradeAssignment: (assignmentId: string, grade: string, feedback: string) => void;

  // Messaging & Notifications
  sendMessage: (recipientId: string, recipientName: string, content: string, courseTitle?: string) => void;
  markNotificationRead: (id: string) => void;
  markAllNotificationsRead: () => void;

  // Admin Actions
  setCourseApprovalStatus: (courseId: string, status: CourseStatus) => void;
  toggleCourseFeatured: (courseId: string) => void;
  toggleTeacherVerification: (userId: string) => void;

  // Feedback
  showToast: (msg: string) => void;
}

const AppContext = createContext<AppContextValue | undefined>(undefined);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [users, setUsers] = useState<UserAccount[]>(() => loadFromStorage('users', INITIAL_USERS));
  const [currentUserId, setCurrentUserId] = useState<string>(() =>
    loadFromStorage('currentUserId', 'student-1')
  );
  const [courses, setCourses] = useState<Course[]>(() => loadFromStorage('courses', INITIAL_COURSES));
  const [enrollments, setEnrollments] = useState<Enrollment[]>(() =>
    loadFromStorage('enrollments', INITIAL_ENROLLMENTS)
  );
  const [savedCourseIds, setSavedCourseIds] = useState<string[]>(() =>
    loadFromStorage('savedCourseIds', ['course-violin-bowing', 'course-vocal-resonance'])
  );
  const [liveSessions, setLiveSessions] = useState<LiveSession[]>(() =>
    loadFromStorage('liveSessions', INITIAL_LIVE_SESSIONS)
  );
  const [practiceLogs, setPracticeLogs] = useState<PracticeSessionLog[]>(() =>
    loadFromStorage('practiceLogs', INITIAL_PRACTICE_LOGS)
  );
  const [assignments, setAssignments] = useState<AssignmentSubmission[]>(() =>
    loadFromStorage('assignments', INITIAL_ASSIGNMENTS)
  );
  const [messages, setMessages] = useState<MessageItem[]>(() =>
    loadFromStorage('messages', INITIAL_MESSAGES)
  );
  const [notifications, setNotifications] = useState<AppNotification[]>(() =>
    loadFromStorage('notifications', INITIAL_NOTIFICATIONS)
  );
  const [lessonNotes, setLessonNotes] = useState<Record<string, string>>(() =>
    loadFromStorage('lessonNotes', {
      'les-p1-1': 'Keep shoulders dropped on chord attacks. Practice C major 5-finger drops at 60 BPM.',
      'les-p2-1': 'Count “1-and” before lifting sustain pedal on chord change.',
    })
  );
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => saveToStorage('users', users), [users]);
  useEffect(() => saveToStorage('currentUserId', currentUserId), [currentUserId]);
  useEffect(() => saveToStorage('courses', courses), [courses]);
  useEffect(() => saveToStorage('enrollments', enrollments), [enrollments]);
  useEffect(() => saveToStorage('savedCourseIds', savedCourseIds), [savedCourseIds]);
  useEffect(() => saveToStorage('liveSessions', liveSessions), [liveSessions]);
  useEffect(() => saveToStorage('practiceLogs', practiceLogs), [practiceLogs]);
  useEffect(() => saveToStorage('assignments', assignments), [assignments]);
  useEffect(() => saveToStorage('messages', messages), [messages]);
  useEffect(() => saveToStorage('notifications', notifications), [notifications]);
  useEffect(() => saveToStorage('lessonNotes', lessonNotes), [lessonNotes]);

  const currentUser = useMemo(
    () => users.find((u) => u.id === currentUserId) || users[0],
    [users, currentUserId]
  );

  const showToast = (msg: string) => {
    setToastMessage(msg);
    window.setTimeout(() => {
      setToastMessage((prev) => (prev === msg ? null : prev));
    }, 3200);
  };

  const addNotification = (title: string, body: string, role: UserRole | 'all' = 'all') => {
    setNotifications((prev) => [
      { id: `notif-${Date.now()}`, title, body, time: 'Just now', read: false, role },
      ...prev,
    ]);
  };

  const switchDemoRole = (role: UserRole) => {
    const target = users.find((u) => u.role === role);
    if (target) {
      setCurrentUserId(target.id);
      showToast(`Switched to ${target.name} (${role})`);
    }
  };

  const signInDemo = (email: string, role?: UserRole) => {
    const existing = users.find((u) => u.email.toLowerCase() === email.toLowerCase());
    if (existing) {
      setCurrentUserId(existing.id);
      showToast(`Signed in as ${existing.name}`);
      return;
    }
    const targetRole = role || 'student';
    const fallback = users.find((u) => u.role === targetRole) || users[0];
    setCurrentUserId(fallback.id);
    showToast(`Signed in to demo ${targetRole} workspace`);
  };

  const signUpDemo = (name: string, email: string, role: UserRole, instrument: InstrumentCategory) => {
    const newUser: UserAccount = {
      id: `${role}-${Date.now()}`,
      name: name.trim() || 'New Musician',
      email: email.trim() || 'musician@melodyspace.edu',
      role,
      avatar: role === 'teacher' ? '/images/instructor-elena.jpg' : '/images/online-guitar.png',
      title: role === 'teacher' ? `${instrument} Instructor` : `${instrument} Learner`,
      location: 'Remote Studio',
      bio: `Exploring ${instrument} on MelodySpace.`,
      instrumentFocus: instrument,
      joinedDate: 'December 2026',
      streakDays: 1,
      dailyGoalMinutes: 30,
      verified: role === 'teacher' ? false : undefined,
    };
    setUsers((prev) => [newUser, ...prev]);
    setCurrentUserId(newUser.id);
    showToast(`Welcome to MelodySpace, ${newUser.name}`);
  };

  const updateCurrentUserProfile = (updates: Partial<UserAccount>) => {
    setUsers((prev) =>
      prev.map((u) => (u.id === currentUser.id ? { ...u, ...updates } : u))
    );
    showToast('Profile settings saved');
  };

  const enrollInCourse = (courseId: string) => {
    const already = enrollments.some(
      (e) => e.courseId === courseId && e.studentId === currentUser.id
    );
    if (already) {
      showToast('You are already enrolled in this course');
      return;
    }
    const course = courses.find((c) => c.id === courseId);
    const firstLessonId = course?.modules[0]?.lessons[0]?.id;
    const newEnrollment: Enrollment = {
      courseId,
      studentId: currentUser.id,
      enrolledAt: new Date().toISOString().slice(0, 10),
      completedLessonIds: [],
      lastLessonId: firstLessonId,
      lastAccessedAt: 'Just now',
    };
    setEnrollments((prev) => [newEnrollment, ...prev]);
    setCourses((prev) =>
      prev.map((c) => (c.id === courseId ? { ...c, enrolledCount: c.enrolledCount + 1 } : c))
    );
    if (course) {
      addNotification(
        'Enrollment confirmed',
        `You now have full access to ${course.title}.`,
        'student'
      );
      showToast(`Enrolled in ${course.title}`);
    }
  };

  const toggleSaveCourse = (courseId: string) => {
    setSavedCourseIds((prev) => {
      const exists = prev.includes(courseId);
      showToast(exists ? 'Removed from saved courses' : 'Saved course for later');
      return exists ? prev.filter((id) => id !== courseId) : [courseId, ...prev];
    });
  };

  const toggleLessonComplete = (courseId: string, lessonId: string) => {
    setEnrollments((prev) => {
      const exists = prev.some((e) => e.courseId === courseId && e.studentId === currentUser.id);
      if (!exists) {
        return [
          {
            courseId,
            studentId: currentUser.id,
            enrolledAt: new Date().toISOString().slice(0, 10),
            completedLessonIds: [lessonId],
            lastLessonId: lessonId,
            lastAccessedAt: 'Just now',
          },
          ...prev,
        ];
      }
      return prev.map((e) => {
        if (e.courseId !== courseId || e.studentId !== currentUser.id) return e;
        const done = e.completedLessonIds.includes(lessonId);
        const nextIds = done
          ? e.completedLessonIds.filter((id) => id !== lessonId)
          : [...e.completedLessonIds, lessonId];
        return {
          ...e,
          completedLessonIds: nextIds,
          lastLessonId: lessonId,
          lastAccessedAt: 'Just now',
        };
      });
    });
    showToast('Lesson progress updated');
  };

  const setLastLessonVisited = (courseId: string, lessonId: string) => {
    setEnrollments((prev) =>
      prev.map((e) =>
        e.courseId === courseId && e.studentId === currentUser.id
          ? { ...e, lastLessonId: lessonId, lastAccessedAt: 'Just now' }
          : e
      )
    );
  };

  const saveLessonNote = (lessonId: string, note: string) => {
    setLessonNotes((prev) => ({ ...prev, [lessonId]: note }));
    showToast('Lesson notes saved');
  };

  const bookLiveSession = (sessionId: string) => {
    setLiveSessions((prev) =>
      prev.map((s) => {
        if (s.id !== sessionId) return s;
        const isBooked = s.bookedByStudentIds.includes(currentUser.id);
        if (isBooked) {
          showToast('Seat reservation cancelled');
          return {
            ...s,
            seatsBooked: Math.max(0, s.seatsBooked - 1),
            bookedByStudentIds: s.bookedByStudentIds.filter((id) => id !== currentUser.id),
          };
        }
        if (s.seatsBooked >= s.seatsTotal) {
          showToast('This live studio session is currently full');
          return s;
        }
        showToast(`Seat reserved for ${s.title}`);
        return {
          ...s,
          seatsBooked: s.seatsBooked + 1,
          bookedByStudentIds: [...s.bookedByStudentIds, currentUser.id],
        };
      })
    );
  };

  const logPracticeSession = (entry: Omit<PracticeSessionLog, 'id' | 'date'>) => {
    const todayLabel = new Date().toLocaleDateString('en-US', { month: 'short', day: '2-digit' });
    setPracticeLogs((prev) => [
      { id: `pl-${Date.now()}`, date: todayLabel, ...entry },
      ...prev,
    ]);
    setUsers((prev) =>
      prev.map((u) =>
        u.id === currentUser.id
          ? { ...u, streakDays: (u.streakDays || 0) + 1 }
          : u
      )
    );
    showToast(`Logged ${entry.durationMinutes} min practice session`);
  };

  const createCourse = (
    courseInput: Omit<Course, 'id' | 'createdAt' | 'rating' | 'reviewCount' | 'enrolledCount' | 'reviews'>
  ): Course => {
    const newCourse: Course = {
      ...courseInput,
      id: `course-${Date.now()}`,
      rating: 5.0,
      reviewCount: 0,
      enrolledCount: 0,
      reviews: [],
      createdAt: new Date().toISOString().slice(0, 10),
    };
    setCourses((prev) => [newCourse, ...prev]);
    addNotification(
      'New course submitted',
      `${newCourse.instructorName} created "${newCourse.title}".`,
      'admin'
    );
    showToast(`Course "${newCourse.title}" created`);
    return newCourse;
  };

  const updateCourse = (courseId: string, updates: Partial<Course>) => {
    setCourses((prev) =>
      prev.map((c) => (c.id === courseId ? { ...c, ...updates } : c))
    );
    showToast('Course changes saved');
  };

  const toggleCoursePublish = (courseId: string) => {
    setCourses((prev) =>
      prev.map((c) => {
        if (c.id !== courseId) return c;
        const nextStatus: CourseStatus = c.status === 'published' ? 'draft' : 'published';
        showToast(nextStatus === 'published' ? 'Course published to catalog' : 'Course moved to draft');
        return { ...c, status: nextStatus };
      })
    );
  };

  const scheduleLiveSession = (
    sessionInput: Omit<LiveSession, 'id' | 'seatsBooked' | 'status' | 'bookedByStudentIds'>
  ) => {
    const newSession: LiveSession = {
      ...sessionInput,
      id: `live-${Date.now()}`,
      seatsBooked: 1,
      status: 'upcoming',
      bookedByStudentIds: ['student-1'],
    };
    setLiveSessions((prev) => [newSession, ...prev]);
    addNotification(
      'New live studio class scheduled',
      `${newSession.title} on ${newSession.date} at ${newSession.time}.`,
      'student'
    );
    showToast(`Scheduled "${newSession.title}"`);
  };

  const gradeAssignment = (assignmentId: string, grade: string, feedback: string) => {
    setAssignments((prev) =>
      prev.map((a) =>
        a.id === assignmentId
          ? { ...a, status: 'reviewed', grade, feedback }
          : a
      )
    );
    showToast('Assignment feedback sent to student');
  };

  const sendMessage = (
    recipientId: string,
    recipientName: string,
    content: string,
    courseTitle?: string
  ) => {
    if (!content.trim()) return;
    const ids = [currentUser.id, recipientId].sort().join('-');
    const newMsg: MessageItem = {
      id: `msg-${Date.now()}`,
      threadId: `thread-${ids}`,
      senderId: currentUser.id,
      senderName: currentUser.name,
      senderRole: currentUser.role,
      recipientId,
      recipientName,
      courseTitle,
      content: content.trim(),
      timestamp: 'Just now',
      read: false,
    };
    setMessages((prev) => [...prev, newMsg]);
    showToast(`Message sent to ${recipientName}`);
  };

  const markNotificationRead = (id: string) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, read: true } : n))
    );
  };

  const markAllNotificationsRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  };

  const setCourseApprovalStatus = (courseId: string, status: CourseStatus) => {
    setCourses((prev) =>
      prev.map((c) => (c.id === courseId ? { ...c, status } : c))
    );
    showToast(
      status === 'published'
        ? 'Course approved and published'
        : status === 'rejected'
          ? 'Course returned for revisions'
          : 'Course status updated'
    );
  };

  const toggleCourseFeatured = (courseId: string) => {
    setCourses((prev) =>
      prev.map((c) => (c.id === courseId ? { ...c, featured: !c.featured } : c))
    );
    showToast('Homepage featured selection updated');
  };

  const toggleTeacherVerification = (userId: string) => {
    setUsers((prev) =>
      prev.map((u) => (u.id === userId ? { ...u, verified: !u.verified } : u))
    );
    showToast('Instructor verification status updated');
  };

  return (
    <AppContext.Provider
      value={{
        currentUser,
        users,
        courses,
        enrollments,
        savedCourseIds,
        liveSessions,
        practiceLogs,
        assignments,
        messages,
        notifications,
        lessonNotes,
        toastMessage,
        switchDemoRole,
        signInDemo,
        signUpDemo,
        updateCurrentUserProfile,
        enrollInCourse,
        toggleSaveCourse,
        toggleLessonComplete,
        setLastLessonVisited,
        saveLessonNote,
        bookLiveSession,
        logPracticeSession,
        createCourse,
        updateCourse,
        toggleCoursePublish,
        scheduleLiveSession,
        gradeAssignment,
        sendMessage,
        markNotificationRead,
        markAllNotificationsRead,
        setCourseApprovalStatus,
        toggleCourseFeatured,
        toggleTeacherVerification,
        showToast,
      }}
    >
      {children}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 right-5 z-50 rounded-xl bg-[#102D26] px-4 py-3 text-sm font-medium text-[#F8F5EF] shadow-lg border border-[#1A4238] max-w-sm"
        >
          {toastMessage}
        </div>
      )}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) {
    throw new Error('useApp must be used inside AppProvider');
  }
  return ctx;
}
