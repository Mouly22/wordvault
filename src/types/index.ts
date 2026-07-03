export interface Word {
  id: number;
  word: string;
  pronunciation: string;
  meaning: string;
  explanation?: string;
  sentence: string;
  imageKeyword: string;
  difficulty: 'easy' | 'medium' | 'hard';
}

export interface WordProgress {
  status: 'new' | 'learning' | 'reviewing' | 'mastered';
  stage: 0 | 1 | 2 | 3 | 4; // 0=new, 1=learned, 2=after3days, 3=after7days, 4=mastered
  learnedAt: string | null;
  nextReviewAt: string | null;
  reviewCount: number;
}

export interface ExamResult {
  id: string;
  date: string;
  score: number;
  total: number;
  timeTaken: number; // seconds
  wrongWordIds: number[];
  mode: 'mcq' | 'fill-blank';
}

export type WordStatus = WordProgress['status'];
