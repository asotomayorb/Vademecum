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
3. **Búsqueda y filtros:** buscador, categoría sistémica y función farmacológica; sin filtro farmacogenético.
4. **Encabezado de biblioteca:** título “Fármacos” y contador de resultados.
5. **Listado:** nombre del medicamento y vía de administración alineada a la derecha; sin distintivo de alerta en las tarjetas.
6. **Cabecera de ficha:** nombre y vía a la derecha; sin rótulo “Ficha farmacológica”.
7. **Alertas contextuales:** bloque “Alerta” solo cuando la ficha declara una advertencia clínicamente relevante. Puede incluir alertas farmacogenéticas u otras advertencias prácticas; no se muestra para paracetamol.
8. **Contenido clínico:** cinco módulos desplegables. La descripción/clase, órganos de eliminación, comorbilidades e interrogatorio se integran en “1. Generalidades”.
9. **Módulos clínicos:** “1. Generalidades”, “2. Posología”, “3. Poblaciones especiales”, “4. Monitorización” y “5. Interacciones”. En poblaciones especiales cada condición lleva semáforo: verde (seguro), amarillo (autorizado con reparos), rojo (contraindicado), gris (sin evidencia suficiente). Monitorización se limita a reacciones adversas y controles clínicamente relevantes.
10. **Fuentes y pie global:** referencias, advertencia de uso profesional, versión y enlace regulatorio.

## Checkpoint fijado

- Rama de respaldo: `checkpoint/initial-ui-2026-12-13`.
- Punto guardado: estado de la interfaz anterior a la edición solicitada el 13-12-2026.
- La rama `main` contiene los cambios posteriores; el checkpoint conserva el estado anterior para recuperación.

## Bitácora

- Instrucción: iniciar el Vademécum Clínico Avanzado en un repositorio independiente, con arquitectura estática y fichas de paracetamol y clopidogrel.
- Archivos creados: `index.html`, `styles.css`, `app.js`, `farmacos/index.json`, `farmacos/paracetamol.md`, `farmacos/clopidogrel.md`.
- Validación técnica de esta iteración: sintaxis JavaScript correcta, JSON parseable, cinco módulos desplegables por ficha, filtro PGx y rótulo de cabecera retirados, alertas genéricas renderizadas desde metadatos; despliegue Render alcanzó estado LIVE.
- Archivos modificados en esta iteración: `index.html`, `app.js`, `styles.css`, `farmacos/index.json`, `farmacos/paracetamol.md`, `farmacos/clopidogrel.md`.
- Pendiente: prueba humana de búsqueda/filtros/lectura móvil y revisión clínica de dosis, semáforos y alertas contra fichas ISP actuales.
- Estado: [PENDIENTE: falta prueba humana y validación clínica independiente antes de uso asistencial].
