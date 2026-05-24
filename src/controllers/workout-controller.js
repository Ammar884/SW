const express = require("express");
const router = express.Router();

const workoutDao = require("../dao/workout-dao");
const exerciseDao = require("../dao/exercise-dao");
const workoutSchema = require("../schemas/workout-schema");
const validateDto = require("../utils/validate");

function validateExerciseList(exerciseList) {
  const errors = {};

  if (!exerciseList) {
    return errors;
  }

  if (!Array.isArray(exerciseList)) {
    errors.exerciseList = "exerciseList must be an array.";
    return errors;
  }

  exerciseList.forEach((item, index) => {
    if (!item.exerciseId) {
      errors[`exerciseList[${index}].exerciseId`] = "exerciseId is required.";
    }

    if (!exerciseDao.get(item.exerciseId)) {
      errors[`exerciseList[${index}].exerciseId`] = "Exercise does not exist.";
    }

    if (typeof item.serie !== "number" || item.serie <= 0) {
      errors[`exerciseList[${index}].serie`] = "serie must be a positive number.";
    }

    if (typeof item.opakovani !== "number" || item.opakovani <= 0) {
      errors[`exerciseList[${index}].opakovani`] = "opakovani must be a positive number.";
    }
  });

  return errors;
}

router.post("/create", (req, res) => {
  const validation = validateDto(req.body, workoutSchema);
  const relationErrors = validateExerciseList(validation.dtoIn.exerciseList);

  if (!validation.valid || Object.keys(relationErrors).length > 0) {
    return res.status(400).json({
      code: "invalidDtoIn",
      message: "DtoIn is not valid.",
      validationResult: {
        ...validation.errors,
        ...relationErrors
      }
    });
  }

  const workout = workoutDao.create(validation.dtoIn);
  res.status(201).json({
    ...workout,
    uuAppErrorMap: validation.warnings
  });
});

router.get("/list", (req, res) => {
  res.json({
    itemList: workoutDao.list()
  });
});

router.get("/get/:id", (req, res) => {
  const workout = workoutDao.get(req.params.id);

  if (!workout) {
    return res.status(404).json({
      code: "workoutNotFound",
      message: "Workout was not found."
    });
  }

  const exerciseMap = Object.fromEntries(
    exerciseDao.list().map((exercise) => [exercise.id, exercise])
  );

  res.json({
    ...workout,
    exerciseList: (workout.exerciseList || []).map((item) => ({
      ...item,
      exercise: exerciseMap[item.exerciseId] || null
    }))
  });
});

router.put("/update/:id", (req, res) => {
  const validation = validateDto(req.body, workoutSchema);
  const relationErrors = validateExerciseList(validation.dtoIn.exerciseList);

  if (!validation.valid || Object.keys(relationErrors).length > 0) {
    return res.status(400).json({
      code: "invalidDtoIn",
      message: "DtoIn is not valid.",
      validationResult: {
        ...validation.errors,
        ...relationErrors
      }
    });
  }

  const workout = workoutDao.update(req.params.id, validation.dtoIn);

  if (!workout) {
    return res.status(404).json({
      code: "workoutNotFound",
      message: "Workout was not found."
    });
  }

  res.json({
    ...workout,
    uuAppErrorMap: validation.warnings
  });
});

router.delete("/delete/:id", (req, res) => {
  const deleted = workoutDao.remove(req.params.id);

  if (!deleted) {
    return res.status(404).json({
      code: "workoutNotFound",
      message: "Workout was not found."
    });
  }

  res.json({
    message: "Workout was deleted."
  });
});

module.exports = router;
