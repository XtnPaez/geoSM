# geoSM
**Observatorio Territorial del partido de General San Martín**

![Estado](https://img.shields.io/badge/estado-publicado-green) ![Versión](https://img.shields.io/badge/version-0.3.3-blue)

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

## Estado al 1 de diciembre de 2026

La versión 0.3.2 fue publicada y validada por el responsable. La versión 0.3.3 incorpora la nueva presentación editorial de Proyecto geoSM. El despliegue se realiza automáticamente desde `main`. La publicación de esta revisión debe comprobarse en GitHub Actions.

## Desarrollo en curso — geoSMart 0.4.0-dev

Propuesta de implementación aprobada el 22/12/2026 para la rama `develop`. No modificar `main` hasta validar el visor. Tres modos de exploración, ficha contextual, vistas y relaciones derivadas. Las dos capas existentes se conservan; no se añaden indicadores sin datos. Ver [modelo de exploración](docs/explorador_territorial.md).

## Desarrollo local

Desde la raíz, con Python 3 y Git:

```bash
python tools/publicar_datos.py
python -m http.server 8000 --directory site
```

Abrir http://localhost:8000/. No usar `file://`. Las bibliotecas y Montserrat se alojan localmente; `tools/preparar.py` y `tools/preparar_tipografia.py` permiten preparar dependencias cuando falten (requieren internet). Las teselas OSM requieren conexión.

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

