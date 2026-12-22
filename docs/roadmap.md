# Roadmap

Sin fechas rígidas. El desarrollo tecnológico está subordinado a necesidades territoriales.

| Etapa | Estado al 22/12/2026 |
|---|---|
| Identidad, repositorio e inventario inicial | Completados |
| Explorador territorial y catálogo | v0.4.0 desplegada; partido, localidades y vínculos por código |
| GitHub Pages y Actions | Operativos |
| Dominio y HTTPS | Operativos, acceso confirmado |
| Identidad v0.3.1 | Validada localmente |
| Favicon y Lab en dos paneles | Publicados en v0.3.2 |
| Metadatos, fuentes y permisos | Diferidos por el responsable; permisos de capas ya públicas requieren revisión prioritaria |
| Nuevas capas, radios e indicadores | Diferidos, sin fecha ni compromiso de versión |
| Informes territoriales | Informe 001 presente en el sitio en revisión editorial; publicación formal pendiente |

## Cierre de etapa — 0.4.0

Diseño aprobado, prueba local informada como satisfactoria por el responsable e integración autorizada a `main`. El despliegue de [GitHub Actions #4](https://github.com/XtnPaez/geoSM/actions/runs/51109246538) finalizó correctamente. Pendiente registrar verificación visual de producción, pruebas móviles y auditoría de fuentes y permisos. El informe 001 no se da por publicado editorialmente.

Medir calidad, vigencia, cobertura, permisos, rendimiento, costo y esfuerzo. No confundir una etapa propuesta con una fecha de publicación.


## Evolución del explorador — 22/12/2026

| Etapa | Funcionalidad | Criterio de cierre | Estado |
|---|---|---|---|
| E1 | Mapa, paneles, búsqueda y capas | Consulta de las dos capas existentes; opacidad, orden y encuadre | Desplegado; comprobar producción y móvil |
| E2 | Objetos y fichas | Selección por mapa o listado; identificadores y fuentes | Desplegado; comprobar producción y móvil |
| E3 | Perfil territorial | Partido y localidades vinculados por código; indicar ausencia de otros indicadores | Desplegado; comprobar producción y móvil |
| E4 | Vistas temáticas | Vistas reutilizables sobre las capas existentes; temáticas sin datos diferenciadas | Desplegado con tres vistas de referencia; ampliar con datos validados |
| E5 | Modo relacional | Navegación de ida y vuelta, metodología visible y relaciones destacadas | Desplegado para vínculo atributivo; relaciones espaciales pendientes |
| E6 | Indicadores y comparación | Series, unidades, cobertura y denominadores documentados | Pendiente de datos y de definición metodológica |
| E7 | Escalado | Medir peso, tiempos, memoria, solicitudes parciales y compatibilidad antes de MapLibre/PMTiles | Pendiente de necesidades comprobadas |

Mantener el trabajo de futuras funcionalidades en `develop`, validar antes de integrar a `main` y comunicar solo contenidos efectivamente publicados. Priorizar inventario, licencias, pruebas en dispositivos y disponibilidad de teselas.
