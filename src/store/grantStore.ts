import { create } from "zustand";
import { persist } from "zustand/middleware";
import type {
  Stage,
  GrantDocument,
  GrantRequirements,
  Question,
  Answer,
  GrantDraft,
  CompanyContext,
} from "@/types";

interface GrantStore {
  // State
  stage: Stage;
  companyContext: CompanyContext | null;
  currentDocument: GrantDocument | null;
  grantRequirements: GrantRequirements | null;
  questions: Question[];
  answers: Record<string, Answer>;
  draft: GrantDraft | null;
  isLoading: boolean;
  error: string | null;

  // Actions
  setStage: (stage: Stage) => void;
  setCompanyContext: (context: CompanyContext | null) => void;
  setCurrentDocument: (doc: GrantDocument | null) => void;
  setGrantRequirements: (requirements: GrantRequirements | null) => void;
  setQuestions: (questions: Question[]) => void;
  setAnswer: (questionId: string, answer: Answer) => void;
  setDraft: (draft: GrantDraft | null) => void;
  setIsLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
  reset: () => void;
}

const initialState = {
  stage: "upload" as Stage,
  companyContext: null,
  currentDocument: null,
  grantRequirements: null,
  questions: [],
  answers: {},
  draft: null,
  isLoading: false,
  error: null,
};

export const useGrantStore = create<GrantStore>()(
  persist(
    (set) => ({
      ...initialState,

      setStage: (stage) => set({ stage }),

      setCompanyContext: (companyContext) => set({ companyContext }),

      setCurrentDocument: (currentDocument) => set({ currentDocument }),
      setGrantRequirements: (grantRequirements) => set({ grantRequirements }),

      setQuestions: (questions) => set({ questions }),

      setAnswer: (questionId, answer) =>
        set((state) => ({
          answers: { ...state.answers, [questionId]: answer },
        })),

      setDraft: (draft) => set({ draft }),

      setIsLoading: (isLoading) => set({ isLoading }),

      setError: (error) => set({ error }),

      reset: () => set(initialState),
    }),
    {
      name: "grant-app-storage",
      partialize: (state) => ({
        companyContext: state.companyContext,
        currentDocument: state.currentDocument
          ? {
              ...state.currentDocument,
              // Don't persist the File object, just metadata
              file: null as any,
            }
          : null,
        grantRequirements: state.grantRequirements,
        questions: state.questions,
        answers: state.answers,
        draft: state.draft,
      }),
    }
  )
);
