import { useState } from "react";
import { type Answers, type Step } from "../types/quiz";

export function useQuiz(steps: Step[]) {
  const [stepIndex, setStepIndex] = useState(0);
  const [answers, setAnswers] = useState<Answers>({});

  const currentStep = steps[stepIndex];
  const isLastStep = stepIndex === steps.length - 1;

  function setAnswer(id: string, value: string) {
    setAnswers((prev) => ({ ...prev, [id]: value }));
  }

  const isStepValid =
    currentStep?.questions.every((q) => answers[q.id]?.trim()) ?? false;

  return {
    stepIndex,
    currentStep,
    answers,
    setAnswer,
    next: () => setStepIndex((i) => i + 1),
    prev: () => setStepIndex((i) => i - 1),
    isLastStep,
    isStepValid,
  };
}
