const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const engine = require("../calculator-engine.js");

const rules = JSON.parse(fs.readFileSync(path.join(__dirname, "../farmacos/reglas-clinicas.json"), "utf8"));

test("converts fixed dose to exact presentation units without rounding up", () => {
  assert.equal(engine.quantityFromStrength(300, 75), 4);
  assert.equal(engine.quantityFromStrength(600, 75), 8);
  assert.equal(engine.quantityFromStrength(120, 24), 5);
});

test("rejects invalid dose or strength values", () => {
  assert.throws(() => engine.quantityFromStrength(0, 75));
  assert.throws(() => engine.quantityFromStrength(75, 0));
  assert.throws(() => engine.quantityFromStrength(NaN, 75));
});

test("blocks paracetamol because its automation and rules are not enabled", () => {
  const result = engine.evaluateRule(
    rules,
    "paracetamol",
    "para_oral_adult_reference",
    { presentationId: "paracetamol_tablet_500mg", ageMonths: 360, weightKg: 70 }
  );
  assert.equal(result.status, "blocked");
  assert.ok(result.reasons.some(reason => reason.includes("automatización")));
  assert.ok(result.reasons.some(reason => reason.includes("regla clínica")));
});

test("blocks clopidogrel because its automation and rules are not enabled", () => {
  const result = engine.evaluateRule(
    rules,
    "clopidogrel",
    "clopidogrel_secondary_prevention",
    { presentationId: "clopidogrel_75mg_tablet", ageMonths: 720 }
  );
  assert.equal(result.status, "blocked");
  assert.ok(result.reasons.some(reason => reason.includes("automatización")));
  assert.ok(result.reasons.some(reason => reason.includes("regla clínica")));
});

test("blocks a weight-based rule when patient weight is missing", () => {
  const result = engine.evaluateRule(
    rules,
    "paracetamol",
    "para_oral_pediatric_reference",
    { presentationId: "paracetamol_syrup_120mg_5ml", ageMonths: 120 }
  );
  assert.equal(result.status, "blocked");
  assert.ok(result.reasons.some(reason => reason.includes("peso válido")));
});
