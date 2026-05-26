import { FunctionTool } from "@google/adk";
import { z } from "zod";
import { getRecipes } from "./data.js";

const searchRecipesParamsSchema = z.object({
  ingredients: z.array(z.string()).describe("List of available ingredients"),
});

async function searchRecipes(
  params: z.infer<typeof searchRecipesParamsSchema>,
) {
  const { ingredients } = params;

  const recipes = await getRecipes();

  const matchedRecipes = recipes.filter((recipe) =>
    ingredients.some((ingredient) => recipe.ingredients.includes(ingredient)),
  );

  return { recipes: matchedRecipes };
}

export const searchRecipesTool = new FunctionTool({
  name: "searchRecipes",
  description: "Get Recipes based on available ingredients",
  parameters: searchRecipesParamsSchema,
  execute: searchRecipes,
});
