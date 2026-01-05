import { Server } from "@modelcontextprotocol/sdk/server/index.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";

import { findRecipes } from "./tools/findRecipes.js";
import { getRecipe } from "./tools/getRecipe.js";
import { scaleRecipe } from "./tools/scaleRecipes.js";
import { convertUnits } from "./tools/convertUnits.js";
import { cookingTimer } from "./tools/cookingTimer.js";

const server = new Server(
  {
    name: "cooking-assistant",
    version: "1.0.0",
  },
  {
    tools: {
      [findRecipes.name]: findRecipes,
      [getRecipe.name]: getRecipe,
      [scaleRecipe.name]: scaleRecipe,
      [convertUnits.name]: convertUnits,
      [cookingTimer.name]: cookingTimer,
    },
  }
);

async function main() {
  const transport = new StdioServerTransport();
  await server.connect(transport);
  console.error("🍳 Cooking MCP Server running on stdio");
}

main();
