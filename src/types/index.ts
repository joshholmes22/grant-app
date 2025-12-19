export type Stage =
  | "upload"
  | "company"
  | "analysis"
  | "questionnaire"
  | "draft";

export interface CompanyContext {
  organizationName: string;
  mission: string;
  targetAudience: string;
  pastAccomplishments: string;
  projectDescription: string;
  teamInfo: string;
  budget?: string;
  additionalInfo?: string;
}

export interface GrantDocument {
  id: string;
  name: string;
  file: File;
  uploadedAt: Date;
  extractedText?: string;
}

export interface Question {
  id: string;
  text: string;
  type: "text" | "textarea" | "select" | "multiselect" | "date" | "number";
  required: boolean;
  options?: string[];
  placeholder?: string;
  helperText?: string;
}

export interface Answer {
  questionId: string;
  value: string | string[] | number | Date;
}

export interface GrantRequirements {
  title: string;
  description: string;
  sections: string[];
  criteria: string[];
  deadline?: string;
  exactQuestions?: Array<{
    number: string;
    question: string;
    wordLimit?: number;
    context?: string;
  }>;
}

export interface GrantDraft {
  id: string;
  title: string;
  content: string;
  createdAt: Date;
  grantDocumentId: string;
}

export interface AppState {
  stage: Stage;
  apiKey: string | null;
  currentDocument: GrantDocument | null;
  grantRequirements: GrantRequirements | null;
  questions: Question[];
  answers: Record<string, Answer>;
  draft: GrantDraft | null;
  isLoading: boolean;
  error: string | null;
}
