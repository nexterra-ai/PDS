# CONSEJO 1 — Diseño, UX y marca — Auditoría de la v1 de Polietilenos del Sur
Fecha: 3 dic 2026 · Objeto: artefacto web v1 (4 secciones: Diagnóstico, Website V1 demo, Grid Mes 1, One-pager)
Fuentes: `canonical-facts.md` y `diagnostico-propuesta.md` (3 dic 2026). La v1 se audita por su descripción de entrega verificada en probe — navegación por anclas a las 4 secciones, filtros de catálogo y cotizador funcionando, sin scroll horizontal en móvil, 2 ilustraciones generadas en paleta — no por inspección visual directa del artefacto en este consejo.
Método: 7 roles — (1) Dirección de arte, (2) UX/UI, (3) Branding, (4) Tipografía, (5) Fotografía / producto, (6) Accesibilidad, (7) Mobile-first.
Regla: nada inventado. Precios, stock, MOQ y rating Google siguen [POR CONFIRMAR] según el canónico.

## Veredicto general
**V1 aprobada como approach, NO como website.** Es un buen tablero de diagnóstico + demo de tienda, pero no es todavía un website standalone navegable ni un catálogo que venda: tiene 2 ilustraciones para un catálogo de 811 URLs, navega por anclas en vez de rutas, y su paleta, tal como está aplicada, tiene dos verdes que no pueden usarse como texto. La v2 no es "más secciones": es convertir el demo en tienda real con sistema fotográfico, sistema de tokens con contraste verificado y navegación por rutas. **Bloqueantes para v2: 6 P0. Importantes: 9 P1. Pulido: 7 P2.**

## Contraste medido (WCAG, cálculo propio 3 dic 2026 sobre la paleta real del canónico)
| Uso | Ratio | Veredicto |
|---|---|---|
| Blanco sobre #185231 | 9.17:1 | AAA — texto seguro |
| #185231 sobre blanco | 9.17:1 | AAA |
| #278550 sobre blanco / blanco sobre #278550 | 4.61:1 | AA normal (justo), NO AAA |
| #5B9976 sobre blanco | 3.35:1 | Falla AA texto normal; solo AA para texto grande / gráficos |
| #53CD88 sobre blanco / blanco sobre #53CD88 | 2.01:1 | Falla todo como texto |
| #53CD88 sobre #185231 | 4.57:1 | AA solo sobre verde oscuro |
| #278550 sobre #185231 | 1.99:1 | Invisible — nunca apilar los dos verdes |

## P0 — Bloquean la v2 (6)

### P0-01 — Fotografía/producto: 2 ilustraciones para 811 URLs; el catálogo no tiene cara
- **Qué está mal / falta:** la v1 trae 2 ilustraciones generadas en paleta para todo el paquete. El canónico registra 10 líneas, 26 subcategorías y 811 URLs en sitemap (§3, §4), y que las fichas actuales son "tabla código/medida/calibre sin ficha técnica rica" y sin foto. Un ecommerce B2B donde la bolsa vivero, la malla sombra (4 colores: beige, verde, azul, negro) y la maceta no se ven, no convierte: el comprador compara por foto + medida + calibre (benchmark Hydro/Hortomallas/Viveropack, canónico §6).
- **Corrección v2:** sistema fotográfico obligatorio antes que más secciones. Plantilla única, sin excepciones: fondo hueso #F7F5EF, luz cenital suave, producto centrado con sombra blanda, escala humana o regla de referencia en la misma posición, ratio 4:5 en ficha y 1:1 en mosaico, 16:9 solo para áreas/fábrica. Mínimo v2: 1 imagen hero por subcategoría (26) + 1 por SKU ancla (bolsa vivero bicapa, malla sombra 90% en sus 4 colores como 4 variantes de la misma foto, acolchado bicapa en sus 4 configuraciones, charola germinación, maceta vivero, maceta decorativa, sustrato BM2, Vitafilm) + 6 de área (fábrica, almacén, mostrador CIVAC, invernadero cliente, huerto urbano, carga/envío). Toda imagen generada lleva [RECREACIÓN] visible y nunca se presenta como foto real; la foto real de planta/almacén sustituye a la recreación en cuanto exista. Sin este banco, la v2 no se entrega como "con imágenes en cada producto".

