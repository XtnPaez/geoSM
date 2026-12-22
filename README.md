# geoSM
**Observatorio Territorial del partido de General San Martín**

![Estado](https://img.shields.io/badge/estado-publicado-green) ![Versión](https://img.shields.io/badge/version-0.4.0-blue)

Iniciativa ciudadana independiente y no gubernamental de datos abiertos, información geográfica y diagnóstico territorial. Acceso gratuito sin registro. No representa al municipio.

- [Sitio publicado](https://geosm.ar/)
- Dominio propio: `geosm.ar`, con HTTPS operativo.

| Producto | Función | Ruta web |
|---|---|---|
| geoSM | Portada y novedades | `site/index.html` |
| geoSMart | Explorador territorial | `site/mapa/` |
| geoSM Datos | Catálogo y descargas | `site/datos/` |
| geoSM Informes | Análisis territoriales | `site/informes/` |
| geoSM Lab | Directorio tecnológico e institucional | `site/lab/` |
| Proyecto geoSM | Identidad y licencias | `site/proyecto/` |

## Estado al 22 de diciembre de 2026 — v0.4.0

La evolución de geoSMart hacia un explorador territorial se incorporó a `main` y su [despliegue en GitHub Pages](https://github.com/XtnPaez/geoSM/actions/runs/51109246538) finalizó correctamente. Validación funcional local informada por el responsable; queda pendiente registrar la comprobación visual de producción y de los diferentes dispositivos.

### geoSMart — Explorador territorial

| Modo | Pregunta que orienta la exploración |
|---|---|
| Territorio | ¿Qué información hay en este lugar? |
| Temáticas | ¿Cómo se distribuye una temática en el territorio? |
| Relaciones | ¿Cómo se vinculan los objetos geográficos? |

Mapa central, navegación, búsqueda por nombre o código, fichas geográficas, vistas configurables, leyendas y tabla contextual. Las capas siguen siendo recursos independientes del catálogo.

| Inventario del explorador | Cantidad |
|---|---:|
| Capas geográficas | 2 |
| Partidos | 1 |
| Localidades | 29 |
| Vínculos localidad–partido | 29 |

Los vínculos se generan a partir de la coincidencia exacta de `cod_partido`. Son relaciones atributivas, no pruebas de contención geométrica. No se incorporaron indicadores demográficos ni nuevas capas en esta versión. La arquitectura permanece estática (Leaflet, QGIS/PostGIS, GitHub Pages y Actions). Ver [modelo de exploración](docs/explorador_territorial.md).

### geoSM Informes

- **001 — Mujeres en el mapa:** recorte exploratorio de las denominaciones de vías que podrían remitir a mujeres en General San Martín. Su código y recursos integran el sitio desplegado, pero el informe conserva estado de **revisión editorial**, no una publicación formal autorizada. Ver [documentación del informe](docs/informe_001.md).

### Próximos pasos

- Revisar fuentes, fechas, licencias, atribuciones y metadatos, incluyendo los recursos ya accesibles.
- Incorporar nuevas capas e indicadores únicamente con datos y metodología documentados.
- Extender relaciones espaciales y temáticas verificables; evaluar rendimiento antes de migrar a MapLibre o PMTiles.
- Completar la revisión editorial y metodológica del informe 001.

Ver [hoja de ruta](docs/roadmap.md).

## Desarrollo local

Desde la raíz, con Python 3 y Git:

```bash
python tools/publicar_datos.py
python lab/pruebas/verificar_explorador.py
python -m http.server 8000 --directory site
```

Abrir http://localhost:8000/. No usar `file://`. Las bibliotecas y Montserrat se alojan localmente; `tools/preparar.py` y `tools/preparar_tipografia.py` permiten preparar dependencias cuando falten (requieren internet). Las teselas OSM requieren conexión.

## Versionado y publicación

`develop` es la rama habitual de trabajo y `main` la rama de producción. Los pushes a `main` activan GitHub Actions y GitHub Pages; comprobar el resultado en [Actions](https://github.com/XtnPaez/geoSM/actions) antes de dar por concluido un despliegue.

## Gestión de contenidos

| Archivo | Función |
|---|---|
| `site/assets/layers.json` | Inventario compartido por explorador y catálogo; claves y nombres de objeto |
| `site/assets/views.json` | Vistas temáticas declarativas y capas asociadas |
| `site/geografias/relaciones.json` | Relaciones derivadas generadas por `tools/publicar_datos.py` (no versionar) |
| `site/assets/news.json` | Hasta tres novedades efectivamente publicadas |
| `site/assets/lab.json` | Fuente única de badges y tarjetas de Lab |
| `site/assets/partials/` | Cabecera y footer compartidos |
| `datos/publicados/geografias/` | Geografías canónicas publicables |
| `site/geografias/` | Copias generadas, excluidas de Git |

## Documentación
- [Documento fundacional](docs/documento_fundacional.md)
- [Decisiones](docs/decisiones.md)
- [Modelo de exploración](docs/explorador_territorial.md)
- [Roadmap](docs/roadmap.md)
- [Identidad visual](docs/identidad_visual.md)
- [Inventario](docs/inventario.md)
- [Política editorial](docs/politica_editorial.md)
- [Infraestructura](docs/infraestructura.md)
- [Fuentes](datos/catalogo/fuentes.md)
- [Recursos](datos/catalogo/recursos.md)
- [Capas](datos/catalogo/capas.md)
- [Licencias](LICENSE.md)
- [Cambios](CHANGELOG.md)

Código propio MIT; contenidos propios CC BY 4.0. Los materiales de terceros conservan sus condiciones. Las capas iniciales están publicadas; la evidencia de licencias específicas y metadatos sigue pendiente de revisión prioritaria. No incorporar nuevas capas sin verificar sus permisos.
