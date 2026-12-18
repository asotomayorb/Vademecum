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
    { presentationId: "paracetamol_tablet_500mg", route: "oral", ageMonths: 360, weightKg: 70, cumulativeParacetamolMg: 0 }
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
    { presentationId: "clopidogrel_75mg_tablet", route: "oral", ageMonths: 720 }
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
    { presentationId: "paracetamol_syrup_120mg_5ml", route: "oral", ageMonths: 120, cumulativeParacetamolMg: 0 }
  );
  assert.equal(result.status, "blocked");
  assert.ok(result.reasons.some(reason => reason.includes("peso válido")));
});

test("blocks paracetamol when cumulative 24-hour exposure is absent", () => {
  const result = engine.evaluateRule(
    rules,
    "paracetamol",
    "para_oral_adult_reference",
    { presentationId: "paracetamol_tablet_500mg", route: "oral", ageMonths: 360, weightKg: 70 }
  );
  assert.equal(result.status, "blocked");
  assert.ok(result.reasons.some(reason => reason.includes("exposición total")));
});

test("blocks a presentation selected with a mismatched route", () => {
  const result = engine.evaluateRule(
    rules,
    "paracetamol",
    "para_oral_adult_reference",
    { presentationId: "paracetamol_tablet_500mg", route: "intravenous", ageMonths: 360, weightKg: 70, cumulativeParacetamolMg: 0 }
  );
  assert.equal(result.status, "blocked");
  assert.ok(result.reasons.some(reason => reason.includes("vía seleccionada")));
});


test("blocks the unresolved exact 33 kg IV vial boundary", () => {
  const result = engine.evaluateRule(
    rules,
    "paracetamol",
    "para_iv_isp_child_over2_to12",
    { presentationId: "paracetamol_iv_10mg_ml_50ml", route: "intravenous", ageMonths: 120, weightKg: 33, cumulativeParacetamolMg: 0 }
  );
  assert.equal(result.status, "blocked");
  assert.ok(result.reasons.some(reason => reason.includes("límite superior exclusivo")));
});

test("blocks the unresolved exact 13-year age boundary", () => {
  const result = engine.evaluateRule(
    rules,
    "paracetamol",
    "para_iv_isp_adolescent_adult_under_or_equal50kg",
    { presentationId: "paracetamol_iv_10mg_ml_100ml", route: "intravenous", ageMonths: 156, weightKg: 40, cumulativeParacetamolMg: 0 }
  );
  assert.equal(result.status, "blocked");
  assert.ok(result.reasons.some(reason => reason.includes("límite inferior exclusivo")));
});

test("blocks the unresolved exact 50 kg boundary", () => {
  const result = engine.evaluateRule(
    rules,
    "paracetamol",
    "para_iv_isp_adolescent_adult_at_least50kg",
    { presentationId: "paracetamol_iv_10mg_ml_100ml", route: "intravenous", ageMonths: 240, weightKg: 50, cumulativeParacetamolMg: 0 }
  );
  assert.equal(result.status, "blocked");
  assert.ok(result.reasons.some(reason => reason.includes("límite inferior exclusivo")));
});

test("calculator display options distinguish the 300 mg and 600 mg ACS loads", () => {
  assert.equal(rules.medications.find(item => item.drugSlug === "clopidogrel").doseRules.find(item => item.id === "clopidogrel_acs_load_300_option").displayName, "SCA sin fibrinólisis — carga 300 mg");
  assert.equal(rules.medications.find(item => item.drugSlug === "clopidogrel").doseRules.find(item => item.id === "clopidogrel_acs_load_600_option").displayName, "SCA sin fibrinólisis — carga 600 mg");
});


test("blocks the exact 50 kg overlap in the <=50 kg calculator option", () => {
  const result = engine.evaluateRule(
    rules,
    "paracetamol",
    "para_iv_isp_adolescent_adult_under_or_equal50kg",
    { presentationId: "paracetamol_iv_10mg_ml_100ml", route: "intravenous", ageMonths: 240, weightKg: 50, cumulativeParacetamolMg: 0 }
  );
  assert.equal(result.status, "blocked");
  assert.ok(result.reasons.some(reason => reason.includes("límite superior exclusivo")));
});

test("blocks IV paracetamol at or below 10 kg because the active leaflet does not provide that row", () => {
  const result = engine.evaluateRule(
    rules,
    "paracetamol",
    "para_iv_isp_child_over2_to12",
    { presentationId: "paracetamol_iv_10mg_ml_50ml", route: "intravenous", ageMonths: 120, weightKg: 10, cumulativeParacetamolMg: 0 }
  );
  assert.equal(result.status, "blocked");
  assert.ok(result.reasons.some(reason => reason.includes("límite inferior exclusivo")));
});


test("requires weight for IV paracetamol rules that declare weight.required", () => {
  const result = engine.evaluateRule(
    rules,
    "paracetamol",
    "para_iv_isp_child_over2_to12",
    { presentationId: "paracetamol_iv_10mg_ml_50ml", route: "intravenous", ageMonths: 120, cumulativeParacetamolMg: 0 }
  );
  assert.equal(result.status, "blocked");
  assert.ok(result.reasons.some(reason => reason.includes("peso válido")));
});

test("rejects a presentation not assigned to the selected rule", () => {
  const result = engine.evaluateRule(
    rules,
    "paracetamol",
    "para_iv_isp_adolescent_adult_at_least50kg",
    { presentationId: "paracetamol_iv_10mg_ml_50ml", route: "intravenous", ageMonths: 240, weightKg: 60, cumulativeParacetamolMg: 0 }
  );
  assert.equal(result.status, "blocked");
  assert.ok(result.reasons.some(reason => reason.includes("no está autorizada para este escenario")));
});