### P0-02 — Accesibilidad: #53CD88 y #5B9976 no pueden ser texto; #278550 sobre #185231 es invisible
- **Qué está mal / falta:** la paleta real es correcta como esencia, pero sus roles en v1 no están restringidos. Medido: #53CD88 2.01:1 y #5B9976 3.35:1 sobre blanco fallan AA para texto normal; #278550 sobre #185231 1.99:1 es invisible.
- **Corrección v2:** tokens con rol fijo, verificados: texto principal #1A2E22 sobre hueso/blanco; texto sobre color solo blanco sobre #185231 (9.17:1) o sobre #278550 (4.61:1, solo AA — subir a #1F6B43 si se quiere AAA, [PROPUESTA] a validar con pipeta sobre el logo real); #53CD88 solo como acento gráfico sobre #185231 (4.57:1) o como relleno sin texto encima; #5B9976 solo para iconografía grande, bordes y gráficos, nunca cuerpo de texto. Añadir en el spec kit la tabla de contraste con estos 7 ratios y un test que bloquee cualquier texto bajo 4.5:1.

### P0-03 — UX/UI: la v1 navega por anclas a 4 secciones; eso no es un website con sitemap completo
- **Qué está mal / falta:** la entrega verificada en probe es "navegación por anclas a las 4 secciones". El canónico exige sitemap de 811 URLs (§4) y la propuesta Tx R1 exige rutas /tienda, /categoria, /producto, /cotizador, /mayoreo, /garden-en-casa, /guias, /nosotros, /contacto. Un cliente que entra por "malla sombra 90% beige" no puede aterrizar en una ancla de un tablero.
- **Corrección v2:** website standalone con router real (rutas limpias, no solo hash), menú principal integrado y organizado en 3 niveles — Tienda (10 líneas) / Mayoreo y cotizador / Garden en casa / Guías / Nosotros / Contacto — más breadcrumbs en cada ficha, buscador persistente y URL por producto/categoría. El tablero de diagnóstico, el grid y el one-pager pasan a ser secciones internas separadas del storefront (dashboard interno), no la cara del visitante: "demo = el sitio real que verá el cliente, sin trazas internas TX en la cara del visitante".

### P0-04 — UX/UI: un solo WhatsApp en diseño; hoy hay tres números y la v1 no puede elegir uno en silencio
- **Qué está mal / falta:** el canónico §2 registra tres WhatsApps distintos (botón del sitio +527774227893, directorios +52 777 180 2740, posts 777 179 3662) y lo marca P0. El cotizador de la v1 "envía por WhatsApp o correo" sin que conste a qué número. Diseñar el CTA principal sobre un número no validado es diseñar la fuga.
- **Corrección v2:** un único número canónico en toda la UI (header, ficha, cotizador, footer, grid) y el resto eliminado del diseño; el número va [POR CONFIRMAR con PDS] hasta discovery. El botón de WhatsApp es flotante persistente en móvil y header en escritorio, con texto prellenado por producto (clave/medida/cantidad), nunca un "Hola necesito informes" genérico.

