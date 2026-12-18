const definition = Object.freeze({
  id: "alert-severity-policy",
  title: "Add alert severity classification policy",
  area: "alert-management",

  requiredFields: Object.freeze(["id", "createdAt"]),

  validateRecord(record) {
    const errors = [];

    if (!record || typeof record !== "object" || Array.isArray(record)) {
      return {
        valid: false,
        errors: ["Record must be an object."]
      };
    }

    for (const field of this.requiredFields) {
      if (record[field] === undefined || record[field] === null || record[field] === "") {
        errors.push(field + " is required.");
      }
    }

    return {
      valid: errors.length === 0,
      errors
    };
  },

  createRecord(input = {}) {
    const record = {
      ...input,
      id: input.id || "alert-severity-policy-" + Date.now(),
      createdAt: input.createdAt || new Date().toISOString()
    };

    const result = this.validateRecord(record);

    if (!result.valid) {
      throw new Error(result.errors.join(" "));
    }

    return Object.freeze(record);
  },

  summarizeRecords(records = []) {
    const safeRecords = Array.isArray(records) ? records : [];

    const validCount = safeRecords.filter((record) => {
      return this.validateRecord(record).valid;
    }).length;

    return {
      feature: this.id,
      area: this.area,
      total: safeRecords.length,
      valid: validCount,
      invalid: safeRecords.length - validCount
    };
  }
});

export { definition };
export default definition;
