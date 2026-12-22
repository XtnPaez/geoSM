# geoSMart — Actualización de desarrollo 0.4.0-dev (histórico)

> Antecedente del paquete de desarrollo. La versión funcional se integró a main y se desplegó el 22/12/2026 como 0.4.0. Las instrucciones originales se conservan debajo por trazabilidad; no corresponden al cierre actual.

Aplicar **solo** sobre la rama develop de XtnPaez/geoSM. La base utilizada fue el commit ce4d887f1f68ae6b228f7d968eddbb4d8bec2858. El ZIP contiene únicamente los archivos nuevos o modificados; no contiene geometrías, bibliotecas ni archivos generados. No cargar main ni activar el despliegue manual.

## Aplicación

1. Comprobar que el árbol de trabajo esté limpio o respaldar previamente los cambios propios.
2. Actualizar develop y verificar la base:

```bash
git switch develop
git pull --ff-only origin develop
git rev-parse HEAD
```

Si el commit no coincide con la base indicada, revisar las diferencias antes de reemplazar archivos. Si coincide, extraer el ZIP en la raíz del repositorio, conservando las rutas relativas, y revisar `git diff`.

3. Preparar recursos y probar:

```bash
python tools/publicar_datos.py
python lab/pruebas/verificar_explorador.py
python -m http.server 8000 --directory site
```

Abrir http://localhost:8000/mapa/. No abrir con file://. Consultar los criterios de aceptación en docs/explorador_territorial.md. Para el ensayo opcional de navegador automatizado, consultar ese mismo documento.

4. Solo después de verificar escritorio, móvil, teselas OSM y contenido, decidir el commit/push de develop. No integrar main hasta una aprobación posterior.

## Incluye

- Interfaz nueva y aislada en geoSMart.
- Inventario enriquecido sin alterar los archivos geográficos.
- Vistas declarativas y relaciones precalculadas por código de partido.
- Fichas, registros y navegación contextual.
- Actualización documental y controles reproducibles.

Las pruebas locales sin navegador verificaron los 30 objetos, 29 relaciones, tres vistas y recursos servidos. El navegador Chromium no estuvo disponible para validar las interacciones y la representación real; ese paso queda pendiente. No se incorporan nuevas capas, indicadores, licencias ni descargas CSV. El motor Leaflet permanece vigente hasta justificar una migración.
