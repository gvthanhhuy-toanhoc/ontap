export type QuestionType = 'multiple-choice' | 'true-false' | 'short-answer' | 'essay';

export interface Question {
  id: string;
  text: string;
  type: QuestionType;
  options?: string[]; // For multiple-choice
  correctAnswer?: string; // For MC, TF, Short Answer
  solution?: string; // For Essay (detailed solution)
  explanation?: string; // For all
}

export interface Topic {
  id: number;
  title: string;
  description: string;
  theory: string;
  questions: Question[];
}
