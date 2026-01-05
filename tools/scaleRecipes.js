export const scaleRecipe = {
  name: "scaleRecipe",
  description:
    "Scale ingredient quantities when changing the number of servings.",

  inputSchema: {
    type: "object",
    properties: {
      ingredients: {
        type: "array",
        items: { type: "string" },
        description: "Original ingredient list"
      },
      originalServings: {
        type: "number"
      },
      targetServings: {
        type: "number"
      }
    },
    required: ["ingredients", "originalServings", "targetServings"]
  },

  async run({ ingredients, originalServings, targetServings }) {
    console.error("🍳 MCP scaleRecipe called");

    const factor = targetServings / originalServings;

    const scaled = ingredients.map(i => `${i} × ${factor.toFixed(2)}`);

    return {
      factor,
      scaledIngredients: scaled
    };
  }
};
