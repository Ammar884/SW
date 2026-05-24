const workoutSchema = {
  nazev: {
    type: "string",
    required: true
  },
  poznamka: {
    type: "string",
    required: false
  },
  exerciseList: {
    type: "array",
    required: false
  }
};

module.exports = workoutSchema;
