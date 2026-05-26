import {
  Runner,
  InMemorySessionService,
  isFinalResponse,
  setLogLevel,
  LogLevel,
} from "@google/adk";

import { createUserContent } from "@google/genai";
import "dotenv/config";
import { recipesPipeline } from "./pipeline.js";
import readline from "readline";

const APP_NAME = "recipes_app";
const USER_ID = "user1";
const SESSION_ID = "session1";

setLogLevel(LogLevel.ERROR);

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

const sessionService = new InMemorySessionService();

await sessionService.createSession({
  appName: APP_NAME,
  userId: USER_ID,
  sessionId: SESSION_ID,
});

const runner = new Runner({
  agent: recipesPipeline,
  appName: APP_NAME,
  sessionService,
});

async function startConversation(userInput: string) {
  console.log(`\nUser: ${userInput}`);

  const stream = runner.runAsync({
    userId: USER_ID,
    sessionId: SESSION_ID,
    newMessage: createUserContent(userInput),
  });

  for await (const event of stream) {
    if (isFinalResponse(event) && event.content?.parts?.length) {
      const text = event.content.parts.map((p) => p.text ?? "").join("");

      const parsedIngredients = JSON.parse(text);

      parsedIngredients.recipes.forEach((recipe: any, index: number) => {
        console.log(`\nRecipe ${index + 1}:`);
        console.log(`Name: ${recipe.name}`);
        console.log(`Ingredients: ${recipe.ingredients.join(", ")}`);
        console.log(`Cooking Time: ${recipe.cooking_time} minutes`);
        console.log(`Difficulty: ${recipe.difficulty}`);

        if (index < parsedIngredients.recipes.length - 1) {
          console.log("\n---");
        }
      });

      console.log("\n--- End of Recommendations ---\n");
      break;
    }
  }
}

function askQuestion(query: string): Promise<string> {
  return new Promise((resolve) => {
    rl.question(query, resolve);
  });
}

console.log(`Welcome to the Recipe Recommendation Agent!
            You can enter your available ingredients, and the agent will recommend recipes for you.
            e.g., "I have chicken, rice, and soy sauce. What can I cook?"
            Type 'exit' to quit the application.
    
    `);
while (true) {
  const userInput = await askQuestion(
    "Enter your message (or type 'exit' to quit): ",
  );

  if (userInput.toLowerCase() === "exit") {
    console.log("Exiting the application. Goodbye!");
    rl.close();
    break;
  }

  await startConversation(userInput);
}
