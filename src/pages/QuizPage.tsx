import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { fetchSteps } from "../api/contentful";
import { ProgressBar } from "../components/ProgressBar";
import { QuizStep } from "../components/QuizStep";
import { useQuiz } from "../hooks/useQuiz";
import "../styles/QuizPage.css";
import { type Step } from "../types/quiz";

export function QuizPage() {
  const [steps, setSteps] = useState<Step[]>([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetchSteps().then(setSteps);
  }, []);

  const quiz = useQuiz(steps);

  if (!quiz.currentStep) {
    return (
      <div className="quiz-loading">
        <div className="spinner"></div>
        <p>Loading quiz...</p>
      </div>
    );
  }

  const totalQuestions = steps.reduce(
    (sum, step) => sum + step.questions.length,
    0
  );

  const answeredQuestions = Object.keys(quiz.answers).length;

  return (
    <div className="quiz-container">
      <div className="quiz-card">
        <ProgressBar current={answeredQuestions} total={totalQuestions} />

        <QuizStep
          step={quiz.currentStep}
          answers={quiz.answers}
          onAnswer={quiz.setAnswer}
        />

        <div className="quiz-navigation">
          <button
            className="btn btn-secondary"
            disabled={quiz.stepIndex === 0}
            onClick={quiz.prev}
          >
            ← Previous
          </button>

          <button
            className="btn btn-primary"
            disabled={!quiz.isStepValid}
            onClick={() =>
              quiz.isLastStep
                ? navigate("/result", {
                    state: { answers: quiz.answers, steps },
                  })
                : quiz.next()
            }
          >
            {quiz.isLastStep ? "Submit Quiz" : "Next →"}
          </button>
        </div>
      </div>
    </div>
  );
}
