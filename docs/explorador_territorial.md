# geoSMart — Modelo de exploración territorial

**Fecha:** 2026-12-22  
**Estado:** versión 0.4.0 integrada a producción; despliegue de GitHub Actions exitoso.  
**Base del desarrollo:** rama develop, commit `ce4d887f1f68ae6b228f7d968eddbb4d8bec2858`.  
**Integración:** rama main, commit `7fb8df59a0c3812b06aee0c171aebbaed30bddb2`; [ejecución de publicación #4](https://github.com/XtnPaez/geoSM/actions/runs/51109246538).

## Alcance y arquitectura

La capa es la unidad de publicación; el objeto es la unidad de consulta; la relación es una unidad de conocimiento. La IDE sostiene al explorador territorial, sin convertirlo en una colección de dashboards ni duplicar capas.

| Concepto | Representación | Función |
|---|---|---|
| Capa | `site/assets/layers.json` | Catálogo compartido, archivo, simbología, atributos y metadatos |
| Objeto | Feature GeoJSON con ID en su capa | Consulta individual y navegación |
| Vista | `site/assets/views.json` | Tema, título, descripción y capas activas. Estilos y filtros avanzados pueden incorporarse en una extensión futura |
| Relación | `site/geografias/relaciones.json` | Vínculos con origen, destino, tipo y método |
| Ficha | Panel generado por `site/assets/map.js` | Información, territorio, relaciones y fuente |
| Registros | Tabla sobre objetos de una capa cargada | Filtrado textual, todos o selección y vinculados, navegación y acceso a descargas existentes |

```text
Archivos canónicos en datos/publicados/geografias
       │
       ├── herramientas QGIS/PostGIS (procesamiento local)
       │
       └── tools/publicar_datos.py
               ├── site/geografias/*.geojson y *.gpkg
               └── site/geografias/relaciones.json
                         │
 layers.json ──┬─────────┴────────┬── views.json
               ├── geoSM Datos    └── geoSMart (Leaflet)
               │                     mapa + ficha + registros
               └── descargas existentes y trazabilidad
```

## Contratos y extensibilidad

| Campo de capa | Uso |
|---|---|
| id | Identificador del conjunto (único, sin dos puntos) |
| idField | Campo local único dentro de la capa |
| nameField | Campo de presentación |
| objectType | Tipo semántico mostrado en las fichas |
| theme | Eje según el catálogo de temáticas |
| fields | Lista autorizada de atributos presentables |
| dateReference | Fecha de referencia o null si no está documentada |
| source, license, method, resources | Procedencia, permisos, metodología, descargas |

Clave de navegación: `<id-capa>:<id-local>`. Los IDs internos de las capas actuales se conservan; su persistencia entre actualizaciones debe controlarse en el procesamiento. No se usa cod_localidad como ID exclusivo pues hay dos valores nulos. Los atributos no incluidos en fields no se muestran en la tabla ni ficha. Los datos descargables originales no se transforman.

Las vistas declaran `id`, `theme`, `title`, `description` y `layers`. Cargan solo las capas requeridas; las capas cargadas quedan en memoria durante la sesión. El buscador consulta objetos ya cargados. La lista de temáticas distingue las que todavía no poseen vistas publicadas.

## Primera relación: código de partido

Tipo `partido_codigo`: coincidencia exacta del atributo cod_partido entre una localidad y un partido. Se genera en cada ejecución de `tools/publicar_datos.py`, sin dependencia de Python externa.

| Elemento | Criterio |
|---|---|
| Origen | Localidad (clave de capa más ID interno) |
| Destino | Partido (clave de capa más ID interno) |
| Criterio | Coincidencia exacta de cod_partido |
| Dirección | Localidad hacia partido; navegación inversa disponible |
| Naturaleza | Relación atributiva derivada, no contención espacial |
| Control | Rechazar IDs duplicados/ausentes y códigos de partido ambiguos; registrar localidades sin correspondencia |
| Resultado sobre los insumos publicados | 29 vínculos y 0 localidades sin correspondencia |
| Limitación | No valida límites, contención geométrica, coberturas ni exhaustividad del universo de localidades |

Las relaciones futuras deben especificar tipo, dirección, método, versión o fecha de referencia y limitaciones. Para relaciones espaciales, producirlas fuera del navegador con PostGIS y CRS apropiado. No usar distancias euclidianas como accesibilidad real sin declarar metodología. Las claves deben permanecer verificables y los resultados reproducibles.

**Perfil actual:** se muestra el total de localidades vinculadas por código y el partido de referencia. No existen indicadores demográficos o de equipamientos vinculados; no se muestran valores ficticios ni ceros inferidos.

## Comportamiento

- Territorio (entrada inicial): partido seleccionado y capas iniciales visibles; buscador por nombre, códigos o atributos autorizados.
- Temáticas: tres vistas de referencia (partido y localidades, solo localidades, solo partido). Las demás temáticas no tienen vistas publicadas.
- Relaciones: selección del objeto de origen, contornos discontinuos para vinculados, ficha con enlaces navegables y criterio. La selección no bloquea los clics sobre capas.
- Controles: visibilidad, orden, opacidad, leyenda, encuadre, selección y paneles. Móvil: mapa primero y paneles en flujo vertical.
- Información de origen: ficha y enlaces al catálogo. La tabla permite acceder a formatos ya publicados. No se incorpora exportación CSV hasta verificar condiciones de redistribución.
- Los archivos originales permanecen intactos. Si falla el archivo de relaciones o el mapa base, la consulta de las capas disponibles puede continuar.

## Pruebas y aceptación

Pre-requisitos: ejecutar `python tools/publicar_datos.py` desde el repositorio y `python -m http.server 8000 --directory site`. Abrir `http://localhost:8000/mapa/`.

| Prueba | Resultado esperado |
|---|---|
| Carga y encuadre | Partido y localidades; 30 objetos disponibles |
| Búsqueda | «jose leon suarez» encuentra Villa José León Suárez; Cód. BAHRA visible |
| Código ausente | Villa Independencia y Villa Ballester Noroeste muestran «Sin dato» |
| Vínculos | Partido vincula 29 localidades; una localidad permite volver al partido |
| Modos | Conservan el mismo mapa e inventario, sin mostrar temáticas inexistentes como habilitadas |
| Vistas | Selección de capas conforme a la vista, sin duplicar recursos |
| Controles | Opacidad, orden, visibilidad, selección, encuadre y cierre de paneles |
| Tabla | Filtro por nombre y selección + vinculados; clic navega a la ficha |
| Móvil | Sin recorte horizontal; controles de panel y mapa disponibles |
| Error de red | Aviso visible; consulta de capas locales aunque no cargue el mapa base o los vínculos |
| Investigación y permisos | Registrar fuente exacta, fecha, licencia y atribución antes de nuevos datos o exportaciones |

**Ejecutado en el entorno de preparación:** síntaxis JS, compilación Python, generación y validación de vínculos sobre GeoJSON reales, comprobación estática de contratos y recursos (HTTP 200 para los diez recursos comprobados), y simulación de inicialización, búsqueda, selección, navegación de relaciones y vistas con dobles de DOM y Leaflet. El Chromium local no pudo iniciar porque falta el binario ejecutable; quedan pendientes la prueba visual y las interacciones en navegador real, incluyendo OSM y el comportamiento responsive. Posteriormente el responsable manifestó conformidad con la prueba local y autorizó la integración a main. La ejecución de GitHub Actions #4 terminó correctamente; queda pendiente registrar la comprobación visual online y de los distintos tamaños de pantalla. El despliegue exitoso no equivale a una auditoría exhaustiva de comportamiento visual.

### Controles reproducibles

```bash
python tools/publicar_datos.py
python lab/pruebas/verificar_explorador.py
node --check site/assets/map.js
```

Para la prueba opcional de navegador, con Node.js, Playwright y Chromium instalados en el entorno de pruebas, mantener el servidor local de Python en el puerto 8000 y ejecutar `node lab/pruebas/explorador.cjs`. Se puede definir GEOSM_URL para otra URL local, CHROMIUM_PATH para un ejecutable alternativo y GEOSM_SCREENSHOTS para guardar capturas. La prueba bloquea deliberadamente las teselas OSM y simula una falla del JSON de relaciones; comprobar también OSM conectado manualmente. No se requieren estas dependencias para usar geoSMart.

## Decisión de tecnología

Leaflet se conserva para la implementación inicial por su integración actual y volumen de datos. MapLibre y PMTiles siguen siendo candidatos sujetos a pruebas de rendimiento, alojamiento, transferencias y solicitudes HTTP Range. No se agrega backend, servicio de pago ni proveedor externo nuevo.
