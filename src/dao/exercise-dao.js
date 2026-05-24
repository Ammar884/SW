const path = require("path");
const { v4: uuidv4 } = require("uuid");
const { readJson, writeJson } = require("../utils/file-storage");

const FILE_PATH = path.join(__dirname, "../../data/exercises.json");

function list() {
  return readJson(FILE_PATH);
}

function get(id) {
  return list().find((exercise) => exercise.id === id);
}

function create(dtoIn) {
  const exercises = list();

  const exercise = {
    id: uuidv4(),
    nazev: dtoIn.nazev,
    castTela: dtoIn.castTela,
    popis: dtoIn.popis || "",
    createdAt: new Date().toISOString()
  };

  exercises.push(exercise);
  writeJson(FILE_PATH, exercises);
  return exercise;
}

function update(id, dtoIn) {
  const exercises = list();
  const index = exercises.findIndex((exercise) => exercise.id === id);

  if (index === -1) {
    return null;
  }

  exercises[index] = {
    ...exercises[index],
    ...dtoIn,
    id,
    updatedAt: new Date().toISOString()
  };

  writeJson(FILE_PATH, exercises);
  return exercises[index];
}

function remove(id) {
  const exercises = list();
  const index = exercises.findIndex((exercise) => exercise.id === id);

  if (index === -1) {
    return false;
  }

  exercises.splice(index, 1);
  writeJson(FILE_PATH, exercises);
  return true;
}

module.exports = {
  create,
  get,
  list,
  update,
  remove
};
