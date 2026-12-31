import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { useAuth } from "@/context/AuthContext";
import type { QuizAttempt } from "@/types";

interface UserProgress {
  completedLessons: number[];
  quizAttempts: Record<number, QuizAttempt[]>;
}

interface ProgressContextValue {
  completedLessons: number[];
  quizAttempts: Record<number, QuizAttempt[]>;
  isLessonCompleted: (lessonId: number) => boolean;
  markLessonCompleted: (lessonId: number) => void;
  getLatestAttempt: (quizId: number) => QuizAttempt | undefined;
  hasPassedQuiz: (quizId: number) => boolean;
  saveQuizAttempt: (quizId: number, attempt: QuizAttempt) => void;
  resetProgress: () => void;
}

const ProgressContext = createContext<ProgressContextValue | undefined>(
  undefined,
);
const emptyProgress: UserProgress = { completedLessons: [], quizAttempts: {} };

export const ProgressProvider = ({ children }: { children: ReactNode }) => {
  const { user } = useAuth();
  const storageKey = `eduPathProgress_${user?.id ?? "guest"}`;

  const [loadedKey, setLoadedKey] = useState(storageKey);
  const [progress, setProgress] = useState<UserProgress>(() => {
    try {
      const stored = localStorage.getItem(storageKey);
      return stored
        ? { ...emptyProgress, ...JSON.parse(stored) }
        : emptyProgress;
    } catch {
      return emptyProgress;
    }
  });

  useEffect(() => {
    try {
      const stored = localStorage.getItem(storageKey);
      setProgress(
        stored ? { ...emptyProgress, ...JSON.parse(stored) } : emptyProgress,
      );
      setLoadedKey(storageKey);
    } catch {
      setProgress(emptyProgress);
    }
  }, [storageKey]);

  useEffect(() => {
    if (loadedKey === storageKey) {
      localStorage.setItem(storageKey, JSON.stringify(progress));
    }
  }, [progress, storageKey, loadedKey]);

  const markLessonCompleted = useCallback((lessonId: number) => {
    setProgress((previous) => ({
      ...previous,
      completedLessons: previous.completedLessons.includes(lessonId)
        ? previous.completedLessons
        : [...previous.completedLessons, lessonId],
    }));
  }, []);

  const isLessonCompleted = useCallback(
    (lessonId: number) => progress.completedLessons.includes(lessonId),
    [progress.completedLessons],
  );

  const getLatestAttempt = useCallback(
    (quizId: number) => progress.quizAttempts[quizId]?.at(-1),
    [progress.quizAttempts],
  );

  const hasPassedQuiz = useCallback(
    (quizId: number) =>
      Boolean(progress.quizAttempts[quizId]?.some((attempt) => attempt.passed)),
    [progress.quizAttempts],
  );

  const saveQuizAttempt = useCallback(
    (quizId: number, attempt: QuizAttempt) => {
      setProgress((previous) => ({
        ...previous,
        quizAttempts: {
          ...previous.quizAttempts,
          [quizId]: [...(previous.quizAttempts[quizId] ?? []), attempt],
        },
      }));
    },
    [],
  );

  const resetProgress = useCallback(() => setProgress(emptyProgress), []);

  const value = useMemo(
    () => ({
      completedLessons: progress.completedLessons,
      quizAttempts: progress.quizAttempts,
      isLessonCompleted,
      markLessonCompleted,
      getLatestAttempt,
      hasPassedQuiz,
      saveQuizAttempt,
      resetProgress,
    }),
    [
      progress,
      isLessonCompleted,
      markLessonCompleted,
      getLatestAttempt,
      hasPassedQuiz,
      saveQuizAttempt,
      resetProgress,
    ],
  );

  return (
    <ProgressContext.Provider value={value}>
      {children}
    </ProgressContext.Provider>
  );
};

export const useProgress = () => {
  const context = useContext(ProgressContext);
  if (!context)
    throw new Error("useProgress must be used inside ProgressProvider");
  return context;
};
