export type Role = "student" | "instructor" | "admin";

export interface Course {
  id: number;
  title: string;
  category: string;
  instructor: string;
  image: string;
  description: string;
  duration: string;
  lessons: number;
  level: "Beginner" | "Intermediate" | "Advanced";
  rating: number;
  students: number;
  price: number;
  language: string;
}

export interface User {
  id: number;
  fullName: string;
  email: string;
  password: string;
  role: Role;
}

export type LessonType = "video" | "reading" | "quiz";

export interface Lesson {
  id: number;
  title: string;
  type: LessonType;
  duration: string;
  content: string;
  videoUrl?: string | null;
}

export interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
}

export interface ChapterQuiz {
  id: number;
  title: string;
  totalQuestions: number;
  passingScore: number;
  questions: QuizQuestion[];
}

export interface Chapter {
  id: number;
  courseId: number;
  title: string;
  description: string;
  order: number;
  duration: string;
  lessons: Lesson[];
  quiz: ChapterQuiz;
}

export interface QuizAttempt {
  score: number;
  total: number;
  passed: boolean;
  attemptedAt: string;
}
