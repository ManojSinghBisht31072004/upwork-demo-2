export type CourseLevel = 'Beginner' | 'Intermediate' | 'Advanced';

export type UserRole = 'student' | 'mentor' | 'admin';

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  experienceLevel: CourseLevel;
  learningGoal: string;
  emailDigest: boolean;
  joinedAt: string;
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface Lesson {
  id: string;
  title: string;
  duration: string;
  videoDuration: string;
  summary: string;
  readingContent: string[];
  keyTakeaways: string[];
  quiz: QuizQuestion[];
}

export interface Course {
  id: string;
  slug: string;
  title: string;
  level: CourseLevel;
  category: string;
  duration: string;
  lessonsCount: number;
  rating: number;
  learnersCount: string;
  thumbnail: string;
  shortDescription: string;
  overview: string;
  instructor: string;
  instructorRole: string;
  outcomes: string[];
  lessons: Lesson[];
}

export interface Candle {
  time: string;
  open: number;
  high: number;
  low: number;
  close: number;
  volume: number;
}

export interface SimulatedStock {
  symbol: string;
  name: string;
  sector: string;
  basePrice: number;
  changePercent: number;
  dayHigh: number;
  dayLow: number;
  volumeLabel: string;
  candles: Candle[];
}

export interface Position {
  symbol: string;
  shares: number;
  avgPrice: number;
}

export interface TradeTransaction {
  id: string;
  symbol: string;
  side: 'BUY' | 'SELL';
  shares: number;
  price: number;
  total: number;
  timestamp: string;
}

export interface LearningActivity {
  id: string;
  type: 'lesson' | 'quiz' | 'trade' | 'saved';
  title: string;
  detail: string;
  timestamp: string;
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'assistant';
  content: string;
  timestamp: string;
  topicTag?: string;
  keyPoints?: string[];
  formula?: string;
  isDemo?: boolean;
}

export interface PatternGuide {
  id: string;
  name: string;
  bias: 'Bullish' | 'Bearish' | 'Neutral / Reversal';
  reliability: string;
  description: string;
  howToIdentify: string[];
  candles: Array<{
    open: number;
    high: number;
    low: number;
    close: number;
  }>;
}

export interface MarketArticle {
  id: string;
  title: string;
  category: string;
  readTime: string;
  publishedAt: string;
  summary: string;
  body: string[];
}
