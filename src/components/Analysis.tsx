import { useEffect, useState } from "react";
import { Loader2, FileText, CheckCircle2, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/Button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/Card";
import { useGrantStore } from "@/store/grantStore";
import { openAIService } from "@/services/openai";
import { toast } from "sonner";

export function Analysis() {
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisComplete, setAnalysisComplete] = useState(false);

  const {
    currentDocument,
    grantRequirements,
    setGrantRequirements,
    setQuestions,
    setStage,
    setError,
  } = useGrantStore();

  useEffect(() => {
    // Start analysis automatically when component mounts
    if (currentDocument && !grantRequirements && !isAnalyzing) {
      handleAnalyze();
    }
  }, [currentDocument, grantRequirements]);

  const handleAnalyze = async () => {
    if (!currentDocument?.extractedText) {
      toast.error("No document text available");
      return;
    }

    setIsAnalyzing(true);
    setError(null);

    try {
      // Analyze the document
      const result = await openAIService.analyzeGrantDocument(
        currentDocument.extractedText
      );

      setGrantRequirements(result.requirements);
      setQuestions(result.questions);
      setAnalysisComplete(true);
      toast.success("Grant document analyzed successfully!");
    } catch (error) {
      console.error("Error analyzing document:", error);
      const errorMessage =
        error instanceof Error ? error.message : "Failed to analyze document";
      setError(errorMessage);
      toast.error(errorMessage);
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleContinue = () => {
    setStage("questionnaire");
  };

  const handleBack = () => {
    setStage("upload");
  };

  if (isAnalyzing) {
    return (
      <div className="w-full max-w-2xl mx-auto">
        <Card>
          <CardContent className="pt-6">
            <div className="flex flex-col items-center space-y-6 py-12">
              <Loader2 className="h-16 w-16 text-primary animate-spin" />
              <div className="text-center space-y-2">
                <h3 className="text-xl font-semibold">
                  Analyzing Grant Document
                </h3>
                <p className="text-muted-foreground">
                  Using AI to extract requirements and generate tailored
                  questions...
                </p>
                <p className="text-sm text-muted-foreground">
                  This may take 30-60 seconds
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (!analysisComplete || !grantRequirements) {
    return (
      <div className="w-full max-w-2xl mx-auto">
        <Card>
          <CardContent className="pt-6">
            <div className="flex flex-col items-center space-y-6 py-12">
              <AlertCircle className="h-16 w-16 text-destructive" />
              <div className="text-center space-y-2">
                <h3 className="text-xl font-semibold">Analysis Required</h3>
                <p className="text-muted-foreground">
                  Click the button below to analyze your grant document
                </p>
              </div>
              <div className="flex gap-3">
                <Button variant="outline" onClick={handleBack}>
                  Go Back
                </Button>
                <Button onClick={handleAnalyze}>Start Analysis</Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="w-full max-w-4xl mx-auto space-y-6">
      <Card>
        <CardHeader>
          <div className="flex items-center gap-2">
            <CheckCircle2 className="h-6 w-6 text-green-500" />
            <CardTitle>Analysis Complete</CardTitle>
          </div>
          <CardDescription>
            We've analyzed your grant document and identified key requirements
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Grant Title */}
          <div>
            <h3 className="font-semibold text-lg mb-2">Grant Title</h3>
            <p>{grantRequirements.title}</p>
          </div>

          {/* Description */}
          <div>
            <h3 className="font-semibold text-lg mb-2">Description</h3>
            <p className="text-muted-foreground">
              {grantRequirements.description}
            </p>
          </div>

          {/* Sections */}
          {grantRequirements.sections.length > 0 && (
            <div>
              <h3 className="font-semibold text-lg mb-2">Required Sections</h3>
              <ul className="list-disc list-inside space-y-1">
                {grantRequirements.sections.map((section, idx) => (
                  <li key={idx} className="text-muted-foreground">
                    {section}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Criteria */}
          {grantRequirements.criteria.length > 0 && (
            <div>
              <h3 className="font-semibold text-lg mb-2">
                Evaluation Criteria
              </h3>
              <ul className="list-disc list-inside space-y-1">
                {grantRequirements.criteria.map((criterion, idx) => (
                  <li key={idx} className="text-muted-foreground">
                    {criterion}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Deadline */}
          {grantRequirements.deadline && (
            <div>
              <h3 className="font-semibold text-lg mb-2">Deadline</h3>
              <p className="text-muted-foreground">
                {grantRequirements.deadline}
              </p>
            </div>
          )}

          {/* Exact Questions from Grant */}
          {grantRequirements.exactQuestions &&
            grantRequirements.exactQuestions.length > 0 && (
              <div className="bg-primary/5 p-4 rounded-lg border-2 border-primary/20">
                <h3 className="font-semibold text-lg mb-3 flex items-center gap-2">
                  <CheckCircle2 className="h-5 w-5 text-primary" />
                  Exact Questions from Grant Application
                </h3>
                <p className="text-sm text-muted-foreground mb-4">
                  We'll generate ready-to-submit answers for these questions
                </p>
                <div className="space-y-3">
                  {grantRequirements.exactQuestions.map((q, idx) => (
                    <div key={idx} className="bg-background p-3 rounded border">
                      <div className="font-medium text-sm mb-1">
                        {q.number}. {q.question}
                      </div>
                      {q.wordLimit && (
                        <div className="text-xs text-muted-foreground">
                          Word Limit: {q.wordLimit} words
                        </div>
                      )}
                      {q.context && (
                        <div className="text-xs text-muted-foreground mt-1">
                          {q.context}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}

          {/* Document Info */}
          <div className="pt-4 border-t">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <FileText className="h-4 w-4" />
              <span>Source: {currentDocument?.name}</span>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="flex justify-between">
        <Button variant="outline" onClick={handleBack}>
          Back to Company Info
        </Button>
        <Button onClick={handleContinue} size="lg">
          Answer Context Questions
        </Button>
      </div>
    </div>
  );
}
