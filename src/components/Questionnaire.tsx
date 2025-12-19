import { useState } from "react";
import { useForm } from "react-hook-form";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Textarea } from "@/components/ui/Textarea";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/Card";
import { useGrantStore } from "@/store/grantStore";
import { toast } from "sonner";
import type { Answer } from "@/types";

export function Questionnaire() {
  const { questions, answers, setAnswer, setStage } = useGrantStore();
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const currentQuestion = questions[currentQuestionIndex];
  const progress = ((currentQuestionIndex + 1) / questions.length) * 100;

  const onSubmit = (data: any) => {
    const answer: Answer = {
      questionId: currentQuestion.id,
      value: data[currentQuestion.id],
    };

    setAnswer(currentQuestion.id, answer);

    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    } else {
      // All questions answered
      toast.success("All questions answered!");
      setStage("draft");
    }
  };

  const handlePrevious = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(currentQuestionIndex - 1);
    }
  };

  const handleBack = () => {
    setStage("analysis");
  };

  if (!currentQuestion) {
    return (
      <div className="w-full max-w-2xl mx-auto">
        <Card>
          <CardContent className="pt-6">
            <div className="text-center py-12">
              <p className="text-muted-foreground">No questions available</p>
              <Button onClick={handleBack} className="mt-4">
                Go Back
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  const defaultValue = answers[currentQuestion.id]?.value;

  return (
    <div className="w-full max-w-3xl mx-auto space-y-6">
      {/* Progress Bar */}
      <div className="space-y-2">
        <div className="flex justify-between text-sm">
          <span className="text-muted-foreground">
            Question {currentQuestionIndex + 1} of {questions.length}
          </span>
          <span className="font-medium">{Math.round(progress)}% Complete</span>
        </div>
        <div className="h-2 bg-secondary rounded-full overflow-hidden">
          <div
            className="h-full bg-primary transition-all duration-300"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      {/* Question Card */}
      <Card>
        <CardHeader>
          <CardTitle>{currentQuestion.text}</CardTitle>
          {currentQuestion.helperText && (
            <CardDescription>{currentQuestion.helperText}</CardDescription>
          )}
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            {/* Render input based on question type */}
            {currentQuestion.type === "text" && (
              <Input
                {...register(currentQuestion.id, {
                  required: currentQuestion.required,
                })}
                placeholder={currentQuestion.placeholder}
                defaultValue={defaultValue as string}
              />
            )}

            {currentQuestion.type === "textarea" && (
              <Textarea
                {...register(currentQuestion.id, {
                  required: currentQuestion.required,
                })}
                placeholder={currentQuestion.placeholder}
                defaultValue={defaultValue as string}
                rows={6}
              />
            )}

            {currentQuestion.type === "number" && (
              <Input
                type="number"
                {...register(currentQuestion.id, {
                  required: currentQuestion.required,
                })}
                placeholder={currentQuestion.placeholder}
                defaultValue={defaultValue as number}
              />
            )}

            {currentQuestion.type === "date" && (
              <Input
                type="date"
                {...register(currentQuestion.id, {
                  required: currentQuestion.required,
                })}
                defaultValue={defaultValue as string}
              />
            )}

            {currentQuestion.type === "select" && currentQuestion.options && (
              <select
                {...register(currentQuestion.id, {
                  required: currentQuestion.required,
                })}
                className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                defaultValue={defaultValue as string}
              >
                <option value="">Select an option...</option>
                {currentQuestion.options.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            )}

            {errors[currentQuestion.id] && (
              <p className="text-sm text-destructive">This field is required</p>
            )}

            {/* Navigation Buttons */}
            <div className="flex justify-between pt-4">
              <div className="space-x-2">
                {currentQuestionIndex === 0 ? (
                  <Button type="button" variant="outline" onClick={handleBack}>
                    Back to Analysis
                  </Button>
                ) : (
                  <Button
                    type="button"
                    variant="outline"
                    onClick={handlePrevious}
                  >
                    Previous
                  </Button>
                )}
              </div>

              <Button type="submit" size="lg">
                {currentQuestionIndex < questions.length - 1
                  ? "Next Question"
                  : "Generate Draft"}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>

      {/* Question List */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">All Questions</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            {questions.map((q, idx) => (
              <div
                key={q.id}
                className={`flex items-center gap-2 text-sm ${
                  idx === currentQuestionIndex
                    ? "font-semibold text-primary"
                    : answers[q.id]
                    ? "text-green-600"
                    : "text-muted-foreground"
                }`}
              >
                <div
                  className={`w-6 h-6 rounded-full flex items-center justify-center text-xs ${
                    idx === currentQuestionIndex
                      ? "bg-primary text-primary-foreground"
                      : answers[q.id]
                      ? "bg-green-500 text-white"
                      : "bg-secondary"
                  }`}
                >
                  {idx + 1}
                </div>
                <span className="truncate">{q.text}</span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
