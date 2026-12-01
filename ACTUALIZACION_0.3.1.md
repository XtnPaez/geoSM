# Actualización visual geoSM — 0.3.1 (desarrollo)

Base: c8bb82b. Descomprimir sobre la raíz del repositorio en develop. No reemplaza datos, map.js, catalog.js, catalog.css ni el workflow.

1. `git switch develop` (si no existe: `git switch -c develop`).
2. Descomprimir el ZIP sobre la raíz y aceptar reemplazos.
3. `python tools/preparar_tipografia.py` (requiere Internet una sola vez; descarga fuente y licencia originales, sin dependencias Python externas).
4. `python tools/publicar_datos.py`
5. `python -m http.server 8000 --directory site`
6. Abrir http://localhost:8000/ y probar navegación, menú móvil, footer, catálogo y mapa. Verificar Montserrat en herramientas de desarrollo.

La tipografía usa fallback de sistema si todavía no se instaló. No publicar hasta comprobarla y agregar los recursos locales a Git. No ejecutar push a main durante estas pruebas.

Novedades: editar `site/assets/news.json`, conservar hasta tres entradas. Se incluyó la primera publicación del 1/12/2026, confirmada en la conversación. Sin historial público.

Pendiente: validación visual en navegador y teléfono, cierre de dominio y actualización de versión formal. El número 0.3.1 identifica esta propuesta local, no una release publicada. El lema se retira de portada, no del texto institucional de Proyecto. Se conserva la lógica del visualizador; un rediseño de sus controles móviles queda fuera de este parche.
