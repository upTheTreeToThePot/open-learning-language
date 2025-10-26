export interface Word {
  id: string;
  word: string;
  pronunciation: string;
  definition: string;
  translation: string;
  example: string;
  exampleTranslation: string;
  synonyms: string[];
  category: WordCategory;
  level: WordLevel;
  frequency: number;
  examPoints: string[];
  usage: string;
  difficulty: number;
}

export type WordCategory = 'business' | 'travel' | 'technology' | 'daily' | 'academic' | 'medical';

export type WordLevel = 'elementary' | 'middle' | 'high' | 'cet4' | 'cet6' | 'ielts';

export interface StudySession {
  wordId: string;
  correct: boolean;
  attempts: number;
  timeSpent: number;
  mode: StudyMode;
  timestamp: number;
}

export type StudyMode = 'learn' | 'quiz' | 'review';

export interface StudyProgress {
  totalWords: number;
  studiedWords: number;
  masteredWords: number;
  wrongWords: number;
  streak: number;
  lastStudyDate: number;
}

export interface UserPreference {
  categories: WordCategory[];
  level: WordLevel;
  dailyGoal: number;
}

export interface WrongWord {
  word: Word;
  wrongCount: number;
  lastWrongDate: number;
}
