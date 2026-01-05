import { createClient } from "contentful";
import { type Step } from "../types/quiz";

console.log("Space ID:", import.meta.env.VITE_CONTENTFUL_SPACE_ID);
console.log("Token exists:", !!import.meta.env.VITE_CONTENTFUL_TOKEN);

const client = createClient({
  space: import.meta.env.VITE_CONTENTFUL_SPACE_ID,
  accessToken: import.meta.env.VITE_CONTENTFUL_TOKEN,
});

type ContentfulQuestion = {
  sys: { id: string };
  fields: {
    text: string;
    type: string;
    options?: string[];
    correctAnswer?: string;
  };
};

type ContentfulStep = {
  sys: { id: string };
  fields: {
    order: number;
    questions?: ContentfulQuestion[];
  };
};

export async function fetchSteps(): Promise<Step[]> {
  const res = await client.getEntries({
    content_type: "step",
    include: 2,
  });

  const items = res.items as unknown as ContentfulStep[];
  const sortedItems = items.sort((a, b) => a.fields.order - b.fields.order);

  return sortedItems.map((item) => ({
    id: item.sys.id,
    order: item.fields.order,
    questions: (item.fields.questions || []).map((q) => ({
      id: q.sys.id,
      text: q.fields.text,
      type: q.fields.type,
      options: q.fields.options || [],
      correctAnswer: q.fields.correctAnswer,
    })),
  }));
}
