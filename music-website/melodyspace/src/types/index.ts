export type UserRole = 'student' | 'teacher' | 'admin';

export type InstrumentCategory =
  | 'Piano'
  | 'Guitar'
  | 'Violin'
  | 'Drums'
  | 'Vocal Training'
  | 'Music Theory'
  | 'Music Production';

export type DifficultyLevel = 'Beginner' | 'Intermediate' | 'Advanced';

export type CourseStatus = 'published' | 'draft' | 'pending_approval' | 'rejected';

export interface UserAccount {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar: string;
  title: string;
  location: string;
  bio: string;
  instrumentFocus: InstrumentCategory;
  joinedDate: string;
  streakDays?: number;
  dailyGoalMinutes?: number;
  verified?: boolean;
}

export interface LessonResource {
  id: string;
  title: string;
  type: 'PDF Sheet Music' | 'Backing Track MP3' | 'Practice Guide' | 'MIDI File';
  size: string;
}

export interface Lesson {
  id: string;
  title: string;
  durationMinutes: number;
  description: string;
  isPreview?: boolean;
  keyTakeaways: string[];
  resources: LessonResource[];
}

export interface CourseModule {
  id: string;
  title: string;
  lessons: Lesson[];
}

export interface CourseReview {
  id: string;
  studentName: string;
  studentRole: string;
  rating: number;
  date: string;
  comment: string;
}

export interface Course {
  id: string;
  title: string;
  subtitle: string;
  category: InstrumentCategory;
  level: DifficultyLevel;
  instructorId: string;
  instructorName: string;
  instructorTitle: string;
  instructorAvatar: string;
  instructorBio: string;
  thumbnail: string;
  price: number;
  rating: number;
  reviewCount: number;
  enrolledCount: number;
  durationHours: number;
  status: CourseStatus;
  featured?: boolean;
  description: string;
  objectives: string[];
  modules: CourseModule[];
  reviews: CourseReview[];
  createdAt: string;
}

export interface Enrollment {
  courseId: string;
  studentId: string;
  enrolledAt: string;
  completedLessonIds: string[];
  lastLessonId?: string;
  lastAccessedAt: string;
}

export interface LiveSession {
  id: string;
  title: string;
  courseId: string;
  courseTitle: string;
  instructorId: string;
  instructorName: string;
  date: string;
  time: string;
  durationMinutes: number;
  seatsTotal: number;
  seatsBooked: number;
  status: 'upcoming' | 'live' | 'completed';
  bookedByStudentIds: string[];
}

export interface PracticeSessionLog {
  id: string;
  date: string;
  instrument: InstrumentCategory;
  focus: string;
  durationMinutes: number;
}

export interface AssignmentSubmission {
  id: string;
  studentId: string;
  studentName: string;
  courseId: string;
  courseTitle: string;
  title: string;
  submittedAt: string;
  status: 'pending' | 'reviewed';
  grade?: string;
  feedback?: string;
}

export interface MessageItem {
  id: string;
  threadId: string;
  senderId: string;
  senderName: string;
  senderRole: UserRole;
  recipientId: string;
  recipientName: string;
  courseTitle?: string;
  content: string;
  timestamp: string;
  read: boolean;
}

export interface AppNotification {
  id: string;
  title: string;
  body: string;
  time: string;
  read: boolean;
  role: UserRole | 'all';
}

export interface ChordDefinition {
  id: string;
  name: string;
  symbol: string;
  quality: 'Major' | 'Minor' | 'Seventh' | 'Suspended';
  notes: string[];
  frequencies: number[];
  guitarFrets: number[]; // 6 strings low E to high E; -1 = muted, 0 = open
  guitarFingers: string[];
  description: string;
}

export interface TheoryQuestion {
  id: string;
  topic: 'Intervals' | 'Chords' | 'Scales' | 'Rhythm';
  prompt: string;
  audioNotes?: number[];
  options: string[];
  correctIndex: number;
  explanation: string;
}
