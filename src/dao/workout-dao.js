const path = require("path");
const { v4: uuidv4 } = require("uuid");
const { readJson, writeJson } = require("../utils/file-storage");

const FILE_PATH = path.join(__dirname, "../../data/workouts.json");

function list() {
  return readJson(FILE_PATH);
}

function get(id) {
  return list().find((workout) => workout.id === id);
}

function create(dtoIn) {
  const workouts = list();

  const workout = {
    id: uuidv4(),
    nazev: dtoIn.nazev,
    poznamka: dtoIn.poznamka || "",
    exerciseList: dtoIn.exerciseList || [],
    createdAt: new Date().toISOString()
  };

  workouts.push(workout);
  writeJson(FILE_PATH, workouts);
  return workout;
}

function update(id, dtoIn) {
  const workouts = list();
  const index = workouts.findIndex((workout) => workout.id === id);

  if (index === -1) {
    return null;
  }

  workouts[index] = {
    ...workouts[index],
    ...dtoIn,
    id,
    updatedAt: new Date().toISOString()
  };

  writeJson(FILE_PATH, workouts);
  return workouts[index];
}

function remove(id) {
  const workouts = list();
  const index = workouts.findIndex((workout) => workout.id === id);

  if (index === -1) {
    return false;
  }

  workouts.splice(index, 1);
  writeJson(FILE_PATH, workouts);
  return true;
}

module.exports = {
  create,
  get,
  list,
  update,
  remove
};
