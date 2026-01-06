
export type View = 'home' | 'learn' | 'games' | 'quiz' | 'results';

export interface AlphabetItem {
  letter: string;
  word: string;
  illustration: string;
  color: string;
}

export interface QuizQuestion {
  id: number;
  type: 'identify' | 'match';
  question: string;
  correctAnswer: string;
  options: string[];
  illustration?: string;
}

export interface GameResult {
  score: number;
  total: number;
  stars: number;
}
