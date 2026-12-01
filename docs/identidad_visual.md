# Identidad visual
## Paleta adoptada
Contraste calculado mediante luminancia relativa WCAG, objetivo 4,5:1 para texto normal sobre fondos de referencia.

| Producto | Familia | Fondo blanco #FFFFFF | Contraste | Fondo oscuro #202124 | Contraste |
|---|---|---|---|---|---|
| geoSM | Amarillo | `#927000` | 4.63:1 | `#FFD43B` | 11.29:1 |
| geoSMart | Morado | `#8039B5` | 6.62:1 | `#C792F2` | 6.76:1 |
| geoSM Datos | Cyan | `#007C91` | 4.89:1 | `#36D9ED` | 9.43:1 |
| geoSM Informes | Rosa | `#B52D70` | 5.88:1 | `#FF85B5` | 7.11:1 |
| geoSM Lab | Gris claro | `#68717D` | 4.94:1 | `#CDD2D9` | 10.59:1 |

Texto neutro: #242424 sobre blanco y #F5F5F5 sobre oscuro. Solo SM cambia de color en el nombre. Tipografía común: Montserrat. Usar color de producto en acentos, navegación, portadas y publicaciones; no depender solo del color para identificar secciones o estados. Mantener etiquetas visibles, foco de teclado, contraste de controles y pruebas de accesibilidad. Los tonos claros pueden utilizarse como decoración, no como texto sobre blanco sin verificar contraste. Las paletas cartográficas responden a las variables, no a la marca. Los ratios solo certifican los pares calculados, no la accesibilidad de una interfaz aún inexistente. El lema no se muestra en portada.


## Decisiones del 1 de diciembre de 2026

- Estética editorial-tecnológica; títulos neutros con SM en el color de cada producto.
- Montserrat local, pesos 400–800, licencia SIL OFL; sin peticiones de fuentes en tiempo de navegación.
- Cabecera y footer persistentes y compactos; logo enlaza al inicio, sin badge geoSM duplicado.
- Menú hamburguesa en anchos inferiores a 768 px (umbral inicial a validar).
- Badge Proyecto geoSM naranja, con las mismas dimensiones tipográficas y padding que los badges de navegación.
- Novedades: máximo tres, sin archivo histórico propio; solo publicaciones efectivas. Editar `site/assets/news.json` y eliminar la entrada más antigua cuando corresponda.
- Sin rediseño específico del catálogo, cambios de capas ni metadatos en esta etapa.

## Favicon y Lab
Favicon común SM amarillo sobre oscuro, SVG y PNG. Lab: dos paneles, aproximadamente 25/75; badges grises #68717D agrupados y tarjetas compactas, enlaces externos en nueva pestaña. Instituciones y comunidades primero. Tres columnas en escritorio, dos en tablet y una en teléfono; directorio plegable en móvil. Estilos específicos en `site/assets/lab.css`. Lab integrado en la versión 0.3.2, cuya publicación fue confirmada por el responsable.

## Proyecto geoSM — 0.3.3
Página institucional con siete bloques conceptuales, encabezados en negrita, iconos lineales naranja `#A64B00`, dos columnas en escritorio y una en móvil, sin tarjetas individuales. Cierre centrado con «Los datos tienen lugar». Diseño aprobado por el responsable.
