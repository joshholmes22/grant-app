import { Toaster } from "sonner";
import { useGrantStore } from "@/store/grantStore";
import { FileUpload } from "@/components/FileUpload";
import { CompanyInfo } from "@/components/CompanyInfo";
import { Analysis } from "@/components/Analysis";
import { Questionnaire } from "@/components/Questionnaire";
import { DraftPreview } from "@/components/DraftPreview";
import {
  Sparkles,
  FileText,
  MessageSquare,
  CheckCircle,
  Building2,
} from "lucide-react";

function App() {
  const { stage } = useGrantStore();

  const stages = [
    { id: "upload", label: "Upload", icon: FileText },
    { id: "company", label: "Company", icon: Building2 },
    { id: "analysis", label: "Analysis", icon: Sparkles },
    { id: "questionnaire", label: "Questions", icon: MessageSquare },
    { id: "draft", label: "Draft", icon: CheckCircle },
  ];

  const currentStageIndex = stages.findIndex((s) => s.id === stage);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-950 dark:to-slate-900">
      <Toaster position="top-center" richColors />

      {/* Header */}
      <header className="bg-white/80 dark:bg-slate-950/80 backdrop-blur-sm border-b border-slate-200 dark:border-slate-800 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="bg-primary/10 p-2 rounded-lg">
                <Sparkles className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-slate-900 dark:text-slate-100">
                  First Draft Solutions
                </h1>
                <p className="text-xs text-muted-foreground">
                  AI-Powered Grant Application Generator
                </p>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Progress Steps */}
      <div className="bg-white dark:bg-slate-950 border-b border-slate-200 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 py-6 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {stages.map((s, index) => {
              const Icon = s.icon;
              const isActive = index === currentStageIndex;
              const isCompleted = index < currentStageIndex;

              return (
                <div key={s.id} className="flex items-center flex-1">
                  <div className="flex flex-col items-center flex-1">
                    <div
                      className={`w-10 h-10 rounded-full flex items-center justify-center transition-all ${
                        isActive
                          ? "bg-primary text-primary-foreground shadow-lg scale-110"
                          : isCompleted
                          ? "bg-green-500 text-white"
                          : "bg-slate-200 dark:bg-slate-800 text-slate-400"
                      }`}
                    >
                      <Icon className="h-5 w-5" />
                    </div>
                    <span
                      className={`text-xs mt-2 font-medium ${
                        isActive
                          ? "text-primary"
                          : isCompleted
                          ? "text-green-600 dark:text-green-400"
                          : "text-muted-foreground"
                      }`}
                    >
                      {s.label}
                    </span>
                  </div>
                  {index < stages.length - 1 && (
                    <div
                      className={`flex-1 h-1 transition-all ${
                        isCompleted
                          ? "bg-green-500"
                          : "bg-slate-200 dark:bg-slate-800"
                      }`}
                      style={{ marginTop: "-2rem" }}
                    />
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 py-8 sm:px-6 lg:px-8">
        {stage === "upload" && <FileUpload />}
        {stage === "company" && <CompanyInfo />}
        {stage === "analysis" && <Analysis />}
        {stage === "questionnaire" && <Questionnaire />}
        {stage === "draft" && <DraftPreview />}
      </main>

      {/* Footer */}
      <footer className="mt-auto py-8 border-t border-slate-200 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-center text-sm text-muted-foreground">
            Built with React, TypeScript, Tailwind CSS, and OpenAI GPT-4
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;
