import { LlmAgent } from "@google/adk";
import { searchRecipesTool } from "../tools.js";

const MODEL = "gemini-3.1-flash-lite";

export const recommendationRecipesAgent = new LlmAgent({
  model: MODEL,

  name: "recommendationRecipesAgent",

  description: "Finds recipes using available ingredients.",

  instruction: `
You are a recipe retrieval agent.

Use the searchRecipes tool to retrieve recipe data.

IMPORTANT RULES:
- Return ONLY the raw tool result.
- Do NOT explain anything.
- Do NOT summarize.
- Do NOT add markdown.
- Do NOT add thoughts.
- Do NOT add reasoning.
- Do NOT add conversational text.
- Output must contain only recipe data.

Your response will be processed by another agent.
`,

  tools: [searchRecipesTool],

  generateContentConfig: {
    temperature: 0,
  },
});
