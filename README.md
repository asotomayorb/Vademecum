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

## Estructura vigente de la interfaz

1. **Barra superior:** identidad Vademécum, referencia Chile–LATAM y control de tema.
2. **Título principal:** solo “Medicamentos”.
3. **Búsqueda y filtros:** buscador, selectores rotulados “Categoría” y “Función”, ambos con opción inicial “Todas”; sin filtro farmacogenético.
4. **Encabezado de resultados:** título “Fármacos” y contador; sin rótulo “Biblioteca”.
5. **Listado:** nombre del medicamento y vía alineada a la derecha; sin alerta en las tarjetas.
6. **Cabecera de ficha:** nombre y vía a la derecha; sin rótulo “Ficha farmacológica”.
7. **Alerta contextual:** mensaje breve, solo cuando aplica. El detalle y la conducta se desarrollan en Generalidades.
8. **Módulos clínicos:** cinco acordeones: “1. Generalidades”, “2. Posología”, “3. Poblaciones especiales”, “4. Monitorización” y “5. Interacciones”.
9. **Generalidades:** clase, advertencias, eliminación/comorbilidades y los antecedentes clínicos que condicionan la conducta; sin interrogatorio separado.
10. **Poblaciones especiales:** un círculo de color por condición (verde seguro, amarillo precaución, rojo contraindicado, gris sin evidencia), seguido directamente del texto, sin viñetas. Leyenda compacta al final.
11. **Monitorización:** solo reacciones adversas y controles con relevancia clínica; evitar controles rutinarios innecesarios.
12. **Interacciones:** solo medicamentos; los factores no farmacológicos se documentan en el apartado clínico correspondiente.
13. **Fuentes y pie global:** referencias, advertencia de uso profesional, versión y enlace regulatorio.

## Convenciones visuales y clínicas actuales

- Las etiquetas de categorías sistémicas usan una paleta diferenciada por categoría, consistente en tarjetas y cabecera de ficha.
- El bloque «Alerta» solo se crea cuando la ficha contiene una alerta no vacía. El parser YAML convierte `[]` en un arreglo vacío real, por lo que paracetamol no muestra el bloque.
- Generalidades integra clase, eliminación, advertencias y comorbilidades en párrafos breves, sin subtítulo redundante.
- Posología presenta dosis, intervalo, máximo y condiciones concretas para cada alternativa de pauta; no repite explicaciones propias de poblaciones especiales.
- En poblaciones especiales, cada condición se presenta con su círculo de estado y texto, sin viñeta. El orden sigue la leyenda: verde, amarillo, rojo y gris; los nombres van en negrita.
- Los acordeones de cada ficha son excluyentes: abrir uno cierra el anterior. Los párrafos dentro de los módulos tienen padding horizontal de 10 px respecto de los bordes de su contenedor.
- Monitorización incluye únicamente situaciones que requieren control o actuación clínica; no se listan controles rutinarios innecesarios.
- Interacciones se limita a medicamentos.
- Las fuentes al pie de cada ficha muestran referencias bibliográficas sin el texto genérico adicional de verificación y validación.

## Criterios de datos farmacocinéticos

- Paracetamol: metabolismo hepático predominante; más del 90% de la dosis se excreta en orina dentro de 24 horas, principalmente como metabolitos; menos del 5% como fármaco sin modificar. No se atribuye un porcentaje a deposiciones. Referencias de ficha FDA: [acetaminophen](https://www.accessdata.fda.gov/drugsatfda_docs/label/2021/204957s000lbl.pdf) y [DailyMed](https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=88c29438-3648-4b09-bd43-70ad7a35bcb5).
- Clopidogrel: metabolismo hepático extenso; tras dosis radiomarcada, aproximadamente 50% de la radioactividad se recuperó en orina y 46% en heces durante cinco días. Estos porcentajes corresponden a radioactividad total/metabolitos, no a fármaco activo. [FDA Plavix label](https://www.accessdata.fda.gov/drugsatfda_docs/label/2022/020839s078lbl.pdf).

## Checkpoints fijados

- `checkpoint/initial-ui-2026-12-13`: estado anterior al primer rediseño de secciones.
- `checkpoint/ui-before-clinical-refinement-2026-12-13`: estado de `main` antes de la segunda refinación clínica y visual.
- `checkpoint/pre-category-colors-clinical-concision-2026-12-13`: estado anterior a la paleta cromática por categoría y simplificación clínica.
- `checkpoint/before-alert-accordion-layout-2026-12-13`: estado anterior a la corrección de alertas vacías y acordeones.
- `checkpoint/before-paracetamol-populations-padding-2026-12-13`: estado de `main` antes del ajuste de padding y recuperación de poblaciones seguras en paracetamol.
- `checkpoint/before-dosing-adjustments-taxonomy-2026-12-13`: estado anterior a los ajustes posológicos y revisión taxonómica.
- `checkpoint/before-text-concision-2026-12-13`: estado de `main` antes de simplificar las fichas clínicas.
- `checkpoint/before-posology-populations-format-2026-12-13`: estado de `main` antes de aclarar alternativas posológicas y retirar viñetas en poblaciones especiales.
- Las ramas conservan sus respectivos estados de respaldo; `main` contiene los cambios posteriores.

## Revisión de categorías y funciones (13-12-2026)

Inventario del catálogo actual (2 fichas):

- **Categorías registradas:** `#SistemaNervioso` (paracetamol), `#Cardiovascular` (clopidogrel), `#Hematología` (clopidogrel).
- **Funciones registradas:** `#Analgésico` y `#Antipirético` (paracetamol); `#AntiagregantePlaquetario` (clopidogrel).

Criterio propuesto: mantener **categoría** como área clínica/sistema terapéutico y **función** como efecto farmacológico/uso. `#SistemaNervioso` para paracetamol es defendible por su acción predominantemente central, pero resulta poco intuitivo para búsqueda clínica; se recomienda reemplazarla por una categoría transversal como `#DolorFiebre` o `#DolorCuidadosPaliativos` (elegir una sola denominación y aplicarla consistentemente). Las funciones actuales son claras y no requieren cambio. Cardiovascular y Hematología para clopidogrel son pertinentes; se puede conservar ambas porque su uso antitrombótico conecta ambas áreas. No se crean ni renombrar etiquetas en esta iteración para evitar cambiar filtros sin aprobación.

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
