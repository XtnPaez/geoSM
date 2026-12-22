# Informe 001 — Mujeres en el mapa

Estado editorial: revisión, no autorizado para publicación formal. Versión de trabajo 0.2.

**Nota de estado (22/12/2026):** el código y los recursos del informe están presentes en `main` y en el artefacto de GitHub Pages de la versión 0.4.0. Esto no acredita validación documental, permisos de redistribución ni autorización editorial. El catálogo y la página conservan su rótulo de revisión. No difundir como informe final hasta resolver estos pendientes.

Callejero exclusivo del informe, no incorporado al catálogo ni al visor. El límite se reutiliza desde site/geografias/partido.geojson, generado por tools/publicar_datos.py. No se requieren dependencias nuevas.

## Validación

880 entidades, códigos únicos como texto, geometrías válidas y no vacías según Shapely; 12 códigos seleccionados y 10 referentes candidatos. Fuente: consulta local del usuario. No equivale a censo de calles físicas ni dedicatorias confirmadas.

## Pruebas locales

Ejecutar python tools/publicar_datos.py y python -m http.server 8000 --directory site. Abrir /informes/ y /informes/001/. Verificar mapas, fichas, modales, teclado, móvil y enlaces. No publicar todavía.

## Pendientes

Fecha, URL y licencia de callejero; fuentes biográficas de cuatro notas provisionales; cinco identidades sin resolver; ordenanzas de nominación; retratos con licencia; fechas de publicación y actualización; pruebas de navegador. El catálogo contiene una única entrada local; no hay informes ficticios. La portada utiliza los ejes reales. JSON de referentes y vinculaciones independientes. No se han modificado componentes compartidos.

## Convenciones editoriales acordadas (2026-12-02)

- Acento institucional de Informes #B52D70; las paletas estadísticas podrán responder a la variable.
- Mapas interactivos con base OSM en escala de grises, atribución, leyenda, escala y control interno de extensión.
- Indicadores: vías analizadas, vías candidatas y referentes candidatos.
- Botones por vía con denominación original y longitud en formato es-AR.
- Metodología en dos columnas adaptables; declaración de asistencia de ChatGPT y validación documental pendiente.
- Pruebas visuales, de teclado y de disponibilidad de teselas pendientes.
