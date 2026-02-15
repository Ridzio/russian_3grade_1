
export type QuestionType = 'multiple' | 'text' | 'boolean' | 'multi-select';

export interface Question {
  id: string;
  type: QuestionType;
  text: string;
  options?: string[];
  answer: string | string[];
  placeholder?: string;
  hint?: string;
}

export interface Topic {
  id: string;
  title: string;
  theory: string;
  questions: Question[];
}

export interface UserProgress {
  completedTopics: string[];
  scores: Record<string, number>;
}
