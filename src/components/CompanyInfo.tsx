import { useState } from "react";
import {
  Building2,
  ArrowRight,
  ArrowLeft,
  Globe,
  Loader2,
  Sparkles,
} from "lucide-react";
import { Button } from "@/components/ui/Button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/Card";
import { Input } from "@/components/ui/Input";
import { Textarea } from "@/components/ui/Textarea";
import { useGrantStore } from "@/store/grantStore";
import { openAIService } from "@/services/openai";
import { toast } from "sonner";
import type { CompanyContext } from "@/types";

export function CompanyInfo() {
  const { companyContext, setCompanyContext, setStage } = useGrantStore();

  const [websiteUrl, setWebsiteUrl] = useState("");
  const [isExtracting, setIsExtracting] = useState(false);
  const [showManualForm, setShowManualForm] = useState(false);

  const [formData, setFormData] = useState<CompanyContext>(
    companyContext || {
      organizationName: "",
      mission: "",
      targetAudience: "",
      pastAccomplishments: "",
      projectDescription: "",
      teamInfo: "",
      budget: "",
      additionalInfo: "",
    }
  );

  const handleChange = (field: keyof CompanyContext, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleExtractFromWebsite = async () => {
    if (!websiteUrl.trim()) {
      toast.error("Please enter a website URL");
      return;
    }

    // Basic URL validation
    try {
      new URL(websiteUrl);
    } catch {
      toast.error("Please enter a valid URL (e.g., https://example.com)");
      return;
    }

    setIsExtracting(true);
    try {
      const extractedData = await openAIService.extractCompanyInfoFromWebsite(
        websiteUrl
      );
      setFormData(extractedData);
      toast.success("Company information extracted successfully!");
      setShowManualForm(true);
    } catch (error) {
      console.error("Error extracting company info:", error);
      toast.error(
        error instanceof Error
          ? error.message
          : "Failed to extract company information"
      );
      setShowManualForm(true); // Show form anyway so they can fill manually
    } finally {
      setIsExtracting(false);
    }
  };

  const handleContinue = () => {
    // Validate required fields
    if (
      !formData.organizationName ||
      !formData.mission ||
      !formData.projectDescription
    ) {
      toast.error("Please fill in all required fields");
      return;
    }

    setCompanyContext(formData);
    setStage("analysis");
    toast.success("Company information saved!");
  };

  const handleBack = () => {
    setStage("upload");
  };

  return (
    <div className="w-full max-w-4xl mx-auto">
      <Card>
        <CardHeader>
          <div className="flex items-center gap-3">
            <div className="bg-primary/10 p-2 rounded-lg">
              <Building2 className="h-6 w-6 text-primary" />
            </div>
            <div>
              <CardTitle>Tell Us About Your Organization</CardTitle>
              <CardDescription>
                This information will help us tailor your grant application to
                your specific needs
              </CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Website URL Extraction - Primary Option */}
          {!showManualForm && (
            <div className="space-y-4">
              <div className="bg-gradient-to-r from-primary/10 to-primary/5 border border-primary/20 rounded-lg p-6">
                <div className="flex items-start gap-3 mb-4">
                  <div className="bg-primary/10 p-2 rounded-lg">
                    <Sparkles className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg">
                      Quick Setup with AI
                    </h3>
                    <p className="text-sm text-muted-foreground mt-1">
                      Enter your company website and we'll automatically extract
                      all the necessary information
                    </p>
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="flex gap-2">
                    <div className="flex-1">
                      <Input
                        placeholder="https://yourcompany.com"
                        value={websiteUrl}
                        onChange={(e) => setWebsiteUrl(e.target.value)}
                        disabled={isExtracting}
                        className="h-12"
                      />
                    </div>
                    <Button
                      onClick={handleExtractFromWebsite}
                      disabled={isExtracting}
                      className="h-12 px-6"
                    >
                      {isExtracting ? (
                        <>
                          <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                          Extracting...
                        </>
                      ) : (
                        <>
                          <Globe className="h-4 w-4 mr-2" />
                          Extract Info
                        </>
                      )}
                    </Button>
                  </div>

                  <button
                    type="button"
                    onClick={() => setShowManualForm(true)}
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                  >
                    Or fill in manually →
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Manual Form - Secondary Option or After Extraction */}
          {showManualForm && (
            <>
              <div className="space-y-2">
                <label className="text-sm font-medium">
                  Organization Name <span className="text-red-500">*</span>
                </label>
                <Input
                  placeholder="e.g., Tech for Good Foundation"
                  value={formData.organizationName}
                  onChange={(e) =>
                    handleChange("organizationName", e.target.value)
                  }
                />
              </div>

              {/* Mission */}
              <div className="space-y-2">
                <label className="text-sm font-medium">
                  Mission Statement <span className="text-red-500">*</span>
                </label>
                <Textarea
                  placeholder="What is your organization's core mission and purpose?"
                  value={formData.mission}
                  onChange={(e) => handleChange("mission", e.target.value)}
                  rows={3}
                />
              </div>

              {/* Target Audience */}
              <div className="space-y-2">
                <label className="text-sm font-medium">
                  Target Audience / Beneficiaries
                </label>
                <Textarea
                  placeholder="Who does your organization serve?"
                  value={formData.targetAudience}
                  onChange={(e) =>
                    handleChange("targetAudience", e.target.value)
                  }
                  rows={2}
                />
              </div>

              {/* Past Accomplishments */}
              <div className="space-y-2">
                <label className="text-sm font-medium">
                  Past Accomplishments & Impact
                </label>
                <Textarea
                  placeholder="Key achievements, metrics, success stories..."
                  value={formData.pastAccomplishments}
                  onChange={(e) =>
                    handleChange("pastAccomplishments", e.target.value)
                  }
                  rows={3}
                />
              </div>

              {/* Project Description */}
              <div className="space-y-2">
                <label className="text-sm font-medium">
                  Project Description <span className="text-red-500">*</span>
                </label>
                <Textarea
                  placeholder="Describe the specific project you're seeking funding for..."
                  value={formData.projectDescription}
                  onChange={(e) =>
                    handleChange("projectDescription", e.target.value)
                  }
                  rows={4}
                />
              </div>

              {/* Team Info */}
              <div className="space-y-2">
                <label className="text-sm font-medium">
                  Team & Key Personnel
                </label>
                <Textarea
                  placeholder="Background of key team members, advisors, board..."
                  value={formData.teamInfo}
                  onChange={(e) => handleChange("teamInfo", e.target.value)}
                  rows={3}
                />
              </div>

              {/* Budget */}
              <div className="space-y-2">
                <label className="text-sm font-medium">
                  Budget Information
                </label>
                <Textarea
                  placeholder="Budget range, how funds will be used, matching funds..."
                  value={formData.budget}
                  onChange={(e) => handleChange("budget", e.target.value)}
                  rows={2}
                />
              </div>

              {/* Additional Info */}
              <div className="space-y-2">
                <label className="text-sm font-medium">
                  Additional Context
                </label>
                <Textarea
                  placeholder="Any other relevant information about your organization or project..."
                  value={formData.additionalInfo}
                  onChange={(e) =>
                    handleChange("additionalInfo", e.target.value)
                  }
                  rows={2}
                />
              </div>

              {/* Actions */}
              <div className="flex gap-3 pt-4">
                <Button
                  variant="outline"
                  onClick={handleBack}
                  className="gap-2"
                >
                  <ArrowLeft className="h-4 w-4" />
                  Back
                </Button>
                <Button onClick={handleContinue} className="gap-2 flex-1">
                  Continue to Analysis
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </div>
            </>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
