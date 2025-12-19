import { useCallback, useState } from "react";
import { useDropzone } from "react-dropzone";
import { Upload, FileText, X, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Card, CardContent } from "@/components/ui/Card";
import { cn } from "@/lib/utils";
import { validatePDFFile, extractTextFromPDF } from "@/services/pdfParser";
import { useGrantStore } from "@/store/grantStore";
import type { GrantDocument } from "@/types";
import { toast } from "sonner";

export function FileUpload() {
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);

  const { setCurrentDocument, setStage, setError } = useGrantStore();

  const onDrop = useCallback(
    async (acceptedFiles: File[]) => {
      const file = acceptedFiles[0];
      if (!file) return;

      // Validate file
      const validation = validatePDFFile(file);
      if (!validation.valid) {
        toast.error(validation.error || "Invalid file");
        return;
      }

      setUploadedFile(file);
      setIsProcessing(true);
      setError(null);

      try {
        // Extract text from PDF
        const extractedText = await extractTextFromPDF(file);

        // Create grant document
        const grantDoc: GrantDocument = {
          id: crypto.randomUUID(),
          name: file.name,
          file,
          uploadedAt: new Date(),
          extractedText,
        };

        setCurrentDocument(grantDoc);
        toast.success("PDF uploaded successfully!");
      } catch (error) {
        console.error("Error processing PDF:", error);
        setError(
          error instanceof Error ? error.message : "Failed to process PDF"
        );
        toast.error("Failed to process PDF");
        setUploadedFile(null);
      } finally {
        setIsProcessing(false);
      }
    },
    [setCurrentDocument, setError]
  );

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      "application/pdf": [".pdf"],
    },
    maxFiles: 1,
    disabled: isProcessing,
  });

  const handleRemove = () => {
    setUploadedFile(null);
    setCurrentDocument(null);
  };

  const handleContinue = () => {
    if (uploadedFile) {
      setStage("company");
    }
  };

  return (
    <div className="w-full max-w-2xl mx-auto space-y-6">
      {!uploadedFile ? (
        <Card>
          <CardContent className="pt-6">
            <div
              {...getRootProps()}
              className={cn(
                "border-2 border-dashed rounded-lg p-12 text-center cursor-pointer transition-colors",
                isDragActive
                  ? "border-primary bg-primary/5"
                  : "border-muted-foreground/25 hover:border-primary/50",
                isProcessing && "opacity-50 cursor-not-allowed"
              )}
            >
              <input {...getInputProps()} />

              <div className="flex flex-col items-center space-y-4">
                {isProcessing ? (
                  <>
                    <Loader2 className="h-16 w-16 text-primary animate-spin" />
                    <div>
                      <p className="text-lg font-semibold">Processing PDF...</p>
                      <p className="text-sm text-muted-foreground">
                        Extracting text from your document
                      </p>
                    </div>
                  </>
                ) : (
                  <>
                    <Upload className="h-16 w-16 text-muted-foreground" />
                    <div>
                      <p className="text-lg font-semibold">
                        {isDragActive
                          ? "Drop your PDF here"
                          : "Drag & drop your grant PDF here"}
                      </p>
                      <p className="text-sm text-muted-foreground mt-2">
                        or click to browse files
                      </p>
                    </div>
                    <p className="text-xs text-muted-foreground">
                      PDF files only, max 10MB
                    </p>
                  </>
                )}
              </div>
            </div>
          </CardContent>
        </Card>
      ) : (
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between p-4 bg-muted rounded-lg">
              <div className="flex items-center space-x-3">
                <FileText className="h-10 w-10 text-primary" />
                <div>
                  <p className="font-medium">{uploadedFile.name}</p>
                  <p className="text-sm text-muted-foreground">
                    {(uploadedFile.size / 1024 / 1024).toFixed(2)} MB
                  </p>
                </div>
              </div>
              <Button
                variant="ghost"
                size="icon"
                onClick={handleRemove}
                disabled={isProcessing}
              >
                <X className="h-4 w-4" />
              </Button>
            </div>

            <div className="mt-6 flex justify-end">
              <Button onClick={handleContinue} size="lg">
                Continue to Analysis
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      <div className="text-center text-sm text-muted-foreground">
        <p>
          Upload your grant document to get started. We'll analyze the
          requirements and generate tailored questions for your application.
        </p>
      </div>
    </div>
  );
}
