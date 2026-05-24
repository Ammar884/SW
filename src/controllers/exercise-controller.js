const express = require("express");
const router = express.Router();

const exerciseDao = require("../dao/exercise-dao");
const workoutDao = require("../dao/workout-dao");
const exerciseSchema = require("../schemas/exercise-schema");
const validateDto = require("../utils/validate");

router.post("/create", (req, res) => {
  const validation = validateDto(req.body, exerciseSchema);

  if (!validation.valid) {
    return res.status(400).json({
      code: "invalidDtoIn",
      message: "DtoIn is not valid.",
      validationResult: validation.errors
    });
  }

  const exercise = exerciseDao.create(validation.dtoIn);
  res.status(201).json({
    ...exercise,
    uuAppErrorMap: validation.warnings
  });
});

router.get("/list", (req, res) => {
  res.json({
    itemList: exerciseDao.list()
  });
});

router.get("/get/:id", (req, res) => {
  const exercise = exerciseDao.get(req.params.id);

  if (!exercise) {
    return res.status(404).json({
      code: "exerciseNotFound",
      message: "Exercise was not found."
    });
  }

  res.json(exercise);
});

router.put("/update/:id", (req, res) => {
  const validation = validateDto(req.body, exerciseSchema);

  if (!validation.valid) {
    return res.status(400).json({
      code: "invalidDtoIn",
      message: "DtoIn is not valid.",
      validationResult: validation.errors
    });
  }

  const exercise = exerciseDao.update(req.params.id, validation.dtoIn);

  if (!exercise) {
    return res.status(404).json({
      code: "exerciseNotFound",
      message: "Exercise was not found."
    });
  }

  res.json({
    ...exercise,
    uuAppErrorMap: validation.warnings
  });
});

router.delete("/delete/:id", (req, res) => {
  const usedInWorkout = workoutDao
    .list()
    .some((workout) =>
      (workout.exerciseList || []).some((item) => item.exerciseId === req.params.id)
    );

  if (usedInWorkout) {
    return res.status(400).json({
      code: "exerciseIsUsed",
      message: "Exercise cannot be deleted because it is used in at least one workout."
    });
  }

  const deleted = exerciseDao.remove(req.params.id);

  if (!deleted) {
    return res.status(404).json({
      code: "exerciseNotFound",
      message: "Exercise was not found."
    });
  }

  res.json({
    message: "Exercise was deleted."
  });
});

module.exports = router;
