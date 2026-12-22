# geoSM — Documento fundacional
**Versión documental 0.4 | 2026-12-22 | Evolución del modelo de exploración**

## Identidad y propósito
geoSM es un observatorio territorial ciudadano independiente y no gubernamental del partido de General San Martín, Buenos Aires. Su núcleo técnico es una IDE abierta. Busca facilitar el acceso gratuito sin registro a información territorial, producir diagnósticos rigurosos y demostrar la capacidad profesional de articular recursos, datos, SIG, Git, IA y tecnología con calidad y bajo costo.

## Principios
Independencia, apertura según licencias, transparencia, accesibilidad, rigor territorial, privacidad, sostenibilidad, reproducibilidad y neutralidad metodológica. Distinguir datos oficiales de origen, aportes comunitarios, estimaciones y derivados. No confundir ausencia de datos con ausencia del fenómeno. Conservar originales autorizados sin alteraciones y documentar transformaciones.

## Productos
geoSM (observatorio, amarillo); geoSMart (explorador territorial, morado); geoSM Datos (catálogo, cyan); geoSM Informes (diagnósticos, rosa); geoSM Lab (experimentación, metodologías y directorio de recursos, gris claro). El explorador usa OpenStreetMap como base; teselas de tile.openstreetmap.org. Incorporación gradual, sin plazos rígidos ni número mínimo de capas acordado. Comunicar únicamente contenidos efectivamente publicados; novedades limitadas a tres, sin archivo propio. Los informes pueden identificar desigualdades, déficits y oportunidades con evidencia y limitaciones explícitas.

## Exploración territorial

geoSMart evoluciona de un visor organizado exclusivamente por capas a un explorador híbrido. El mapa continúa siendo la interfaz principal; el catálogo preserva la independencia y reutilización de las capas.

- **Capa:** recurso geográfico individual y documentado.
- **Objeto:** entidad de una capa, identificable mediante una clave persistente y consultable mediante una ficha.
- **Vista:** composición editorial de recursos para responder una pregunta territorial; puede incorporar estilos, filtros e indicadores cuando los datos lo permitan.
- **Relación:** vínculo atribuible o espacial entre objetos, con criterio, procedencia y limitaciones explícitos.
- **Ficha:** información descriptiva, contexto, relaciones y referencias de un objeto.

Tres modos de una misma aplicación: territorial (predeterminado), temático y relacional. Paneles contraíbles de exploración y ficha, mapa central y registros desplegables. Las vistas no sustituyen al catálogo ni duplican recursos. Un objeto puede actuar como contexto para otros; no se presumirá contención, proximidad o accesibilidad sin un procedimiento verificable. Las temáticas sin datos publicados y los indicadores sin cobertura se declaran no disponibles, nunca como cero.

La marca pública se mantiene como **geoSMart — Explorador territorial**. La IDE permanece como núcleo técnico.

## Alcance
General San Martín y contexto externo pertinente. Ejes: referencia territorial, población, educación, salud, movilidad, ambiente, desarrollo urbano, comunidad, infraestructura e historia territorial. Inventario previo a selección y normalización; publicación y descarga solo cuando estén autorizadas.

## Desarrollo y gobernanza
Repositorio público XtnPaez/geoSM. Desarrollo abierto como orientación: versionar, documentar decisiones y evidenciar controles. IA como asistencia, con responsabilidad humana y verificación. Autoría profesional explícita propuesta; redes y estrategia de lanzamiento pendientes. Costo monetario recurrente objetivo cero, sin sacrificar calidad; tiempo y recursos locales no incluidos. Arquitectura estática con procesamiento local QGIS/PostGIS, Leaflet, GitHub Pages y GitHub Actions; relaciones precalculadas como JSON; evaluación de MapLibre/PMTiles cuando el inventario y las pruebas de rendimiento lo justifiquen; licencias propias MIT y CC BY 4.0. Dominio propio con DNS Cloudflare, renovación como excepción al costo recurrente cero. No se presume aval municipal ni convenios.

## Hoja de ruta y seguimiento
Inventario, normalización, prototipo, publicación, consolidación y evolución. Medir fuentes, capas, metadatos, vigencia, calidad, rendimiento y costos; metas adicionales pendientes de línea de base. Gestionar riesgos de licencias, privacidad, discontinuidad, tamaño, mantenimiento y confusión institucional.

La [versión fundacional original](historico/documento_fundacional_v0.1.md) se conserva íntegra como antecedente; sus principios y detalles no modificados siguen siendo referencia. Las decisiones posteriores explícitas prevalecen sobre propuestas anteriores.

