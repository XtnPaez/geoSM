# Infraestructura

## Arquitectura vigente

QGIS y PostgreSQL/PostGIS locales; HTML, CSS, JavaScript, Bootstrap 5.3.3 y Leaflet 1.9.4; Montserrat local. GeoJSON para geometrías web y GeoPackage para descarga. CSV para estadísticas vinculadas previsto, no implementado. Sin backend, autenticación, base remota ni compilación. Git es el control de versiones; GitHub Pages aloja el sitio estático.

## Publicación

El workflow `.github/workflows/deploy.yml` se ejecuta en pushes a `main` o manualmente. Recupera el repo, configura Pages, ejecuta `python3 tools/publicar_datos.py`, verifica index y los cuatro archivos geográficos, empaqueta `site/` y despliega. El responsable confirmó funcionamiento público. `develop` no dispara el despliegue por push. Revisar el diff, validar y autorizar el merge antes de publicar.

## Dominio y DNS — 2026-12-01

NIC Argentina: registro y delegación a `casey.ns.cloudflare.com` y `chan.ns.cloudflare.com`. Cloudflare Free: DNS only, TTL Auto. GitHub: propiedad verificada y dominio personalizado asociado. Registros configurados:

| Tipo | Nombre | Valor |
|---|---|---|
| A | @ | 185.199.108.153 |
| A | @ | 185.199.109.153 |
| A | @ | 185.199.110.153 |
| A | @ | 185.199.111.153 |
| AAAA | @ | 2606:50c0:8000::153 |
| AAAA | @ | 2606:50c0:8001::153 |
| AAAA | @ | 2606:50c0:8002::153 |
| AAAA | @ | 2606:50c0:8003::153 |
| CNAME | www | xtnpaez.github.io |
| TXT | _github-pages-challenge-xtnpaez | Valor de verificación existente (no reproducido) |

Consultas a Google DNS confirmaron los cuatro A y CNAME. AAAA no comprobados mediante consulta pública. GitHub confirmó la validación DNS. El responsable confirmó HTTPS, acceso desde teléfono y PC, incluido acceso corporativo posteriormente restablecido. No se identificó la causa exacta de la interrupción inicial. No retirar TXT ni activar proxy. Con Actions no se requiere archivo CNAME. Costo recurrente objetivo cero excepto renovación del dominio; no se contrataron servicios adicionales según responsable.

## Operación y riesgos

Originales y respaldos locales fuera del repo público por defecto; secretos excluidos. Verificar permisos de redistribución, atribución, cuotas y rendimiento. OSM: distinguir licencia de datos de política de teselas: https://operations.osmfoundation.org/policies/tiles/ y https://www.openstreetmap.org/copyright . No se documentó una auditoría completa de cumplimiento. PMTiles, MapLibre y servicios dinámicos quedan como alternativas no adoptadas.
