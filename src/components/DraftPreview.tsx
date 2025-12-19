import { useEffect, useState } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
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
import { Loader2, Download, Copy, CheckCircle2 } from "lucide-react";
import { toast } from "sonner";

export function DraftPreview() {
  const [isGenerating, setIsGenerating] = useState(false);
  const [copied, setCopied] = useState(false);

  const {
    grantRequirements,
    questions,
    answers,
    draft,
    companyContext,
    setDraft,
    setStage,
    setError,
  } = useGrantStore();

  useEffect(() => {
    // Generate draft automatically if not already generated
    if (!draft && !isGenerating && grantRequirements && questions.length > 0) {
      handleGenerateDraft();
    }
  }, [draft, grantRequirements, questions]);

  const handleGenerateDraft = async () => {
    if (!grantRequirements || questions.length === 0) {
      toast.error("Missing requirements or questions");
      return;
    }

    setIsGenerating(true);
    setError(null);

    try {
      const content = await openAIService.generateGrantDraft(
        grantRequirements,
        questions,
        answers,
        companyContext
      );

      const newDraft = {
        id: crypto.randomUUID(),
        title: grantRequirements.title,
        content,
        createdAt: new Date(),
        grantDocumentId: "", // Could link to document if needed
      };

      setDraft(newDraft);
      toast.success("Grant draft generated successfully!");
    } catch (error) {
      console.error("Error generating draft:", error);
      const errorMessage =
        error instanceof Error ? error.message : "Failed to generate draft";
      setError(errorMessage);
      toast.error(errorMessage);
    } finally {
      setIsGenerating(false);
    }
  };

  const handleCopyToClipboard = async () => {
    if (!draft) return;

    try {
      await navigator.clipboard.writeText(draft.content);
      setCopied(true);
      toast.success("Copied to clipboard!");
      setTimeout(() => setCopied(false), 2000);
    } catch (error) {
      toast.error("Failed to copy to clipboard");
    }
  };

  const handleDownload = () => {
    if (!draft) return;

    const blob = new Blob([draft.content], { type: "text/markdown" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${draft.title
      .replace(/[^a-z0-9]/gi, "_")
      .toLowerCase()}_draft.md`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    toast.success("Draft downloaded!");
  };

  const handleBack = () => {
    setStage("questionnaire");
  };

  const handleStartOver = () => {
    if (
      confirm("Are you sure you want to start over? All progress will be lost.")
    ) {
      setDraft(null);
      setStage("upload");
    }
  };

  if (isGenerating) {
    return (
      <div className="w-full max-w-4xl mx-auto">
        <Card>
          <CardContent className="pt-6">
            <div className="flex flex-col items-center space-y-6 py-12">
              <Loader2 className="h-16 w-16 text-primary animate-spin" />
              <div className="text-center space-y-2">
                <h3 className="text-xl font-semibold">
                  Generating Your Grant Draft
                </h3>
                <p className="text-muted-foreground">
                  AI is crafting a comprehensive proposal based on your
                  answers...
                </p>
                <p className="text-sm text-muted-foreground">
                  This may take 1-2 minutes
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (!draft) {
    return (
      <div className="w-full max-w-4xl mx-auto">
        <Card>
          <CardContent className="pt-6">
            <div className="text-center py-12 space-y-4">
              <p className="text-muted-foreground">No draft available</p>
              <div className="flex gap-3 justify-center">
                <Button variant="outline" onClick={handleBack}>
                  Go Back
                </Button>
                <Button onClick={handleGenerateDraft}>Generate Draft</Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="w-full max-w-5xl mx-auto space-y-6">
      {/* Header with Actions */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-6 w-6 text-green-500" />
                <CardTitle>Your Grant Proposal Draft</CardTitle>
              </div>
              <CardDescription>{draft.title}</CardDescription>
            </div>
            <div className="flex gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={handleCopyToClipboard}
                className="gap-2"
              >
                {copied ? (
                  <>
                    <CheckCircle2 className="h-4 w-4" />
                    Copied!
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4" />
                    Copy
                  </>
                )}
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={handleDownload}
                className="gap-2"
              >
                <Download className="h-4 w-4" />
                Download
              </Button>
            </div>
          </div>
        </CardHeader>
      </Card>

      {/* Draft Content */}
      <Card>
        <CardContent className="pt-6">
          <div className="prose prose-slate max-w-none dark:prose-invert">
            <ReactMarkdown remarkPlugins={[remarkGfm]}>
              {draft.content}
            </ReactMarkdown>
          </div>
        </CardContent>
      </Card>

      {/* Navigation */}
      <div className="flex justify-between">
        <Button variant="outline" onClick={handleBack}>
          Back to Questions
        </Button>
        <div className="flex gap-2">
          <Button variant="outline" onClick={handleGenerateDraft}>
            Regenerate Draft
          </Button>
          <Button variant="destructive" onClick={handleStartOver}>
            Start Over
          </Button>
        </div>
      </div>
    </div>
  );
}
