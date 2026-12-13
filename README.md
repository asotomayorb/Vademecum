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
10. **Poblaciones especiales:** un círculo de color por condición (verde seguro, amarillo precaución, rojo contraindicado, gris sin evidencia), con leyenda compacta al final. Omitir condiciones seguras si no modifican la conducta.
11. **Monitorización:** solo reacciones adversas y controles con relevancia clínica; evitar controles rutinarios innecesarios.
12. **Interacciones:** solo medicamentos; los factores no farmacológicos se documentan en el apartado clínico correspondiente.
13. **Fuentes y pie global:** referencias, advertencia de uso profesional, versión y enlace regulatorio.

## Convenciones visuales y clínicas actuales

- Las etiquetas de categorías sistémicas usan una paleta diferenciada por categoría, consistente en tarjetas y cabecera de ficha.
- El bloque «Alerta» solo se crea cuando la ficha contiene una alerta no vacía; paracetamol no lo muestra.
- Generalidades integra clase, eliminación, advertencias y comorbilidades en párrafos breves, sin subtítulo redundante.
- Posología prioriza dosis, intervalo y máximo; se eliminaron ejemplos de cálculo pediátrico de las fichas iniciales.
- En poblaciones especiales, las condiciones sin detalle clínico se muestran solo con círculo y población; las precauciones conservan una frase de conducta.
- Monitorización incluye únicamente situaciones que requieren control o actuación clínica; no se listan controles rutinarios innecesarios.
- Interacciones se limita a medicamentos.

## Criterios de datos farmacocinéticos

- Paracetamol: metabolismo hepático predominante; más del 90% de la dosis se excreta en orina dentro de 24 horas, principalmente como metabolitos; menos del 5% como fármaco sin modificar. No se atribuye un porcentaje a deposiciones. Referencias de ficha FDA: [acetaminophen](https://www.accessdata.fda.gov/drugsatfda_docs/label/2021/204957s000lbl.pdf) y [DailyMed](https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=88c29438-3648-4b09-bd43-70ad7a35bcb5).
- Clopidogrel: metabolismo hepático extenso; tras dosis radiomarcada, aproximadamente 50% de la radioactividad se recuperó en orina y 46% en heces durante cinco días. Estos porcentajes corresponden a radioactividad total/metabolitos, no a fármaco activo. [FDA Plavix label](https://www.accessdata.fda.gov/drugsatfda_docs/label/2022/020839s078lbl.pdf).

## Checkpoints fijados

- `checkpoint/initial-ui-2026-12-13`: estado anterior al primer rediseño de secciones.
- `checkpoint/ui-before-clinical-refinement-2026-12-13`: estado de `main` antes de la segunda refinación clínica y visual.
- `checkpoint/pre-category-colors-clinical-concision-2026-12-13`: estado de `main` antes de la paleta cromática por categoría y la simplificación clínica de esta iteración.
- Las tres ramas conservan sus respectivos estados de respaldo; `main` contiene los cambios posteriores.

## Bitácora

- Instrucción: iniciar el Vademécum Clínico Avanzado en un repositorio independiente, con arquitectura estática y fichas de paracetamol y clopidogrel.
- Archivos creados: `index.html`, `styles.css`, `app.js`, `farmacos/index.json`, `farmacos/paracetamol.md`, `farmacos/clopidogrel.md`.
- Validación técnica de la iteración actual: sintaxis JavaScript correcta; paleta de 14 categorías presente; alerta no se crea si el arreglo está vacío; cinco módulos por ficha; ejemplo pediátrico retirado; Generalidades sin subtítulo redundante; monitorización sin controles rutinarios innecesarios en paracetamol.
- Archivos modificados: `app.js`, `styles.css`, `farmacos/paracetamol.md`, `farmacos/clopidogrel.md`, `README.md`.
- Criterios aplicados: colores por categoría; alertas condicionales; texto clínico conciso; posología simplificada; poblaciones sin detalle con círculo solamente; monitorización centrada en situaciones accionables; interacciones farmacológicas.
- Pendiente: prueba humana visual/funcional y revisión clínica independiente de dosis, máximos, semáforos, alertas y monografías frente a fichas ISP vigentes.
- Estado: [PENDIENTE: falta prueba humana y validación clínica independiente antes de uso asistencial].
