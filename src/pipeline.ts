import { SequentialAgent } from "@google/adk";
import { recommendationRecipesAgent } from "./agents/recommendation-agent.js";
import { recipeFormatterAgent } from "./agents/recipe-formatter-agent.js";

export const recipesPipeline = new SequentialAgent({
  name: "recipesPipeline",
  description: "Fetches and formats recipe recommendations sequentially.",
  subAgents: [recommendationRecipesAgent, recipeFormatterAgent],
});
