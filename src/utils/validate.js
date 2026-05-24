function validateDto(dtoIn, schema) {
  const errors = {};
  const warnings = {};
  const allowedKeys = Object.keys(schema);

  for (const key of Object.keys(dtoIn)) {
    if (!allowedKeys.includes(key)) {
      warnings[key] = "Unsupported key will be ignored.";
      delete dtoIn[key];
    }
  }

  for (const [key, rules] of Object.entries(schema)) {
    const value = dtoIn[key];

    if (rules.required && (value === undefined || value === null || value === "")) {
      errors[key] = "Field is required.";
      continue;
    }

    if (value === undefined || value === null || value === "") {
      continue;
    }

    if (rules.type === "string" && typeof value !== "string") {
      errors[key] = "Field must be a string.";
    }

    if (rules.type === "number" && typeof value !== "number") {
      errors[key] = "Field must be a number.";
    }

    if (rules.type === "array" && !Array.isArray(value)) {
      errors[key] = "Field must be an array.";
    }

    if (rules.min !== undefined && typeof value === "number" && value < rules.min) {
      errors[key] = `Field must be at least ${rules.min}.`;
    }
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
    warnings,
    dtoIn
  };
}

module.exports = validateDto;
