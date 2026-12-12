import React, {createContext, useContext, useEffect, useState} from 'react';
import {APP_CONFIG} from '@/config';
import {COURSES} from '@/data/coursesData';
import {INITIAL_SIMULATED_STOCKS} from '@/data/marketData';
import type {
  CourseLevel,
  LearningActivity,
  Position,
  SimulatedStock,
  TradeTransaction,
  UserProfile,
} from '@/types';

interface AppState {
  user: UserProfile | null;
  enrolledCourseIds: string[];
  savedCourseIds: string[];
  completedLessonIds: string[];
  quizScores: Record<string, number>;
  activities: LearningActivity[];
  virtualCash: number;
  positions: Position[];
  transactions: TradeTransaction[];
  stocks: SimulatedStock[];
}

interface AppContextValue extends AppState {
  loginDemoUser: (name?: string, email?: string) => void;
  registerUser: (name: string, email: string, level: CourseLevel) => void;
  logout: () => void;
  updateProfile: (updates: Partial<UserProfile>) => void;
  enrollInCourse: (courseId: string) => void;
  toggleSavedCourse: (courseId: string) => void;
  toggleLessonComplete: (courseId: string, lessonId: string, lessonTitle: string) => void;
  recordQuizScore: (lessonId: string, lessonTitle: string, scorePercent: number) => void;
  executeSimulatedTrade: (
    symbol: string,
    side: 'BUY' | 'SELL',
    shares: number
  ) => {ok: boolean; message: string};
  advanceMarketTick: () => void;
  resetSimulation: () => void;
  resetAllLocalData: () => void;
}

const STORAGE_KEY = 'trademind_ai_state_v1';

const DEFAULT_ACTIVITIES: LearningActivity[] = [
  {
    id: 'act-1',
    type: 'lesson',
    title: 'Started Stock Market Basics',
    detail: 'Completed How Stock Exchanges & Shares Work',
    timestamp: 'Today',
  },
  {
    id: 'act-2',
    type: 'quiz',
    title: 'Passed Order Types Checkpoint',
    detail: 'Scored 100% on Market vs. Limit Orders',
    timestamp: 'Yesterday',
  },
  {
    id: 'act-3',
    type: 'trade',
    title: 'Practiced Paper Order',
    detail: 'Bought 15 shares of AAPL (Simulated)',
    timestamp: '2 days ago',
  },
];

const INITIAL_STATE: AppState = {
  user: {
    id: 'stu-demo-01',
    name: 'Alex Morgan',
    email: 'alex.morgan@trademind-demo.edu',
    role: 'student',
    experienceLevel: 'Beginner',
    learningGoal: 'Master price structure and disciplined 1% risk sizing',
    emailDigest: true,
    joinedAt: '2026-01-15',
  },
  enrolledCourseIds: ['stock-market-basics', 'technical-analysis'],
  savedCourseIds: ['ai-trading-strategies', 'risk-management-psychology'],
  completedLessonIds: ['smb-1'],
  quizScores: {'smb-1': 100},
  activities: DEFAULT_ACTIVITIES,
  virtualCash: 96781.0,
  positions: [
    {
      symbol: 'AAPL',
      shares: 15,
      avgPrice: 214.6,
    },
  ],
  transactions: [
    {
      id: 'tx-initial-1',
      symbol: 'AAPL',
      side: 'BUY',
      shares: 15,
      price: 214.6,
      total: 3219.0,
      timestamp: 'Initial Demo Allocation',
    },
  ],
  stocks: INITIAL_SIMULATED_STOCKS,
};

function loadInitialState(): AppState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return INITIAL_STATE;
    const parsed = JSON.parse(raw) as Partial<AppState>;
    return {
      ...INITIAL_STATE,
      ...parsed,
      stocks:
        parsed.stocks && parsed.stocks.length > 0 ? parsed.stocks : INITIAL_SIMULATED_STOCKS,
    };
  } catch {
    return INITIAL_STATE;
  }
}

const AppContext = createContext<AppContextValue | undefined>(undefined);