### P0-05 — Branding: la v1 refresca la paleta pero no fija el sistema de marca; el logo del árbol no tiene regla
- **Qué está mal / falta:** el canónico documenta logo verde/blanco con árbol (video FB, diseño green-and-white) y archivos logo_655/450/300 en el sitio, pero no hay regla de uso, versión monocromo, área de seguridad ni qué pasa con el logo sobre foto. El riesgo de la v2 es el de siempre: un "refresh" que en la práctica es un recolor sin sistema.
- **Corrección v2:** brandbook mínimo de 1 página dentro del spec kit: isotipo árbol conservado (no redibujar), versiones color sobre hueso, blanco sobre #185231, monocromo; área de seguridad = altura de la copa; prohibido estirar, poner sobre #53CD88 o sobre foto sin velo #185231 al 72%; claim de fábrica conservado ("Desde 1984" — con la discrepancia 1982/1984 marcada [POR CONFIRMAR], no impresa como hecho). Paleta refrescada fijada como tokens: Bosque #185231, Hoja #278550, Salvia #5B9976 (solo gráfico), Lima técnico #53CD88 (solo acento sobre oscuro), Hueso #F7F5EF, Tinta #1A2E22. La terracota suave mencionada como acento en la propuesta NO entra en v2 hasta validar que no rompe la esencia verde/blanco: si entra, solo para "Garden en casa" B2C, nunca en fichas B2B.

### P0-06 — Fotografía/producto + Grid: el Grid Mes 1 de la v1 no tiene imágenes completas, copys ni CTAs por pieza
- **Qué está mal / falta:** la v1 entrega 12 piezas IG + 8 TikTok como estructura COLOR=FORMATO (36 multicanal). La v2 pedida exige imágenes completas, copys y CTAs por pieza y contact sheet. Sin eso el grid es un calendario, no un entregable publicable. Además Instagram no existe (canónico §5: NO ENCONTRADO) y TikTok tampoco: el grid diseña para cuentas que hay que crear.
- **Corrección v2:** cada una de las 12 piezas IG lleva imagen final (foto real o [RECREACIÓN]), copy completo, CTA único, formato y fecha; lo mismo para los 8 TikTok Garden en casa (guion + portada vertical 9:16 + CTA); contact sheet imprimible de 1 página con las 12 miniaturas + fecha + formato + CTA. Regla COLOR=FORMATO conservada (lunes carrusel verde, miércoles reel, viernes compartible) y aplicada también a las portadas, no solo al calendario.

## P1 — Importantes, corregir antes de presentar (9)

### P1-01 — Dirección de arte: jerarquía — el hero no puede competir con el catálogo
- **Evidencia:** catálogo de 811 URLs y 10 líneas (§3); la tienda es el producto, no el manifiesto.
- **Corrección:** una sola idea por vista. Home: H1 único "Bolsa para vivero, malla sombra y todo para tu invernadero — directo de fábrica desde 1984" [frase de H1 es PROPUESTA, a validar], un buscador y 3 accesos (Mayoreo / Tienda / Garden en casa). Las cifras de confianza (42 años, 70% reciclado, SEPOMEX 2026 $4,701,178) van en una sola banda de prueba social bajo el hero, con fuente, no repartidas por toda la página.

### P1-02 — UX/UI: las 4 vistas pedidas (lista, galería, carrusel tipo Spotify, mosaico) no existen en v1
- **Evidencia:** la v1 tiene filtro por línea; la v2 pide 4 vistas dinámicas.
- **Corrección:** selector de vista persistente en /tienda con 4 modos sobre el mismo dataset: Lista (tabla técnica: código, medida, calibre, material, CTA cotizar — hereda la tabla real BOLVIV1020 etc.), Galería (tarjeta 4:5 con foto + 3 specs), Carrusel horizontal por línea (estilo Spotify: fila por línea con scroll horizontal y flechas, tarjeta cuadrada), Mosaico (grid masonry 1:1/4:5 mezclado para Garden en casa). El modo elegido se recuerda por sesión; en móvil el carrusel es el modo por defecto.

### P1-03 — UX/UI: filtros solo por línea; el comprador filtra por medida, calibre, color y uso
- **Evidencia:** canónico §3 (medidas, calibres, 4 colores de malla, 4 configuraciones de acolchado, cal. 110/125/150) y benchmark Viveropack/ProgruPACK (§6: configurador por medida/calibre/cantidad).
- **Corrección:** filtros facetados: línea, subcategoría, medida, calibre, color, material (primera/reciclado), uso (vivero/invernadero/huerto/hogar), compra (mayoreo/menudeo). Cada combinación tiene contador de resultados y estado vacío diseñado ("Sin resultados con ese calibre — prueba cal. 500") con CTA a cotizador, nunca página en blanco.

