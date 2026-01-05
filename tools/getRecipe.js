import fs from "fs";
import path from "path";

const recipesFilePath = path.join(process.cwd(), "data", "recipes.json");
const recipesData = fs.readFileSync(recipesFilePath, "utf-8");
const recipes = JSON.parse(recipesData);

export const getRecipe = {
  name: "getRecipe",
  description:
    "Get the full details of a specific recipe from the local database.",

  inputSchema: {
    type: "object",
    properties: {
      name: {
        type: "string",
        description: "Exact recipe name"
      }
    },
    required: ["name"]
  },

  async run({ name }) {
    console.error("🍳 MCP getRecipe called:", name);

    const recipe = recipes.find(
      r => r.name.toLowerCase() === name.toLowerCase()
    );

    if (!recipe) {
      return { error: "Recipe not found" };
    }

    return recipe;
  }
};
