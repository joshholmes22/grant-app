import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/Card";
import { useGrantStore } from "@/store/grantStore";
import { openAIService } from "@/services/openai";
import {
  Key,
  Loader2,
  CheckCircle2,
  AlertCircle,
  Eye,
  EyeOff,
} from "lucide-react";
import { toast } from "sonner";

interface ApiKeySettingsProps {
  onClose?: () => void;
}

export function ApiKeySettings({ onClose }: ApiKeySettingsProps) {
  const { apiKey, setApiKey } = useGrantStore();
  const [inputKey, setInputKey] = useState(apiKey || "");
  const [isValidating, setIsValidating] = useState(false);
  const [showKey, setShowKey] = useState(false);

  const handleValidateAndSave = async () => {
    if (!inputKey.trim()) {
      toast.error("Please enter an API key");
      return;
    }

    setIsValidating(true);

    try {
      const isValid = await openAIService.validateApiKey(inputKey.trim());

      if (isValid) {
        setApiKey(inputKey.trim());
        toast.success("API key validated and saved!");
        onClose?.();
      } else {
        toast.error("Invalid API key. Please check and try again.");
      }
    } catch (error) {
      toast.error("Failed to validate API key");
    } finally {
      setIsValidating(false);
    }
  };

  const handleRemove = () => {
    setApiKey("");
    setInputKey("");
    toast.success("API key removed");
  };

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center gap-2">
          <Key className="h-5 w-5" />
          <CardTitle>OpenAI API Key</CardTitle>
        </div>
        <CardDescription>
          Enter your OpenAI API key to enable grant analysis and draft
          generation. Your key is stored locally in your browser and never sent
          to our servers.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Info Box */}
        <div className="bg-muted p-4 rounded-lg space-y-2 text-sm">
          <p className="font-semibold">How to get your API key:</p>
          <ol className="list-decimal list-inside space-y-1 text-muted-foreground">
            <li>
              Go to{" "}
              <a
                href="https://platform.openai.com/api-keys"
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary underline"
              >
                platform.openai.com/api-keys
              </a>
            </li>
            <li>Sign in or create an OpenAI account</li>
            <li>Click "Create new secret key"</li>
            <li>Copy the key and paste it below</li>
          </ol>
        </div>

        {/* Warning */}
        <div className="flex items-start gap-2 text-sm text-amber-600 dark:text-amber-500 bg-amber-50 dark:bg-amber-950/20 p-3 rounded-lg">
          <AlertCircle className="h-5 w-5 flex-shrink-0 mt-0.5" />
          <div>
            <p className="font-semibold">Client-Side Usage Warning</p>
            <p className="text-xs mt-1">
              Your API key will be exposed in browser requests. For production
              use, implement a backend proxy to secure your API key.
            </p>
          </div>
        </div>

        {/* API Key Input */}
        <div className="space-y-2">
          <label className="text-sm font-medium">API Key</label>
          <div className="flex gap-2">
            <div className="relative flex-1">
              <Input
                type={showKey ? "text" : "password"}
                placeholder="sk-..."
                value={inputKey}
                onChange={(e) => setInputKey(e.target.value)}
                className="pr-10"
              />
              <Button
                type="button"
                variant="ghost"
                size="icon"
                className="absolute right-0 top-0 h-full"
                onClick={() => setShowKey(!showKey)}
              >
                {showKey ? (
                  <EyeOff className="h-4 w-4" />
                ) : (
                  <Eye className="h-4 w-4" />
                )}
              </Button>
            </div>
          </div>
        </div>

        {/* Status */}
        {apiKey && (
          <div className="flex items-center gap-2 text-sm text-green-600 dark:text-green-500">
            <CheckCircle2 className="h-4 w-4" />
            <span>API key is configured</span>
          </div>
        )}

        {/* Actions */}
        <div className="flex gap-2 pt-2">
          <Button
            onClick={handleValidateAndSave}
            disabled={isValidating || !inputKey.trim()}
            className="gap-2"
          >
            {isValidating ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                Validating...
              </>
            ) : (
              <>Save API Key</>
            )}
          </Button>

          {apiKey && (
            <Button variant="outline" onClick={handleRemove}>
              Remove Key
            </Button>
          )}

          {onClose && (
            <Button variant="ghost" onClick={onClose}>
              Cancel
            </Button>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
