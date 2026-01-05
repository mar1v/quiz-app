import { useState } from "react";
import "../styles/QuizStep.css";
import { type Step } from "../types/quiz";

type QuizStepProps = {
  step: Step;
  answers: Record<string, string>;
  onAnswer: (questionId: string, answer: string) => void;
};

export function QuizStep({ step, answers, onAnswer }: QuizStepProps) {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const currentQuestion = step.questions[currentQuestionIndex];
  const totalQuestions = step.questions.length;

  const goToNext = () => {
    if (currentQuestionIndex < totalQuestions - 1) {
      setCurrentQuestionIndex((prev) => prev + 1);
    }
  };

  const goToPrevious = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex((prev) => prev - 1);
    }
  };

  if (!currentQuestion) return null;

  return (
    <div className="quiz-step">
      <div className="question-progress">
        Question {currentQuestionIndex + 1} of {totalQuestions}
      </div>

      <h2 className="question-text">{currentQuestion.text}</h2>

      <div className="question-content">
        {currentQuestion.type === "radio" && currentQuestion.options && (
          <div className="options-list">
            {currentQuestion.options.map((option) => (
              <label key={option} className="option-item">
                <input
                  type="radio"
                  name={currentQuestion.id}
                  value={option}
                  checked={answers[currentQuestion.id] === option}
                  onChange={(e) => onAnswer(currentQuestion.id, e.target.value)}
                />
                <span className="option-label">{option}</span>
              </label>
            ))}
          </div>
        )}

        {currentQuestion.type === "text" && (
          <textarea
            className="text-input"
            placeholder="Your answer"
            value={answers[currentQuestion.id] || ""}
            onChange={(e) => onAnswer(currentQuestion.id, e.target.value)}
            rows={4}
          />
        )}
      </div>

      {totalQuestions > 1 && (
        <div className="question-navigation">
          <button
            className="btn-nav btn-nav-prev"
            onClick={goToPrevious}
            disabled={currentQuestionIndex === 0}
          >
            ← Previous Question
          </button>
          <button
            className="btn-nav btn-nav-next"
            onClick={goToNext}
            disabled={currentQuestionIndex === totalQuestions - 1}
          >
            Next Question →
          </button>
        </div>
      )}
    </div>
  );
}
