import { type Question } from "../types/quiz";

interface Props {
  question: Question;
  value?: string;
  onChange: (v: string) => void;
}

export function QuestionRenderer({ question, value, onChange }: Props) {
  if (question.type === "multiple") {
    return (
      <div>
        {question.options?.map((opt) => (
          <label key={opt}>
            <input
              type="radio"
              checked={value === opt}
              onChange={() => onChange(opt)}
            />
            {opt}
          </label>
        ))}
      </div>
    );
  }

  return (
    <textarea
      value={value || ""}
      onChange={(e) => onChange(e.target.value)}
      placeholder="Your answer"
    />
  );
}
