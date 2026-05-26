# Recipe Recommendation Agent

A TypeScript-based AI agent that recommends recipes based on available ingredients. Built with the Google Agent Development Kit (ADK) and Gemini models, this project demonstrates a sequential multi-agent pipeline that searches for recipes and intelligently formats the results.

## Features

- **Ingredient-Based Search**: Find recipes based on the ingredients you have available
- **Sequential Agent Pipeline**: Combines multiple specialized agents for optimal results
- **AI-Powered Formatting**: Uses Gemini models to clean and structure recipe data
- **Type-Safe**: Full TypeScript support with Zod schema validation
- **Streaming Responses**: Real-time response handling with async streaming

- **Interactive CLI**: A command-line interface for live prompts and formatted output

## Project Structure

```
recipe-recommendation-agent/
├── src/
│   ├── agents/
│   │   ├── recommendation-agent.ts    # Searches recipes by ingredients
│   │   └── recipe-formatter-agent.ts  # Formats and normalizes recipe data
│   ├── data.ts                        # Recipe database
│   ├── tools.ts                       # Recipe search tool definition
│   ├── pipeline.ts                    # Sequential agent pipeline
│   └── index.ts                       # Main entry point
├── package.json
├── tsconfig.json
└── README.md
```

## How It Works

The application uses a **two-stage sequential pipeline**:

1. **Recommendation Agent** (`recommendation-agent.ts`)
   - Takes user ingredients as input
   - Uses the `searchRecipes` tool to find matching recipes
   - Returns raw recipe data without formatting
   - Model: `gemini-3.1-flash-lite`

2. **Recipe Formatter Agent** (`recipe-formatter-agent.ts`)
   - Receives raw recipe data from the previous agent
   - Cleans and normalizes the data
   - Validates against a structured schema
   - Returns properly formatted JSON
   - Model: `gemini-2.5-flash`

### Data Flow

```
User Input → Recommendation Agent → Search Tool → Raw Recipes →
Formatter Agent → Structured JSON → Final Response
```

The repository's `src/index.ts` provides an interactive CLI that:

- Prompts the user for available ingredients or a natural-language request.
- Sends the input through the sequential agent pipeline.
- Expects the final agent output to be structured JSON containing recipes.
- Parses that JSON and prints human-friendly recipe entries (name, ingredients,
  cooking time, difficulty) to the console.

The CLI prints separators between recipes and supports typing `exit` to quit.

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn
- Google API credentials (for Gemini models)

### Installation

1. Clone the repository:

```bash
git clone <repository-url>
cd recipe-recommendation-agent
```

2. Install dependencies:

```bash
npm install
```

3. Set up environment variables:

```bash
cp .env.example .env
# Add your Google API key to .env
```

## Available Scripts

- `npm run dev` - Start the development server with hot reload using tsx
- `npm run build` - Compile TypeScript to JavaScript
- `npm start` - Run the compiled JavaScript
- `npm run typecheck` - Run TypeScript type checking in watch mode

## Usage

### Quick Start

Run the interactive CLI (development):

```bash
# using npm script
npm run dev

# or directly with tsx
npx tsx ./src/index.ts
```

Example interactive session:

```
Welcome to the Recipe Recommendation Agent!
Enter your message (or type 'exit' to quit): I have chicken, spinach, and heavy cream. What can I make?

Recipe 1:
Name: Chicken Stir Fry
Ingredients: chicken, soy sauce, vegetables, rice, garlic
Cooking Time: 20 minutes
Difficulty: easy

--- End of Recommendations ---
```

Type `exit` to quit the application.

## Technologies

- **[Google ADK](https://github.com/google-genai/agentk)** - Agent Development Kit for building AI agents
- **[Gemini API](https://ai.google.dev/)** - Google's generative AI models
- **[TypeScript](https://www.typescriptlang.org/)** - Type-safe JavaScript
- **[Zod](https://zod.dev/)** - TypeScript-first schema validation
- **[tsx](https://tsx.is/)** - TypeScript execution engine
