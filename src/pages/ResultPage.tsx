import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { saveQuizResult } from "../api/algolia";
import "../styles/ResultPage.css";
import { type Step } from "../types/quiz";

type LocationState = {
  answers: Record<string, string>;
  steps: Step[];
};

export function ResultPage() {
  const location = useLocation();
  const navigate = useNavigate();
  const state = location.state as LocationState | null;
  const [savedToAlgolia, setSavedToAlgolia] = useState(false);

  // Всі useEffect мають бути перед будь-яким return
  useEffect(() => {
    if (!state) {
      navigate("/");
    }
  }, [state, navigate]);

  // Обчислюємо дані тільки якщо state існує
  const { answers = {}, steps = [] } = state || {};

  let correctCount = 0;
  steps.forEach((step) => {
    step.questions.forEach((question) => {
      if (
        question.correctAnswer &&
        answers[question.id] === question.correctAnswer
      ) {
        correctCount++;
      }
    });
  });

  const totalQuestions = steps.reduce(
    (sum, step) => sum + step.questions.length,
    0
  );

  const scorePercentage =
    totalQuestions > 0 ? Math.round((correctCount / totalQuestions) * 100) : 0;

  // Зберігаємо результат в Algolia
  useEffect(() => {
    if (state && !savedToAlgolia && totalQuestions > 0) {
      saveQuizResult({
        name: `User ${Date.now()}`,
        age: 25,
        percent: scorePercentage,
        answers,
      }).then((success) => {
        if (success) {
          setSavedToAlgolia(true);
        }
      });
    }
  }, [state, savedToAlgolia, scorePercentage, answers, totalQuestions]);

  // Тепер можна використовувати return після всіх hooks
  if (!state) {
    return (
      <div className="result-loading">
        <p>Redirecting...</p>
      </div>
    );
  }

  return (
    <div className="result-container">
      <div className="result-card">
        <div className="result-header">
          <h1>🎉 Quiz Complete!</h1>
          <div className="score-circle">
            <div className="score-number">{scorePercentage}%</div>
            <div className="score-label">Score</div>
          </div>
          <p className="score-text">
            You got <strong>{correctCount}</strong> out of{" "}
            <strong>{totalQuestions}</strong> correct!
          </p>
          {savedToAlgolia && <p className="saved-badge">✓ Results saved</p>}
        </div>

        <div className="result-details">
          <h2>Your Answers</h2>

          {steps.map((step) => (
            <div key={step.id} className="step-results">
              <h3>Step {step.order}</h3>

              {step.questions.map((question) => {
                const userAnswer = answers[question.id];
                const isCorrect =
                  question.correctAnswer &&
                  userAnswer === question.correctAnswer;

                return (
                  <div
                    key={question.id}
                    className={`question-result ${
                      isCorrect ? "correct" : "incorrect"
                    }`}
                  >
                    <div className="question-text">
                      <span className="question-icon">
                        {isCorrect ? "✓" : "✗"}
                      </span>
                      <strong>{question.text}</strong>
                    </div>

                    <div className="answer-comparison">
                      <div className="answer-row">
                        <span className="answer-label">Your answer:</span>
                        <span className="answer-value">
                          {userAnswer || "Not answered"}
                        </span>
                      </div>

                      {question.correctAnswer && (
                        <div className="answer-row">
                          <span className="answer-label">Correct answer:</span>
                          <span className="answer-value correct-answer">
                            {question.correctAnswer}
                          </span>
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          ))}
        </div>

        <button className="btn btn-primary" onClick={() => navigate("/")}>
          Start New Quiz
        </button>
      </div>
    </div>
  );
}
