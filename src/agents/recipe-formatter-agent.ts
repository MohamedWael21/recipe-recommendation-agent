import { type Schema, Type } from "@google/genai";
import { LlmAgent } from "@google/adk";

const MODEL = "gemini-2.5-flash";

const RecipesOutputSchema: Schema = {
  type: Type.OBJECT,
  properties: {
    recipes: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          name: { type: Type.STRING },
          ingredients: {
            type: Type.ARRAY,
            items: { type: Type.STRING },
          },
          cooking_time: { type: Type.NUMBER },
          difficulty: { type: Type.STRING },
        },
        required: ["name", "ingredients", "cooking_time", "difficulty"],
      },
    },
  },
  required: ["recipes"],
};

export const recipeFormatterAgent = new LlmAgent({
  model: MODEL,

  name: "recipeFormatterAgent",

  description: "Cleans and formats raw recipe responses.",

  instruction: `
The session state contains raw recipe data under the key 'raw_recipes'.

The raw response may include:
- reasoning text
- thoughts
- markdown
- conversational filler
- malformed JSON

Your tasks:
1. Extract the actual recipe data.
2. Ignore any reasoning or unrelated text.
3. Normalize the recipe fields.
4. Return valid JSON matching the output schema.
5. Do not include explanations or markdown.

Only return the final structured JSON.
`,

  outputSchema: RecipesOutputSchema,
});
