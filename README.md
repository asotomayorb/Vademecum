# Vademécum Clínico Avanzado

Biblioteca web estática de consulta farmacológica con buscador, filtros por categoría y función, alerta farmacogenética y fichas Markdown.

## Estado del proyecto

[PENDIENTE: estructura inicial publicada y validaciones estáticas superadas; falta prueba funcional en navegador, revisión clínica independiente y ampliación del catálogo.]

## Arquitectura

- `index.html`: estructura y accesibilidad básica de la interfaz.
- `styles.css`: diseño responsive y temas claro/oscuro.
- `app.js`: carga del índice JSON, búsqueda, filtros y renderizado Markdown mediante marked.js CDN.
- `farmacos/index.json`: índice y metadatos del catálogo.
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

## Clasificación de la interfaz actual (base para próximas ediciones)

La pantalla móvil observada se divide en estas áreas, en orden vertical:

1. **Barra superior / identidad:** isotipo, nombre Vademécum, descriptor “Clínico avanzado”, referencia Chile–LATAM y control de tema.
2. **Hero / presentación:** etiqueta “Consulta farmacológica”, titular, bajada descriptiva y contador de fármacos.
3. **Panel de búsqueda y filtros:** campo de búsqueda, filtro por categoría sistémica, filtro por función farmacológica y toggle de alerta farmacogenética.
4. **Encabezado de biblioteca:** título “Fármacos” y contador de resultados.
5. **Listado de resultados:** tarjetas seleccionables con nombre, vías, etiquetas de categoría y distintivo de alerta PGx.
6. **Cabecera de ficha:** etiqueta “Ficha farmacológica”, nombre del fármaco y chips de categorías, funciones y vías.
7. **Alerta contextual de ficha:** aviso PGx cuando corresponde (actualmente se muestra en la tarjeta y en el detalle de clopidogrel).
8. **Contenido introductorio de ficha:** título Markdown, descripción/clase y advertencias generales.
9. **Interrogatorio obligatorio:** bloque destacado con preguntas clínicas previas.
10. **Módulos clínicos desplegables:** cinco acordeones: (a) posología y cálculo, (b) poblaciones especiales/estado reproductivo, (c) eliminación y comorbilidades, (d) biomarcadores/monitorización, (e) interacciones/aspectos operativos.
11. **Fuentes y advertencia de uso:** referencias y nota de verificación clínica/regulatoria al pie de cada ficha.
12. **Pie global:** código/versión visual, leyenda de apoyo profesional y enlace a fuentes regulatorias.

**Orden recomendado para futuras iteraciones:** trabajar por sección y conservar identificadores/funcionalidad de las demás; separar ajustes de estructura, estilo visual y comportamiento. En móvil, el listado aparece antes del detalle de ficha; en escritorio, ambos se presentan en columnas.

## Bitácora

- Instrucción: iniciar el Vademécum Clínico Avanzado en un repositorio independiente, con arquitectura estática y fichas de paracetamol y clopidogrel.
- Archivos creados: `index.html`, `styles.css`, `app.js`, `farmacos/index.json`, `farmacos/paracetamol.md`, `farmacos/clopidogrel.md`.
- Validación técnica: sintaxis JavaScript comprobada, JSON parseable, cinco bloques desplegables en cada ficha y flags farmacogenéticos verificados; despliegue Render alcanzó estado LIVE.
- Pendiente: prueba humana de búsqueda/filtros/lectura móvil, validación clínica de dosis e interacciones contra fichas ISP actuales y expansión del vademécum.
- Estado: [PENDIENTE: requiere prueba funcional en navegador y revisión clínica antes de uso asistencial].
