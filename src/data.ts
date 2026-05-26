const RECIPE_DATABASE = [
  {
    name: "Pasta Carbonara",
    ingredients: ["pasta", "eggs", "bacon", "parmesan", "black pepper"],
    cooking_time: 25,
    difficulty: "medium",
  },
  {
    name: "Chicken Stir Fry",
    ingredients: ["chicken", "soy sauce", "vegetables", "rice", "garlic"],
    cooking_time: 20,
    difficulty: "easy",
  },
  {
    name: "Caesar Salad",
    ingredients: [
      "lettuce",
      "croutons",
      "parmesan",
      "caesar dressing",
      "chicken",
    ],
    cooking_time: 10,
    difficulty: "easy",
  },
  {
    name: "Beef Tacos",
    ingredients: ["ground beef", "taco shells", "lettuce", "cheese", "salsa"],
    cooking_time: 15,
    difficulty: "easy",
  },
  {
    name: "Mushroom Risotto",
    ingredients: ["rice", "mushrooms", "onion", "white wine", "parmesan"],
    cooking_time: 40,
    difficulty: "hard",
  },
];

export async function getRecipes() {
  return RECIPE_DATABASE;
}