### P1-04 — Branding: la prueba social real (70% reciclado, SEPOMEX, 42 años) no vende en la v1
- **Evidencia:** canónico §1 (70% reciclado, bolsas 100% reciclables, Diario de Morelos 7 feb 2024; SEPOMEX Top 2026, 3 contratos, $4,701,178) y diagnóstico §8 "ventaja dormida".
- **Corrección:** banda de confianza con 4 sellos verificados y fechados (Desde 1984 · 70% material reciclado · Bolsas 100% reciclables · Proveedor SEPOMEX 2026) en home, ficha y cotizador; cada sello enlaza a su fuente. No inventar sellos (sin ISO, sin certificaciones no verificadas).

### P1-05 — Tipografía: sin escala tipográfica fijada, el refresh se diluye en cada sección
- **Evidencia:** la propuesta Tx R1 pide "tipografía editorial + sans técnica" sin fijar familias ni escala.
- **Corrección v2:** fijar dos familias (display editorial con carácter orgánico para H1/H2 y Garden en casa; sans técnica monoespaciada para códigos, medidas y calibres, ej. la tabla BOLVIV1020) y una escala 12/14/16/20/28/40/56 con interlineado 1.15 en display y 1.5 en cuerpo. Regla: los datos técnicos (medida, calibre, kg) siempre en la sans técnica, nunca en la display; nunca más de 2 familias en toda la tienda.

### P1-06 — Accesibilidad: el cotizador y los filtros deben funcionar por teclado y con lector de pantalla
- **Evidencia:** v1 verificada en probe por clic, no por teclado; catálogo con 26 subcategorías.
- **Corrección:** todos los controles (filtros, selector de vista, cotizador, selector de idioma) con foco visible de 2px en #185231, roles ARIA correctos, orden de tabulación lógico, y alternativa textual a cada filtro visual (el color de malla se nombra: "Beige 90%", no solo un círculo de color). Botones táctiles mínimo 44×44 px.

### P1-07 — Mobile-first: el menú de 10 líneas no cabe en un header móvil sin arquitectura
- **Evidencia:** probe v1 sin scroll horizontal es buen punto de partida, pero 10 líneas + 26 subcategorías (§3) no caben en una barra.
- **Corrección:** móvil: header de 56 px con logo, buscador, idioma y carrito/cotización; menú inferior fijo (Inicio / Tienda / Cotizar / Garden / Contacto) + drawer de Tienda con las 10 líneas en acordeón. El cotizador es bottom-sheet, no página nueva, en móvil.

### P1-08 — Diseño: selector de idiomas (7) sin diseño previsto — el texto crece y rompe la retícula
- **Evidencia:** v2 pide ES, EN, FR, IT + 3 más por expansión mundial; ProgruPACK ya es multilingüe ES/EN/DE/JA/ZH/KO (canónico §6).
- **Corrección:** dropdown con bandera + código (ES/EN/FR/IT/DE/PT/NL — [PROPUESTA] por expansión: alemán por industria, portugués por LatAm/Brasil, neerlandés por horticultura; JA/ZH quedan fuera de v2 por coste de traducción técnica). Diseñar con +30% de longitud de texto (EN/FR/DE son más largos que ES), sin banderas solas como único indicador (bandera + código + nombre en su idioma), y con el aviso "Precios y cotización en MXN; catálogo técnico en español como referencia" hasta tener traducción técnica verificada. Nunca traducir códigos de producto (BOLVIV1020 no se traduce).

