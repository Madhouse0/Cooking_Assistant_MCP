import fs from "fs";
import path from "path";

const recipesFilePath = path.join(process.cwd(), "data", "recipes.json");
const recipesData = fs.readFileSync(recipesFilePath, "utf-8");
const recipes = JSON.parse(recipesData);

export const findRecipes = {
  name: "findRecipes",
  description:
    "Search the local cooking database for recipes by name or ingredient. MUST be used when the user asks for recipes.",

  inputSchema: {
    type: "object",
    properties: {
      query: {
        type: "string",
        description: "Recipe name or ingredient"
      }
    },
    required: ["query"]
  },

  async run({ query }) {
    console.error("🍳 MCP findRecipes called:", query);

    const q = query.toLowerCase();

    const results = recipes.filter(r =>
      r.name.toLowerCase().includes(q) ||
      r.ingredients.some(i => i.toLowerCase().includes(q))
    );

    return {
      count: results.length,
      recipes: results.map(r => ({
        name: r.name,
        servings: r.servings
      }))
    };
  }
};
