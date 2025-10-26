import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Word, WordCategory, WrongWord, StudyProgress, UserPreference } from '@/types/word';

interface LearnState {
  userPreference: UserPreference | null;
  studyProgress: StudyProgress;
  wrongWords: WrongWord[];
  currentWords: Word[];
  
  setUserPreference: (preference: UserPreference) => void;
  updateStudyProgress: (updates: Partial<StudyProgress>) => void;
  addWrongWord: (word: Word) => void;
  removeWrongWord: (wordId: string) => void;
  setCurrentWords: (words: Word[]) => void;
  resetProgress: () => void;
}

const initialProgress: StudyProgress = {
  totalWords: 0,
  studiedWords: 0,
  masteredWords: 0,
  wrongWords: 0,
  streak: 0,
  lastStudyDate: 0
};

export const useLearnStore = create<LearnState>()(
  persist(
    (set) => ({
      userPreference: null,
      studyProgress: initialProgress,
      wrongWords: [],
      currentWords: [],

      setUserPreference: (preference) => set({ userPreference: preference }),

      updateStudyProgress: (updates) =>
        set((state) => ({
          studyProgress: { ...state.studyProgress, ...updates }
        })),

      addWrongWord: (word) =>
        set((state) => {
          const existingIndex = state.wrongWords.findIndex((w) => w.word.id === word.id);
          let newWrongWords: WrongWord[];

          if (existingIndex >= 0) {
            newWrongWords = [...state.wrongWords];
            newWrongWords[existingIndex] = {
              ...newWrongWords[existingIndex],
              wrongCount: newWrongWords[existingIndex].wrongCount + 1,
              lastWrongDate: Date.now()
            };
          } else {
            newWrongWords = [
              ...state.wrongWords,
              {
                word,
                wrongCount: 1,
                lastWrongDate: Date.now()
              }
            ];
          }

          return {
            wrongWords: newWrongWords,
            studyProgress: {
              ...state.studyProgress,
              wrongWords: newWrongWords.length
            }
          };
        }),

      removeWrongWord: (wordId) =>
        set((state) => {
          const newWrongWords = state.wrongWords.filter((w) => w.word.id !== wordId);
          return {
            wrongWords: newWrongWords,
            studyProgress: {
              ...state.studyProgress,
              wrongWords: newWrongWords.length
            }
          };
        }),

      setCurrentWords: (words) => set({ currentWords: words }),

      resetProgress: () =>
        set({
          studyProgress: initialProgress,
          wrongWords: [],
          currentWords: []
        })
    }),
    {
      name: 'learn-storage'
    }
  )
);
