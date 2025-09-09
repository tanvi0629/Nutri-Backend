// const { getMealPlanFromAI } = require("../services/openaiService");
const { getMealPlanFromGemini } = require("../services/geminiService");

const generateMealPlan = async (req, res) => {
  try {
    const { preferences, calories } = req.body;
    const mealPlan = await getMealPlanFromGemini(preferences, calories);
    res.json({ mealPlan });
  } catch (error) {
    console.error("❌ Backend Error:", error.message);
    res.status(500).json({ error: error.message || "Error generating meal plan" });
  }
};

module.exports = { generateMealPlan };
