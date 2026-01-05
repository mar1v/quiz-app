export type QuestionType = "multiple" | "open";

export interface Question {
  id: string;
  text: string;
  type: string;
  options: string[];
  correctAnswer?: string;
}

export interface Step {
  id: string;
  order: number;
  questions: Question[];
}

export type Answers = Record<string, string>;
