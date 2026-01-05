export const cookingTimer = {
  name: "cooking_timer",
  description: "Create a cooking timer with a label",
  inputSchema: {
    type: "object",
    properties: {
      minutes: { type: "number", minimum: 0 },
      seconds: { type: "number", minimum: 0 },
      label: { type: "string" }
    },
    anyOf: [
      { required: ["minutes"] },
      { required: ["seconds"] }
    ]
  },

  async handler({ minutes = 0, seconds = 0, label = "Cooking timer" }) {
    const durationMs = (minutes * 60 + seconds) * 1000;

    if (durationMs <= 0) {
      throw new Error("Timer duration must be greater than zero");
    }

    const startTime = Date.now();
    const endTime = startTime + durationMs;

    return {
      timer_id: randomUUID(),
      label,
      duration_seconds: durationMs / 1000,
      start_time: new Date(startTime).toISOString(),
      end_time: new Date(endTime).toISOString()
    };
  }
};
