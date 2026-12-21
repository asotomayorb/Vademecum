(function () {
  "use strict";
  const $ = id => document.getElementById(id);
  const form = $("doseCalculatorForm");
  if (!form) return;
  let rulesData = null;

  const labelize = value => ({ oral: "VO", intravenous: "EV", rectal: "Rectal" }[String(value || "").toLowerCase()] || String(value || "").replace(/_/g, " ").replace(/\b\w/g, letter => letter.toUpperCase()));
  function fill(select, items, placeholder) {
    select.replaceChildren();
    const first = document.createElement("option");
    first.value = "";
    first.textContent = placeholder;
    select.append(first);
    items.forEach(item => {
      const option = document.createElement("option");
      option.value = item.value;
      option.textContent = item.label;
      select.append(option);
    });
  }
  function selectedMedication() {
    return (rulesData?.medications || []).find(item => item.drugSlug === $("calcDrug").value);
  }
  function refreshMedicationFields() {
    const med = selectedMedication();
    const rules = med?.doseRules || [];
    fill($("calcScenario"), rules.map(rule => ({ value: rule.id, label: rule.displayName || labelize(rule.scenario) })), "Selecciona escenario");
    const routes = [...new Set((med?.presentations || []).map(group => group.route))];
    fill($("calcRoute"), routes.map(route => ({ value: route, label: labelize(route) })), "Selecciona vía");
    refreshPresentations();
  }
  function refreshPresentations() {
    const med = selectedMedication();
    const route = $("calcRoute").value;
    const items = (med?.presentations || []).filter(group => !route || group.route === route)
      .flatMap(group => (group.formulations || []).map(item => ({
        value: item.presentationId,
        label: [item.name, item.strengthMg ? item.strengthMg + " mg" : "", item.strengthMgPerMl ? item.strengthMgPerMl + " mg/mL" : "", item.strengthMgPer5mL ? item.strengthMgPer5mL + " mg/5 mL" : ""].filter(Boolean).join(" · ")
      })));
    fill($("calcPresentation"), items, "Selecciona presentación");
  }
  function showResult(result) {
    const box = $("calcResult");
    box.className = "calculator-result blocked";
    box.replaceChildren();
    const title = document.createElement("strong");
    title.textContent = "Cálculo bloqueado";
    box.append(title);
    const list = document.createElement("ul");
    (result.reasons || []).forEach(reason => {
      const item = document.createElement("li");
      item.textContent = reason;
      list.append(item);
    });
    box.append(list);
  }

  $("calcDrug").addEventListener("change", refreshMedicationFields);
  $("calcRoute").addEventListener("change", refreshPresentations);
  form.addEventListener("submit", event => {
    event.preventDefault();
    if (!rulesData) return showResult({ reasons: ["No se pudo cargar el modelo de reglas."] });
    const med = selectedMedication();
    const patient = {
      presentationId: $("calcPresentation").value,
      route: $("calcRoute").value,
      ageMonths: $("calcAge").value === "" ? null : Number($("calcAge").value),
      weightKg: $("calcWeight").value === "" ? null : Number($("calcWeight").value),
      renalFunction: $("calcRenal").value === "" ? null : Number($("calcRenal").value),
      cumulativeParacetamolMg: $("calcCumulative").value === "" ? null : Number($("calcCumulative").value)
    };
    showResult(window.VademecumDoseCalculator.evaluateRule(rulesData, med?.drugSlug, $("calcScenario").value, patient));
  });

  fetch("farmacos/reglas-clinicas.json")
    .then(response => { if (!response.ok) throw new Error("HTTP " + response.status); return response.json(); })
    .then(data => {
      rulesData = data;
      fill($("calcDrug"), data.medications.map(med => ({ value: med.drugSlug, label: labelize(med.drugSlug) })), "Selecciona medicamento");
      $("calcDrug").value = data.medications[0]?.drugSlug || "";
      refreshMedicationFields();
    })
    .catch(() => showResult({ reasons: ["No se pudo cargar el modelo estructurado de reglas."] }));
})();
