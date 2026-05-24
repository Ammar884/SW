const express = require("express");
const cors = require("cors");

const workoutController = require("./controllers/workout-controller");
const exerciseController = require("./controllers/exercise-controller");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.json({
    app: "Workout Planner Backend",
    status: "running",
    entities: ["Workout", "Exercise"]
  });
});

app.use("/api/workout", workoutController);
app.use("/api/exercise", exerciseController);

app.use((req, res) => {
  res.status(404).json({
    code: "notFound",
    message: "Endpoint was not found."
  });
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
