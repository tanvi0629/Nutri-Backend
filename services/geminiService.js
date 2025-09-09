const { GoogleGenerativeAI } = require("@google/generative-ai");
require("dotenv").config();

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

async function getMealPlanFromGemini(preferences, calories) {
  try {
    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

    const prompt = `Create a ${calories} calorie meal plan for someone who prefers ${preferences}.
    Return the output strictly in JSON format like this:
    {
      "breakfast": "....",
      "lunch": "....",
      "snacks": "....",
      "dinner": "...."
    }`;

    const result = await model.generateContent(prompt);

    // Get text response
    const text = result.response.text();

    // Try parsing JSON safely
    try {
      return JSON.parse(text);
    } catch (parseError) {
      console.warn("⚠️ Could not parse JSON, returning raw text instead.");
      return { raw: text };
    }
  } catch (err) {
    console.error("❌ Gemini API Error:", err.message);
    throw err;
  }
}

module.exports = { getMealPlanFromGemini };
