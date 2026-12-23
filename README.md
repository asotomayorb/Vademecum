# Vademécum Clínico Avanzado

Biblioteca web estática de consulta farmacológica con buscador, filtros por categoría y función, alertas clínicas contextuales y fichas Markdown.

## Estado del proyecto

[PENDIENTE: cambios de interfaz y estructura publicados; falta prueba humana en navegador y revisión clínica independiente de las fichas.]

## Arquitectura

- `index.html`: estructura y accesibilidad básica de la interfaz.
- `styles.css`: diseño responsive y temas claro/oscuro.
- `app.js`: carga del índice JSON, búsqueda, filtros y renderizado Markdown mediante marked.js CDN; alertas clínicas generales por ficha.
- `farmacos/index.json`: índice y metadatos del catálogo, incluidas alertas clínicas contextuales.
- `farmacos/paracetamol.md`: ficha inicial de paracetamol.
- `farmacos/clopidogrel.md`: ficha inicial de clopidogrel con alerta CYP2C19.

## Ejecución local

Servir la raíz del repositorio con cualquier servidor HTTP estático (no abrir directamente con `file://`, porque la app usa `fetch()`):

```bash
python -m http.server 8000
```

Abrir `http://localhost:8000`.

## Render

Servicio Static Site:
- Repositorio: `asotomayorb/Vademecum`
- Rama: `main`
- Build command: vacío
- Publish directory: `.`
- Dependencias de build: ninguna
- Variables de entorno: ninguna
- Auto deploy: activado

## Criterios clínicos y regulatorios

Este recurso es material de apoyo para profesionales, no sustituye juicio clínico, guías locales ni ficha técnica vigente. Antes de prescribir, dispensar o administrar, verificar indicación, presentación, concentración, registro ISP, folleto profesional vigente y protocolo institucional. Las fichas de inicio contienen información de referencia y requieren revisión clínica experta antes de uso asistencial.

