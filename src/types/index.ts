// Tipos para o sistema de aprendizado TypeScript

export interface User {
  id: string;
  name: string;
  totalPoints: number;
  level: number;
  badges: Badge[];
  completedModules: string[];
  progress: UserProgress;
}

export interface Badge {
  id: string;
  name: string;
  description: string;
  icon: string;
  unlockedAt: Date;
  rarity: 'common' | 'rare' | 'epic' | 'legendary';
}

export interface UserProgress {
  currentModule: string | null;
  moduleProgress: Record<string, ModuleProgress>;
  streak: number;
  lastStudyDate: Date | null;
}

export interface ModuleProgress {
  moduleId: string;
  completed: boolean;
  score: number;
  timeSpent: number;
  questionsAnswered: number;
  correctAnswers: number;
  lastAccessed: Date;
}

export interface LearningModule {
  id: string;
  title: string;
  description: string;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  estimatedTime: number; // em minutos
  icon: string;
  color: string;
  prerequisites: string[];
  theory: TheorySection;
  examples: CodeExample[];
  quiz: Quiz;
  order: number;
}

export interface TheorySection {
  title: string;
  content: string;
  highlights: string[];
  tips: string[];
}

export interface CodeExample {
  id: string;
  title: string;
  description: string;
  initialCode: string;
  expectedOutput?: string;
  explanation: string;
  difficulty: 'easy' | 'medium' | 'hard';
  editable: boolean;
}

export interface Quiz {
  id: string;
  questions: Question[];
  passingScore: number;
  timeLimit?: number; // em segundos
}

export interface Question {
  id: string;
  type: 'multiple-choice' | 'code-completion' | 'true-false' | 'fill-blank';
  question: string;
  code?: string;
  options?: string[];
  correctAnswer: string | number;
  explanation: string;
  points: number;
  difficulty: 'easy' | 'medium' | 'hard';
}

export interface QuizAttempt {
  quizId: string;
  answers: Record<string, any>;
  score: number;
  timeSpent: number;
  completedAt: Date;
}

export interface Notification {
  id: string;
  type: 'success' | 'error' | 'warning' | 'info';
  title: string;
  message: string;
  duration?: number;
  action?: {
    label: string;
    onClick: () => void;
  };
}

export interface Theme {
  name: string;
  colors: {
    primary: string;
    secondary: string;
    accent: string;
    background: string;
    surface: string;
    text: string;
    textSecondary: string;
    border: string;
    success: string;
    warning: string;
    error: string;
  };
  animation: {
    duration: string;
    easing: string;
  };
}

// Estado da aplicação
export interface AppState {
  user: User | null;
  currentModule: LearningModule | null;
  modules: LearningModule[];
  notifications: Notification[];
  theme: Theme;
  isLoading: boolean;
  error: string | null;
}

// Eventos do sistema
export type SystemEvent = 
  | { type: 'MODULE_COMPLETED'; moduleId: string; score: number }
  | { type: 'BADGE_EARNED'; badge: Badge }
  | { type: 'LEVEL_UP'; newLevel: number }
  | { type: 'STREAK_UPDATED'; streak: number }
  | { type: 'QUIZ_COMPLETED'; quizId: string; score: number };
