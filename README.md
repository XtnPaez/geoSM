# geoSM
**Observatorio Territorial del partido de General San Martín**

![Estado](https://img.shields.io/badge/estado-publicado-green) ![Desarrollo](https://img.shields.io/badge/develop-0.3.1-yellow)

Iniciativa ciudadana independiente y no gubernamental de datos abiertos, información geográfica y diagnóstico territorial. Acceso gratuito sin registro. No representa al municipio.

- [Sitio publicado](https://xtnpaez.github.io/geoSM/)
- Dominio propio: `geosm.ar` (validación de GitHub Pages y HTTPS pendientes al 1/12/2026).

| Producto | Función | Ruta web |
|---|---|---|
| geoSM | Portada y novedades | `site/index.html` |
| geoSMart | Visualizador | `site/mapa/` |
| geoSM Datos | Catálogo y descargas | `site/datos/` |
| geoSM Informes | Análisis territoriales | `site/informes/` |
| geoSM Lab | Directorio tecnológico e institucional | `site/lab/` |
| Proyecto | Identidad y licencias | `site/proyecto/` |

## Estado al 1 de diciembre de 2026

`main`: despliegue automático operativo, commit de referencia `c8bb82b`. `develop`: diseño v0.3.1 validado por el responsable en escritorio y teléfono, commit `7c2db24`; ajustes posteriores de favicon y Lab entregados, pendientes de commit y validación final. No se presume un merge ni un release etiquetado.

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
| `site/assets/layers.json` | Inventario compartido por visor y catálogo |
| `site/assets/news.json` | Hasta tres novedades efectivamente publicadas |
| `site/assets/lab.json` | Fuente única de badges y tarjetas de Lab |
| `site/assets/partials/` | Cabecera y footer compartidos |
| `datos/publicados/geografias/` | Geografías canónicas publicables |
| `site/geografias/` | Copias generadas, excluidas de Git |

## Documentación
- [Documento fundacional](docs/documento_fundacional.md)
- [Decisiones](docs/decisiones.md)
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
