/**
 * types/index.ts
 * Definições de tipos e interfaces centralizadas para toda a aplicação
 */

export type LucideIconName =
  | 'Smartphone'
  | 'Dog'
  | 'Bird'
  | 'Sun'
  | 'Tv'
  | 'Wand2'
  | 'Cake'
  | 'Heart'
  | 'Cloud'
  | 'Coffee'
  | 'Music';

export interface QuizOption {
  id: string;
  text: string;
}

export interface Memory {
  id: number;
  phase: number;
  title: string;
  icon: LucideIconName;
  description: string;
  fullStory: string;
  quizQuestion: string;
  quizOptions: QuizOption[];
  correctAnswerId: string;
  backgroundColor: string;
  accentColor: string;
  emoji: string;
}

export interface MemoriesContextType {
  unlockedMemories: Set<number>;
  currentMemory: Memory | null;
  isModalOpen: boolean;
  unlockedCount: number;
  unlockMemory: (phase: number) => void;
  openModal: (memory: Memory) => void;
  closeModal: () => void;
}

export interface QuizModalState {
  selectedAnswer: string | null;
  isCorrect: boolean | null;
  isSubmitted: boolean;
  showError: boolean;
}

export type MemoryPhase = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8;
