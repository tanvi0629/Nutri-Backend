const express = require("express");
const cors = require("cors");
require("dotenv").config();
const open = require("open");

const mealRoutes = require("./routes/mealRoutes");

const app = express();
app.use(cors());
app.use(express.json());

app.use("/api/meals", mealRoutes);

const PORT = process.env.PORT || 5000;

app.get("/", (req, res) => {
  res.send("NutriPlan Backend is running 🚀");
});

app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
  open(`http://localhost:${PORT}`); // 👈 this will auto-open browser
});
