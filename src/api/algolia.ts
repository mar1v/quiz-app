import { algoliasearch } from "algoliasearch";

const client = algoliasearch(
  import.meta.env.VITE_ALGOLIA_APP_ID,
  import.meta.env.VITE_ALGOLIA_KEY
);

export async function saveQuizResult(data: {
  name: string;
  age: number;
  percent: number;
  answers: Record<string, string>;
}) {
  try {
    await client.saveObjects({
      indexName: "quiz_results",
      objects: [
        {
          objectID: Date.now().toString(),
          timestamp: new Date().toISOString(),
          ...data,
        },
      ],
    });

    console.log("Quiz result saved to Algolia successfully");
    return true;
  } catch (error) {
    console.error("Error saving to Algolia:", error);
    return false;
  }
}
