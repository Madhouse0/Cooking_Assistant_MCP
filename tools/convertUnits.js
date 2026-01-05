export const convertUnits = {
  name: "convertUnits",
  description:
    "Convert common cooking units like cups, grams, milliliters.",

  inputSchema: {
    type: "object",
    properties: {
      value: { type: "number" },
      from: { type: "string" },
      to: { type: "string" }
    },
    required: ["value", "from", "to"]
  },

  async run({ value, from, to }) {
    console.error("🍳 MCP convertUnits called:", value, from, to);

    if (from === "cups" && to === "ml") {
      return { result: value * 240, unit: "ml" };
    }

    if (from === "grams" && to === "kg") {
      return { result: value / 1000, unit: "kg" };
    }

    return { error: "Unsupported conversion" };
  }
};
