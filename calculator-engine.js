(function (root, factory) {
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  if (root) root.VademecumDoseCalculator = api;
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  "use strict";

  function quantityFromStrength(doseMg, strengthMg) {
    if (!Number.isFinite(doseMg) || doseMg <= 0 || !Number.isFinite(strengthMg) || strengthMg <= 0) {
      throw new Error("La dosis y la concentración deben ser números positivos.");
    }
    return doseMg / strengthMg;
  }

  function evaluateRule(data, drugSlug, ruleId, patient) {
    const medication = (data.medications || []).find(item => item.drugSlug === drugSlug);
    if (!medication) return { status: "blocked", reasons: ["Medicamento no encontrado en el modelo de reglas."] };
    const rule = (medication.doseRules || []).find(item => item.id === ruleId);
    if (!rule) return { status: "blocked", reasons: ["Escenario no encontrado para este medicamento."] };

    const reasons = [];
    if (medication.automation !== "enabled") reasons.push("La automatización del medicamento no está habilitada.");
    if (rule.validationStatus !== "enabled") reasons.push("La regla clínica no está validada y habilitada.");
    if (!patient || !patient.presentationId) reasons.push("Falta seleccionar la presentación exacta.");
    else if (!(medication.presentations || []).some(group =>
      group.route === patient.route && (group.formulations || []).some(formulation => formulation.presentationId === patient.presentationId)
    )) reasons.push("La presentación no corresponde a la vía seleccionada.");
    if (drugSlug === "paracetamol" && !(Number.isFinite(patient?.cumulativeParacetamolMg) && patient.cumulativeParacetamolMg >= 0)) {
      reasons.push("Falta registrar la exposición total de paracetamol de las últimas 24 horas, sumando todas las vías y productos.");
    }

    if (rule.maxPer24h?.status !== "defined" || !Number.isFinite(rule.maxPer24h?.value)) {
      reasons.push("El máximo acumulado en 24 horas no está definido.");
    }
    if (rule.intervalHours?.status !== "defined" || !Number.isFinite(rule.intervalHours?.min)) {
      reasons.push("El intervalo de administración no está definido.");
    }
    if (rule.weightRequired && !(Number.isFinite(patient?.weightKg) && patient.weightKg > 0)) {
      reasons.push("Falta un peso válido para esta regla.");
    }
    if (rule.weight && Number.isFinite(patient?.weightKg)) {
      if (Number.isFinite(rule.weight.minKg) && patient.weightKg < rule.weight.minKg) reasons.push("Peso inferior al rango de la regla.");
      if (Number.isFinite(rule.weight.maxKg) && patient.weightKg > rule.weight.maxKg) reasons.push("Peso superior al rango de la regla.");
    }
    if (rule.population) {
      if (!Number.isFinite(patient?.ageMonths)) reasons.push("Falta edad exacta en meses para comprobar el rango.");
      else {
        const p = rule.population;
        if (Number.isFinite(p.minAgeMonths) && patient.ageMonths < p.minAgeMonths) reasons.push("Edad inferior al rango de la regla.");
        if (Number.isFinite(p.maxAgeMonths) && patient.ageMonths > p.maxAgeMonths) reasons.push("Edad superior al rango de la regla.");
      }
    }
    if (reasons.length) return { status: "blocked", reasons, ruleId: rule.id };

    return {
      status: "blocked",
      reasons: ["El motor de cálculo de este escenario aún no está habilitado. No se genera una dosis."],
      ruleId: rule.id
    };
  }

  return { quantityFromStrength, evaluateRule };
});