export function AppProvider({children}: {children: React.ReactNode}) {
  const [state, setState] = useState<AppState>(loadInitialState);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors cleanly
    }
  }, [state]);

  const pushActivity = (
    prev: AppState,
    entry: Omit<LearningActivity, 'id' | 'timestamp'>
  ): LearningActivity[] => {
    const next: LearningActivity = {
      ...entry,
      id: `act-${Date.now()}`,
      timestamp: new Date().toLocaleTimeString([], {hour: '2-digit', minute: '2-digit'}),
    };
    return [next, ...prev.activities].slice(0, 12);
  };

  const loginDemoUser = (name = 'Alex Morgan', email = 'alex.morgan@trademind-demo.edu') => {
    setState((prev) => ({
      ...prev,
      user: {
        id: 'stu-demo-01',
        name,
        email,
        role: 'student',
        experienceLevel: prev.user?.experienceLevel || 'Beginner',
        learningGoal:
          prev.user?.learningGoal || 'Master price structure and disciplined 1% risk sizing',
        emailDigest: true,
        joinedAt: prev.user?.joinedAt || '2026-01-15',
      },
    }));
  };

  const registerUser = (name: string, email: string, level: CourseLevel) => {
    setState((prev) => ({
      ...prev,
      user: {
        id: `stu-${Date.now()}`,
        name,
        email,
        role: 'student',
        experienceLevel: level,
        learningGoal: 'Build structured market analysis skills',
        emailDigest: true,
        joinedAt: new Date().toISOString().slice(0, 10),
      },
    }));
  };

  const logout = () => {
    setState((prev) => ({...prev, user: null}));
  };

  const updateProfile = (updates: Partial<UserProfile>) => {
    setState((prev) => {
      if (!prev.user) return prev;
      return {
        ...prev,
        user: {...prev.user, ...updates},
      };
    });
  };

  const enrollInCourse = (courseId: string) => {
    setState((prev) => {
      if (prev.enrolledCourseIds.includes(courseId)) return prev;
      const course = COURSES.find((c) => c.id === courseId);
      return {
        ...prev,
        enrolledCourseIds: [...prev.enrolledCourseIds, courseId],
        activities: course
          ? pushActivity(prev, {
              type: 'lesson',
              title: `Enrolled in ${course.title}`,
              detail: `${course.level} · ${course.duration}`,
            })
          : prev.activities,
      };
    });
  };

  const toggleSavedCourse = (courseId: string) => {
    setState((prev) => {
      const exists = prev.savedCourseIds.includes(courseId);
      const nextSaved = exists
        ? prev.savedCourseIds.filter((id) => id !== courseId)
        : [...prev.savedCourseIds, courseId];
      const course = COURSES.find((c) => c.id === courseId);
      return {
        ...prev,
        savedCourseIds: nextSaved,
        activities:
          !exists && course
            ? pushActivity(prev, {
                type: 'saved',
                title: `Saved ${course.title}`,
                detail: 'Added to Saved Library',
              })
            : prev.activities,
      };
    });
  };

  const toggleLessonComplete = (courseId: string, lessonId: string, lessonTitle: string) => {
    setState((prev) => {
      const exists = prev.completedLessonIds.includes(lessonId);
      const nextCompleted = exists
        ? prev.completedLessonIds.filter((id) => id !== lessonId)
        : [...prev.completedLessonIds, lessonId];
      const nextEnrolled = prev.enrolledCourseIds.includes(courseId)
        ? prev.enrolledCourseIds
        : [...prev.enrolledCourseIds, courseId];

      return {
        ...prev,
        enrolledCourseIds: nextEnrolled,
        completedLessonIds: nextCompleted,
        activities: !exists
          ? pushActivity(prev, {
              type: 'lesson',
              title: 'Completed Lesson',
              detail: lessonTitle,
            })
          : prev.activities,
      };
    });
  };

  const recordQuizScore = (lessonId: string, lessonTitle: string, scorePercent: number) => {
    setState((prev) => ({
      ...prev,
      quizScores: {...prev.quizScores, [lessonId]: scorePercent},
      activities: pushActivity(prev, {
        type: 'quiz',
        title: `Quiz Score: ${scorePercent}%`,
        detail: lessonTitle,
      }),
    }));
  };

  const executeSimulatedTrade = (
    symbol: string,
    side: 'BUY' | 'SELL',
    shares: number
  ): {ok: boolean; message: string} => {
    if (!Number.isFinite(shares) || shares <= 0 || !Number.isInteger(shares)) {
      return {ok: false, message: 'Enter a whole share quantity greater than zero.'};
    }

    const stock = state.stocks.find((s) => s.symbol === symbol);
    if (!stock) {
      return {ok: false, message: 'Selected simulated ticker was not found.'};
    }

    const latestCandle = stock.candles[stock.candles.length - 1];
    const execPrice = latestCandle ? latestCandle.close : stock.basePrice;
    const total = Number((execPrice * shares).toFixed(2));

    if (side === 'BUY') {
      if (total > state.virtualCash) {
        return {
          ok: false,
          message: 'Insufficient virtual cash balance for this simulated order.',
        };
      }

      setState((prev) => {
        const existingPos = prev.positions.find((p) => p.symbol === symbol);
        const nextPositions = existingPos
          ? prev.positions.map((p) => {
              if (p.symbol !== symbol) return p;
              const newShares = p.shares + shares;
              const weightedAvg =
                (p.shares * p.avgPrice + shares * execPrice) / newShares;
              return {
                ...p,
                shares: newShares,
                avgPrice: Number(weightedAvg.toFixed(2)),
              };
            })
          : [...prev.positions, {symbol, shares, avgPrice: execPrice}];

        const tx: TradeTransaction = {
          id: `tx-${Date.now()}`,
          symbol,
          side: 'BUY',
          shares,
          price: execPrice,
          total,
          timestamp: new Date().toLocaleTimeString([], {hour: '2-digit', minute: '2-digit'}),
        };

        return {
          ...prev,
          virtualCash: Number((prev.virtualCash - total).toFixed(2)),
          positions: nextPositions,
          transactions: [tx, ...prev.transactions].slice(0, 40),
          activities: pushActivity(prev, {
            type: 'trade',
            title: `Simulated Buy ${shares} ${symbol}`,
            detail: `Filled @ $${execPrice.toFixed(2)}`,
          }),
        };
      });

      return {
        ok: true,
        message: `Simulated BUY order filled: ${shares} ${symbol} @ $${execPrice.toFixed(2)}.`,
      };
    }

    const currentPos = state.positions.find((p) => p.symbol === symbol);
    if (!currentPos || currentPos.shares < shares) {
      return {
        ok: false,
        message: `You hold ${currentPos?.shares || 0} simulated shares of ${symbol}.`,
      };
    }

    setState((prev) => {
      const nextPositions = prev.positions
        .map((p) => (p.symbol === symbol ? {...p, shares: p.shares - shares} : p))
        .filter((p) => p.shares > 0);

      const tx: TradeTransaction = {
        id: `tx-${Date.now()}`,
        symbol,
        side: 'SELL',
        shares,
        price: execPrice,
        total,
        timestamp: new Date().toLocaleTimeString([], {hour: '2-digit', minute: '2-digit'}),
      };

      return {
        ...prev,
        virtualCash: Number((prev.virtualCash + total).toFixed(2)),
        positions: nextPositions,
        transactions: [tx, ...prev.transactions].slice(0, 40),
        activities: pushActivity(prev, {
          type: 'trade',
          title: `Simulated Sell ${shares} ${symbol}`,
          detail: `Filled @ $${execPrice.toFixed(2)}`,
        }),
      };
    });

    return {
      ok: true,
      message: `Simulated SELL order filled: ${shares} ${symbol} @ $${execPrice.toFixed(2)}.`,
    };
  };

  const advanceMarketTick = () => {
    setState((prev) => ({
      ...prev,
      stocks: prev.stocks.map((stock, idx) => {
        const last = stock.candles[stock.candles.length - 1];
        const prevClose = last ? last.close : stock.basePrice;
        const stepNum = stock.candles.length + 1;
        const deltaPct =
          Math.sin(stepNum * 0.9 + idx * 1.4) * 0.015 + (Math.random() - 0.48) * 0.012;
        const nextClose = Number(Math.max(5, prevClose * (1 + deltaPct)).toFixed(2));
        const high = Number(
          (Math.max(prevClose, nextClose) * (1 + Math.random() * 0.007)).toFixed(2)
        );
        const low = Number(
          (Math.min(prevClose, nextClose) * (1 - Math.random() * 0.007)).toFixed(2)
        );
        const nextCandle = {
          time: `D${String(stepNum).padStart(2, '0')}`,
          open: prevClose,
          high,
          low,
          close: nextClose,
          volume: Math.round(1600000 + Math.random() * 2400000),
        };
        const updatedCandles = [...stock.candles.slice(1), nextCandle];
        const firstOpen = updatedCandles[0]?.open || stock.basePrice;
        const pct = ((nextClose - firstOpen) / firstOpen) * 100;

        return {
          ...stock,
          basePrice: nextClose,
          changePercent: Number(pct.toFixed(2)),
          dayHigh: Math.max(stock.dayHigh, high),
          dayLow: Math.min(stock.dayLow, low),
          candles: updatedCandles,
        };
      }),
    }));
  };

  const resetSimulation = () => {
    setState((prev) => ({
      ...prev,
      virtualCash: APP_CONFIG.startingVirtualBalance,
      positions: [],
      transactions: [],
      stocks: INITIAL_SIMULATED_STOCKS,
      activities: pushActivity(prev, {
        type: 'trade',
        title: 'Reset Trading Simulator',
        detail: `Restored virtual balance to $${APP_CONFIG.startingVirtualBalance.toLocaleString()}`,
      }),
    }));
  };

  const resetAllLocalData = () => {
    localStorage.removeItem(STORAGE_KEY);
    setState(INITIAL_STATE);
  };

  return (
    <AppContext.Provider
      value={{
        ...state,
        loginDemoUser,
        registerUser,
        logout,
        updateProfile,
        enrollInCourse,
        toggleSavedCourse,
        toggleLessonComplete,
        recordQuizScore,
        executeSimulatedTrade,
        advanceMarketTick,
        resetSimulation,
        resetAllLocalData,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useAppState(): AppContextValue {
  const ctx = useContext(AppContext);
  if (!ctx) {
    throw new Error('useAppState must be used within AppProvider');
  }
  return ctx;
}