El ISP señala que los productos farmacéuticos distribuidos o utilizados en Chile requieren registro sanitario y publica folletos al profesional por año:
- [ISP Chile – Registro Sanitario de Productos Farmacéuticos](https://www.ispch.cl/anamed/medicamentos/registro-sanitario-de-productos-farmaceuticos/)
- [ISP Chile – Información al Profesional](https://www.ispch.cl/anamed/medicamentos/informacion-al-profesional/)
- [ISP Chile – folleto Panadol Adultos 500 mg, referencia histórica](https://www.ispch.cl/sites/default/files/panadol_adultos_comprimidos_recubiertos_500mg.pdf)
- [ISP Chile – folleto clopidogrel 75 mg, referencia publicada](https://www.ispch.cl/sites/default/files/u7/F-16637-07.pdf)
- [FDA – Acetaminophen safety](https://www.fda.gov/drugs/safe-use-over-counter-pain-relievers-and-fever-reducers/acetaminophen)
- [CPIC – CYP2C19 and clopidogrel, 2022 update](https://pmc.ncbi.nlm.nih.gov/articles/PMC9287492/)
- [FDA – Plavix prescribing information](https://www.accessdata.fda.gov/drugsatfda_docs/label/2022/020839s078lbl.pdf)
- [ACC/AHA – 2025 Guideline for the Management of Acute Coronary Syndromes](https://www.jacc.org/doi/10.1016/j.jacc.2024.11.009)
- [OMS – Anatomical Therapeutic Chemical (ATC) Classification](https://www.who.int/tools/atc-ddd-toolkit/atc-classification)

## Estructura vigente de la interfaz

1. **Barra superior:** identidad Vademécum, identificación “CHILE” y control de tema; sin título principal independiente.
2. **Búsqueda y filtros:** buscador, selectores rotulados “Categoría” y “Función”, ambos con opción inicial “Todas”; sin filtro farmacogenético.
3. **Encabezado de resultados:** título “Resultados” y contador; sin título principal “Medicamentos”.
4. **Listado:** nombre del medicamento, etiquetas de categoría a su derecha, vía de administración en el extremo derecho y etiquetas de función debajo; todas son controles seleccionables para filtrar.
5. **Cabecera de ficha:** nombre, vía a la derecha y etiquetas seleccionables de categoría seguidas por funciones en la misma línea flexible; sin rótulo “Ficha farmacológica”.
7. **Alerta contextual:** mensaje breve, solo cuando aplica. El detalle y la conducta se desarrollan en Generalidades.
8. **Módulos clínicos:** siete acordeones: “1. Uso clínico”, “2. Dosis y administración”, “3. Poblaciones especiales y contraindicaciones”, “4. Seguridad y monitorización”, “5. Interacciones”, “6. Sobredosis y toxicidad” y “7. Fuentes”. Las referencias bibliográficas se despliegan en el módulo 7, no al pie de la ficha.
9. **Uso clínico y contraindicaciones:** clase, indicaciones, contraindicaciones y advertencias diferenciadas; farmacocinética solo cuando cambie la conducta clínica.
10. **Ajustes y poblaciones especiales:** cada condición muestra estado, explicación breve del motivo clínico y una caja de leyenda diferenciada visualmente. Verde: uso aceptable según indicación; amarillo: precaución; rojo: contraindicado; gris: evidencia insuficiente/no establecida.
11. **Seguridad y monitorización:** reacciones adversas frecuentes y graves, señales de alarma, controles y conducta; evitar controles rutinarios innecesarios.
12. **Interacciones:** solo medicamentos; destacar relevancia y conducta práctica. Los factores no farmacológicos se documentan en el apartado clínico correspondiente.
13. **Sobredosis y toxicidad:** evaluación, criterios de derivación y manejo cuando sea pertinente; omitir el módulo si no aporta información específica. Fuentes y pie global: referencias, advertencia de uso profesional, versión y enlace regulatorio.

## Convenciones visuales y clínicas actuales

- Las etiquetas de categorías sistémicas usan una paleta diferenciada por categoría, consistente en tarjetas y cabecera de ficha. Las etiquetas de categoría y función son seleccionables: activan el filtro correspondiente; al volver a pulsar la etiqueta seleccionada, se limpia ese filtro.
- El bloque «Alerta» solo se crea cuando la ficha contiene una alerta no vacía. El parser YAML convierte `[]` en un arreglo vacío real, por lo que paracetamol no muestra el bloque.
- Uso clínico contiene indicaciones y contexto terapéutico. Las contraindicaciones se trasladan a «Poblaciones especiales y contraindicaciones», donde se presentan con estado rojo y justificación; evitar duplicarlas.
- Dosis y administración presenta dosis, intervalo, máximo, vía, duración, preparación/velocidad cuando corresponda y condiciones concretas para cada pauta; no usar referencias genéricas como «seguir pauta específica» si la vía está ofrecida.
- En poblaciones especiales, cada condición se presenta en una caja breve con círculo de estado, nombre en negrita y justificación clínica. Los fondos distinguen estados (verde, amarillo, rojo y gris); la leyenda queda dentro de una caja independiente con fondo de acento. No usar viñetas.
- Los acordeones de cada ficha son excluyentes: abrir uno cierra el anterior. Los párrafos dentro de los módulos tienen padding horizontal de 10 px respecto de los bordes de su contenedor.
- Seguridad y monitorización diferencia efectos frecuentes de eventos graves, indica señales de alarma y conducta; incluye solo controles que cambien decisiones clínicas.
- Interacciones se limita a medicamentos e indica qué combinación evitar, ajustar o vigilar cuando corresponda.
- Las fuentes al pie de cada ficha muestran referencias bibliográficas sin el texto genérico adicional de verificación y validación.

## Criterios de datos farmacocinéticos

- Paracetamol: metabolismo hepático predominante; más del 90% de la dosis se excreta en orina dentro de 24 horas, principalmente como metabolitos; menos del 5% como fármaco sin modificar. No se atribuye un porcentaje a deposiciones. Referencias de ficha FDA: [acetaminophen](https://www.accessdata.fda.gov/drugsatfda_docs/label/2021/204957s000lbl.pdf) y [DailyMed](https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=88c29438-3648-4b09-bd43-70ad7a35bcb5).
- Clopidogrel: metabolismo hepático extenso; tras dosis radiomarcada, aproximadamente 50% de la radioactividad se recuperó en orina y 46% en heces durante cinco días. Estos porcentajes corresponden a radioactividad total/metabolitos, no a fármaco activo. [FDA Plavix label](https://www.accessdata.fda.gov/drugsatfda_docs/label/2022/020839s078lbl.pdf).

## Checkpoints fijados

- `checkpoint/before-paracetamol-posology-hierarchy-2026-12-21`: estado de `main` previo a priorizar la dosis máxima por administración y separar visualmente la posología base de los ajustes; commit base `3d15a5821819d3fbcc3ab8a0035606ac381e2a9a`.

- `checkpoint/before-clinical-reconciliation-2026-12-18`: estado de `main` antes de conciliar las tablas de paracetamol IV y clopidogrel con el folleto ISP modificado y la guía ACC/AHA 2025; commit base `236bcdb11458a92ea6e0e5f75835371ad0ad9d50`.

- `checkpoint/before-clinical-record-structure-review-2026-12-14`: estado de `main` antes de renombrar módulos y retirar contraindicaciones duplicadas en las fichas.

- `checkpoint/before-search-reset-function-parent-2026-12-14`: estado de `main` antes de añadir el botón de limpieza de búsqueda y la selección automática de categoría al pulsar una función.

- `checkpoint/initial-ui-2026-12-13`: estado anterior al primer rediseño de secciones.
- `checkpoint/ui-before-clinical-refinement-2026-12-13`: estado de `main` antes de la segunda refinación clínica y visual.
- `checkpoint/pre-category-colors-clinical-concision-2026-12-13`: estado anterior a la paleta cromática por categoría y simplificación clínica.
- `checkpoint/before-alert-accordion-layout-2026-12-13`: estado anterior a la corrección de alertas vacías y acordeones.
- `checkpoint/before-paracetamol-populations-padding-2026-12-13`: estado de `main` antes del ajuste de padding y recuperación de poblaciones seguras en paracetamol.
- `checkpoint/before-dosing-adjustments-taxonomy-2026-12-13`: estado anterior a los ajustes posológicos y revisión taxonómica.
- `checkpoint/before-text-concision-2026-12-13`: estado de `main` antes de simplificar las fichas clínicas.
- `checkpoint/before-posology-populations-format-2026-12-13`: estado de `main` antes de aclarar alternativas posológicas y retirar viñetas en poblaciones especiales.
- `checkpoint/before-10-3-rationales-category-taxonomy-2026-12-13`: estado de `main` antes de añadir justificaciones a poblaciones especiales y desplegar la taxonomía completa de categorías.
- `checkpoint/before-medication-redundancy-review-2026-12-13`: estado anterior a la revisión de redundancias en las fichas.
- `checkpoint/before-clickable-tags-function-taxonomy-2026-12-13`: estado de `main` antes de hacer seleccionables las etiquetas y ampliar la taxonomía de funciones.
- `checkpoint/before-category-function-reconciliation-2026-12-14`: estado de `main` antes de conciliar las funciones disponibles para categorías anatómicas y la categoría transversal «Dolor y fiebre».
- Las ramas conservan sus respectivos estados de respaldo; `main` contiene los cambios posteriores.

## Taxonomía de categorías y funciones (13-12-2026)

La categoría representa el área clínica/sistema orgánico; la función representa el efecto farmacológico o finalidad terapéutica. Se adopta como estructura principal la clasificación anatómica ATC de la OMS (14 grupos de primer nivel), con nombres en español orientados a la navegación clínica:

| Código ATC | Categoría canónica | Etiqueta |
|---|---|---|
| A | Digestivo y metabolismo | `#DigestivoMetabolismo` |
| B | Hematología | `#Hematología` |
| C | Cardiovascular | `#Cardiovascular` |
| D | Dermatología | `#Dermatología` |
| G | Genitourinario y hormonas sexuales | `#Genitourinario` |
| H | Endocrino y hormonas sistémicas | `#EndocrinoMetabólico` |
| J | Antiinfecciosos sistémicos | `#Antiinfeccioso` |
| L | Oncología e inmunología | `#OncologíaInmunología` |
| M | Musculoesquelético | `#Musculoesquelético` |
| N | Sistema nervioso | `#SistemaNervioso` || P | Antiparasitarios | `#Antiparasitarios` |
| R | Respiratorio | `#Respiratorio` |
| S | Órganos de los sentidos | `#ÓrganosSentidos` |
| V | Otros / varios | `#Otros` |

Se añade `#DolorFiebre` como **etiqueta clínica transversal de navegación**, no como grupo ATC adicional. Puede aplicarse a medicamentos usados en dolor o fiebre aunque su clasificación ATC pertenezca a otro grupo. No reemplaza la categoría anatómica cuando esta sea útil; se asigna según el propósito principal de búsqueda del vademécum.

El filtro Categoría muestra las 15 etiquetas del vocabulario controlado. Las categorías aún sin medicamentos aparecen deshabilitadas; se habilitan al incorporar una ficha que las utilice. Así se expone el catálogo posible sin ofrecer filtros vacíos.

Criterios de asignación:
- Asignar una o más categorías solo cuando exista pertinencia clínica clara; permitir categorías múltiples en fármacos transversales.
- Mantener categoría separada de función. Ejemplos de funciones: analgésico, antipirético, antiagregante plaquetario, anticoagulante, antihipertensivo, antimicrobiano.
- No crear categorías por cada diagnóstico, indicación, mecanismo o subclase farmacológica; esos conceptos corresponden a funciones, palabras clave o contenido de la ficha.
- Preferir las 14 categorías ATC como vocabulario estable; revisar nuevas etiquetas transversales solo cuando aporten una búsqueda clínica real.

**Asignación actual (2 fichas):** paracetamol: `#DolorFiebre`; clopidogrel: `#Cardiovascular`, `#Hematología`. Funciones: paracetamol `#Analgésico`, `#Antipirético`; clopidogrel `#AntiagregantePlaquetario`.

Referencia estructural: [OMS – ATC/DDD classification](https://www.who.int/tools/atc-ddd-toolkit/atc-classification), que agrupa los medicamentos según órgano/sistema y propiedades terapéuticas, farmacológicas y químicas, en cinco niveles.


## Taxonomía de funciones terapéuticas

La función describe el efecto farmacológico o la finalidad terapéutica principal; no representa el sistema anatómico (eso corresponde a Categoría). Se utiliza un vocabulario controlado inicial de **39 funciones**, organizado por el grupo anatómico ATC de referencia para mantener una estructura reconocible. La agrupación orienta la navegación y no significa que cada etiqueta sea un código ATC literal ni que el grupo limite sus usos clínicos.

| Grupo ATC de referencia | Funciones disponibles |
|---|---|
| A · Digestivo y metabolismo | `#Antidiabético`, `#Antiulceroso`, `#Antiemético`, `#Laxante`, `#Antidiarreico`, `#Antiespasmódico` |
| B · Sangre y órganos hematopoyéticos | `#AntiagregantePlaquetario`, `#Anticoagulante`, `#Hemostático` |
| C · Sistema cardiovascular | `#Antihipertensivo`, `#Antianginoso`, `#Antiarrítmico`, `#Hipolipemiante`, `#Diurético` |
| H · Preparados hormonales sistémicos | `#Hormonal`, `#Corticosteroide` |
| J · Antiinfecciosos sistémicos | `#Antibiótico`, `#Antiviral`, `#Antifúngico` |
| L · Antineoplásicos e inmunomoduladores | `#Inmunosupresor`, `#Antineoplásico` |
| M · Sistema musculoesquelético | `#Antiinflamatorio`, `#Antirreumático`, `#Antigotoso`, `#RelajanteMuscular` |
| N · Sistema nervioso | `#Analgésico`, `#Antipirético`, `#Antiepiléptico`, `#Antidepresivo`, `#Ansiolítico`, `#Antipsicótico`, `#Anestésico` |
| P · Antiparasitarios | `#Antiparasitario` |
| R · Sistema respiratorio | `#Broncodilatador`, `#Antialérgico`, `#Antitusivo`, `#Descongestionante` |
| S · Órganos de los sentidos | `#Antiglaucomatoso` |
| V · Varios | `#Antídoto` |

El selector «Función» depende de «Categoría»: permanece bloqueado hasta elegir una categoría. Para las 14 categorías anatómicas ATC muestra las funciones del grupo ATC de referencia correspondiente y añade las funciones efectivamente asignadas a fichas que también pertenecen a esa categoría, respetando las asociaciones cruzadas de medicamentos con varias categorías (por ejemplo, clopidogrel y su función antiagregante tanto en Cardiovascular como en Hematología). Para la etiqueta transversal «Dolor y fiebre» muestra solo funciones clínicamente asociadas al dolor/fiebre (analgésico, antipirético y antiinflamatorio), sin confundirla con el grupo N del sistema nervioso. Las funciones aún no asignadas a fichas compatibles aparecen deshabilitadas. Si se cambia o limpia la categoría y la función seleccionada deja de ser compatible, esta se limpia automáticamente. La selección de una etiqueta en cualquier tarjeta o cabecera de ficha actualiza el selector correspondiente y filtra los resultados; pulsarla de nuevo la deselecciona. En tarjetas y cabeceras, categorías y funciones comparten una fila: primero las categorías cromáticas y a su derecha las funciones neutrales; solo se envuelven a otra línea si falta espacio.

**Asignación actual:** paracetamol: `#Analgésico`, `#Antipirético`; clopidogrel: `#AntiagregantePlaquetario`.

Criterios:
- Asignar funciones según el efecto/uso terapéutico principal y no por cada indicación secundaria.
- Admitir más de una función cuando el medicamento tenga efectos terapéuticos diferenciados y clínicamente relevantes.
- No duplicar una función con una categoría; por ejemplo, «Hematología» es categoría y «Antiagregante plaquetario» es función.
- La lista es un vocabulario de navegación ampliable, no un sustituto de la clasificación ATC completa ni una afirmación de que todas las funciones tengan fichas.

## Bitácora

- Instrucción actual: fijar checkpoint y continuar con sincronización de etiquetas de función, orden de poblaciones especiales según leyenda, presentaciones por vía y preparación de filtros de cálculo rápido.
- Checkpoint creado desde `main` antes de los cambios: `checkpoint/before-quick-dose-filters-2026-12-14`.
- Archivos modificados: `app.js`, `farmacos/paracetamol.md`, `farmacos/clopidogrel.md`, nuevo `farmacos/reglas-clinicas.json` y `README.md`.
- Selector de función: al seleccionar una etiqueta de función, el valor del selector nativo y el desplegable personalizado se sincronizan; se conserva la selección de categoría superior y el filtrado de resultados.
- Poblaciones especiales: reordenadas siguiendo exactamente la secuencia de la leyenda: verde (uso aceptable), amarillo (precaución), rojo (contraindicado), gris (datos insuficientes). Se conserva el orden relativo de los elementos dentro de cada nivel.
- Presentaciones: paracetamol detalla formas orales, solución IV y supositorios rectales; clopidogrel detalla comprimidos orales de 75 mg y aclara que cargas de 300/600 mg pueden componerse con varios comprimidos según producto/protocolo, sin asumir disponibilidad local de comprimidos de 300 mg.
- Filtros clínicos/cálculo rápido: creado `farmacos/reglas-clinicas.json` como modelo estructurado de entradas de paciente (edad, peso, ClCr, estado hepático, embarazo/lactancia, comorbilidades, indicación, vía, formulación y concentración), reglas de alertas, dosis por presentación, fuentes y estado de validación. Incluye un primer mapeo de paracetamol y clopidogrel. Las reglas permanecen desactivadas; todavía no se añadió interfaz ni cálculo automático.
- Seguridad del diseño: no se debe confundir ClCr con VFG/eGFR, ni calcular sin indicación, datos, concentración y presentación requeridos. Clopidogrel se mantiene sin cálculo automático por depender de indicación/estrategia antitrombótica; paracetamol queda desactivado hasta cotejo de cada presentación, revisión clínica independiente y pruebas de límites/unidades.
- Validación técnica: JSON de reglas parseable; se comprobaron estáticamente la sincronización del selector, el orden de niveles de poblaciones y las presentaciones por vía. Pendiente prueba funcional en navegador y revisión clínica/regulatoria.
- Render: Static Site con auto deploy; no requiere cambios de variables de entorno, dependencias ni comandos build/start.
- Estado: [PENDIENTE: prueba humana del selector y orden visual; cotejo ISP por presentación; validación clínica independiente; implementar interfaz de filtros y cálculo solo tras aprobar reglas].


- Instrucción actual: fijar checkpoint y mejorar el comportamiento de filtros, estructura de contraindicaciones, presentaciones por vía y evaluar filtros clínicos basados en características del paciente.
- Checkpoint creado desde `main` antes de los cambios: `checkpoint/before-patient-filters-presentations-2026-12-14`.
- Archivos modificados: `app.js`, `farmacos/paracetamol.md`, `farmacos/clopidogrel.md` y `README.md`.
- Filtros: deseleccionar una categoría limpia también la función dependiente; el selector de funciones se ordena alfabéticamente. Con Categoría «Todas» quedan disponibles las 39 funciones del vocabulario; al elegir una función se activa una categoría asociada al medicamento para mantener coherencia jerárquica. Las funciones sin ficha compatible siguen deshabilitadas cuando se ha elegido una categoría concreta.
- Fichas: módulos renombrados a «1. Uso clínico» y «3. Poblaciones especiales y contraindicaciones». Las contraindicaciones se trasladaron al módulo 3 con estado y explicación; no se repiten en Uso clínico.
- Presentaciones: paracetamol incluye formas orales, solución IV y supositorios; clopidogrel, comprimidos orales. Se mantienen dosis en un acápite separado por vía/peso; no se repiten dosis por forma farmacéutica cuando dependen de concentración, liberación o ficha técnica concreta. La disponibilidad local debe cotejarse con el registro ISP de cada producto.
- Evaluación de filtros de paciente: el contenido actual permite una primera capa de alertas por características, pero no un calculador fiable. Las fichas tienen texto libre y pautas parciales, sin un esquema normalizado completo por edad, peso, función renal/hepática, embarazo, comorbilidades, formulación y concentración. Para una futura función segura se requiere estructurar reglas por principio activo y presentación, umbrales/unidades, dosis por toma y máximos acumulados, contraindicaciones y precedencia de alertas; diferenciar ClCr de VFG/eGFR y no inferir dosis cuando falten datos. Propuesta: implementar primero un verificador de elegibilidad/alertas con explicación y fuente; habilitar cálculo de dosis solo para pautas completas, validadas por presentación y revisión clínica independiente. No se implementó aún automatización de dosis.
- Validación técnica: cambios localizados en JavaScript y Markdown; pendiente ejecutar pruebas de navegador para selección/deselección de etiquetas y menús personalizados. Pendiente revisión clínica y regulatoria de presentaciones y contraindicaciones frente a ficha ISP vigente de cada producto.
- Render: Static Site con auto deploy; sin cambios de variables de entorno, dependencias ni comandos build/start.
- Estado: [PENDIENTE: prueba humana de filtros; cotejo ISP por presentación; validación clínica independiente; definir esquema estructurado antes de implementar filtros de paciente o cálculo de dosis].


- Instrucción actual: fijar checkpoint y continuar la auditoría clínica de dosis por vía/peso para paracetamol y duración, farmacogenética y conducta clínica para clopidogrel.
- Checkpoint creado desde `main`: `checkpoint/before-dose-clinical-evidence-pass-2026-12-14`.
- Archivos modificados: `farmacos/paracetamol.md`, `farmacos/clopidogrel.md` y `README.md`.
- Paracetamol: se separó la pauta oral de la IV; se añadieron dosis IV por rangos de peso para una solución 10 mg/ml específica, límites diarios por grupo, intervalo en insuficiencia renal grave, infusión de 15 min y prevención de errores mg/ml. Se explicitó que la vía rectal requiere pauta de la presentación concreta y no debe extrapolarse desde VO. Se simplificó la pauta pediátrica oral a un máximo de referencia de 60 mg/kg/24 h y se reforzó el ajuste en peso <50 kg/riesgo hepático. Se añadieron interacciones relevantes con flucloxacilina, probenecid y warfarina.
- Clopidogrel: se añadieron duraciones orientativas de DAPT (SCA: por defecto ≥12 meses si no hay alto riesgo hemorrágico; PCI por enfermedad coronaria crónica: referencia habitual 6 meses), aclarando que la duración y el P2Y12 se individualizan. Se añadió preferencia de ticagrelor/prasugrel sobre clopidogrel en SCA con PCI cuando sean apropiados, recomendación CPIC ante metabolizador CYP2C19 intermedio/pobre, límites de interpretación del genotipo y conducta ante sangrado importante. Se precisó coordinación perioperatoria sin convertir el intervalo en regla absoluta.
- Fuentes nuevas: SmPC de paracetamol IV 10 mg/ml y oral (eMC, 2025); AHA/ACC 2025 ACS; AHA/ACC 2023 chronic coronary disease; AHA/ACC 2024 perioperative; CPIC 2022 CYP2C19. Las dosis IV se identifican explícitamente como dependientes de esa presentación; no se presentan como pauta ISP universal.
- Validación: las dos fichas mantienen seis módulos. No se cambiaron dependencias, aplicación ni índice. Falta cotejo con ficha profesional ISP vigente para cada producto comercializado en Chile, revisión clínica independiente y prueba humana en navegador.
- Render: Static Site con auto deploy; sin cambios de variables de entorno, dependencias ni comandos build/start.
- Estado: [PENDIENTE: cotejo regulatorio ISP específico por presentación y validación clínica independiente; prueba humana en navegador].

- Continuación solicitada: fijar checkpoint y avanzar desde la auditoría de fichas hacia el refinamiento clínico de posología y conducta.
- Checkpoint creado desde `main`: `checkpoint/before-dose-clinical-evidence-pass-2026-12-14`.
- Estado de partida: estructura de seis módulos aplicada a paracetamol y clopidogrel; quedan por desarrollar pautas dependientes de vía/peso y decisiones clínicas específicas.


- Instrucción actual: auditar la estructura de las fichas para priorizar utilidad clínica rápida, modificar títulos y retirar redundancias sin introducir pautas clínicas no verificadas.
- Checkpoint creado desde `main`: `checkpoint/before-clinical-record-structure-review-2026-12-14`.
- Archivos modificados: `farmacos/paracetamol.md`, `farmacos/clopidogrel.md` y `README.md`.
- Estructura: seis módulos renombrados como Uso clínico y contraindicaciones; Dosis y administración; Ajustes y poblaciones especiales; Seguridad y monitorización; Interacciones; Sobredosis y toxicidad.
- Redundancias: se retiraron de Poblaciones especiales las contraindicaciones ya declaradas en Generalidades (insuficiencia hepática grave en paracetamol; insuficiencia hepática grave, hemorragia activa e hipersensibilidad en clopidogrel).
- Pendientes clínicos detectados: completar pautas por vía IV/rectal de paracetamol; precisar máximos por peso/edad/formulación y criterios de ajuste; definir duración del clopidogrel por indicación sin universalizarla; reforzar conducta ante CYP2C19 y sangrado. Estos cambios requieren contraste con ficha profesional ISP vigente y guías aplicables antes de modificar dosis o recomendaciones.
- Validación: cambios estructurales publicados en `main`; no se alteraron dosis ni recomendaciones terapéuticas. Falta validación clínica independiente y prueba humana visual/funcional.
- Render: Static Site con auto deploy; no requiere cambios de variables de entorno, dependencias ni comandos build/start.
- Estado: [PENDIENTE: cotejo clínico de los puntos específicos señalados y prueba humana en navegador].

## Bitácora

- Instrucción anterior: fijar checkpoint y simplificar los textos clínicos, conservando la información necesaria para la conducta.
- Checkpoint creado desde `main`: `checkpoint/before-text-concision-2026-12-13`.
- Archivos modificados: `farmacos/paracetamol.md` y `farmacos/clopidogrel.md`; se acortaron Generalidades, Posología, Poblaciones especiales, Monitorización e Interacciones.
- Estado anterior: [PENDIENTE: falta prueba humana en navegador y validación clínica independiente; confirmar que los ajustes posológicos concuerdan con las fichas técnicas específicas disponibles en Chile.]
- Instrucción actual: fijar checkpoint, retirar texto genérico al pie de las fichas, aclarar alternativas de dosis en Posología, eliminar duplicaciones entre secciones y presentar Poblaciones especiales sin viñetas.
- Checkpoint creado desde `main`: `checkpoint/before-posology-populations-format-2026-12-13`.
- Archivos modificados: `farmacos/paracetamol.md`, `farmacos/clopidogrel.md` y `README.md`.
- Paracetamol: ajustes de dosis resumidos; se retiró la repetición de insuficiencia renal en Poblaciones especiales.
- Clopidogrel: se especificaron dosis de carga de 300 mg para manejo médico de SCA y fibrinólisis en pacientes ≤75 años, 600 mg para PCI y ausencia de carga en STEMI con fibrinólisis en mayores de 75 años; mantenimiento 75 mg/día.
- Ambas fichas: poblaciones especiales ahora muestran solo círculos de estado y texto, sin viñetas; se retiró la frase genérica final del bloque de fuentes.
- Estado: [PENDIENTE: falta prueba humana en navegador y validación clínica independiente; confirmar las pautas con protocolos locales y fichas ISP vigentes.]
- Instrucción actual: fijar checkpoint, justificar brevemente las precauciones de Poblaciones especiales con cajas visuales diferenciadas y establecer el listado completo de categorías.
- Checkpoint creado desde `main`: `checkpoint/before-10-3-rationales-category-taxonomy-2026-12-13`.
- Archivos modificados: `farmacos/paracetamol.md`, `farmacos/clopidogrel.md`, `farmacos/index.json`, `app.js`, `styles.css` y `README.md`.
- Poblaciones especiales: cada condición incorpora una justificación clínica concisa en caja de color; la leyenda se presenta en un recuadro independiente. Las explicaciones son orientación resumida y requieren validación clínica antes del uso asistencial.
- Categorías: se adopta el vocabulario de 14 grupos anatómicos ATC de la OMS y una etiqueta transversal adicional `#DolorFiebre`; el filtro muestra todas las categorías y deshabilita las que aún no tienen fichas. Paracetamol pasa de `#SistemaNervioso` a `#DolorFiebre`.
- Estado: [PENDIENTE: falta prueba humana en navegador, revisión clínica independiente de las nuevas justificaciones y validación de todas las fichas contra información ISP vigente.]
- Instrucción actual: fijar checkpoint y volver a presentar el esquema de página dividido por secciones.
- Checkpoint creado desde `main`: `checkpoint/10-3-rationales-category-taxonomy-2026-12-13` (versión actual con justificaciones clínicas y taxonomía ATC completa).
- Archivos modificados en esta instrucción: ninguno; se conserva la implementación existente.
- Estado: [PENDIENTE: falta prueba humana en navegador y revisión clínica independiente].

- Instrucción actual: hacer que los medicamentos del listado de resultados izquierdo muestren las mismas etiquetas de categoría que la cabecera del detalle.
- Archivos modificados: `app.js` y `README.md`.
- Resultados: cada tarjeta muestra todas las categorías asignadas al medicamento, con el mismo texto y la misma clase cromática que en el detalle; las funciones farmacológicas siguen mostrándose solo en la ficha.
- Validación: cambio localizado en el renderizado de tarjetas; no requiere cambios de datos, estilos ni configuración de Render. Pendiente comprobar visualmente en navegador.
- Estado: [PENDIENTE: falta prueba humana en navegador y revisión clínica independiente de las fichas].

- Instrucción actual: fijar checkpoint y revisar cada medicamento para detectar duplicidades o redundancias.
- Checkpoint creado desde `main` antes de la revisión: `checkpoint/before-medication-redundancy-review-2026-12-13`.
- Archivos modificados: `farmacos/paracetamol.md`, `farmacos/clopidogrel.md` y `README.md`.
- Paracetamol: se retiró de Generalidades la advertencia de factores de riesgo que se repetía en Poblaciones especiales; la justificación de bajo peso/malnutrición/alcoholismo ya no repite la conducta posológica; se simplificó la explicación del adulto mayor frágil.
- Clopidogrel: se consolidó el mecanismo CYP2C19 y su relevancia clínica en una sola explicación; se eliminó de Generalidades la repetición de contraindicaciones ya desarrolladas en Poblaciones especiales; se definió una sola vez la dosis de mantenimiento de 75 mg/día y las pautas de SCA remiten a ella.
- Se conservaron las explicaciones clínicas que aportan un propósito distinto en cada módulo: posología (qué dosis usar), poblaciones especiales (por qué requiere precaución/está contraindicado) y monitorización (qué vigilar o cuándo actuar).
- Validación técnica: JSON del índice válido y comprobaciones de texto confirmaron la retirada de los fragmentos redundantes. No se realizó validación clínica independiente ni prueba visual en navegador.
- Estado: [PENDIENTE: revisión clínica independiente de dosis/contraindicaciones y prueba humana en navegador].

- Instrucción actual: fijar checkpoint, hacer seleccionables las etiquetas de categoría/función para que apliquen el filtro correspondiente y crear un vocabulario completo de funciones inspirado en ATC.
- Checkpoint creado desde `main`: `checkpoint/before-clickable-tags-function-taxonomy-2026-12-13`.
- Archivos modificados: `app.js`, `styles.css` y `README.md`.
- Interacción: las etiquetas de categoría y función en tarjetas y cabecera de ficha son botones accesibles; al seleccionarlas actualizan el selector correspondiente y filtran el catálogo. Volver a pulsar la etiqueta activa limpia ese filtro. Se muestra el estado seleccionado.
- Listado: 39 funciones terapéuticas en un vocabulario controlado agrupado por los 14 grupos anatómicos ATC de referencia; las funciones sin fichas se muestran deshabilitadas. La lista se documenta en «Taxonomía de funciones terapéuticas».
- Las tarjetas de resultados se implementan como contenedores accesibles para permitir controles de etiqueta dentro de ellas sin anidar botones.
- Validación técnica: sintaxis JavaScript compilada sin errores; índice JSON válido; 39 funciones detectadas; ambas fichas mantienen sus etiquetas actuales. Falta prueba visual e interacción humana en navegador.
- Estado: [PENDIENTE: prueba humana en navegador y revisión clínica independiente de las fichas].


- Instrucción actual: fijar checkpoint, mostrar las etiquetas de función a la derecha de las categorías en la misma fila y hacer que el selector de funciones dependa de la categoría seleccionada.
- Checkpoint creado desde `main` antes de los cambios: `checkpoint/before-category-dependent-functions-2026-12-13`.
- Archivos modificados: `app.js`, `styles.css` y `README.md`.
- Interfaz: las etiquetas de categoría aparecen primero y las funciones a continuación, compartiendo una fila flexible en tarjetas y cabecera de ficha.
- Filtro: «Función» permanece bloqueado sin categoría; al elegir una, muestra solo las funciones asociadas al grupo ATC de referencia. Las funciones sin fichas compatibles quedan deshabilitadas. Al cambiar o limpiar categoría se elimina una función activa que ya no corresponda. «Dolor y fiebre» se vincula al grupo N para esta dependencia.
- Validación técnica: sintaxis JavaScript compilada correctamente. Pendiente prueba visual y de interacción en navegador; no se realizó prueba humana.
- Render: no requiere cambios de variables de entorno, dependencias ni comandos de build/start.
- Estado: [PENDIENTE: prueba humana de disposición y filtros en navegador; revisión clínica independiente de las fichas].


- Instrucción actual: fijar checkpoint y conciliar la asociación entre categorías y funciones, corrigiendo la categoría transversal «Dolor y fiebre» para que no herede todas las funciones del sistema nervioso.
- Checkpoint creado desde `main` antes del cambio: `checkpoint/before-category-function-reconciliation-2026-12-14`.
- Archivos modificados: `app.js` y `README.md`.
- Asociación: las categorías anatómicas ATC conservan sus funciones agrupadas por código de referencia y suman las funciones realmente asignadas a fichas con esa categoría, incluyendo asociaciones cruzadas de fármacos con más de una categoría (clopidogrel: antiagregante en Cardiovascular y Hematología). «Dolor y fiebre» deja de mapearse al grupo N y muestra únicamente analgésico, antipirético y antiinflamatorio; las funciones sin fichas compatibles permanecen deshabilitadas.
- Estado: [PENDIENTE: prueba humana del selector y revisión de la correspondencia categoría-función al ampliar el catálogo].
- Render: no requiere cambios de variables de entorno, dependencias ni comandos de build/start.

- Instrucción actual: fijar checkpoint y eliminar el encabezado redundante de categoría dentro del selector «Función».
- Checkpoint creado desde el estado de `main` previo al cambio: `checkpoint/before-function-category-header-2026-12-14`.
- Archivos modificados: `app.js` y `README.md`.
- Selector «Función»: las opciones se muestran directamente, sin `optgroup` ni rótulo del grupo ATC; la categoría elegida ya aporta ese contexto. Se conserva el filtrado por categoría, las asociaciones cruzadas y el bloqueo de funciones no asignadas.
- Validación: cambio localizado en el renderizado del selector; pendiente prueba visual y de interacción en navegador.
- Render: no requiere cambios de variables de entorno, dependencias ni comandos de build/start.
- Estado: [PENDIENTE: prueba humana del selector y revisión de la correspondencia categoría-función al ampliar el catálogo].

- Instrucción actual: fijar checkpoint, añadir un botón para limpiar la búsqueda y hacer que seleccionar una etiqueta de función active también su categoría superior.
- Checkpoint creado desde el estado de `main` previo a los cambios: `checkpoint/before-search-reset-function-parent-2026-12-14`.
- Archivos modificados: `app.js`, `index.html`, `styles.css` y `README.md`.
- Búsqueda: botón «×» integrado al campo; limpia el texto y actualiza los resultados sin alterar los filtros de categoría y función.
- Jerarquía de etiquetas: al seleccionar una función desde una tarjeta o ficha, se selecciona automáticamente una categoría asociada al medicamento (se conserva la categoría actual si ya pertenece a esa ficha; si no, se elige la primera categoría de la ficha). El selector muestra simultáneamente categoría y función, y la etiqueta de categoría correspondiente queda marcada en el medicamento.
- Corrección adicional: se ajustó la comprobación de la función seleccionada para consultar las opciones reales del selector, evitando una referencia inexistente.
- Validación: cambios de código publicados; pendiente prueba visual y funcional en navegador, especialmente en medicamentos con más de una categoría.
- Render: no requiere cambios de variables de entorno, dependencias ni comandos de build/start.
- Estado: [PENDIENTE: prueba humana del botón de limpieza y de la selección jerárquica en fichas con una y varias categorías].


- Instrucción actual: fijar checkpoint, añadir un control circular de reset al final del buscador que limpie texto, categoría y función; hacer que la ficha se abra al seleccionar un medicamento y se cierre al volver a seleccionarlo.
- Checkpoint creado desde `main`: `checkpoint/before-search-full-reset-toggle-detail-2026-12-14`.
- Archivos modificados: `app.js`, `index.html`, `styles.css` y `README.md`.
- Resultado: el reset global limpia los tres criterios de búsqueda y reconstruye el selector de funciones; la ficha queda cerrada inicialmente y alterna abierta/cerrada al pulsar la misma tarjeta. Se eliminó la apertura automática del primer medicamento.
- Render: sin cambios en dependencias, build, start, variables de entorno ni publicación.
- Estado: [PENDIENTE: prueba humana en navegador del reset global, apertura/cierre de fichas y selección por teclado].

- Instrucción actual: fijar checkpoint, mover el botón circular de reset a la derecha de la barra de texto y cerrar la ficha si el medicamento deja de coincidir con la búsqueda o filtros activos.
- Checkpoint creado desde `main`: `checkpoint/before-reset-inline-detail-filter-2026-12-14`.
- Archivos modificados: `app.js`, `index.html`, `styles.css` y `README.md`.
- Resultado: el reset queda en la misma fila que el campo de texto y conserva su alcance global (texto, categoría y función). Al actualizar resultados, si el medicamento activo ya no coincide, se limpia la selección y se muestra el estado vacío; no queda abierta una ficha ajena a los resultados.
- Render: sin cambios en dependencias, build, start, variables de entorno ni publicación.
- Estado: [PENDIENTE: prueba humana en navegador de la alineación del reset y del cierre de ficha al modificar texto, categoría y función].


- Instrucción actual: fijar checkpoint, cerrar también la ficha activa al usar el reset global y presentar Categoría/Función mediante desplegables compactos con desplazamiento, conservando los colores de las categorías.
- Checkpoint creado desde `main` antes de los cambios: `checkpoint/before-reset-close-native-dropdowns-2026-12-14`.
- Archivos modificados: `app.js`, `styles.css` y `README.md`.
- Reset: además de limpiar texto, categoría y función, ahora limpia `state.active` y restablece explícitamente el panel de ficha; no queda abierto el último medicamento.
- Filtros: se mantienen como controles `select` nativos, que despliegan una ventana compacta desplazable del navegador/sistema. Las opciones de Categoría reciben las clases cromáticas existentes y estilos de fondo/texto correspondientes. La representación exacta de colores y dimensiones del popup depende del navegador y sistema operativo.
- Validación técnica: sintaxis JavaScript correcta y 6 comprobaciones estáticas satisfactorias. No se realizó prueba visual ni interacción humana en navegador.
- Render: sin cambios en dependencias, build, start ni variables de entorno.
- Estado: [PENDIENTE: prueba humana en navegador para confirmar cierre de ficha con reset y apariencia/scroll/colores de ambos desplegables en el dispositivo objetivo].


- Instrucción actual: fijar checkpoint y explorar visualmente, antes de implementar, un rediseño de los filtros Categoría y Función para sustituir el popup nativo negro/blanco de Android por menús desplegables propios, alineados con la estética de la página.
- Checkpoint creado desde `main`: `checkpoint/before-custom-filter-dropdown-ui-2026-12-14`.
- Archivos de aplicación modificados: ninguno; esta etapa se limita a proponer esquemas visuales en la conversación y esperar elección antes de implementar.
- Estado: [PENDIENTE: definir y aprobar el patrón visual/interactivo del desplegable personalizado para Categoría y Función].
- Render: sin cambios previstos de dependencias, build, start ni variables de entorno mientras la solución permanezca en HTML/CSS/JavaScript estático.


- Instrucción actual: implementar el diseño C para los filtros Categoría y Función: desplegables propios con búsqueda interna, estética integrada y opciones cromáticas para categorías.
- Checkpoint de respaldo previo: `checkpoint/before-custom-filter-dropdown-ui-2026-12-14`.
- Archivos modificados: `index.html`, `styles.css`, `app.js` y `README.md`.
- Resultado: se sustituyó la presentación nativa visible por menús personalizados anclados bajo cada campo; incluyen búsqueda interna, lista desplazable, estado seleccionado, cierre al pulsar fuera o Escape y sincronización con los selectores internos para conservar la lógica existente. Categoría mantiene sus colores; Función sigue dependiendo de Categoría y conserva sus opciones deshabilitadas.
- Validación técnica: pendiente de ejecutar tras el cambio; no se ha realizado prueba humana en navegador.
- Render: no requiere cambios de dependencias, build/start ni variables de entorno.
- Estado: [PENDIENTE: validar sintaxis e integración y realizar prueba humana en Android para revisar búsqueda, scroll, colores, bloqueo de Función y cierre de menús].


- Instrucción actual: corregir el buscador interno de los desplegables y hacer que las opciones de Categoría se presenten como etiquetas cromáticas en celdas.
- Archivos modificados: `styles.css`, `app.js` y `README.md`.
- Corrección de búsqueda: se elevó la especificidad del contenedor del buscador para evitar que la regla general de etiquetas lo convierta en una cuadrícula; lupa e input quedan alineados horizontalmente en una sola fila, con campo flexible y estilo coherente con el buscador principal.
- Categorías: cada opción ahora se muestra como una etiqueta compacta encerrada en su propia celda, reutilizando la paleta de las etiquetas de categoría; se eliminó el punto decorativo anterior. Se conserva selección, búsqueda, opciones deshabilitadas y scroll.
- Validación técnica: pendiente de ejecutar; no se ha realizado prueba humana en Android.
- Render: sin cambios de dependencias, build/start ni variables de entorno.
- Estado: [PENDIENTE: validar sintaxis e integración y comprobar visualmente en Android la alineación del buscador y el aspecto de las celdas de categoría].


- Instrucción actual: fijar checkpoint y eliminar el recuadro verde que aparece al enfocar la búsqueda interna de los selectores.
- Checkpoint creado desde `main` antes del cambio: `checkpoint/before-search-focus-ring-fix-2026-12-14`.
- Archivos modificados: `styles.css` y `README.md`.
- Buscador de Categoría/Función: se elimina únicamente el contorno y la sombra de foco del input interno; se mantienen los indicadores de foco accesible de los botones de selector y de las opciones.
- Validación: regla CSS específica añadida al final de la hoja; pendiente comprobación visual en Android.
- Render: sin cambios de dependencias, build/start ni variables de entorno.
- Estado: [PENDIENTE: comprobar visualmente en Android que desapareció el recuadro verde sin afectar la navegación por teclado].


- Instrucción actual: fijar checkpoint, auditar si las fichas farmacológicas carecen de elementos/secciones relevantes, ordenar etiquetas por frecuencia/importancia y registrar el enlace público de Render en cada respuesta del proyecto.
- Checkpoint creado desde `main` antes de la auditoría y el ordenamiento: `checkpoint/before-medication-audit-tag-order-2026-12-14`.
- Archivos modificados: `app.js` y `README.md`. No se modificaron las fichas farmacológicas ni el índice clínico en esta etapa.
- Auditoría del catálogo (2 fichas: paracetamol y clopidogrel): ambas cuentan con Generalidades, Posología, Poblaciones especiales, Monitorización e Interacciones. Elementos que requieren desarrollo explícito:
  - Ambas: indicaciones clínicas/escenarios de uso y contraindicaciones separadas de advertencias; reacciones adversas frecuentes frente a graves.
  - Paracetamol: sobredosis (manifestaciones, evaluación y manejo con N-acetilcisteína), precauciones/ajustes por formulación y límites de dosis contextualizados por edad, peso y factores de riesgo.
  - Clopidogrel: PTT y otras reacciones graves, manejo perioperatorio de interrupción/reinicio, riesgo hemorrágico con criterios de actuación y mayor detalle de la relevancia clínica de CYP2C19.
- Recomendación de estructura: conservar los cinco módulos actuales y completar Generalidades con indicaciones/contraindicaciones; ampliar Monitorización con reacciones adversas y señales de alarma; incorporar un apartado breve de Sobredosis cuando corresponda (imprescindible para paracetamol). Para clopidogrel, añadir el manejo perioperatorio en Posología/Advertencias y PTT en Monitorización. Evitar secciones vacías o genéricas en medicamentos donde no apliquen.
- Orden de etiquetas: `app.js` calcula la frecuencia real de cada categoría/función en el catálogo y usa prioridad clínica como desempate; aplica el orden a los filtros y a las etiquetas de tarjetas/cabeceras. Con el catálogo actual, Cardiovascular y Hematología preceden a Dolor y fiebre entre categorías; Analgésico, Antiagregante plaquetario y Antipirético encabezan funciones según prioridad clínica cuando la frecuencia empata. El orden se recalcula al cargar el índice, por lo que evoluciona al añadir medicamentos.
- Validación técnica: sintaxis de JavaScript compilada correctamente. No se cambió contenido de prescripción ni se realizó validación clínica independiente ni prueba humana en navegador.
- Render: servicio Static Site `vademecum-clinico-avanzado`, URL pública https://vademecum-clinico-avanzado.onrender.com; dashboard https://dashboard.render.com/static/srv-dcf1enjl550s73fkseu0. Rama `main`, auto deploy activado, publish path `.`; no requiere cambios de dependencias, build/start ni variables de entorno.
- Estado: [PENDIENTE: aprobar el alcance de los elementos clínicos faltantes y completar su incorporación ficha por ficha con contraste de fichas técnicas ISP vigentes y fuentes clínicas; realizar prueba humana en navegador].


- Instrucción actual: sustituir el orden por frecuencia de aparición en el catálogo por un orden basado en frecuencia/relevancia de uso clínico.
- Archivos modificados: `app.js` y `README.md`.
- Ordenamiento: eliminado el conteo de etiquetas por número de fichas. Los filtros, tarjetas y cabeceras ahora usan una jerarquía clínica cualitativa fija para categorías y funciones; las etiquetas no incluidas en la jerarquía quedan al final en orden alfabético. Añadir medicamentos ya no altera arbitrariamente el orden.
- Criterio y límite de evidencia: se toma como referencia contextual la Encuesta Nacional de Salud de Chile 2016–2017, que identifica principios activos de uso frecuente (incluidos paracetamol, losartán, metformina, atorvastatina, hidroclorotiazida, omeprazol, levotiroxina, enalapril, etinilestradiol e ibuprofeno). La encuesta no establece un ranking completo de las categorías/funciones del vademécum ni representa consumo actual; por eso el orden se declara cualitativo y orientativo, no como frecuencia cuantificada. La OMS recomienda ATC/DDD para estudios formales de utilización y advierte que DDD es una estimación de consumo, no una medida exacta del uso individual.
- Fuentes: MINSAL, Encuesta Nacional de Salud 2016–2017 (15 principios activos de consumo más frecuente): https://epi.minsal.cl/wp-content/uploads/2018/12/2018.12.24_Presentaci%C3%B3n-uso-de-medicamentos-ENS-2016-2017_RevJIA.pdf ; OMS, metodología DDD: https://www.who.int/tools/atc-ddd-toolkit/about-ddd .
- Validación técnica: sintaxis JavaScript validada; el ordenamiento ya no depende del número de fichas. Pendiente comprobar visualmente filtros y etiquetas en navegador.
- Render: Static Site con auto deploy; sin cambios de dependencias, build/start ni variables de entorno.
- Estado: [PENDIENTE: validar visualmente el orden de filtros y etiquetas en navegador; actualizar la jerarquía cuando exista una fuente chilena más reciente y comparable de utilización por grupos/funciones; revisión clínica independiente y prueba humana siguen pendientes].


- Continuación de la auditoría clínica y corrección del criterio de ordenamiento solicitadas el 14-12-2026.
- Archivos modificados: `app.js`, `farmacos/paracetamol.md`, `farmacos/clopidogrel.md` y `README.md`.
- Etiquetas: se reemplazó el conteo de apariciones en el catálogo por una jerarquía clínica cualitativa fija. Se usa como referencia contextual la ENS Chile 2016–2017; no se presenta como ranking nacional actual ni como medición estadística completa. Las categorías y funciones no priorizadas quedan al final en orden alfabético.
- Paracetamol: Generalidades incorpora indicaciones y contraindicaciones (con la limitación de que el folleto ISP consultado corresponde a una presentación específica); Monitorización diferencia reacciones adversas raras y control según riesgo; se añadió módulo 6 «Sobredosis» con derivación urgente, evaluación, límites del nomograma y uso precoz de N-acetilcisteína según protocolo toxicológico.
- Clopidogrel: Generalidades incorpora indicaciones y contraindicaciones; Posología añade coordinación perioperatoria (el folleto ISP consultado indica interrupción 5–7 días antes cuando corresponda); Monitorización incluye reacciones adversas comunes/infrecuentes, sangrado y señales de PTT; se añadió módulo 6 «Sobredosis» sin proponer un antídoto inexistente.
- Fuentes añadidas: folletos ISP disponibles para las presentaciones consultadas, DailyMed actualizado para clopidogrel y ficha FDA/BMJ para manejo de intoxicación por paracetamol. Los documentos ISP disponibles son históricos; requieren cotejo con la ficha profesional vigente del producto comercializado en Chile antes de uso asistencial.
- Validación técnica: sintaxis JavaScript correcta; seis módulos `<details>` por ficha; comprobación estática de presencia de indicaciones/contraindicaciones, reacciones adversas y sobredosis. No se realizó validación clínica independiente ni prueba humana en navegador.
- Render: Static Site con auto deploy activado; sin cambios de dependencias, comandos build/start ni variables de entorno.
- Estado: [PENDIENTE: cotejar dosis, indicaciones y contraindicaciones con folletos ISP vigentes de cada producto; validar clínicamente el contenido y realizar prueba humana en navegador].

- Instrucción actual: fijar checkpoint y mover las presentaciones al acápite 1; corregir sincronización de etiquetas/selector de función; simplificar el placeholder a «Todas»; continuar el formato de fuente para cálculo rápido.
- Checkpoint creado desde `main` antes de los cambios: `checkpoint/before-clinical-dose-format-ui-2026-12-15`.
- Archivos modificados: `app.js`, `farmacos/paracetamol.md`, `farmacos/clopidogrel.md`, `farmacos/reglas-clinicas.json` y `README.md`.
- Presentaciones: trasladadas a «1. Uso clínico» en ambas fichas. Paracetamol resume comprimidos, formas líquidas orales (incluye 120 mg/5 mL solo como ejemplo que debe confirmarse en el envase), IV 10 mg/mL de la referencia citada y supositorios por concentración. Clopidogrel especifica comprimidos orales de 75 mg y cargas compuestas con varios comprimidos; no se ofrece vía parenteral habitual.
- Posología: el acápite 2 queda separado por población y vía, con dosis por toma, intervalo, máximo en 24 h, conversión cuando procede, ajustes y condiciones de aplicación. En paracetamol se distinguen adulto oral, pediatría oral, IV por bandas de peso, rectal dependiente del producto y ajuste renal por vía. En clopidogrel se conservan mantenimiento, cargas por escenario de SCA, duración DAPT, perioperatorio y CYP2C19.
- Filtros: al seleccionar una etiqueta de función se sincroniza también el desplegable personalizado, además del selector nativo y la categoría superior. El placeholder del selector de función queda como «Todas» con o sin categoría seleccionada.
- Cálculo rápido: `farmacos/reglas-clinicas.json` incorpora el contrato de datos del módulo 2 (población, vía, formulación, concentración, dosis por toma, intervalo, máximo/24 h, duración, administración, ajustes, condiciones y fuente). Las reglas siguen en borrador y desactivadas; no se implementó ni habilitó cálculo automático.
- Validación técnica: comprobaciones estáticas satisfactorias para sincronización, placeholder, ubicación de presentaciones, estructura posológica, campos del contrato y estado desactivado de automatización. No se realizó prueba humana en navegador ni validación clínica/regulatoria; verificar las concentraciones comerciales reales y las fichas ISP vigentes por producto.
- Render: Static Site con auto deploy; sin cambios de dependencias, variables de entorno ni comandos build/start.
- Estado: [PENDIENTE: prueba humana de selección de etiquetas y filtros; cotejo ISP vigente de concentraciones/pautas por presentación; revisión clínica independiente; diseñar e implementar interfaz de cálculo rápido solo después de validar las reglas].


- Instrucción actual: fijar checkpoint y reorganizar presentaciones y posología con concentraciones concretas; en el acápite 2, ordenar primero por vía/presentación y luego por edad, peso, indicación y ajustes.
- Checkpoint creado desde `main` antes de los cambios: `checkpoint/before-dose-table-hierarchy-2026-12-15`.
- Archivos modificados: `farmacos/paracetamol.md`, `farmacos/clopidogrel.md`, `farmacos/reglas-clinicas.json` y `README.md`.
- Paracetamol · acápite 1: presentaciones en tabla con concentraciones concretas respaldadas por registros/fichas consultados: oral comprimidos 500 mg y 1 g, jarabe 120 mg/5 mL; IV 10 mg/mL (viales de 50 mL/500 mg y 100 mL/1.000 mg en la ficha consultada); rectal supositorio infantil 125 mg. Se excluyen concentraciones sin respaldo suficiente y registros con suspensión voluntaria de distribución; la vigencia registral no garantiza disponibilidad comercial.
- Paracetamol · acápite 2: jerarquía por vía: I oral (pediatría no neonatal y adulto), II IV (bandas de peso y riesgo hepático), III rectal (sin pauta universal; depende de ficha/paciente), IV ajustes renales, hepáticos y condiciones transversales. Tablas separan dosis, intervalo y máximo diario; se conserva conversión mg→mL solo con concentración verificada.
- Clopidogrel · acápite 1: tabla de presentación oral comprimido recubierto 75 mg; cargas 300/600 mg descritas como 4/8 comprimidos de 75 mg. No se declara presentación parenteral.
- Clopidogrel · acápite 2: jerarquía oral; tablas separan prevención secundaria y escenarios de SCA por estrategia/edad, seguidas de duración DAPT y ajustes (renal, CYP2C19 y perioperatorio).
- Modelo de cálculo: `farmacos/reglas-clinicas.json` limita el catálogo a las concentraciones identificadas y añade orden de lectura `vía → presentación → población/peso → dosis/intervalo/máximo → ajustes`. Las reglas de cálculo continúan desactivadas.
- Fuentes de presentación cotejadas en registros/fichas ISP: paracetamol comprimidos 500 mg (F-4001/25), 1 g (F-25228/25), jarabe 120 mg/5 mL (F-5871/10), solución IV 10 mg/mL (F-24073/23 y folleto F-19185/11), supositorio 125 mg (F-4002/25); clopidogrel 75 mg (F-25050/24). Los registros pueden cambiar y no acreditan stock; comprobar el producto dispensado.
- Validación técnica: JSON parseable; 9 comprobaciones estáticas satisfactorias de concentraciones, orden de vías, tablas, jerarquía y estado desactivado de reglas. No se realizó prueba humana en navegador ni validación clínica independiente.
- Render: Static Site con auto deploy; sin cambios de dependencias, variables de entorno ni comandos build/start.
- Estado: [PENDIENTE: cotejar las pautas posológicas tabuladas con la ficha profesional vigente de cada producto exacto; revisión clínica independiente; prueba humana de legibilidad y renderizado de tablas en móvil/escritorio; no activar cálculo automático antes de esas validaciones].


- Instrucción actual: fijar checkpoint y uniformar padding/sangrías en los módulos clínicos; depurar los acápites 1 y 2 de paracetamol y clopidogrel.
- Checkpoint creado desde `main` antes de los cambios: `checkpoint/before-section10-padding-concision-2026-12-15`.
- Archivos modificados: `styles.css`, `farmacos/paracetamol.md`, `farmacos/clopidogrel.md` y `README.md`.
- Presentación visual: párrafos, tablas y títulos de los módulos reciben padding horizontal mínimo de 10 px; tablas mantienen separación de borde; subtítulos `h2` y `h3` añaden sangría progresiva para mostrar jerarquía. Las listas conservan espacio para sus marcadores y las cajas de poblaciones especiales mantienen su padding propio.
- Paracetamol: en «1. Uso clínico» se retiraron la nota de disponibilidad y el dato de eliminación que no aportaban a la decisión de uso; se compactaron los enlaces de presentaciones. En «2. Dosis y administración» se eliminó el texto de orden de consulta, se condensaron notas repetitivas y se conservaron instrucciones necesarias para cálculo por concentración, neonatos, intervalos y ajustes.
- Clopidogrel: en «1. Uso clínico» se retiró el dato de eliminación y se resumió la información de carga/presentación. En «2. Dosis y administración» se eliminó la repetición de equivalencias de carga, manteniendo las pautas por indicación, mantenimiento y duración.
- Validación estática: comprobado que se retiraron los bloques solicitados, se conservaron las tablas posológicas y se añadieron reglas de padding y sangría. No se realizó prueba visual en navegador ni prueba humana; verificar legibilidad y espaciado en móvil/escritorio.
- Render: Static Site con auto deploy; sin cambios de dependencias, variables de entorno ni comandos build/start.
- Estado: [PENDIENTE: prueba humana de presentación/espaciado en navegador; revisión clínica independiente y cotejo de pautas con fichas profesionales vigentes siguen pendientes].


- Instrucción actual: fijar checkpoint y aplicar color suave a los encabezados de las tablas clínicas.
- Checkpoint creado desde `main` antes del cambio: `checkpoint/before-table-header-colors-2026-12-15`.
- Archivos modificados: `styles.css` y `README.md`.
- Tablas: encabezados con fondo verde azulado pálido, texto de contraste y borde inferior diferenciado; en tema oscuro se usa una variante más profunda y legible. El cuerpo de las tablas permanece sin tintes adicionales.
- Validación estática: reglas CSS para encabezados de tablas añadidas tanto en tema claro como oscuro. Pendiente comprobar visualmente en móvil/escritorio y en ambos temas.
- Render: Static Site con auto deploy; sin cambios de dependencias, variables de entorno ni comandos build/start.
- Estado: [PENDIENTE: prueba humana del color y contraste de encabezados de tablas en móvil/escritorio y temas claro/oscuro; revisión clínica independiente y cotejo de fichas vigentes continúan pendientes].


- Instrucción actual: fijar checkpoint; depurar «2. Dosis y administración» para conservar solo datos necesarios para calcular dosis; evaluar unificación de tablas y proponer esquema visual sin implementar cambios de interfaz.
- Checkpoint creado desde `main` antes de los cambios: `checkpoint/before-dose-section-consolidation-2026-12-15`.
- Archivos modificados: `farmacos/paracetamol.md`, `farmacos/clopidogrel.md` y `README.md`.
- Paracetamol: se eliminó del módulo 2 la referencia explícita a la concentración IV y el cálculo de volumen dependiente de esa concentración; se mantuvo dosis por peso, intervalo, máximos y ajustes. En adultos, la tabla identifica población en vez de presentación. La vía rectal dejó de mostrar una fila de presentación/concentración y conserva la advertencia de que no hay pauta universal y no debe extrapolarse la dosis oral.
- Clopidogrel: se retiró la presentación/concentración del encabezado de la sección de dosis; se mantienen dosis de carga, mantenimiento, duración y situaciones especiales.
- Evaluación de tablas: conviene unificar tablas que comparten columnas y lógica posológica, pero no forzar una tabla única entre vías o escenarios clínicos con variables incompatibles. Propuesta visual pendiente de aprobación en conversación: tabla compacta con primera columna «Población / escenario», columnas numéricas «Dosis», «Intervalo» y «Máximo en 24 h» cuando apliquen; para clopidogrel, «Escenario», «Carga» y «Mantenimiento»; para ajustes, tablas pequeñas por parámetro (p. ej., ClCr → dosis → intervalo). Evitar celdas combinadas, repetir unidades en encabezados y separar subgrupos con subtítulos, no con tablas redundantes.
- Validación: cambios de contenido aplicados; falta revisar visualmente tablas en móvil/escritorio y cotejar clínicamente cada pauta con la ficha profesional vigente del producto. No se modificó CSS, HTML ni JavaScript y no se implementó la propuesta de unificación visual.
- Render: Static Site con auto deploy; sin cambios de dependencias, variables de entorno ni comandos build/start.
- Estado: [PENDIENTE: aprobar el esquema de tablas antes de unificar estructura; prueba humana de lectura responsive; revisión clínica independiente y cotejo de dosis con fichas profesionales vigentes].


- Instrucción actual: fijar checkpoint y unificar las tablas posológicas de paracetamol oral y clopidogrel por indicación; describir en la respuesta la composición vigente de las secciones clínicas.
- Checkpoint creado desde `main` antes de los cambios: `checkpoint/before-dose-table-unification-2026-12-15`.
- Archivos modificados: `farmacos/paracetamol.md`, `farmacos/clopidogrel.md` y `README.md`.
- Paracetamol, sección 2: pediatría no neonatal y adultos ahora comparten una tabla oral con columnas de población, dosis por toma, intervalo y máximo en 24 h. Se conserva una única nota pediátrica para conversión de mg a mL con concentración exacta y exclusión de neonatos. La tabla IV por peso permanece independiente; la vía rectal no muestra una pauta universal; ajustes renales/hepáticos siguen separados.
- Clopidogrel, sección 2: prevención secundaria estable y escenarios de SCA se integraron en una tabla por escenario clínico, carga y mantenimiento. Se mantienen separados duración de doble antiagregación y ajustes/situaciones especiales.
- Criterio de unificación: se consolidaron solo pautas con columnas y lógica comparables; se conservaron tablas separadas cuando cambian la vía, variables clínicas o finalidad.
- Composición vigente de las fichas: 1) Uso clínico (clase, indicaciones, presentaciones registradas y advertencias relevantes); 2) Dosis y administración (dosis por población/indicación/vía, intervalo, máximo, duración, administración y ajustes); 3) Poblaciones especiales y contraindicaciones (estado clínico y justificación); 4) Seguridad y monitorización (reacciones adversas, señales de alarma, controles y conducta); 5) Interacciones (combinaciones relevantes y conducta); 6) Sobredosis y toxicidad (evaluación, derivación y manejo cuando aporta valor).
- Validación: comprobación estática de presencia de ambas tablas unificadas y ausencia de los encabezados redundantes previos. Pendiente revisión visual responsive y validación clínica independiente de dosis.
- Render: Static Site con auto deploy; sin cambios de dependencias, variables de entorno ni comandos build/start.
- Estado: [PENDIENTE: prueba humana de tablas en móvil/escritorio y temas claro/oscuro; revisión clínica independiente y cotejo de dosis con fichas profesionales vigentes].


- Instrucción actual: modificar encabezado, jerarquía visual del listado y concisión de «1. Uso clínico».
- Archivos modificados: `index.html`, `app.js`, `styles.css`, `farmacos/paracetamol.md`, `farmacos/clopidogrel.md` y `README.md`.
- Encabezado: identificación geográfica reducida a «CHILE»; eliminado el título «Medicamentos» y su espacio; el contenido de búsqueda asciende a continuación de la barra superior.
- Resultados: el encabezado cambia de «Fármacos» a «Resultados».
- Tarjetas: etiquetas de categoría ubicadas a la derecha del nombre del medicamento, antes de la vía; las etiquetas de función permanecen debajo.
- Uso clínico: etiquetas internas reducidas a títulos de una palabra («Clase», «Indicaciones», «Presentaciones», «Advertencia»); retirados los enlaces y referencias bibliográficas del contenido de esta sección. Las fuentes generales al pie de cada ficha se mantienen.
- Validación técnica: sintaxis de `app.js` comprobada y sustituciones estructurales verificadas. Pendiente comprobación visual responsive y prueba humana en navegador.
- Render: Static Site con auto deploy; sin cambios de dependencias, variables de entorno ni comandos build/start.
- Estado: [PENDIENTE: prueba humana de jerarquía visual y etiquetas en móvil/escritorio; revisión clínica independiente y cotejo de fichas vigentes siguen pendientes].


- Instrucción actual: fijar checkpoint, equilibrar el espacio vertical del buscador y presentar el inventario visual de «2. Dosis y administración» antes de rediseñar el módulo.
- Checkpoint creado desde `main` antes del ajuste: `checkpoint/before-search-spacing-dose-outline-2026-12-15`.
- Archivos modificados: `styles.css` y `README.md`.
- Buscador: se establece un margen exterior superior e inferior de 17 px; se elimina el margen superior independiente del encabezado «Resultados». El espacio queda equilibrado y equivale aproximadamente a la mitad de la separación anterior entre buscador y resultados.
- Esquema de «2. Dosis y administración» presentado para revisión, sin cambios en las fichas: identificar escenario/población; vía y presentación; dosis por toma (unidad y base de cálculo); intervalo/frecuencia; máximo por periodo; duración; ajustes por condiciones del paciente; preparación/conversión de volumen; forma y velocidad de administración; restricciones, condiciones y advertencias operativas. La aplicabilidad de cada elemento depende de la pauta y no todos deben forzarse en una tabla única.
- Validación técnica: ajuste CSS localizado; pendiente comprobación visual responsive en navegador.
- Render: Static Site con auto deploy; sin cambios de variables de entorno, dependencias ni comandos build/start.
- Estado: [PENDIENTE: validar visualmente el espaciado del buscador y acordar la jerarquía visual del módulo 2 antes de modificar las fichas].


- Instrucción actual: fijar checkpoint y aplicar la jerarquía aprobada para «2. Dosis y administración»: renombrar columnas, normalizar intervalos, incorporar duración, retirar el bloque de preparación/cálculo y trasladar referencias al módulo 7.
- Checkpoint creado desde `main` antes de los cambios: `checkpoint/before-dose-hierarchy-sources-2026-12-15`.
- Archivos modificados: `farmacos/paracetamol.md`, `farmacos/clopidogrel.md` y `README.md`.
- Posología paracetamol: tablas oral e IV usan «Dosis», «Intervalo (h)», «Máximo (24 h)» y «Duración»; ajustes renales muestran intervalo numérico en horas. Se retiró la nota de cálculo mg→mL del módulo. Las instrucciones IV específicas permanecen junto a su pauta.
- Posología clopidogrel: tabla por escenario distingue dosis de carga y dosis de mantenimiento, intervalo (h) y duración vinculada a la tabla de duración DAPT para evitar duplicaciones.
- Jerarquía: pauta principal por vía/escenario; duración junto a la pauta y detalle DAPT cuando aplica; ajustes del paciente en subsección independiente; instrucciones de administración junto a la vía correspondiente. No se crea un bloque genérico de preparación/cálculo.
- Fuentes: referencias bibliográficas retiradas del pie de ficha y colocadas en un acordeón «7. Fuentes» en ambas fichas.
- Validación técnica: comprobación estática de encabezados, valores de intervalo sin «cada», presencia de duración y existencia de módulo 7; pendiente prueba visual responsive y revisión clínica independiente de las duraciones añadidas/expresadas.
- Render: Static Site con auto deploy; sin cambios de variables de entorno, dependencias ni comandos build/start.
- Estado: [PENDIENTE: validar legibilidad de tablas y acordeón de fuentes en móvil/escritorio; revisión clínica independiente y cotejo de pautas/duraciones con fichas profesionales vigentes].


- Instrucción actual: simplificar tablas posológicas, representar solo duraciones clínicamente relevantes, agrupar datos repetidos, señalar datos no aplicables con «-», conciliar duplicidades y normalizar el módulo 7 de fuentes.
- Archivos modificados: `farmacos/paracetamol.md`, `farmacos/clopidogrel.md` y `README.md`.
- Paracetamol oral: se retiró la columna de duración por no aportar un plazo fijo clínicamente aplicable; el intervalo común (4–6 h) queda fuera de la tabla. Se mantiene el máximo diario por población.
- Paracetamol IV: se retiró duración no específica; dosis y máximos permanecen por peso/riesgo. El intervalo común y la excepción por ClCr se consolidaron en una sola instrucción junto al tiempo de infusión y máximo de administraciones. Se eliminó la repetición de esa excepción en ajustes renales.
- Clopidogrel: tabla de carga conserva «-» cuando no corresponde; mantenimiento común (75 mg VO cada 24 h) se expresa una sola vez fuera de la tabla. DAPT expresa duración en meses: 12* para SCA y 6 para PCI por enfermedad coronaria crónica; la nota aclara individualización y el asterisco. Se usa «-» cuando la duración no es aplicable/no puede fijarse en esa tabla.
- Duplicidades: se consolidó la interacción con warfarina en paracetamol y se retiraron repeticiones de dosis/intervalo y duración de clopidogrel.
- Fuentes: módulo 7 ahora presenta las referencias como lista compacta con hipervínculos, sin separador horizontal ni bloque visual de fuente independiente.
- Validación técnica: cambios estructurales aplicados; pendiente prueba visual de tablas/listas en móvil y escritorio y revisión clínica independiente de las duraciones y pautas.
- Render: Static Site con auto deploy; sin cambios de variables de entorno, dependencias ni comandos build/start.
- Estado: [PENDIENTE: prueba humana de legibilidad responsive y revisión clínica independiente/cotejo de pautas con fichas profesionales vigentes].

- Instrucción actual: fijar checkpoint antes de depurar atribuciones bibliográficas dentro de las fichas, normalizar siglas clínicas/farmacológicas y revisar «2. Dosis y administración», incluidas las celdas de duración y la redundancia de vía.
- Checkpoint creado desde `main` antes de los cambios: `checkpoint/before-dose-abbreviation-source-cleanup-2026-12-15`.
- Archivos modificados: `farmacos/paracetamol.md`, `farmacos/clopidogrel.md` y `README.md`.
- Atribuciones y fuentes: retiradas del texto clínico las menciones a ISP, guías, folletos o fichas específicas cuando solo identificaban el origen de la información; las referencias permanecen en «7. Fuentes». Se eliminó el rótulo interior «Fuentes:» redundante con el encabezado del módulo.
- Siglas: normalizadas en español y desarrolladas en su primera aparición, entre ellas IM, ACV, EAP, SCA, ICP, AAS, ClCr, VFG, INR, AST/ALT, NAC, PTT, AINE, ISRS, IRSN y CPIC. Se conserva CYP2C19 como nomenclatura oficial del gen/isoenzima.
- Paracetamol, módulo 2: renombrado el ajuste renal como «Función renal (vía oral)»; se explicitó ClCr en su primera aparición, se aclaró el intervalo oral común y se retiraron atribuciones a una ficha concreta. Se mantuvieron separadas las pautas oral, intravenosa y rectal.
- Clopidogrel, módulo 2: eliminada la subsección redundante «Vía oral» porque es la única vía disponible; los encabezados ahora distinguen indicación, duración y ajustes. Se reemplazaron guiones por «No indicada», «No administrar carga» o «Individualizar» cuando correspondía; monoterapia expresa «A largo plazo». Se uniformó PCI como intervención coronaria percutánea (ICP).
- Validación estática: comprobados ambos módulos 2, ausencia de guiones en celdas posológicas, eliminación de rótulos duplicados de fuentes y ausencia de atribuciones bibliográficas dentro del texto clínico, salvo el listado del módulo 7. No se realizó validación clínica independiente ni prueba humana en navegador.
- Render: Static Site con auto deploy; no requiere cambios de variables de entorno, dependencias ni comandos build/start.
- Estado: [PENDIENTE: cotejo clínico independiente de dosis, intervalos, máximos, duración y ajustes; prueba humana de legibilidad responsive; verificar fichas profesionales vigentes de los productos concretos].

- Instrucción actual: fijar checkpoint; numerar con romanos la jerarquía superior de «2. Dosis y administración» en clopidogrel; usar «-» para celdas no aplicables; ajustar el uso de asteriscos; y orientar la estructura posológica a futuros cálculos rápidos.
- Checkpoint creado desde `main` antes de los cambios: `checkpoint/before-dose-calculation-hierarchy-2026-12-15`.
- Archivos modificados: `farmacos/clopidogrel.md`, `farmacos/reglas-clinicas.json` y `README.md`.
- Clopidogrel, módulo 2: jerarquía superior numerada I. Dosis según indicación, II. Duración de doble antiagregación y III. Ajustes y situaciones especiales. La tabla de indicaciones presenta carga, mantenimiento e intervalo de mantenimiento en columnas independientes; los valores comunes se repiten por fila para que cada escenario pueda interpretarse y calcularse sin depender de texto externo.
- Celdas no aplicables: se usa «-» exclusivamente cuando no corresponde una dosis de carga. «Individualizar» se reserva para situaciones en que el dato sí aplica, pero depende del riesgo y contexto clínico.
- Duración y asteriscos: la doble antiagregación conserva 12 meses* en SCA y 6 meses en ICP por enfermedad coronaria crónica; la nota marcada con * se refiere solo a la duración de referencia en SCA. Monoterapia se expresa como continuada mientras persista la indicación vascular, sin asterisco.
- Modelo para cálculo rápido: ampliado `farmacos/reglas-clinicas.json` con campos diferenciados para carga, dosis por administración, mantenimiento, intervalo, máximo por periodo, duración y trazabilidad. Se añadieron convenciones para decidir agrupación de filas/tablas, repetir valores comunes cuando haga cada pauta autónoma, omitir títulos de vía no diferenciadores y ubicar observaciones con asterisco solo cuando afecten a una fila aislada.
- Criterio futuro: módulo 2 debe mantener primero las variables que determinan la pauta y después los datos numéricos necesarios para cálculo; no activar cálculos mientras las reglas sigan en borrador y sin validación clínica/regulatoria independiente.
- Validación técnica: JSON parseable y tablas/jerarquía de clopidogrel verificadas estáticamente. No se realizó prueba humana ni revisión clínica independiente de las dosis y duraciones.
- Render: Static Site con auto deploy; no requiere cambios de variables de entorno, dependencias ni comandos build/start.
- Estado: [PENDIENTE: cotejo clínico independiente de dosis, carga, mantenimiento, duración y criterios de individualización; prueba humana responsive; validar cada regla y presentación antes de habilitar cálculos].


- Instrucción actual: retirar datos repetidos de las tablas de clopidogrel y eliminar el uso de asteriscos en tablas.
- Archivos modificados: `farmacos/clopidogrel.md` y `README.md`.
- Clopidogrel, módulo 2: se retiraron de la tabla los valores comunes de mantenimiento (75 mg) e intervalo (24 h), que ahora se indican una sola vez debajo de la tabla. Se eliminaron todos los asteriscos de la tabla de duración y su nota asociada; la duración de referencia para SCA queda expresada directamente como 12 meses, con la individualización explicada en texto.
- Validación estática: comprobado que la tabla ya no repite mantenimiento/intervalo y que no quedan asteriscos en las tablas ni la nota marcada.
- Render: Static Site con auto deploy; sin cambios de variables de entorno, dependencias ni comandos build/start.
- Estado: [PENDIENTE: cotejo clínico independiente de dosis, carga, mantenimiento, duración y criterios de individualización; prueba humana responsive; validar cada regla y presentación antes de habilitar cálculos].


- Checkpoint fijado desde `main` después de retirar los datos repetidos de mantenimiento/intervalo de la tabla de clopidogrel y eliminar el asterisco de duración: `checkpoint/clopidogrel-common-dose-no-asterisk-2026-12-15`.
- El checkpoint conserva el resto de los archivos y el estado pendiente de revisión clínica independiente y prueba humana; no implica validación clínica.


- Instrucción actual: retirar el identificador del pie global y alinear el aviso a la izquierda y el enlace regulatorio a la derecha.
- Archivos modificados: `index.html`, `styles.css` y `README.md`.
- Pie global: eliminado «VA / 01»; el aviso queda como primer elemento alineado a la izquierda y «Fuentes regulatorias» como enlace a la derecha. Se conserva el texto actual del aviso mientras se elige su redacción definitiva.
- Validación estática: comprobado que el pie contiene solo aviso y enlace, y que la distribución usa alineación opuesta; pendiente revisión visual responsive en navegador.
- Render: Static Site con auto deploy; sin cambios de variables de entorno, dependencias ni comandos build/start.
- Estado: [PENDIENTE: elegir redacción final del aviso y comprobar visualmente el pie en móvil/escritorio; prueba humana y revisión clínica independiente del proyecto siguen pendientes].

- Instrucción actual: fijar checkpoint y hacer que el selector «Categoría» conserve el color de la etiqueta elegida después de seleccionar una opción.
- Checkpoint creado desde `main` antes del cambio: `checkpoint/before-category-selector-color-persistence-2026-12-15`.
- Archivos modificados: `app.js`, `styles.css` y `README.md`.
- Selector de categoría: el control cerrado adopta el color de fondo, texto y borde de la categoría seleccionada; al limpiar o volver a «Todas» retira las clases cromáticas anteriores. Se mantienen los colores de las opciones del menú y el estado seleccionado.
- Tema oscuro: se conserva el tratamiento cromático atenuado ya aplicado a las etiquetas de categoría.
- Validación estática: sintaxis JavaScript parseable; sincronización de clases verificada; se añadieron reglas para las 15 categorías y el tema oscuro. Pendiente prueba visual en navegador, móvil/escritorio y ambos temas.
- Render: Static Site con auto deploy; sin cambios de dependencias, variables de entorno ni comandos build/start.
- Estado: [PENDIENTE: prueba humana del selector en móvil/escritorio y temas claro/oscuro; revisión clínica independiente y cotejo de fichas vigentes siguen pendientes].

- Instrucción actual: fijar checkpoint y revisar la integridad clínica/estructural de las fichas existentes, con énfasis en la capacidad del módulo 2 para alimentar cálculo rápido.
- Checkpoint creado desde `main` antes de la revisión: `checkpoint/before-medication-module2-rapid-calculation-review-2026-12-15`.
- Archivos de fichas revisados: `farmacos/paracetamol.md`, `farmacos/clopidogrel.md`, `farmacos/index.json` y `farmacos/reglas-clinicas.json`. No se modificaron pautas ni contenido clínico.
- Paracetamol: módulo 2 ofrece dosis, intervalos y máximos por vía, pero falta una regla explícita y estructurada que acumule todas las vías/productos en 24 h; deben integrarse edad exacta, peso, riesgo hepático, ajuste renal por vía, dosis máxima individual y conversión por concentración/presentación. La vía rectal no tiene pauta universal y debe permanecer fuera del cálculo hasta validar una pauta específica. Revisar la clasificación de «enfermedad hepática o renal grave» en poblaciones especiales: no debe figurar como contraindicación universal si depende de vía/producto.
- Clopidogrel: módulo 2 es legible, pero la carga debe modelarse según escenario y estrategia, no solo como manejo médico versus ICP. La guía ACC/AHA 2025 contempla 300 o 600 mg para SCA sin fibrinólisis; revisar selección, carga, mantenimiento y recuento de comprimidos de 75 mg. Considerar una pauta separada de ACV isquémico menor/AIT y doble antiagregación breve solo si entra en el alcance del vademécum.
- Contenido transversal: cotejar presentaciones y registros ISP vigentes por producto exacto; asociar fuentes, versión/fecha y estado de validación a cada regla; revisar interacciones CYP2C19 y restricciones hepáticas específicas de clopidogrel. La revisión es estructural y no sustituye validación clínica independiente.
- Evaluación del módulo 2: su formato Markdown actual sirve para lectura, pero no es un contrato de datos fiable para cálculo automático porque algunas condiciones están en prosa, la concentración/presentación se mantiene en el módulo 1 y faltan campos explícitos para dosis máxima individual, redondeo, unidades administrables, edad en meses, límites y acumulación entre vías/productos.
- Propuesta: mantener el módulo 2 visualmente compacto y usar `farmacos/reglas-clinicas.json` como fuente estructurada por pauta. Cada regla debe enlazar escenario/edad/peso/vía/formulación/concentración/dosis/intervalo/máximo individual/máximo 24 h/ajustes/condiciones/fuente/versión/estado. La calculadora futura debe mostrar mg, mL o número de comprimidos, fórmula aplicada, límites, dosis acumulada y bloqueos por datos faltantes o reglas no validadas.
- Clopidogrel es el caso más sencillo para cálculo determinista (carga y mantenimiento convertidos a comprimidos); paracetamol exige más salvaguardas por peso, edad, concentración, riesgo hepático y acumulación de todas las vías. Ningún cálculo se habilita en esta revisión.
- Fuentes externas consultadas: DailyMed, etiqueta de acetaminofén IV; DailyMed, etiqueta de clopidogrel actualizada en diciembre de 2026; guía ACC/AHA 2025 de SCA; CPIC 2022 para CYP2C19.
- Render: Static Site con auto deploy; no se modificaron dependencias, variables de entorno ni comandos build/start.
- Estado: [PENDIENTE: revisión clínica independiente y cotejo ISP de cada presentación; definir alcance de pautas de ACV/AIT; normalizar reglas de cálculo y validar casos límite antes de implementar la calculadora].


- Instrucción actual: continuar la normalización de reglas para cálculo rápido sin activar la calculadora.
- Archivos modificados: `farmacos/reglas-clinicas.json` y `README.md`.
- Contrato de datos v1.1: edad pediátrica en meses; peso y función renal requeridos según la regla; presentación exacta identificada por ID; concentración con unidades inequívocas (mg/unidad, mg/mL o mg/5 mL); registro ISP asociado a la entrada del paciente.
- Reglas estructuradas: paracetamol oral adulto y pediátrico, pauta IV incompleta bloqueada hasta normalizar dosis por bandas de peso, y clopidogrel para prevención secundaria, alternativas de carga 300/600 mg en SCA sin fibrinólisis y escenarios con fibrinólisis por edad. Las alternativas de carga no se seleccionan automáticamente.
- Contrato de cálculo: define dosis individual, carga, mantenimiento, intervalo, máximo diario, duración, ajustes, redondeo, acumulación, salida explicativa y bloqueos. Se exige exposición total de paracetamol de todas las presentaciones y vías durante 24 h.
- Seguridad: todas las reglas permanecen en `draft`; paracetamol y clopidogrel conservan automatización desactivada. No se añadió interfaz ni se calcula dosis para pacientes. Los valores estructurados son una transcripción preliminar de las fichas actuales, no una validación clínica.
- Validación técnica: JSON parseado correctamente; comprobados IDs de presentación, reglas por fármaco, estado draft y bloqueos de acumulación/selección clínica. Pendiente validación semántica de cada campo, cotejo ISP por producto y pruebas unitarias de límites/conversiones.
- Render: Static Site con auto deploy; sin cambios de dependencias, variables de entorno ni comandos build/start.
- Estado: [PENDIENTE: revisar semántica de reglas y fuentes por presentación; normalizar todas las pautas IV y ajustes; validar clínicamente y probar límites antes de implementar cualquier cálculo].


- Instrucción actual: continuar normalización posológica IV por producto exacto, sin activar cálculos.
- Archivos modificados: `farmacos/reglas-clinicas.json` y `README.md`. No se modificó la ficha Markdown porque el folleto ISP disponible contiene enmiendas históricas y límites que requieren confirmar vigencia antes de cambiar la pauta visible.
- Paracetamol IV, registro ISP F-19185/11: se separaron las presentaciones de 50 mL (500 mg) y 100 mL (1.000 mg), ambas a 10 mg/mL, con restricciones de peso/edad asociadas. Se retiró la regla IV genérica anterior del modelo estructurado y se incorporaron tres escenarios candidatos basados en la tabla modificada del folleto, todos en estado `draft`.
- Hallazgo regulatorio crítico: el folleto ISP limita el producto a mayores de 2 años; el vial de 50 mL se restringe a niños mayores de 2 años y <33 kg, y el de 100 mL a pacientes >33 kg. La pauta neonatal/infantil ≤10 kg del texto histórico aparece tachada/supersedida en el mismo documento y no debe reutilizarse para este registro. La ficha Markdown actual conserva una tabla IV genérica que aún no ha sido conciliada con el folleto exacto.
- Límites pendientes: el documento presenta un solapamiento a los 50 kg entre las bandas `≥50 kg` y `≤50 kg`, una frontera no resuelta a los 13 años, y texto renal enmendado que no permite fijar con seguridad un ajuste automático. Estas condiciones se incorporaron como bloqueos explícitos.
- Fuentes revisadas: ISP Chile, folleto profesional F-19185/11, secciones 4.1–4.4 y páginas 1–5 (documento con texto tachado y modificaciones); no se considera confirmada su vigencia actual para automatización.
- Validación técnica: JSON parseable; comprobados IDs de viales, asociación de reglas IV al registro F-19185/11, estado `draft` y automatización desactivada. Sin cambios de interfaz ni cálculo clínico.
- Render: Static Site con auto deploy; sin cambios de dependencias, variables de entorno ni comandos build/start.
- Estado: [PENDIENTE: confirmar versión vigente del folleto ISP F-19185/11 y registro comercial; resolver límites 13 años/33 kg/50 kg y ajuste renal; conciliar módulo 2 visible con la ficha exacta y realizar revisión clínica independiente antes de habilitar cálculo].


- Instrucción actual: continuar auditoría de indicaciones registradas y preparar reglas de cálculo sin activar la automatización.
- Archivos modificados: `farmacos/clopidogrel.md`, `farmacos/reglas-clinicas.json` y `README.md`.
- Clopidogrel, indicaciones: se añadió fibrilación auricular con riesgo vascular aumentado cuando el paciente no puede recibir antagonistas de vitamina K (VKA), en combinación con AAS, conforme a la ficha vigente del registro ISP F-25050/24. Se explicitó que el propio registro reconoce mayor beneficio clínico de VKA frente a AAS solo o AAS más clopidogrel; no presentar esta combinación como sustituto equivalente de anticoagulación cuando esta es posible.
- Modelo estructurado: se incorporó `atrial_fibrillation` al vocabulario de indicaciones, se vinculó el registro ISP vigente F-25050/24 a la presentación de 75 mg y se creó una regla de mantenimiento candidata de 75 mg/24 h, con carga no definida y bloqueos para confirmar folleto profesional, elegibilidad para VKA y coadministración de AAS. La regla permanece en `draft`.
- Fuentes: ficha oficial ISP F-25050/24, estado vigente, indicaciones registradas y fecha de renovación; el detalle de posología del folleto profesional exacto aún debe cotejarse antes de validar la regla.
- Validación técnica: JSON parseable; confirmados seis escenarios de clopidogrel, regla FA en borrador, enlace al registro y automatización desactivada. No se realizaron pruebas clínicas.
- Render: Static Site con auto deploy; sin cambios de dependencias, variables de entorno ni comandos build/start.
- Estado: [PENDIENTE: cotejar el folleto profesional vigente de F-25050/24 y validar posologías/estrategias para FA; completar revisión clínica independiente y pruebas unitarias antes de habilitar cálculos].


- Instrucción actual: continuar la auditoría regulatoria de clopidogrel F-25050/24 antes de validar reglas de cálculo.
- Archivos modificados: solo `README.md`; no se modificaron fichas ni reglas clínicas porque no se obtuvo el folleto profesional vigente exacto del producto.
- Hallazgo ISP: la ficha pública vigente F-25050/24 contiene texto internamente inconsistente en fibrilación auricular: primero incluye una frase sobre pacientes que pueden recibir VKA y luego describe el escenario de pacientes que no pueden recibir VKA; además señala mayor beneficio clínico de VKA. La regla estructurada se mantiene limitada a pacientes no elegibles para VKA y en estado `draft`, con coadministración de AAS y revisión especializada como bloqueos.
- Fuentes no equivalentes: el folleto de Clotrombix disponible públicamente corresponde a otro producto/titular; los folletos ISP F-16637/07 y otros registros de clopidogrel son referencias de otros productos o versiones y no validan F-25050/24. No se transfieren posologías ni criterios de un producto a otro sin cotejo.
- Modelo verificado: `farmacos/reglas-clinicas.json` parsea correctamente (v1.1); la regla `clopidogrel_atrial_fibrillation_vka_ineligible` permanece en `draft`, sin dosis de carga ni máximo de 24 h definidos. Automatización global y del medicamento continúan desactivadas.
- Estado: [PENDIENTE: obtener y cotejar el folleto profesional vigente exacto de F-25050/24 y aclarar el texto regulatorio contradictorio; no habilitar cálculo de FA hasta revisión clínica independiente y pruebas unitarias].


- Instrucción actual: continuar preparando las fichas y el modelo para la futura calculadora; incorporar mejoras clínicas detectadas durante la revisión, sin habilitar cálculos.
- Archivos modificados: `farmacos/paracetamol.md`, `farmacos/clopidogrel.md` y `README.md`. `farmacos/reglas-clinicas.json` no se modificó.
- Paracetamol IV F-19185/11: se retiró de la ficha la tabla genérica que incluía la pauta neonatal/≤10 kg tachada o supersedida en el folleto consultado. Se dejó una advertencia de revisión, con restricciones de vial de 50 mL (<33 kg) y 100 mL (>33 kg), y se explicitaron los bloqueos de exactamente 33 kg, la frontera de 13 años, el solapamiento a 50 kg y el ajuste renal enmendado sin pauta cuantitativa completa. Se aclaró que la infusión descrita es de 15 minutos y que debe contabilizarse el paracetamol de todas las vías/productos en 24 h.
- Paracetamol, poblaciones especiales: se sustituyó la contraindicación genérica «enfermedad hepática o renal grave» por insuficiencia hepatocelular grave específica para vía IV (Child-Pugh >9 según el folleto consultado) y una precaución separada para insuficiencia renal grave. No se extrapola la contraindicación IV a otras vías o productos.
- Clopidogrel, SCA: la tabla ya no asigna 300 mg automáticamente a manejo médico ni 600 mg automáticamente a ICP. Se unificó SCA sin fibrinólisis como alternativa de carga de 300 o 600 mg, con selección dependiente de la estrategia clínica, de acuerdo con la tabla 7 de la guía ACC/AHA 2025. Se conserva separada la pauta con fibrinólisis según edad.
- Fuentes consultadas: ISP Chile, folleto profesional F-19185/11 (documento con modificaciones y tachados; vigencia exacta por producto aún por confirmar); DailyMed, acetaminofén IV (referencia externa, no sustituye el folleto ISP); ACC/AHA 2025, guía de SCA, tabla 7.
- Validación técnica: se verificó la presencia de los nuevos bloqueos y textos en ambas fichas y se mantuvo el JSON de reglas sin cambios; no se habilitó la calculadora. No se realizó revisión clínica independiente ni prueba humana.
- Render: Static Site con auto deploy; no requiere cambios de variables de entorno, dependencias ni comandos build/start.
- Estado: [PENDIENTE: confirmar folleto profesional vigente y límites exactos de F-19185/11; revisión clínica independiente de las pautas y de la nueva tabla de clopidogrel; completar pruebas unitarias de límites, acumulación y selección de alternativas antes de desarrollar el cálculo ejecutable].


- Instrucción actual: continuar el desarrollo de la calculadora y restaurar las fichas de paracetamol y clopidogrel al contenido previo solicitado.
- Archivos modificados: `farmacos/paracetamol.md`, `farmacos/clopidogrel.md`, `index.html`, `styles.css`, `calculator-engine.js`, `calculator-ui.js`, `tests/calculator-engine.test.js` y `README.md`.
- Restauración de fichas: paracetamol recuperó su tabla IV anterior, incluida la fila ≤10 kg y sus intervalos/máximos previos. Clopidogrel recuperó la tabla anterior de carga (300 mg en manejo médico y 600 mg en ICP); se eliminó la referencia narrativa al registro/folleto ISP en el texto de indicaciones. Se conserva la ficha de registro en la bibliografía como fuente documental.
- Calculadora: añadido panel integrado en la aplicación, selector de medicamento/escenario/vía/presentación e ingreso de edad en meses completos, peso, ClCr y exposición acumulada de paracetamol en 24 h. Se separó el motor determinista de la interfaz y se añadió conversión matemática dosis/concentración sin redondeo hacia arriba.
- Seguridad: el motor opera en modo fail-closed. No entrega dosis mientras la automatización del medicamento no esté habilitada, la regla no tenga estado `enabled`, falte presentación/vía exacta o no estén definidos los límites requeridos. Paracetamol exige registrar la exposición acumulada de todas las vías/productos en 24 h. No se almacena información del paciente.
- Discrepancias que bloquean habilitación: la tabla IV visible restaurada de paracetamol no coincide con los escenarios IV específicos aún en `draft` del JSON; la tabla de cargas de clopidogrel restaurada no coincide con las alternativas 300/600 mg del modelo estructurado. No se sincronizaron automáticamente porque requieren decisión y validación clínica; ambas permanecen bloqueadas.
- Validación técnica: JSON de reglas parseado; scripts de motor e interfaz revisados sintácticamente; 7 pruebas automatizadas de seguridad/conversión ejecutadas sobre un fixture local que replica el esquema vigente: 7/7 aprobadas. Se verificó estáticamente la carga de scripts y el contenido restaurado. No se ejecutó prueba visual en navegador ni prueba humana; tampoco revisión clínica independiente.
- Render: Static Site con auto deploy; sin cambios de variables de entorno, dependencias ni comandos build/start.
- Estado: [PENDIENTE: resolver discrepancias entre fichas y reglas estructuradas; validar clínicamente las reglas y presentaciones; completar motor de cálculo por escenario, pruebas con el JSON real y pruebas visuales/humanas antes de habilitar resultados de dosis].


- Instrucción actual: fijar checkpoint y conciliar las discrepancias de las fichas de paracetamol y clopidogrel con las mejores fuentes disponibles; sincronizar las reglas de la calculadora sin habilitar dosis.
- Checkpoint creado antes de los cambios: `checkpoint/before-clinical-reconciliation-2026-12-18`, commit base `236bcdb11458a92ea6e0e5f75835371ad0ad9d50`.
- Archivos modificados: `farmacos/paracetamol.md`, `farmacos/clopidogrel.md`, `farmacos/reglas-clinicas.json`, `calculator-engine.js`, `calculator-ui.js`, `tests/calculator-engine.test.js` y `README.md`.
- Paracetamol IV: reemplazada la tabla genérica restaurada por una tabla basada en las secciones modificadas del folleto ISP F-19185/11. Se retiró la fila ≤10 kg tachada; se reflejan las alternativas de dosis e intervalos para niños >2–12 años y adolescentes/adultos >13 años; se indican restricciones de viales de 50/100 mL, máximos diarios y límite de 3 g en adultos con factores de riesgo hepático. Se eliminó como pauta fija el intervalo renal de 6 h porque aparece tachado en el texto modificado; el folleto indica aumentar el intervalo y reducir la dosis diaria sin fijar un nuevo valor numérico.
- Límites no conciliables de paracetamol: permanecen expresamente bloqueados el peso exacto de 33 kg, el solapamiento en 50 kg, la edad exacta de 13 años, el peso ≤10 kg y adolescentes >13 años con peso ≤33 kg por restricciones de presentación. La vigencia exacta/alcance actual del folleto modificado y la interpretación de esos límites requieren confirmación regulatoria y revisión clínica independiente.
- Clopidogrel: tabla de carga unificada en SCA sin fibrinólisis como 300–600 mg, de acuerdo con ACC/AHA 2025 (Tabla 7); se conserva separada la pauta de fibrinólisis según edad. Las dos opciones de 300/600 mg ya están representadas en el JSON y ahora tienen etiquetas explícitas en la calculadora. No se infiere automáticamente la carga según manejo médico o ICP.
- Calculadora: reglas de paracetamol IV actualizadas con restricciones por presentación y límites exclusivos; motor comprueba límites exclusivos de edad/peso, exige el peso cuando `weight.required` lo declara y valida que la presentación pertenezca al escenario y a su banda de peso. La interfaz distingue las opciones de carga de clopidogrel de 300 y 600 mg. Todas las reglas siguen en `draft` y la automatización de ambos medicamentos permanece desactivada; no se generan dosis.
- Validación técnica: JSON descargado desde GitHub parseado; verificadas por aserciones la desactivación de automatización, estado `draft` de todas las reglas, bandas de presentación, alternativas 300/600 mg, conflictos documentados y conexión de etiquetas de escenario. Se añadieron pruebas unitarias para límites 10, 33 y 50 kg y edad de 13 años. **No se ejecutó `node --test` ni `node --check` en este entorno**, porque el contenedor no pudo acceder a GitHub para obtener una copia ejecutable del repositorio y no hay workflow CI configurado. No hubo prueba visual ni humana ni revisión clínica independiente.
- Render: Static Site con auto deploy; último commit de código `536eeb2d59c805adb57d9dd908ea7898d1179b00` verificado como `live` (deploy `dep-dciatpbmnj6c73flcvog`). Sin cambios en variables de entorno, dependencias ni comandos build/start.
- Estado: [PENDIENTE: confirmar folleto ISP vigente y resolver límites de edad/peso; revisión clínica independiente; ejecutar pruebas automatizadas y visuales en un entorno con acceso al repositorio; completar matching clínico por escenario antes de habilitar resultados de dosis].


- Instrucción actual: hacer más conciso el apartado de paracetamol intravenoso, eliminar menciones explícitas a la fuente en sus párrafos y reducir el ancho de la tabla.
- Archivos modificados: `farmacos/paracetamol.md` y `README.md`.
- Cambios: tabla reorganizada en cuatro columnas con unidades en encabezados, intervalos abreviados como `c/6 h` y `c/4 h`, grupos de edad/peso compactados y presentación resumida en mL. Se acortaron las notas de riesgo hepático, límites no resueltos, función renal y administración. No se modificaron dosis ni límites clínicos previamente registrados.
- Validación: comprobación estática de estructura de tabla, ausencia de menciones explícitas a la fuente en el apartado IV, conservación de intervalos, unidades, límites y administración. No se realizó prueba visual en distintos anchos de pantalla.
- Estado: [PENDIENTE: confirmar visualmente que la tabla no desborde en móvil; los límites clínicos no resueltos y la validación clínica independiente siguen pendientes].


- Instrucción actual: simplificar la posología intravenosa de paracetamol y sustituir la tabla por límites jerárquicos en tres viñetas.
- Archivos modificados: `farmacos/paracetamol.md` y `README.md`.
- Cambios: la tabla IV se sustituyó por máximo diario (75 mg/kg/24 h, con topes absolutos de 4.000 mg si >50 kg y 3.000 mg en adultos con factores de riesgo hepático), máximo por dosis (15 mg/kg, tope 1.000 mg) e intervalo mínimo de 4 h. Se aclaró que los tres límites se aplican simultáneamente, se conservaron las advertencias renal y de elegibilidad no resuelta, y se actualizó la nota transversal para no remitir a una fila eliminada.
- Validación: comprobación estática del bloque IV y de la referencia transversal; no se modificaron las reglas de la calculadora. No se ejecutaron pruebas de navegador ni revisión clínica independiente.
- Integración y despliegue: PR [#1](https://github.com/asotomayorb/Vademecum/pull/1) integrado mediante squash en `main`; commit `13792ccecf558a3713d8bb34438c6c6d1c4abcf2`. Render Static Site `vademecum-clinico-avanzado` desplegó ese commit automáticamente y quedó `live` (deploy `dep-dck8f45bedkc73c053fg`). La verificación HTTP directa del contenido servido no estuvo disponible desde este entorno; queda pendiente la comprobación visual/humana.
- Estado: [PENDIENTE: confirmar la aplicabilidad de los límites resumidos frente a la ficha ISP vigente, resolver la elegibilidad exacta a los 13 años y completar revisión clínica independiente y prueba visual].

- Instrucción actual: aplicar el formato tabular acordado para los límites de paracetamol IV.
- Archivos modificados: `farmacos/paracetamol.md` y `README.md`.
- Cambios: máximo diario, máximo por dosis e intervalo mínimo presentados en una tabla de tres columnas; se mantienen las notas sobre aplicación simultánea de límites, elegibilidad, función renal y administración. No se modificó `farmacos/reglas-clinicas.json` ni la calculadora.
- Validación: comprobación estática de la tabla y conservación de los límites y advertencias; no se ejecutaron pruebas clínicas ni visuales.
- Integración y despliegue: cambio guardado directamente en `main`; Render tiene auto deploy activado y queda pendiente verificar el despliegue correspondiente.
- Estado: [PENDIENTE: verificación del despliegue y comprobación visual en móvil; revisión clínica independiente de los límites resumidos].

## Checkpoint — 2026-12-20

- Estado: [COMPLETADO] checkpoint técnico y desplegado del formato tabular de paracetamol IV.
- Commit de referencia: `8454223b57a7e99851601f236bc39c20416078c1`.
- Render: deploy `dep-dck8i56o40vs7388s5d0`, estado `live`.
- Archivos de la intervención: `farmacos/paracetamol.md`, `README.md`.
- Validación: tabla comprobada en el repositorio y despliegue confirmado; pendiente prueba visual y validación por usuario.
- README: leído y actualizado al cierre.

- Instrucción actual: retomar la actividad en `main`, aplicar la tabla unificada de paracetamol y permitir el despliegue automático en Render.
- Archivos modificados: `farmacos/paracetamol.md` y `README.md`.
- Cambios: se integró directamente en `main` una tabla única por parámetro y vía (VO, EV y rectal), sin subsecciones separadas por vía ni duplicidades. Se preservaron los límites IV más recientes de `main`, incluido el máximo de 3.000 mg en adultos con factores de riesgo hepático, las restricciones por peso/edad, el ajuste renal, la infusión en 15 min y la cautela sobre insuficiencia hepática grave. Se añadió la pauta rectal pediátrica de 125 mg sin extrapolar pauta adulta ni máximos absolutos no sustentados.
- Integración: la rama de trabajo y `main` habían divergido (6 commits frente a 3), por lo que el PR #2 no era integrable automáticamente. Se resolvió el solapamiento aplicando el contenido unificado sobre la versión actual de `main`, preservando sus cambios recientes; el PR #2 queda cerrado sin merge.
- Validación estática: tabla única presente; no quedan subtítulos de dosis por vía; se verificaron límites VO/EV/rectal, restricciones IV, ajuste renal, advertencias y cierre de HTML. No se ejecutaron pruebas de navegador ni revisión clínica independiente.
- Integración en `main`: commit de ficha `f6278a4140d2870ce2499e4aab6edd100d57240a`.
- Despliegue: Render Static Site `vademecum-clinico-avanzado` desplegó automáticamente el commit `97e1d74b45b82118e71721fcb1f4ed4f054a6079`; deploy `dep-dcka6tss728c73clmjmg`, estado `live`. Auto deploy continúa activo desde `main`.
- Estado: [COMPLETADO] integración en `main` y despliegue automático verificado. [PENDIENTE: prueba visual/humana y revisión clínica independiente].
- README: leído y actualizado al cierre.

- Instrucción actual: fijar checkpoint previo y reorganizar la jerarquía posológica de paracetamol, separando visualmente la posología base de los ajustes clínicos.
- Checkpoint previo: `checkpoint/before-paracetamol-posology-hierarchy-2026-12-21`, desde el commit `3d15a5821819d3fbcc3ab8a0035606ac381e2a9a`.
- Archivos modificados: `farmacos/paracetamol.md`, `styles.css` y `README.md`.
- Cambios: la tabla se dividió en dos bloques consecutivos. «Posología base» ordena dosis máxima por administración, máximo diario e intervalo mínimo; «Ajustes clínicos» agrupa riesgo hepático, insuficiencia renal y bajo peso/restricciones. Se añadieron símbolos y fondos de celda diferenciados, compatibles con tema claro y oscuro y con ajustes para pantallas estrechas. No se cambiaron los valores posológicos.
- Validación estática: se comprobó el orden de las seis filas, precedencia de la tabla base, unicidad de ambas tablas, cierre de etiquetas HTML, conservación de límites y restricciones y presencia de estilos para ambos temas. No se ejecutaron pruebas de navegador ni validación clínica independiente.
- Integración: cambios aplicados directamente en `main`.
- Render: auto deploy desde `main` verificado; commit de código `5f69b4aa7f574383140dff3347b41b0847ddd710`, deploy `dep-dckhftq35qos73cuvde0`, estado `live`. La actualización de este README también generará un despliegue automático con el mismo contenido de aplicación.
- Estado: [COMPLETADO] checkpoint previo, reorganización, estilos y validación estática. [PENDIENTE: prueba visual/humana en móvil y escritorio; revisión clínica independiente].
- README: leído y actualizado al cierre.


- Instrucción actual: fusionar la posología base y los ajustes clínicos de paracetamol en una sola tabla, conservar la diferenciación cromática de los encabezados laterales y añadir una fila separadora «Ajustes»; usar «—» cuando no haya información suficiente.
- Archivos modificados: `farmacos/paracetamol.md`, `styles.css` y `README.md`.
- Cambios: tabla única con un solo encabezado «Parámetro | Oral (VO) | Intravenosa (EV) | Rectal»; tres filas de posología base, separador «Ajustes» y tres filas de ajustes. Se conservan los colores diferenciados para los encabezados laterales de ambos bloques y el tema oscuro. Las celdas rectales sin pauta respaldada se representan con «—». No se modificaron dosis ni reglas de la calculadora.
- Validación estática: oneUnifiedTable: OK; noLegacyDoseTables: OK; singleHeader: OK; sectionRow: OK; sixClinicalRows: OK; unsupportedRectalCells: OK; thresholdsEscaped: OK; styleRules: OK; preservedEVInstructions: OK. No se ejecutaron pruebas visuales en navegador ni revisión clínica independiente.
- Integración: cambios aplicados en `main`; auto deploy de Render activo. Sin cambios de dependencias, variables de entorno ni comandos de build.
- Estado: [COMPLETADO] unificación de tabla y validaciones estáticas. [PENDIENTE: prueba visual en móvil/escritorio y revisión clínica independiente].
- README: leído y actualizado al cierre.


- Instrucción actual: fijar checkpoint previo y eliminar únicamente el encabezado «Posología y ajustes clínicos · límites por vía» de la tabla unificada de paracetamol.
- Checkpoint creado antes del cambio: `checkpoint/after-unified-paracetamol-table-2026-12-21`, basado en el commit desplegado `3929ea8c09e1b9427b8d6f949baed3852bcec1cb`.
- Archivos modificados: `farmacos/paracetamol.md` y `README.md`.
- Cambios: eliminado el caption redundante; se mantiene la tabla, su encabezado de columnas, la fila «Ajustes», los colores diferenciados y todos los valores.
- Validación estática: captionRemoved: OK; tableStillPresent: OK; singleHeader: OK; adjustmentsDivider: OK; unchangedDoseRows: OK. Sin pruebas visuales de navegador.
- Integración: cambio guardado en `main`; auto deploy de Render activado.
- Estado: [COMPLETADO] checkpoint previo y eliminación del encabezado con validación estática. [PENDIENTE: confirmar deploy Live y prueba visual].
- README: leído y actualizado al cierre.


- Instrucción actual: fijar checkpoint previo; abreviar la nomenclatura de vías y encabezados laterales de la tabla de paracetamol, y evitar el corte de palabras en Android vertical.
- Checkpoint creado antes del cambio: `checkpoint/before-paracetamol-table-mobile-labels-2026-12-21`, basado en el commit desplegado `2645dfc37daf2e0cd5bab0e8c925dca28102e1ea`.
- Archivos modificados: `farmacos/paracetamol.md`, `styles.css` y `README.md`.
- Cambios: presentaciones y columnas renombradas a VO y EV (se conserva «Rectal»); encabezados laterales abreviados a «Dosis max», «Máx. diario», «Intervalo mín.», «Insuf. renal» y «Otros». En la tabla unificada se amplió la primera columna en móvil y se desactivó el quiebre dentro de palabras para que el texto ajuste por espacios.
- Validación estática: nomenclatura de vías, encabezados abreviados, ausencia de encabezados anteriores, reglas CSS ant corte de palabras y conservación de filas/límites clínicos: 6/6 OK. No se ejecutaron pruebas de navegador ni se confirmó visualmente en un dispositivo Android.
- Integración: cambios aplicados directamente en `main`; commits de ficha `dc1ab8c5c23ce00756dd83d7056dfa98830c2b25` y estilos `9552eb0ba67e2e70ff0156913e8de01f474d5ad1`.
- Estado: [COMPLETADO] abreviaciones y ajuste CSS con validación estática. [PENDIENTE: prueba visual en Android vertical y escritorio; revisión clínica independiente].
- README: leído y actualizado al cierre.
## Intervención — 2026-12-21: superficies independientes en fichas de medicamentos

- Instrucción: implementar el esquema aprobado para Android y escritorio, manteniendo el encabezado de medicamento como tarjeta y separando los acápites desplegables.
- Checkpoint previo: `checkpoint/before-drug-accordion-surface-layout-2026-12-21`, basado en el commit `3728bcf699d0917bbc03d0d5b07cdb3d807571fc`.
- Archivos modificados: `styles.css` y `README.md`. No fue necesario modificar `app.js` ni el contenido clínico.
- Cambios: el contenedor exterior dejó de aportar una segunda tarjeta blanca y padding envolvente. El encabezado conserva su tarjeta, tipografía, etiquetas, sangría y línea divisoria; cada acordeón tiene ahora fondo, borde y radio propios, alineados con el encabezado. En móvil se conserva el padding compacto. Las alertas clínicas permanecen visibles como bloque independiente y se mantiene el tema claro/oscuro y la apertura exclusiva de acordeones.
- Validación estática: encabezado con superficie propia; contenedor transparente sin borde/sombra/padding; acordeones con superficie independiente; padding móvil; alerta conservada; estructura DOM y lógica de apertura exclusiva sin cambios: 7/7 comprobaciones aprobadas. No se ejecutó prueba de navegador ni prueba visual real en Android.
- Integración: cambios aplicados directamente en `main`; commit de estilos `b38e6e437ce537875f73499b0979114f76428c4b`.
- Render: auto deploy desde `main`; pendiente confirmar que el deploy de este commit quede `live`.
- Estado: [COMPLETADO] implementación y validación estática. [PENDIENTE: confirmación visual en Android y escritorio por el usuario].
- README: leído y actualizado al cierre.
## Intervención — 2026-12-21: encabezado y acápites unidos

- Instrucción: fijar checkpoint previo y eliminar el espacio entre encabezado y acápites, dejando los acápites como secciones continuas separadas por líneas horizontales.
- Checkpoint creado antes de los cambios: `checkpoint/before-joined-drug-sections-2026-12-21`, basado en `03ca3eae8c7fc7dc0e01afd0df45c36faf6fd1d5` (versión anterior desplegada en Render).
- Archivos modificados: `styles.css` y `README.md`. No se modificaron `app.js` ni los contenidos clínicos.
- Cambios: encabezado y acápites vuelven a compartir una sola superficie blanca. Se elimina el espacio entre ambos; la línea inferior del encabezado separa el título del primer acápite y líneas horizontales separan los acápites sucesivos. Los acordeones dejan de tener tarjetas individuales. Se conserva la sangría común, padding móvil, alertas clínicas, tema claro/oscuro y apertura exclusiva.
- Validación estática: superficie continua, padding móvil, divisor del encabezado, ausencia de separación, divisores horizontales, ausencia de tarjetas individuales, alertas y apertura exclusiva: 8/8 comprobaciones aprobadas. No se ejecutó prueba de navegador ni prueba visual en Android.
- Integración: cambio aplicado en `main`; commit CSS `b283d152922b65f6a226acb474488e2ffd3a0cd3`.
- Render: auto deploy activado por el commit; pendiente confirmar estado `live`.
- Estado: [COMPLETADO] implementación y validación estática. [PENDIENTE: prueba visual del usuario en Android y escritorio].
- README: leído y actualizado al cierre.

## Intervención — 2026-12-21: alineación y continuidad del contenido clínico

- Instrucción: fijar checkpoint y unificar la sangría lateral de acápites con el encabezado; retirar la línea bajo fuentes; eliminar espacios entre elementos de poblaciones especiales conservando separación respecto de la leyenda.
- Checkpoint previo: rama `checkpoint/before-drug-content-spacing-2026-12-21`, basada en `bff3ecb3d5542760586061a294628f03476152cf`.
- Archivos modificados: `styles.css` y `README.md`. Sin cambios en JavaScript ni en las fichas/contenido clínico.
- Cambios: el contenido directo de acápites y las tablas quedan alineados con el borde interno del encabezado; se conserva una sangría breve para listas y la jerarquía de subtítulos. Se elimina el borde superior de fuentes. Las tarjetas de poblaciones especiales quedan contiguas, sin espacio vertical, y la leyenda mantiene separación inferior.
- Validación estática: alineación de texto y tablas, sangría de listas, continuidad de poblaciones, separación de leyenda y eliminación de línea de fuentes: 7/7 comprobaciones aprobadas. No se ejecutó prueba de navegador ni visual en Android.
- Integración: commit de estilos `7ed5921a023e6bb45d96697dc925b50a1e99acf0` en `main`.
- Render: auto deploy desde `main`; pendiente confirmar que el commit final quede `live`.
- Estado: [COMPLETADO] cambios CSS y validación estática. [PENDIENTE: confirmación visual en navegador/Android por el usuario].
- README: leído y actualizado al cierre.

## Intervención — 2026-12-21: abreviación global de vías

- Instrucción: fijar checkpoint y abreviar las vías de administración en todas las etiquetas y menciones visibles, incluidas las que aparecen a la derecha de los nombres de medicamentos; retirar la línea horizontal al final del acápite de fuentes.
- Checkpoint previo: rama `checkpoint/before-global-route-abbreviations-2026-12-21`, basada en `bb32ac7632e1f72452a0f82db42556ad81c7f987`.
- Convención visible aplicada: VO (oral), EV (intravenosa) y Rectal (rectal). Los identificadores internos de rutas `oral`, `intravenous` y `rectal` del motor de cálculo se mantienen intactos para no alterar reglas ni compatibilidad.
- Archivos modificados: `farmacos/index.json`, `farmacos/paracetamol.md`, `farmacos/clopidogrel.md`, `calculator-ui.js`, `farmacos/reglas-clinicas.json` (solo texto de referencia) y `styles.css`; README actualizado al cierre.
- Cambios: etiquetas del catálogo y del lateral de medicamentos, metadatos de fichas, tablas, menciones en texto clínico, fuentes y selector de vías de la calculadora usan abreviaturas. Se elimina el borde inferior del último acordeón, correspondiente a fuentes.
- Validación estática: JSON de catálogo y reglas válidos; sintaxis de `calculator-ui.js` válida; etiquetas de catálogo/fichas/calculadora revisadas; identificadores internos conservados; regla de borde final aplicada. 10/10 comprobaciones aprobadas.
- No se ejecutó prueba visual en navegador/Android ni prueba funcional interactiva de la calculadora.
- Estado: [COMPLETADO] cambios y validación estática. [PENDIENTE: verificación visual de presentación en navegador/Android].
- README: leído y actualizado al cierre.


## Intervención — 2026-12-21: reemplazo de la abreviatura previa por Rectal

- Instrucción: fijar checkpoint previo y sustituir la abreviatura previa por «Rectal» en todas las etiquetas y menciones visibles.
- Checkpoint previo: rama `checkpoint/before-vr-to-rectal-2026-12-21`, basada en el commit `ce3ae5d04ed0b03d676aa153a9f776f865896613`.
- Archivos modificados: `farmacos/index.json`, `farmacos/paracetamol.md`, `calculator-ui.js` y `README.md`.
- Cambios: el catálogo, la ficha de paracetamol (metadatos, presentaciones, tabla y texto) y el selector de vías de la calculadora muestran «Rectal». Los valores internos `rectal` de las reglas se mantienen sin cambios.
- Validación estática: JSON del catálogo válido; ausencia de la abreviatura previa en los archivos revisados; correspondencia entre la etiqueta visible «Rectal» y el valor interno `rectal`. No se ejecutaron pruebas de navegador ni funcionales de la calculadora.
- Estado: [COMPLETADO] sustitución de etiqueta y validación estática. [PENDIENTE: prueba visual en Android/escritorio y prueba funcional interactiva].
- README: leído y actualizado al cierre.

## Intervención — 2026-12-23: distribución equilibrada de tablas

- Instrucción: ajustar la tabla de dosis de paracetamol y aplicar el mismo criterio a todas las tablas, reduciendo su extensión vertical sin cortar palabras ni desbordar celdas o pantalla.
- Archivos modificados: `styles.css` y `README.md`.
- Cambios: se establece distribución automática de columnas según el contenido (`table-layout: auto`) para todas las tablas clínicas; ancho máximo del contenedor, ajuste de texto por espacios y conservación de palabras completas. Se elimina para la tabla unificada de paracetamol la imposición de una primera columna fija y se conserva su jerarquía cromática y tipografía adaptable.
- Validación: reglas CSS revisadas estáticamente y precedencia de estilos comprobada. No se ejecutó prueba de navegador ni verificación visual real en Android/escritorio.
- Estado: [COMPLETADO] implementación CSS. [PENDIENTE: comprobar visualmente todas las tablas en móvil y escritorio; confirmar que no haya desbordes en contenidos extensos].
- README: leído y actualizado al cierre.

## Intervención — 2026-12-23: iconografía SVG de acápites clínicos

- Instrucción: implementar los siete iconos SVG aprobados para los encabezados de cada acápite de las fichas.
- Archivos modificados: `app.js`, `styles.css` y `README.md`.
- Cambios: se incorporaron siete SVG lineales (uso clínico, dosis y administración, poblaciones especiales/contraindicaciones, seguridad/monitorización, interacciones, sobredosis/toxicidad y fuentes). El renderizador identifica el número del encabezado y añade el icono correspondiente de forma común a todas las fichas, sin alterar el texto Markdown ni los datos clínicos. Se aplicó la paleta de acento del proyecto, fondo tenue, trazos redondeados y tamaños adaptables a pantallas estrechas.
- Validación estática: 7 SVG presentes; asociación de encabezados numerados 1–7; SVG decorativos ocultos a lectores de pantalla; texto original del encabezado conservado; reglas de color y adaptación móvil presentes. No se ejecutó navegador ni prueba visual en Android/escritorio.
- Despliegue: no se inició un despliegue manual. La rama `main` tiene auto deploy configurado, por lo que los commits pueden activar el despliegue automático de Render; queda pendiente verificar el commit desplegado y su estado.
- Estado: [COMPLETADO] implementación y validación estática. [PENDIENTE: verificación visual en navegador/Android y confirmación del despliegue automático].
- README: leído y actualizado al cierre.


## Intervención — 2026-12-23: iconografía duotono multicolor

- Instrucción: aplicar el formato B aprobado para los siete acápites clínicos.
- Archivos modificados: `app.js`, `styles.css` y `README.md`.
- Cambios: se reemplazaron los símbolos por iconos alternativos duotono lineales: ficha clínica con cruz, cápsula y reloj, grupos de población, escudo con trazado fisiológico, cápsulas relacionadas, matraz con alerta y libro con lupa. Cada acápite usa dos tonos cromáticos propios y un fondo suave; se mantienen dimensiones compactas, trazos uniformes y contraste adaptado a tema claro/oscuro. No se modificó contenido clínico ni lógica funcional.
- Validación estática: siete SVG definidos; asignación por número de acápite; acentos secundarios con relleno duotono; siete paletas claras y siete variantes oscuras; texto de encabezados conservado. No se ejecutó navegador ni prueba visual real en Android/escritorio.
- Integración: cambios aplicados directamente en `main`.
- Estado: [COMPLETADO] actualización de iconos y estilos con validación estática. [PENDIENTE: prueba visual en móvil y escritorio; confirmar despliegue automático y validación por usuario].
- README: leído y actualizado al cierre.