### P1-09 — Fotografía/producto: las 4 vistas necesitan 4 recortes de la misma foto, no 4 fotos distintas
- **Evidencia:** mismo banco que P0-01; sin regla, lista/galería/carrusel/mosaico divergen.
- **Corrección:** cada producto tiene 1 foto maestra y 4 recortes derivados (lista 3:2, galería 4:5, carrusel 1:1, mosaico 1:1/4:5) generados del mismo original, con la misma luz y fondo. El contact sheet del grid usa los mismos recortes 1:1. Esto es lo que hace que la tienda se vea "sharp, clean" en vez de un collage.

## P2 — Pulido (7)

### P2-01 — Dirección de arte: "tech + orgánico" necesita una regla, no un adjetivo
- **Corrección:** dualidad fijada: lo técnico (ficha, tabla, calibre, cotizador) usa retícula dura, bordes de 1px, sans técnica y fondo blanco; lo orgánico (hero, Garden en casa, historia) usa foto a sangre, esquinas suaves y display editorial. Nunca mezclar los dos registros en la misma tarjeta.

### P2-02 — Branding: footer con Copyright 2016 y fax
- **Evidencia:** canónico §4 (Copyright 2016; fax (777) 319 27 22 en footer).
- **Corrección:** footer v2 con año vivo, NAP único, horarios con la discrepancia 8:30 vs 9:00 resuelta en discovery, y sin fax salvo que PDS lo pida por escrito.

### P2-03 — UX/UI: estados del cotizador (vacío, 1 producto, enviado)
- **Corrección:** diseñar los 3 estados: lista vacía con 3 SKUs ancla sugeridos; lista con resumen (productos, cantidades, CP) y botón WhatsApp/correo; confirmación con folio [PROPUESTA] y SLA de respuesta visible ("Respondemos en horario Lun–Vie 8:30–17:00") — el SLA va [POR CONFIRMAR].

### P2-04 — Tipografía: números tabulares en tablas y precios
- **Corrección:** cifras tabulares (font-variant-numeric: tabular-nums) en toda tabla de medidas/calibre y en el cotizador, para que las columnas no bailen al filtrar.

### P2-05 — Accesibilidad: motion
- **Corrección:** respetar prefers-reduced-motion en carruseles y hero; el carrusel tipo Spotify nunca hace autoplay.

### P2-06 — Mobile-first: imágenes con peso y ratio fijos
- **Corrección:** cada imagen con width/height declarados y lazy-loading; la foto maestra no supera el peso que haría lenta la ficha en 4G de campo. Sin cifras inventadas de peso: medir en la build y registrar.

### P2-07 — Diseño: consistencia del grid con la tienda
- **Corrección:** las portadas de IG/TikTok usan la misma plantilla fotográfica y los mismos tokens que las fichas (fondo hueso, H1 display, sello verde #185231). La portada de un reel de malla sombra beige debe ser reconocible como la ficha de malla sombra beige. El contact sheet lleva el mismo header de marca que la tienda.

## Resumen para la v2 (checklist de aceptación del Consejo 1)
- [ ] Banco fotográfico mínimo (26 subcategorías + SKUs ancla + 6 áreas) con plantilla única; [RECREACIÓN] donde no haya foto real.
- [ ] Tokens con contraste verificado (tabla de 7 ratios en el spec kit; ningún texto bajo 4.5:1).
- [ ] Router real + menú 3 niveles + breadcrumbs + buscador; diagnóstico/grid/one-pager fuera del storefront.
- [ ] Un solo WhatsApp canónico en toda la UI [POR CONFIRMAR].
- [ ] Brandbook mínimo: logo árbol, versiones, área de seguridad, paleta con roles fijos.
- [ ] Grid Mes 1 completo por pieza (imagen + copy + CTA) + contact sheet.
- [ ] 4 vistas (lista/galería/carrusel/mosaico) + filtros facetados con estados vacíos.
- [ ] Selector 7 idiomas con bandera + código, diseño para +30% de texto.
- [ ] Foco visible, 44px táctil, reduced-motion, alt text en cada foto.
- [ ] Footer sin 2016 ni fax; NAP único; prueba social con fuentes.
