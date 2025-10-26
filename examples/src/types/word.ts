export interface Word {
  id: string;
  word: string;
  pronunciation: string;
  definition: string;
  translation: string;
  example: string;
  exampleTranslation: string;
  synonyms: string[];
  level: WordLevel;
  frequency: number; // 1-5, 考试频率
  examPoints: string[]; // 考点详情
  usage: string; // 用法环境
  difficulty: number; // 1-5
}

export type WordLevel = 'elementary' | 'middle' | 'high' | 'cet4' | 'cet6' | 'ielts';

export interface StudySession {
  wordId: string;
  correct: boolean;
  attempts: number;
  timeSpent: number;
  mode: StudyMode;
  timestamp: number;
}

export type StudyMode = 'learn' | 'fill-blank' | 'spelling';

export interface StudyProgress {
  totalWords: number;
  studiedWords: number;
  masteredWords: number;
  level: WordLevel;
  streak: number;
  lastStudyDate: number;
}

export interface StudyGoal {
  id: string;
  title: string;
  targetWords: number;
  currentWords: number;
  deadline: number;
  level: WordLevel;
  isActive: boolean;
}