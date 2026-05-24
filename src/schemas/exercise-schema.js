const exerciseSchema = {
  nazev: {
    type: "string",
    required: true
  },
  castTela: {
    type: "string",
    required: true
  },
  popis: {
    type: "string",
    required: false
  }
};

module.exports = exerciseSchema;
