import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { AppProvider } from '@/src/context/AppContext';
import { HomePage } from '@/src/pages/HomePage';
import { CoursesPage } from '@/src/pages/CoursesPage';
import { CourseDetailPage } from '@/src/pages/CourseDetailPage';
import { AuthPage } from '@/src/pages/AuthPage';
import { LessonPlayerPage } from '@/src/pages/LessonPlayerPage';
import { StudentDashboard } from '@/src/pages/StudentDashboard';
import { TeacherDashboard } from '@/src/pages/TeacherDashboard';
import { AdminDashboard } from '@/src/pages/AdminDashboard';

export default function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/courses" element={<CoursesPage />} />
          <Route path="/courses/:courseId" element={<CourseDetailPage />} />
          <Route path="/auth" element={<AuthPage />} />
          <Route path="/learn/:courseId" element={<LessonPlayerPage />} />
          <Route path="/learn/:courseId/:lessonId" element={<LessonPlayerPage />} />
          <Route path="/dashboard/student" element={<StudentDashboard />} />
          <Route path="/dashboard/teacher" element={<TeacherDashboard />} />
          <Route path="/dashboard/admin" element={<AdminDashboard />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </AppProvider>
  );
}
