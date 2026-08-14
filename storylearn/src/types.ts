export type DifficultyLevel = 'Beginner' | 'Intermediate' | 'Advanced';
export type DurationOption = '1 min' | '3 min' | '5 min' | '10 min';
export type NarrativeStyle = 'Real Life' | 'Adventure' | 'Business' | 'Mystery' | 'Sci-Fi';

export interface ConceptMapping {
  realWorldIcon: string;
  realWorldLabel: string;
  arrowLabel?: string;
  techIcon: string;
  techLabel: string;
  detailedNote?: string;
}

export interface Scene {
  id: string;
  sceneNumber: number;
  title: string;
  storyText: string;
  connectionTitle: string;
  conceptTitle: string;
  conceptExplanation: string;
  conceptMapping: ConceptMapping;
  mediaUrl: string;
  mediaAlt: string;
  mediaType: 'image' | 'video' | 'animation';
  durationTimestamp: string;
  keyTakeaway: string;
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
}

export interface Story {
  id: string;
  title: string;
  topic: string;
  category: string;
  difficulty: DifficultyLevel;
  durationMinutes: number;
  style: NarrativeStyle;
  language: string;
  coverImage: string;
  description: string;
  summaryQuote?: string;
  progressPercent: number;
  currentChapter: number;
  totalChapters: number;
  scenes: Scene[];
  quiz?: QuizQuestion[];
  isCustom?: boolean;
}

export interface Badge {
  id: string;
  title: string;
  icon: string;
  colorTheme: 'primary' | 'secondary' | 'tertiary' | 'neutral';
  description: string;
  unlocked: boolean;
  unlockedAt?: string;
}

export interface WeeklyProgressDay {
  day: string;
  percent: number;
  label: string;
  isToday?: boolean;
}

export interface UserStats {
  storiesCompleted: number;
  avgScore: number;
  learningTimeHours: number;
  streakDays: number;
  weeklyProgress: WeeklyProgressDay[];
}

export type ActiveTab = 'home' | 'explore' | 'create' | 'learning' | 'progress';
