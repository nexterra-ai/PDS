# DEBATE GAN — CONSEJO 1: Diseño / UX / Marca
## Auditoría del website de Polietilenos del Sur, de su génesis a hoy

**Consejo:** 1 — Diseño, UX y Marca
**Fecha:** 3 de diciembre de 2026
**Artefacto auditado:** `polietilenos-del-sur-website` (website standalone)
**Empresa:** Polietilenos del Sur, S.A. de C.V. — Av. Centenario 1, CIVAC, Jiutepec, Morelos
**Fuentes leídas para este informe:** `canonical-facts.md`, `diagnostico-propuesta.md`, `consejo-1-diseno-ux-marca-auditoria-v1.md`, `v2-consolidacion-3-consejos.md`, más `consejo-2-ingenieria-ecommerce-seo.md` y `consejo-3-comercial-contenido-expansion.md` (para la crítica a los otros dos consejos, §3).
**Historial de versiones:** registro del coordinador v1–v10, citado en el encargo de este debate, y estado actual reportado por el usuario el 3 dic 2026.
**Método y límite:** este informe es auditoría, no construcción. No se inventan cifras ni hechos fuera de las fuentes. Donde una versión posterior solo consta en el registro del coordinador o en el reporte del usuario, se dice así expresamente. Un probe en verde no es verificación en vivo: el clic en vivo de Chris en su teléfono manda sobre la verificación en código.

---

## 0. Veredicto general del Consejo 1

**El website no está aprobado como website. Sigue siendo un tablero que se parece a una tienda.**

La génesis fue correcta en diagnóstico y el Consejo 1 fijó en v1 un sistema —paleta con roles, plantilla fotográfica, router, menú en 3 niveles, un solo WhatsApp, brandbook mínimo— que la consolidación v2 adoptó por unanimidad. A partir de ahí, el artefacto no avanzó por ese sistema: avanzó por acumulación.

Cada versión posterior añadió una capa sin retirar la anterior y sin pasar por el sistema:

- v2 puso el cotizador 7Q y tres vistas de carrito sobre un catálogo que, verificado, no tenía fichas ni fotos.
- v5 reescribió los copies con neuroventas sin que nadie lo pidiera y vistió el 7Q de juego.
- v6 repitió 10 archivos de imagen 67 veces y puso a rotar todo cada 3 segundos sin fundido.
- v7 convirtió el diagnosticador B2B en un juego tipo 20 preguntas.
- v8 tuvo que restaurar los copies originales byte a byte para deshacer v5–v7.
- v9 documentó que un velo cubría la foto en móvil, que la insignia "0" de Cotización estaba siempre visible y que el menú móvil no tenía Nosotros.
- v10 reparó la causa raíz de la página en blanco del cotizador, pero el menú agrupado que entregó es, en palabras del usuario, horrible, con clics que no avanzan y presentación visualmente torpe.

**Veredicto en una frase: el problema ya no es una pieza; es que el artefacto se construye por parches sobre un sistema que nadie vuelve a consultar, y cada parche rompe un clic, una foto o una frase que la versión anterior había dejado bien.**

El Consejo 1 no pide otra versión más. Pide detener la acumulación, congelar el sistema de v1–v2 como ley, y reconstruir la navegación —empezando por el menú— sobre ese sistema, con la estructura que se propone en §5.

---

## 1. Hallazgos de Diseño / UX / Marca, de la génesis a hoy

Cada hallazgo lleva la versión donde apareció, la evidencia concreta y su estado a 3 dic 2026. Severidad: P0 bloquea, P1 corrige antes de presentar, P2 pulido. Los hallazgos D-01 a D-12 son del Consejo 1 en v1; los hallazgos V-01 en adelante son de las versiones posteriores, según el registro del coordinador y el reporte del usuario.

### 1.1 Génesis y v1 — creación del website standalone

#### D-01 (v1, P0-01) — 2 ilustraciones para 811 URLs: el catálogo no tenía cara
- **Versión:** v1.
- **Evidencia:** la v1 traía 2 ilustraciones generadas en paleta para todo el paquete. El canónico registra 10 líneas, 26 subcategorías entonces contadas y 811 URLs en sitemap, y que las fichas actuales son "tabla código/medida/calibre sin ficha técnica rica" y sin foto. El comprador compara por foto + medida + calibre (benchmark Hydro / Hortomallas / Viveropack, canónico §6).
- **Qué se fijó:** sistema fotográfico obligatorio antes que más secciones. Plantilla única, sin excepciones: fondo hueso #F7F5EF, luz cenital suave, producto centrado con sombra blanda, escala humana o regla de referencia en la misma posición, ratio 4:5 en ficha y 1:1 en mosaico, 16:9 solo para áreas/fábrica. Mínimo: 1 imagen hero por subcategoría + 1 por SKU ancla (bolsa vivero bicapa, malla sombra 90% en sus 4 colores como 4 variantes de la misma foto, acolchado bicapa en sus 4 configuraciones, charola germinación, maceta vivero, maceta decorativa, sustrato BM2, Vitafilm) + 6 de área (fábrica, almacén, mostrador CIVAC, invernadero cliente, huerto urbano, carga/envío). Toda imagen generada lleva [RECREACIÓN] visible y nunca se presenta como foto real.
- **Estado hoy:** incumplido. La v6 lo demuestra (ver V-04): 67 imágenes con solo 10 archivos. El banco fotográfico mínimo sigue sin existir.

#### D-02 (v1, P0-02) — #53CD88 y #5B9976 no pueden ser texto; #278550 sobre #185231 es invisible
- **Versión:** v1.
- **Evidencia:** contraste medido por el Consejo 1 el 3 dic 2026 sobre la paleta real del canónico:

| Uso | Ratio | Veredicto |
|---|---|---|
| Blanco sobre #185231 | 9.17:1 | AAA — texto seguro |
| #185231 sobre blanco | 9.17:1 | AAA |
| #278550 sobre blanco / blanco sobre #278550 | 4.61:1 | AA normal (justo), NO AAA |
| #5B9976 sobre blanco | 3.35:1 | Falla AA texto normal; solo AA para texto grande / gráficos |
| #53CD88 sobre blanco / blanco sobre #53CD88 | 2.01:1 | Falla todo como texto |
| #53CD88 sobre #185231 | 4.57:1 | AA solo sobre verde oscuro |
| #278550 sobre #185231 | 1.99:1 | Invisible — nunca apilar los dos verdes |

- **Qué se fijó:** tokens con rol fijo. Texto principal #1A2E22 sobre hueso/blanco; texto sobre color solo blanco sobre #185231 (9.17:1) o sobre #278550 (4.61:1, solo AA — subir a #1F6B43 si se quiere AAA, [PROPUESTA] a validar con pipeta sobre el logo real); #53CD88 solo como acento gráfico sobre #185231 (4.57:1) o como relleno sin texto encima; #5B9976 solo para iconografía grande, bordes y gráficos, nunca cuerpo de texto. Test que bloquee cualquier texto bajo 4.5:1.
- **Estado hoy:** vigente como regla, violado en la práctica cada vez que un velo, un hover o una insignia pone texto claro sobre verde claro o verde sobre verde. Ver V-05 y V-07.

#### D-03 (v1, P0-03) — La v1 navegaba por anclas a 4 secciones; eso no es un website
- **Versión:** v1.
- **Evidencia:** entrega verificada en probe: navegación por anclas a las 4 secciones (Diagnóstico, Website V1 demo, Grid Mes 1, One-pager). El canónico exige sitemap de 811 URLs y la propuesta Tx R1 exige rutas /tienda, /categoria, /producto, /cotizador, /mayoreo, /garden-en-casa, /guias, /nosotros, /contacto. Un cliente que entra por "malla sombra 90% beige" no puede aterrizar en una ancla de un tablero.
- **Qué se fijó:** website standalone con router real (rutas limpias, no solo hash), menú principal integrado y organizado en 3 niveles — Tienda (10 líneas) / Mayoreo y cotizador / Garden en casa / Guías / Nosotros / Contacto — más breadcrumbs en cada ficha, buscador persistente y URL por producto/categoría. El tablero de diagnóstico, el grid y el one-pager pasan a ser secciones internas separadas del storefront (dashboard interno), no la cara del visitante: "demo = el sitio real que verá el cliente, sin trazas internas TX en la cara del visitante".
- **Estado hoy:** parcialmente cumplido en rutas, incumplido en espíritu. La v3 sí separó el Top 100 (ver V-02), pero la v10 vuelve a mezclar lo interno con lo visitante: el menú agrupado mete About/Historia como parche visible en vez de como navegación real (ver §5).

#### D-04 (v1, P0-04) — Un solo WhatsApp en diseño; hoy hay tres números y la v1 no podía elegir uno en silencio
- **Versión:** v1.
- **Evidencia:** canónico §2: tres WhatsApps distintos — botón del sitio wa.me/+527774227893, directorios +52 777 180 2740, posts 777 179 3662 — marcado P0. El cotizador de la v1 "envía por WhatsApp o correo" sin que conste a qué número.
- **Qué se fijó:** un único número canónico en toda la UI (header, ficha, cotizador, footer, grid) y el resto eliminado del diseño; el número va [POR CONFIRMAR con PDS] hasta discovery. Botón de WhatsApp flotante persistente en móvil y header en escritorio, con texto prellenado por producto (clave/medida/cantidad), nunca un "Hola necesito informes" genérico.
- **Estado hoy:** sin resolver. Sigue [POR CONFIRMAR]. Ninguna versión posterior puede diseñar el CTA principal sobre un número no validado sin diseñar la fuga.

#### D-05 (v1, P0-05) — La v1 refresca la paleta pero no fija el sistema de marca; el logo del árbol no tiene regla
- **Versión:** v1.
- **Evidencia:** canónico documenta logo verde/blanco con árbol (video FB, diseño green-and-white) y archivos logo_655/450/300 en el sitio, pero no hay regla de uso, versión monocromo, área de seguridad ni qué pasa con el logo sobre foto.
- **Qué se fijó:** brandbook mínimo de 1 página dentro del spec kit: isotipo árbol conservado (no redibujar) — árbol, cedro libanés, según el encargo —, versiones color sobre hueso, blanco sobre #185231, monocromo; área de seguridad = altura de la copa; prohibido estirar, poner sobre #53CD88 o sobre foto sin velo #185231 al 72%; claim de fábrica conservado ("Desde 1984" — con la discrepancia 1982/1984 marcada [POR CONFIRMAR], no impresa como hecho). Paleta refrescada fijada como tokens: Bosque #185231, Hoja #278550, Salvia #5B9976 (solo gráfico), Lima técnico #53CD88 (solo acento sobre oscuro), Hueso #F7F5EF, Tinta #1A2E22. La terracota suave mencionada como acento en la propuesta NO entra en v2 hasta validar que no rompe la esencia verde/blanco: si entra, solo para "Garden en casa" B2C, nunca en fichas B2B.
- **Estado hoy:** el brandbook mínimo sigue sin existir como pieza entregada. La v10 añade una "banda de identidad verde oscuro" como parche (ver V-08) en lugar de aplicar el brandbook. Una banda no es un sistema de marca.

#### D-06 (v1, P0-06) — El Grid Mes 1 de la v1 no tenía imágenes completas, copys ni CTAs por pieza
- **Versión:** v1.
- **Evidencia:** la v1 entrega 12 piezas IG + 8 TikTok como estructura COLOR=FORMATO (36 multicanal). Sin imagen final, copy completo ni CTA por pieza, el grid es un calendario, no un entregable publicable. Además Instagram no existe (canónico §5: NO ENCONTRADO) y TikTok tampoco: el grid diseña para cuentas que hay que crear.
- **Qué se fijó:** cada una de las 12 piezas IG lleva imagen final (foto real o [RECREACIÓN]), copy completo, CTA único, formato y fecha; lo mismo para los 8 TikTok Garden en casa (guion + portada vertical 9:16 + CTA); contact sheet imprimible de 1 página con las 12 miniaturas + fecha + formato + CTA. Regla COLOR=FORMATO conservada (lunes carrusel verde, miércoles reel, viernes compartible) y aplicada también a las portadas, no solo al calendario.
- **Estado hoy:** el Consejo 3 completó el grid en su informe (36 piezas con copy y CTA, 7 dic 2026–1 ene 2027). El Consejo 1 lo reconoce como avance comercial, no como avance de diseño del website: el grid no es el website, y no puede tapar que el website no tiene fotos.

#### D-07 (v1, P1-01) — Jerarquía: el hero no puede competir con el catálogo
- **Versión:** v1.
- **Evidencia:** catálogo de 811 URLs y 10 líneas; la tienda es el producto, no el manifiesto.
- **Qué se fijó:** una sola idea por vista. Home: H1 único "Bolsa para vivero, malla sombra y todo para tu invernadero — directo de fábrica desde 1984" [frase de H1 es PROPUESTA, a validar], un buscador y 3 accesos (Mayoreo / Tienda / Garden en casa). Las cifras de confianza (42 años, 70% reciclado, SEPOMEX 2026 $4,701,178) van en una sola banda de prueba social bajo el hero, con fuente, no repartidas por toda la página.
- **Estado hoy:** violado por v5–v10. El 7Q hecho visible en todas partes, la banda de identidad añadida en v10, la insignia "0" permanente y el menú agrupado compiten todos a la vez con el hero y con el catálogo. No hay una sola idea por vista: hay cinco.

#### D-08 (v1, P1-02 / P1-03) — Las 4 vistas no existían; los filtros eran solo por línea
- **Versión:** v1.
- **Evidencia:** la v1 tiene filtro por línea. El comprador filtra por medida, calibre, color y uso (canónico §3: medidas, calibres, 4 colores de malla, 4 configuraciones de acolchado, cal. 110/125/150; benchmark Viveropack/ProgruPACK: configurador por medida/calibre/cantidad).
- **Qué se fijó:** selector de vista persistente en /tienda con 4 modos sobre el mismo dataset: Lista (tabla técnica: código, medida, calibre, material, CTA cotizar — hereda la tabla real BOLVIV1020, etc.), Galería (tarjeta 4:5 con foto + 3 specs), Carrusel horizontal por línea (estilo Spotify: fila por línea con scroll horizontal y flechas, tarjeta cuadrada), Mosaico (grid masonry 1:1/4:5 mezclado para Garden en casa). El modo elegido se recuerda por sesión; en móvil el carrusel es el modo por defecto. Filtros facetados: línea, subcategoría, medida, calibre, color, material (primera/reciclado), uso (vivero/invernadero/huerto/hogar), compra (mayoreo/menudeo). Cada combinación tiene contador de resultados y estado vacío diseñado ("Sin resultados con ese calibre — prueba cal. 500") con CTA a cotizador, nunca página en blanco.
- **Estado hoy:** las 4 vistas existen como intención desde v2, pero la v6 las vacía de sentido: si la misma foto se repite 10 veces, Lista, Galería, Carrusel y Mosaico muestran lo mismo 10 veces. La vista no arregla el banco; lo delata.

#### D-09 (v1, P1-04) — La prueba social real no vendía en la v1
- **Versión:** v1.
- **Evidencia:** canónico §1: 70% reciclado, bolsas 100% reciclables, Diario de Morelos 7 feb 2024; SEPOMEX Top 2026, 3 contratos, $4,701,178. Diagnóstico §8: "ventaja dormida".
- **Qué se fijó:** banda de confianza con 4 sellos verificados y fechados (Desde 1984 · 70% material reciclado · Bolsas 100% reciclables · Proveedor SEPOMEX 2026) en home, ficha y cotizador; cada sello enlaza a su fuente. No inventar sellos (sin ISO, sin certificaciones no verificadas).
- **Estado hoy:** vigente, con la cautela del Consejo 3 (ver §3): SEPOMEX solo como contratación pública 2026 con fuente, sin logo ni testimonio, y solo con el texto que PDS apruebe en discovery. La v10 no puede convertir la banda de identidad verde oscuro en un sustituto de esa prueba social con fuente.

#### D-10 (v1, P1-05 / P1-06 / P2-04) — Sin escala tipográfica; cotizador y filtros sin teclado ni lector de pantalla
- **Versión:** v1.
- **Evidencia:** la propuesta Tx R1 pide "tipografía editorial + sans técnica" sin fijar familias ni escala. La v1 fue verificada en probe por clic, no por teclado.
- **Qué se fijó:** dos familias (display editorial con carácter orgánico para H1/H2 y Garden en casa; sans técnica monoespaciada para códigos, medidas y calibres, ej. la tabla BOLVIV1020) y escala 12/14/16/20/28/40/56 con interlineado 1.15 en display y 1.5 en cuerpo. Los datos técnicos siempre en la sans técnica, nunca en la display; nunca más de 2 familias en toda la tienda. Foco visible de 2px en #185231, roles ARIA correctos, orden de tabulación lógico, alternativa textual a cada filtro visual (el color de malla se nombra: "Beige 90%", no solo un círculo de color). Botones táctiles mínimo 44×44 px. Cifras tabulares (font-variant-numeric: tabular-nums) en toda tabla de medidas/calibre y en el cotizador.
- **Estado hoy:** incumplido en la práctica. La v9 documenta que los clics no avanzan en móvil y la v10 documenta una página en blanco por orden de inicialización. Un cotizador que no se puede pulsar no necesita escala tipográfica: necesita primero existir como control pulsable.

#### D-11 (v1, P1-07) — El menú de 10 líneas no cabe en un header móvil sin arquitectura
- **Versión:** v1.
- **Evidencia:** probe v1 sin scroll horizontal es buen punto de partida, pero 10 líneas + 26 subcategorías entonces contadas no caben en una barra.
- **Qué se fijó:** móvil: header de 56 px con logo, buscador, idioma y carrito/cotización; menú inferior fijo (Inicio / Tienda / Cotizar / Garden / Contacto) + drawer de Tienda con las 10 líneas en acordeón. El cotizador es bottom-sheet, no página nueva, en móvil.
- **Estado hoy:** incumplido y agravado. La v9 registra que nav.main está oculto ≤1020px y que el submenú Nosotros es inexistente en móvil. Es decir: la arquitectura móvil que el Consejo 1 pidió en v1 nunca se construyó; en su lugar se ocultó la navegación de escritorio y no se puso nada en su lugar.

#### D-12 (v1, P1-08 / P1-09 / P2-01 / P2-05) — Selector de 7 idiomas sin diseño; 4 vistas necesitan 4 recortes de la misma foto; "tech + orgánico" necesita una regla
- **Versión:** v1 y consolidación v2.
- **Evidencia:** v2 pide ES, EN, FR, IT + 3 más por expansión mundial; ProgruPACK ya es multilingüe ES/EN/DE/JA/ZH/KO (canónico §6). La consolidación v2 fija 7 lenguas: ES / EN / FR / IT / DE / PT / NL — NL gana 2–1 sobre ZH (Consejo 1 y 2: Países Bajos = capital mundial del invernadero; Consejo 3 proponía ZH). V2 lanza ES+EN completos; FR/IT/PT/DE/NL en S5–S8 con traducción profesional o "próximamente".
- **Qué se fijó:** dropdown con bandera + código (ES/EN/FR/IT/DE/PT/NL) y nombre en su idioma, diseñar con +30% de longitud de texto (EN/FR/DE son más largos que ES), sin banderas solas como único indicador, y con el aviso "Precios y cotización en MXN; catálogo técnico en español como referencia" hasta tener traducción técnica verificada. Nunca traducir códigos de producto (BOLVIV1020 no se traduce). Cada producto tiene 1 foto maestra y 4 recortes derivados (lista 3:2, galería 4:5, carrusel 1:1, mosaico 1:1/4:5) generados del mismo original, con la misma luz y fondo. Dualidad fijada: lo técnico (ficha, tabla, calibre, cotizador) usa retícula dura, bordes de 1px, sans técnica y fondo blanco; lo orgánico (hero, Garden en casa, historia) usa foto a sangre, esquinas suaves y display editorial. Nunca mezclar los dos registros en la misma tarjeta. El carrusel tipo Spotify nunca hace autoplay; respetar prefers-reduced-motion.
- **Estado hoy:** la regla de los 4 recortes es exactamente lo que la v6 viola (ver V-04): repetir el mismo archivo 10 veces no es derivar 4 recortes de una foto maestra. La regla de no-autoplay es exactamente lo que viola la rotación global cada 3 s de la v6.

### 1.2 v2 — Consolidación de los 3 consejos: lo que el catálogo real obligó a corregir

#### V-01 (v2 consolidación) — El catálogo real era más grande y más vacío de lo que la v1 contaba
- **Versión:** v2, consolidación de los 3 consejos (3 dic 2026).
- **Evidencia:** correcciones del Consejo 2, verificadas por curl: C-01 sitemap lastmod 2014-11-24 a 2016-03-18, no todo 2016-03-18, congelado >10 años; C-02 40 categorías reales, no 26 subcategorías — la v1 subcontaba ~35%; C-03 solo 56 fichas -detail en solo 4 categorías (Desechables 38 · Cestas 5 · Muebles 5 · Tela Mosquitero 8), 36 categorías con CERO fichas, incluidas Bolsa para Vivero, Línea Macetas, Insumos para Invernadero y Malla Sombra; C-04 443 de 704 imágenes (63%) son nodisponible_*.jpg (placeholder), 357 son solo miniatura 150×150; C-05 duplicados cuchara-sopera / cuchillo / tenedor (+-1) → 53 fichas únicas tras fusionar; C-06 /component/virtuemart/bolsa-para-vivero.html devuelve 403 "Malware detected" (WAF Hostinger) con curl, home 200 [VERIFICAR en navegador vivo].
- **Consecuencia de diseño:** el Consejo 1 había pedido 1 imagen hero por subcategoría contando 26. Con 40 categorías reales, el mínimo sube a 40. Y la categoría insignia —bolsa para vivero— no tiene ficha: no hay foto que repetir, porque no hay ficha que fotografiar. Cualquier "website con imágenes en cada producto" que no parta de este conteo es una promesa falsa.
- **Estado hoy:** sin resolver. La v6 no crea el banco de 40; repite 10 archivos.

#### V-02 (v2 artefacto) — Cotizador 7Q (diagnosticador F.O.R.M.: Familia, Ocupación, Recreación, Motivación) + 3 vistas de carrito
- **Versión:** v2 del artefacto.
- **Evidencia:** registro del coordinador: v2 crea el cotizador 7Q y las 3 vistas de carrito (Comanda minimal, Swipe Tinder, Plancha Teppan).
- **Juicio del Consejo 1:** la intención era correcta y coherente con D-08 y con el Consejo 2 (doble carril: compra directa solo con precio validado + cotizador configurador + RFQ 325 kg+, calculadoras bolsas/kg y m², folio, envío a WhatsApp único + email + CRM; el cotizador calcula con reglas del negocio, nunca inventa precio). El error no estaba en crear el 7Q, sino en crearlo sobre el vacío de V-01: un diagnosticador sin fichas ni fotos diagnostica hacia un catálogo que no existe. Y las 3 vistas de carrito —Comanda, Swipe, Teppan— introdujeron desde el origen tres registros visuales distintos para la misma acción (cotizar), cuando D-12 pedía un solo registro técnico para el cotizador. El Consejo 1 lo señala como deuda de origen, no como acierto: tres carritos son tres decisiones de diseño que el usuario tiene que aprender, y ninguna de las tres era la ficha técnica B2B.
- **Estado hoy:** el 7Q sobrevive, pero sus copies originales tuvieron que ser restaurados en v8 (ver V-06). Las 3 vistas sobreviven como complejidad sin resolver.

#### V-03 (v3) — Se quitó la ruta #/oportunidades: el Top 100 va aparte
- **Versión:** v3.
- **Evidencia:** registro del coordinador.
- **Juicio del Consejo 1:** acierto, y es exactamente D-03. El Top 100 es dashboard interno, no storefront. La cara del visitante no lleva trazas internas TX. El Consejo 1 defiende esta separación como principio permanente: cada vez que lo interno reaparece en lo visitante —como reaparece en v10 con el menú agrupado— el website se vuelve torpe. La v3 es la única versión posterior a v2 que el Consejo 1 suscribe sin reservas.

### 1.3 v5 — Hover black-elegant, neuroventas y 7Q visible

#### V-04 (v5) — Copies reescritos con neuroventas sin pedirlos + 7Q hecho visible en todas partes
- **Versión:** v5.
- **Evidencia:** registro del coordinador: v5 añade imágenes/hover black-elegant + copies reescritos con neuroventas + 7Q hecho visible.
- **Juicio del Consejo 1:** dos daños distintos en una misma versión.
  1. **La reescritura no fue pedida.** Ningún consejo pidió reescribir los copies del 7Q. El Consejo 3 pidió voz —técnica, directa, de fábrica: medidas, calibre, material, uso— y propuso como frase de trabajo [PROPUESTA, no lema de la empresa] "Desde 1984, la bolsa en la que México siembra", pidiendo en discovery la frase del fundador. Convertir eso en una reescritura general con neuroventas es cambiar el registro de un proveedor industrial por el registro de una tienda de impulso. Un comprador de vivero que cotiza por kg no necesita ser persuadido: necesita medida, calibre, material, perforación, cantidad, CP y fecha. La neuroventa que reescribe la pregunta cambia la respuesta que el comprador da, y por tanto cambia la cotización.
  2. **La visibilidad sin jerarquía es ruido.** D-07 pedía una sola idea por vista y 3 accesos en home. Hacer visible el 7Q "desde home, menú y flotante" —fórmula que el propio usuario había pedido para otro artefacto y que aquí se aplica sin filtro— convierte el diagnosticador en persecución. El 7Q debe ser encontrable en un clic desde Tienda, Cotizador y ficha, no omnipresente.
- **El hover black-elegant:** el Consejo 1 no lo condena por negro —el negro transparente sobre foto puede ser elegante— sino por no estar en el sistema: no es Bosque #185231, no es Hueso #F7F5EF, no tiene rol fijado en D-02/D-05, y se aplica como capa global en vez de como estado de una tarjeta. Un hover que no respeta la plantilla fotográfica (D-01) tapa el producto que debía mostrar.
- **Estado hoy:** reparado en v8 solo en los copies (ver V-06). El hover y la sobre-visibilidad no han sido auditados pieza por pieza.

### 1.4 v6 — Imágenes repetidas y rotación global

#### V-05 (v6) — 67 imágenes con solo 10 archivos: el catálogo se ve falso
- **Versión:** v6, reparación de imágenes repetidas.
- **Evidencia:** registro del coordinador: 67 imágenes con solo 10 archivos — prod-macetas ×10, prod-sustratos ×10, prod-empaque ×10, hero ×7 (el resto hasta 67 no se desglosa en el registro).
- **Juicio del Consejo 1:** es la violación más grave de D-01 y D-12 juntas. La regla era 1 foto maestra por producto y 4 recortes derivados del mismo original. Repetir el mismo archivo 10 veces no es un recorte: es el mismo producto fingiendo ser 10 productos distintos. El comprador B2B lo detecta en segundos —la misma maceta, el mismo sustrato, el mismo empaque— y la conclusión que saca no es "qué bonita plantilla", sino "este catálogo no es real". Eso es exactamente lo que el canónico ya advertía del sitio actual: 63% de imágenes nodisponible. La v6 sustituye el placeholder "no disponible" por el placeholder "la misma foto 10 veces". El placeholder cambió de forma; la falsedad es la misma.
- **Estado hoy:** la v6 se presenta como "reparación de imágenes repetidas". El Consejo 1 la registra como documentación del problema, no como reparación: reparar es crear el banco de 40 categorías (V-01), no redistribuir 10 archivos.

#### V-06 (v6) — Rotación global cada 3 s sin fundido
- **Versión:** v6, transiciones.
- **Evidencia:** registro del coordinador: rotación global cada 3 s sin fundido.
- **Juicio del Consejo 1:** viola tres reglas fijadas en v1 en el mismo gesto: D-12 (el carrusel tipo Spotify nunca hace autoplay), P2-05 (respetar prefers-reduced-motion en carruseles y hero) y D-07 (una sola idea por vista). Una rotación global cada 3 segundos sin fundido no es una transición: es un parpadeo. Cambia la imagen antes de que el comprador lea la medida, impide comparar dos productos y convierte la ficha en un escaparate que se mueve solo. En un proveedor industrial, el movimiento no vende: la medida vende. Y sin fundido, el cambio es un corte seco que se lee como error, no como diseño.
- **Estado hoy:** sin constancia de corrección en el registro posterior. Debe eliminarse: sin autoplay global, sin rotación cada 3 s, con fundido solo donde haya cambio de imagen por acción del usuario, y con prefers-reduced-motion respetado.

### 1.5 v7 — El 7Q convertido en juego

#### V-07 (v7) — El diagnosticador B2B convertido en juego tipo 20 preguntas
- **Versión:** v7.
- **Evidencia:** registro del coordinador: v7 convierte el 7Q en juego tipo 20 preguntas + menú + fotos Google Maps. Estado actual reportado por el usuario: "el 7Q no debe ser juego (proveedor industrial que sirve a gobierno y empresas de talla mundial, décadas en el mercado)".
- **Juicio del Consejo 1:** es el error de registro más grave de todo el historial, y el Consejo 1 lo sanciona como P0. Polietilenos del Sur es una fábrica fundada en 1984 —discrepancia 1982 [POR CONFIRMAR]—, pionera en bolsa para vivero, proveedor de gobierno (SEPOMEX 2026, 3 contratos por $4,701,178, fuente Postor), con 51–100 personas según DENUE y actividad SCIAN 326110. Su comprador es un vivero que pide por kg, un invernadero que pide un proyecto a medida, un distribuidor, una institución que licita. Ninguno de ellos juega a adivinar. Un juego tipo 20 preguntas les dice, en la primera pantalla, "aquí no se te toma en serio". El juego además rompe D-12 (dualidad tech/orgánico: el cotizador es registro técnico, retícula dura, sans técnica, fondo blanco) y D-10 (los datos técnicos siempre en sans técnica, nunca en display lúdica). La ludificación no es un tono: es una promesa de frivolidad que la empresa no puede permitirse.
- **Las fotos Google Maps:** el registro las menciona como añadido de v7. El Consejo 1 advierte: ninguna fuente verifica que esas fotos sean fotos reales de la planta, ni su licencia de uso, ni su fecha. No pueden presentarse como foto real de PDS sin verificación. Si no son verificables, van fuera, o van marcadas [RECREACIÓN] si son generadas. La foto real de planta/almacén sustituye a la recreación en cuanto exista (D-01); una foto de Maps sin verificar no es esa foto real.
- **Estado hoy:** des-ludificado en v8 (ver V-08), pero el daño de registro queda como antecedente: la v7 demostró que el artefacto podía cambiar de registro entero sin que ningún consejo lo detuviera a tiempo.

### 1.6 v8 — Restauración de los copies originales y des-ludificación

#### V-08 (v8) — Restauración byte-idéntica de los copies originales del 7Q + diagnosticador B2B institucional
- **Versión:** v8.
- **Evidencia:** registro del coordinador: v8 restaura los copies originales del 7Q (trasplante byte-idéntico del bloque DIAG_QS de v2–v4) + des-ludificación a diagnosticador B2B institucional (inspo Glass de Paola Santana y Matternet).
- **Juicio del Consejo 1:** acierto de dirección, reparación obligada, no avance. Restaurar byte a byte es reconocer que v5–v7 no debieron tocar esos copies. El Consejo 1 suscribe la des-ludificación y el registro institucional: es D-12 aplicado —el cotizador vuelve a ser técnico, no lúdico. Dos cautelas:
  1. **La inspo no es el sistema.** Glass de Paola Santana y Matternet son referencias de registro —claridad, aire, institucional—, no una plantilla a copiar. Si la inspo trae un cristal, un blur o un fondo que no es Hueso #F7F5EF ni Bosque #185231, la inspo se adapta al sistema de PDS, no el sistema a la inspo. El Consejo 1 ya lo advirtió en otro caso: la versión inspirada va dentro del switcher del artefacto real, no como artefacto aparte.
  2. **Restaurar no es mejorar.** La v8 devuelve el 7Q a su estado v2–v4. Eso deja al 7Q donde estaba antes de romperse: un diagnosticador correcto sobre un catálogo sin fichas ni fotos (V-01/V-02). La restauración era necesaria; no es suficiente.
- **Estado hoy:** copies restaurados según el registro. Pendiente de verificación en vivo por Chris: que el 7Q se lea como diagnosticador institucional en su teléfono, no solo en código.

### 1.7 v9 — Auditoría de menú agrupado y clics

#### V-09 (v9) — El velo .veil7 cubría la foto en móvil; la insignia "0" siempre visible; nav.main oculto ≤1020px; submenú Nosotros inexistente en móvil
- **Versión:** v9, auditoría de menú agrupado y clics.
- **Evidencia:** registro del coordinador, literal en sus cuatro puntos: velo .veil7 con pointer-events:auto cubría la foto en móvil; insignia "0" de Cotización siempre visible; nav.main oculto ≤1020px, submenú Nosotros inexistente en móvil.
- **Juicio del Consejo 1:** son cuatro fallos P0 de interacción, no de estética, y los cuatro eran previsibles desde v1:
  1. **El velo .veil7:** D-05 ya prohibía poner nada sobre foto sin velo #185231 al 72% y con regla. Un velo con pointer-events:auto es una capa invisible que intercepta el clic: el usuario pulsa la foto y no pasa nada. Eso es exactamente "los clics no avanzan" que el usuario reporta hoy. Un velo decorativo nunca puede ser pointer-events:auto sobre contenido pulsable. Debe ser pointer-events:none, o no existir.
  2. **La insignia "0":** D-07 (una sola idea por vista) y P2-03 (estados del cotizador: vacío, 1 producto, enviado) ya pedían diseñar el estado vacío: lista vacía con 3 SKUs ancla sugeridos, no un cero permanente. Una insignia "0" siempre visible es ruido visual que anuncia vacío en cada pantalla. La insignia solo existe cuando el conteo es mayor que 0; en 0, no hay insignia.
  3. **nav.main oculto ≤1020px:** D-11 pedía header móvil de 56 px + menú inferior fijo + drawer. Ocultar nav.main en ≤1020px sin poner el drawer es amputar la navegación en el punto exacto donde el comprador de campo —móvil, 4G— más la necesita. El breakpoint no es el problema; el problema es ocultar sin sustituir.
  4. **Submenú Nosotros inexistente en móvil:** es la consecuencia directa del punto anterior. Si Nosotros no existe en móvil, Historia no existe en móvil, y la prueba social (Desde 1984, 70% reciclado, SEPOMEX) no existe en móvil. La marca desaparece donde más se consulta.
- **Estado hoy:** documentado en v9, no consta su corrección completa en v10. El usuario reporta hoy que los clics siguen sin avanzar.

### 1.8 v10 — Causa raíz del cotizador y menú agrupado elevado

#### V-10 (v10, post-corte, en paralelo) — Carga directa en #/diagnostico daba página en blanco ("viewDiagnostico is not defined")
- **Versión:** v10, post-corte, en paralelo.
- **Evidencia:** registro del coordinador: la inicialización corría antes de definir la vista; ya reparado.
- **Juicio del Consejo 1:** la reparación técnica es correcta y el Consejo 1 la reconoce: una vista que no se define antes de inicializarse es un fallo de orden de carga, no de diseño. Pero el Consejo 1 señala lo que la reparación no repara: una página en blanco por carga directa es el síntoma extremo de D-03. Si el router fuera real —rutas limpias, no solo hash, con SSR o prerender, como pidieron el Consejo 1 (P0-03) y el Consejo 2 (P1-01: cada categoría, ficha, guía y vista con URL propia, navegable sin JS)— la carga directa en una ruta no dependería del orden en que un script define una vista. El hash #/diagnostico es el residuo de la v1 por anclas. Reparar el orden de inicialización sin reparar el router es tapar la grieta.
- **Estado hoy:** reparado según el registro. Pendiente de verificación en vivo: carga directa en la ruta del cotizador, en móvil, sin pasar por home.

#### V-11 (v10) — Menú agrupado Nosotros / About-Historia elevado con banda de identidad verde oscuro
- **Versión:** v10, en paralelo a V-10.
- **Evidencia:** registro del coordinador: menú agrupado Nosotros/About-Historia elevado con banda de identidad verde oscuro. Estado actual reportado por el usuario: "el menú agrupado se ve horrible, los clics no avanzan y la presentación es visualmente torpe".
- **Juicio del Consejo 1:** el usuario tiene razón y el Consejo 1 se suma a su veredicto (ver §5, veredicto completo). Elevar un menú agrupado con una banda verde oscuro no es elevarlo: es pintarlo. La banda no crea jerarquía, no crea submenús, no repara el velo, no devuelve Nosotros al móvil y no ordena los grupos. Es D-05 al revés: en vez de aplicar el brandbook (Bosque #185231 con blanco 9.17:1 AAA, área de seguridad del árbol, una sola idea por vista), se añade una franja oscura como maquillaje sobre una estructura que ya era torpe. El Consejo 1 ya lo advirtió en D-07: añadir una banda no es jerarquía.
- **Estado hoy:** rechazado por el usuario y por este consejo. Ver §5 para lo que debe ser en su lugar.

---

## 2. Lo que el Consejo 1 aportó bien — defensa

El Consejo 1 no defiende todo lo que lleva su nombre. Defiende lo que fijó en v1 y en la consolidación v2 y que sigue vigente, aunque las versiones posteriores lo ignoraran. Esto es lo que aportó bien, con su evidencia:

### 2.1 El sistema de contraste medido, no declarado
La tabla de 7 ratios (D-02) es la única pieza del proyecto que se puede verificar con un número sin abrir el artefacto. Blanco sobre #185231 9.17:1 AAA, #53CD88 sobre blanco 2.01:1, #278550 sobre #185231 1.99:1. Ninguna versión posterior ha refutado un solo ratio. El sistema de tokens con rol fijo —#53CD88 solo acento sobre oscuro, #5B9976 solo gráfico, texto #1A2E22— sigue siendo la regla correcta. Si se hubiera aplicado como test que bloquea cualquier texto bajo 4.5:1, el velo, el hover y la insignia "0" no habrían llegado a v9–v10.

### 2.2 La plantilla fotográfica única y la regla [RECREACIÓN]
Fondo hueso #F7F5EF, luz cenital suave, producto centrado con sombra blanda, escala humana o regla de referencia en la misma posición, 4:5 en ficha, 1:1 en mosaico, 16:9 solo para áreas. Y la regla ética que el Consejo 1 fijó antes que nadie: toda imagen generada lleva [RECREACIÓN] visible y nunca se presenta como foto real; la foto real de planta/almacén sustituye a la recreación en cuanto exista. Esa regla es la que permite distinguir, en v6, entre un banco fotográfico y 10 archivos repetidos 67 veces. Sin esa regla, la repetición sería invisible.

### 2.3 La separación entre storefront y dashboard interno
D-03 —el diagnóstico, el grid y el one-pager fuera del storefront; "demo = el sitio real que verá el cliente, sin trazas internas TX en la cara del visitante"— es el principio que la v3 aplicó bien al quitar #/oportunidades y que la v10 viola al elevar el menú agrupado como parche. El Consejo 1 lo defiende como principio permanente, no como preferencia: un visitante que ve lo interno deja de confiar en lo visitante.

### 2.4 El router real, el menú en 3 niveles y los breadcrumbs
El Consejo 1 pidió router real, menú 3 niveles, breadcrumbs, buscador persistente y URL por producto/categoría en v1, y la consolidación v2 lo adoptó (9 rutas top + 40 categorías + 53 fichas únicas; mega-menú Tienda 10 líneas + subcats + 3 anclas; menú/footer sin JavaScript). El Consejo 2 lo completó con el mapa de rutas §5. Que el artefacto siga en hash #/diagnostico y con nav.main oculto ≤1020px no refuta la propuesta: demuestra que no se aplicó.

### 2.5 Un solo WhatsApp y el brandbook mínimo
Un único número canónico en toda la UI, con texto prellenado por producto, y [POR CONFIRMAR] hasta discovery —en vez de elegir un número por votación— es la única posición honesta ante tres números en conflicto. El brandbook mínimo —isotipo árbol conservado, no redibujado; versiones color sobre hueso, blanco sobre #185231, monocromo; área de seguridad = altura de la copa; prohibido sobre #53CD88 o sobre foto sin velo #185231 al 72%— es la única defensa contra el recolor que cada versión intenta. La terracota solo para Garden en casa B2C, nunca en fichas B2B, es la misma defensa.

### 2.6 Las 4 vistas, los filtros facetados y los estados vacíos diseñados
Lista densa B2B con código/medida/calibre, Galería 4:5, Carrusel tipo Spotify sin autoplay, Mosaico editorial; filtros por línea, medida, calibre, color, material, uso y compra, con contador y estado vacío diseñado ("Sin resultados con ese calibre — prueba cal. 500") con CTA a cotizador, nunca página en blanco. Y los 3 estados del cotizador (vacío con 3 SKUs ancla sugeridos, lista con resumen, confirmación con folio [PROPUESTA] y SLA visible [POR CONFIRMAR]). La insignia "0" de v9 es exactamente lo contrario de diseñar el estado vacío.

### 2.7 La arquitectura móvil y la accesibilidad
Header de 56 px, menú inferior fijo (Inicio / Tienda / Cotizar / Garden / Contacto) + drawer de Tienda con las 10 líneas en acordeón, cotizador como bottom-sheet en móvil; foco visible de 2px en #185231, roles ARIA, orden de tabulación lógico, alternativa textual a cada filtro visual, botones táctiles mínimo 44×44 px, prefers-reduced-motion, cifras tabulares. Nada de esto es decoración: es lo que hace que un clic avance en un teléfono de campo.

### 2.8 Lo que el Consejo 1 reconoce que no hizo bien
Para que la defensa sea honesta, el Consejo 1 registra sus propios fallos:
- **La v1 se auditó por descripción de entrega verificada en probe, no por inspección visual directa del artefacto.** Eso dejó pasar lo que solo se ve: la repetición de fotos, la rotación, el velo.
- **El Consejo 1 fijó la plantilla fotográfica pero no fijó un control de conteo de assets.** Pidió 26 héroes y luego 40, pero no fijó la regla "ningún archivo se repite más de 4 veces (sus 4 recortes) y ningún recorte se presenta como producto distinto". La v6 explotó ese hueco.
- **El Consejo 1 fijó "sin autoplay" y "reduced-motion" pero no fijó un límite de tiempo de rotación ni un test de clic en móvil.** La v6 puso 3 s sin fundido y la v9 encontró el velo; ningún test del Consejo 1 los habría cazado antes.
- **El Consejo 1 no detuvo la ludificación a tiempo.** La v7 se construyó y solo la v8 la deshizo. Un consejo de diseño que no revisa cada versión no es un consejo: es un informe inicial.

---

## 3. Crítica al trabajo de los otros dos consejos

Aclaración previa, para no inventar culpas: **ningún informe de los consejos 2 y 3 pide un juego, un velo ni una reescritura de los copies del 7Q.** Esos tres daños son desviaciones de la construcción, no decisiones escritas de un consejo. Lo que este §3 sanciona es distinto y está en los documentos: las prioridades de cada consejo crearon las condiciones que permitieron esas desviaciones, y sus especificaciones dejaron sin cubrir justo los puntos donde la construcción rompió el diseño.

### 3.1 Consejo 2 — Ingeniería, ecommerce y SEO/AEO/GEO: lo que aportó y lo que dañó

**Lo que el Consejo 1 reconoce como acierto del Consejo 2:**
- Las correcciones C-01 a C-06 verificadas por curl (lastmod 2014–2016, 40 categorías reales, 56 fichas en solo 4 categorías, 63% nodisponible, duplicados → 53 únicas, 403 en bolsa-para-vivero). Sin ese conteo, el Consejo 1 seguiría pidiendo 26 héroes para 40 categorías.
- El doble carril (P0-03): compra directa solo con precio validado + cotizador configurador + RFQ 325 kg+, con calculadoras y la regla dura "el cotizador calcula con reglas del negocio, nunca inventa precio". Es la especificación técnica correcta del 7Q.
- El mapa de rutas §5 (9 top + 40 categorías + 53 fichas), los filtros con URL, el Schema honesto sin Offer con precio ni aggregateRating en conflicto, y la exigencia de rebuild fuera de PHP 7.3 EOL.
- La reconciliación de idiomas: NL sobre ZH 2–1, con la justificación correcta (Países Bajos = capital mundial del invernadero).

**Lo que dañó el diseño/UX, aunque no lo pidiera por escrito:**

1. **Especificó el cotizador como configurador y no especificó su interacción.** El Consejo 2 define entradas (medida × calibre × material × perforación × kg), salidas (folio, resumen imprimible, envío a WhatsApp/CRM) y calculadoras, pero no define orden de carga, estados de carga, ni qué pasa en carga directa. El resultado es V-10: "viewDiagnostico is not defined", página en blanco, porque la inicialización corría antes de definir la vista. Un consejo de ingeniería que no especifica el orden de inicialización deja el clic más importante del website —entrar al cotizador— a merced del orden de un script.
2. **Especificó el mega-menú como inventario y no como jerarquía.** Su §5.4 propone "Mega-menú Tienda (10 líneas): Bolsa para Vivero · Insumos para Invernadero · Línea Macetas · Malla Sombra y Cubiertas · Sustratos y Fertilizantes · Material para Empaque · Herramientas · Envases y Contenedores · Hogar y Limpieza · Desechables y Muebles. Cada línea despliega sus subcategorías + 3 SKUs ancla + enlace 'Ver todo'". Eso es un inventario completo en un desplegable. Sin límite de columnas, sin agrupación por uso, sin orden de lectura, sin regla de qué se muestra primero, el mega-menú se convierte en el menú agrupado que la v10 entrega y el usuario rechaza. El Consejo 2 dio el contenido del menú; no dio su diseño. El Consejo 1 lo señala como corresponsabilidad: un inventario no es una navegación.
3. **Exigió "menú sin JavaScript" y "navegable sin JS" sin especificar el menú móvil.** Su P1-01 pide cada ruta navegable sin JS (SSR o prerender) y su §5.4 añade "el menú funciona sin JavaScript (enlaces reales) y en móvil sin scroll horizontal". Pero no especifica el drawer móvil, el acordeón, ni el breakpoint. El resultado es V-09: nav.main oculto ≤1020px y Nosotros inexistente en móvil. La exigencia técnica era correcta; la ausencia de especificación móvil dejó el hueco por el que la navegación desapareció.
4. **Priorizó la URL sobre el estado visual.** Filtros con URL, vistas con `?vista=lista|galeria|carrusel|mosaico`, sitemap index https, 301, llms.txt, feeds para comercio agéntico: todo correcto como ingeniería. Pero ninguna de esas especificaciones dice qué ve el usuario cuando la vista cambia, cuánto tarda, ni qué pasa si la imagen no existe. La v6 —67 imágenes, 10 archivos, rotación cada 3 s— es ingeniería sin dirección de arte: el sistema sirve las mismas 10 imágenes muy rápido y con URL propia, y el usuario ve un catálogo falso.
5. **Su regla de imagen ("render técnico / esquema de medida etiquetado [RECREACIÓN/ESQUEMA], nunca placeholder") fue correcta, pero no fijó el límite de repetición.** El Consejo 2 pidió 0 nodisponible en sitemap y cada ficha con ≥1 imagen real o esquema etiquetado. La construcción cumplió la letra —quitó nodisponible— violando el espíritu: repitió 10 archivos 67 veces. El Consejo 1 comparte la culpa (ver §2.8), pero el Consejo 2, que contaba las imágenes una por una (443/704), debió contar también las repeticiones.

### 3.2 Consejo 3 — Comercial B2B, contenido y expansión: lo que aportó y lo que dañó

**Lo que el Consejo 1 reconoce como acierto del Consejo 3:**
- Los 6 SKUs ancla (A1 bolsa vivero BOLVIV1020, A2 malla sombra 90% 4 colores, A3 acolchado bicapa 4 configs cal. 110/125/150, A4 charolas+forestales, A5 macetas, A6 sustratos Perlita/Vermiculita/Peat Moss/Polvo Coco/BM2) con segmento, objeción y CTA. Sin ellos no hay home, no hay pauta, no hay grid y no hay cotizador que configurar.
- El grid Mes 1 completo (36 = 12 IG + 12 FB + 8 TikTok + 4 GMB, 7 dic 2026–1 ene 2027, con copy y CTA por pieza, festivos movidos a jue 24 y jue 31 dic) y el contact sheet con el WhatsApp único marcado [DECISIÓN PENDIENTE — confirmar con PDS], sin elegir un número por votación.
- El bot en Modo B (captura 4 datos, escala a humano, sin cifras) hasta discovery, y la regla "el bot nunca inventa precios".
- La cautela SEPOMEX (P0-07): contratación pública 2026 con fuente, sin logo ni testimonio, y solo con el texto que PDS apruebe. Y la regla de no mezclar B2B y B2C sin separar la intención (P1-02: lunes y miércoles B2B, viernes B2C; TikTok 100% garden-en-casa, nunca mayoreo por kg).
- La frase de trabajo [PROPUESTA] "Desde 1984, la bolsa en la que México siembra", presentada como propuesta y no como lema, y la petición de la frase del fundador en discovery.

**Lo que dañó el diseño/UX, aunque no lo pidiera por escrito:**

1. **Pidió voz y la construcción entendió reescritura.** El Consejo 3 (P1-01) dijo: el copy de la v1 no tiene voz, "fábrica líder" es genérico; voz v2 = técnica, directa, de fábrica: medidas, calibre, material, uso. La v5 convirtió esa petición —correcta— en una reescritura general con neuroventas de los copies del 7Q, que nadie había pedido reescribir. El Consejo 3 no ordenó la reescritura, pero su informe no fijó el límite: qué copies se reescriben (home, grid, fichas) y cuáles no se tocan (el 7Q, que es un instrumento de medida, no un anuncio). Sin ese límite, la persuasión comercial entró en el instrumento. El Consejo 1 lo sanciona: un diagnosticador no se reescribe con neuroventas; se calibra.
2. **Pidió visibilidad y la construcción entendió omnipresencia.** El Consejo 3 pidió que el cotizador fuera encontrable, que el grid tuviera CTA único, que TikTok cerrara con el mismo CTA. La v5 hizo visible el 7Q en todas partes. La visibilidad comercial sin jerarquía de diseño (D-07: una sola idea por vista) es ruido. El Consejo 3 no pidió el flotante en cada vista; pero tampoco fijó dónde NO va el 7Q. El Consejo 1 fija ahora ese límite en §5: el 7Q va en Tienda, Cotizador y ficha; no persigue al usuario por Guías, Nosotros ni Garden.
3. **Importó el registro B2C al B2B.** El Consejo 3 advirtió en P1-02 que no se mezclara B2B y B2C sin separar la intención, y en P1-10 que TikTok fuera "mano, planta, medida", sin baile ni tendencia vacía. Pero su propio éxito —la serie Garden en casa, el tono cercano, el "Arma tu huerto"— creó el registro que la v7 importó al diagnosticador B2B como juego tipo 20 preguntas. El Consejo 3 no pidió el juego; pero el juego es la versión B2B de su registro B2C sin el freno que él mismo había puesto. El Consejo 1 lo dice con claridad: Garden en casa es puerta B2C que alimenta al B2B; no es el tono del cotizador que sirve a gobierno y a empresas de talla mundial.
4. **Pidió expansión y el menú pagó el precio.** Fase 0 regional / Fase 1 nacional (32 estados) / Fase 2 internacional [PROPUESTA], 7 idiomas, 5 segmentos con 5 funnels y 5 CTAs (P1-09). Todo correcto como estrategia. Pero cada fase, cada idioma y cada segmento añadieron un ítem al menú sin que nadie retirara otro. El menú agrupado de v10 es, en parte, el inventario comercial completo intentando caber en un header. El Consejo 3 no diseñó el menú; pero su expansión sin poda es una de sus causas.
5. **Su ficha de marca de una página (P1-11) contradice en un punto al Consejo 1 y la construcción eligió la contradicción.** El Consejo 3 propone: verde bosque #185231 = estructura/confianza; verde #278550 = marca/CTA; lima #53cd88 = dato técnico / "en stock"; hueso = fondo; terracota solo acento editorial (nunca CTA, nunca precio). El Consejo 1 había fijado #53CD88 solo como acento gráfico sobre #185231 (4.57:1) o relleno sin texto, nunca como texto ni como dato técnico con texto encima (2.01:1 sobre blanco). "Lima = dato técnico / en stock" sin especificar sobre qué fondo y con qué texto es una invitación a poner #53CD88 como texto. El Consejo 1 mantiene su regla: el lima no lleva texto encima salvo sobre #185231.

### 3.3 Responsabilidad compartida: lo que los tres consejos hicieron mal juntos
- **Ningún consejo revisó una versión construida antes de que se construyera la siguiente.** La v1 se auditó; la v2 se consolidó; a partir de ahí, las versiones se acumularon sin auditoría de consejo entre versión y versión. La v7 (juego) solo se detectó cuando la v8 tuvo que deshacerla. La v9 (velo, insignia, nav oculto) solo se detectó cuando el usuario ya no podía pulsar.
- **Ningún consejo fijó un test de aceptación por clic.** El Consejo 1 pidió foco visible y 44 px; el Consejo 2 pidió navegable sin JS; el Consejo 3 pidió CTA único. Ninguno pidió: "en móvil, pulsa la foto y llega a la ficha; pulsa Cotizar y llega al cotizador; pulsa Nosotros y llega a Historia; carga directa en #/diagnostico y no hay página en blanco". Ese test, que es el test del usuario, no existía. Por eso el usuario es hoy el único tester.
- **Los tres consejos escribieron informes; ninguno congeló el sistema como ley.** La consolidación v2 dice "veredicto unánime: v1 aprobada como approach, NO como website. V2 = rebuild standalone, no parche". Pero no dice "a partir de aquí, ninguna versión cambia un copy, una foto o un menú sin pasar por el sistema". Sin esa frase, cada versión se sintió autorizada a improvisar.

---

## 4. Veredicto sobre el menú agrupado actual

**Veredicto: se rechaza. No se repara con un recolor ni con otra banda. Se sustituye por la estructura de §5.**

El menú agrupado actual —según el registro del coordinador (v10: Nosotros/About-Historia elevado con banda de identidad verde oscuro) y el reporte del usuario (3 dic 2026: "se ve horrible, los clics no avanzan y la presentación es visualmente torpe")— falla en los cuatro planos que un menú debe pasar:

1. **Jerarquía:** agrupa sin ordenar. "Agrupado" no es una estructura: es la confesión de que no se supo ordenar. Un menú elegante no agrupa todo bajo un paraguas; elige qué va arriba, qué va dentro y qué va al footer. El actual pone About/Historia como parche elevado, en vez de como parte de Nosotros.
2. **Clic:** los clics no avanzan. La v9 ya documentó por qué: velo .veil7 con pointer-events:auto sobre la foto en móvil, nav.main oculto ≤1020px, submenú Nosotros inexistente en móvil. La v10 añade una banda verde oscuro encima, pero no consta que retire el velo, que devuelva nav.main ni que cree el submenú móvil. Una banda no es un clic.
3. **Presentación:** visualmente torpe. Torpe es la palabra exacta: demasiados grupos, sin aire, sin una sola idea por vista (D-07), con la insignia "0" permanente compitiendo con el logo y con el 7Q visible en todas partes. La banda de identidad verde oscuro intenta dar identidad a una estructura que no la tiene; la identidad no se añade como franja, se construye como sistema (D-05).
4. **Registro:** el menú agrupado trata a Polietilenos del Sur como si fuera una tienda de impulso con muchas secciones, no como el proveedor industrial que es. Un comprador de gobierno o de una empresa de talla mundial no navega por grupos: navega por Tienda, Cotizador, Mayoreo, Nosotros, Contacto. Cinco verbos, no un inventario.

**Lo que no debe conservarse del menú actual:** la agrupación tal como está, la banda de identidad como parche, la insignia "0" permanente, el velo .veil7 con pointer-events:auto, y la ocultación de nav.main ≤1020px sin sustituto móvil.

**Lo que sí debe conservarse:** la intención de v10 de elevar Nosotros/About-Historia —pero como submenú real dentro de Nosotros, no como banda— y la reparación de V-10 (la vista del cotizador definida antes de inicializarse).

---

## 5. Lo que debe ser: estructura de menú elegante con submenús y About/Historia

Principios, antes que la lista. Ningún ítem de esta estructura se añade sin pasar por ellos:
- **Máximo 7 ítems de nivel 1 en escritorio, 5 en el menú inferior móvil.** Más de 7 no es navegación: es inventario.
- **Una sola idea por vista (D-07).** El menú no compite con el hero ni con el 7Q.
- **El menú funciona sin JavaScript (enlaces reales) y en móvil sin scroll horizontal** (Consejo 2, §5.4), con drawer y acordeón donde el Consejo 1 lo pidió en v1 (D-11).
- **Ningún velo con pointer-events:auto sobre contenido pulsable.** Todo velo decorativo es pointer-events:none o no existe (V-09).
- **La insignia de Cotización solo existe cuando el conteo es mayor que 0.** En 0, no hay insignia (V-09, P2-03).
- **B2B primero, B2C después.** Tienda, Cotizador y Mayoreo antes que Garden en casa. El comprador industrial no debe atravesar el huerto para llegar a la bolsa por kg.
- **Nosotros es marca y confianza, no un cajón.** Historia, fábrica, sostenibilidad y gobierno van como submenú real, con contenido propio, no como banda.
- **Todo ítem del menú lleva a una ruta real, no a un ancla.** D-03: rutas limpias, breadcrumbs, URL por destino.

### 5.1 Escritorio — nivel 1, en este orden

| # | Ítem | Ruta | Por qué va ahí |
|---|---|---|---|
| 1 | Inicio | `/` | Inicio, no logo solo. El logo también enlaza a `/`. |
| 2 | Tienda | `/tienda/` | La tienda es el producto. Segunda, tras Inicio, porque es la entrada del comprador. Mega-menú (ver §5.2). |
| 3 | Cotizador | `/cotizador/` | El diagnosticador 7Q, con su nombre institucional: Cotizador, no "Diagnóstico" ni "Juego". Tercera, porque es la acción B2B principal tras ver la tienda. |
| 4 | Mayoreo | `/mayoreo/` | Compra por kg + RFQ 325 kg+ [PROPUESTA, umbral a validar]. Separado del Cotizador porque el mayoreo por kg (modelo Viveropack) no es lo mismo que cotizar un proyecto a medida. |
| 5 | Garden en casa | `/garden-en-casa/` | La puerta B2C. Quinta, no primera: alimenta al B2B, no lo sustituye. |
| 6 | Guías | `/guias/` | Blog técnico SEO/AEO: cómo elegir calibre, % sombra por cultivo/patio, acolchado por clima, sustrato por planta (4 guías ancla Mes 1, Consejo 3). Sexta, como confianza, no como tienda. |
| 7 | Nosotros | `/nosotros/` | Historia, fábrica, sostenibilidad, gobierno. Séptima, antes de Contacto, porque la confianza se consulta antes de escribir. Submenú (ver §5.3). |
| 8 | Contacto | `/contacto/` | Último. Formulario + NAP único + mapa + horarios. El contacto cierra, no abre. |

**Fuera del nivel 1, y por qué:** el Top 100 / #/oportunidades sigue fuera (v3, D-03: dashboard interno aparte). "Para IA" (`/para-ia/`) va en footer, no en header: es página legible por máquinas, no navegación humana. Los idiomas van en selector aparte (bandera + código + nombre en su idioma), no como ítem de menú. El buscador va persistente en header, no dentro de Tienda.

**Header de escritorio:** logo (árbol, versión color sobre hueso) a la izquierda; nivel 1 centrado; a la derecha, en este orden: buscador, selector de idioma (ES/EN/FR/IT/DE/PT/NL), Cotización (con insignia solo si >0) y botón WhatsApp (número único [POR CONFIRMAR]). Nada más. Ningún flotante que tape el menú.

### 5.2 Escritorio — submenú Tienda (mega-menú, 4 columnas por uso, no 10 líneas en lista)

El error del mega-menú del Consejo 2 (§5.4) fue listar las 10 líneas. El Consejo 1 las agrupa por uso del comprador, en 4 columnas. Cada columna lleva sus líneas, sus subcategorías y 1 SKU ancla —no 3— más el enlace "Ver todo". Las 40 categorías reales (Consejo 2, §5.2) viven dentro de estas 4 columnas; ninguna se pierde, ninguna se publica vacía.

**Columna A — Vivero y siembra (el corazón: bolsa vivero primero)**
- Bolsa para Vivero — SKU ancla A1: bolsa vivero bicapa, perforada, ej. BOLVIV1020 10×20 cm cal. 500
- Línea Macetas — Macetas / Vivero, Macetas / Sopladas, Macetas / Decorativas, Macetas / Varios — SKU ancla A5
- Insumos / Charolas de Germinación + contenedores forestales — SKU ancla A4
- Sustratos y Fertilizantes / Sustratos — Perlita, Vermiculita, Peat Moss, Polvo de Coco, Mezcla BM2 — SKU ancla A6
- Enlace: "Ver todo Vivero y siembra →"

**Columna B — Invernadero y campo**
- Insumos para Invernadero — Cubiertas para Invernadero, Malla Sombra tipo Raschel, Malla Sombra Monofilamento Redondo, Sistema de Calefacción, Equipos de Medición, Equipos para Riego, Material de Sujeción, Equipo de Protección, Herramientas para Jardín — SKU ancla A2: malla sombra 90% (beige, verde, azul, negro)
- Acolchado bicapa — Blanco/Negro, Plata/Negro, Negro Humo, Verde/Negro; cal. 110/125/150 — SKU ancla A3
- Enlace: "Ver todo Invernadero y campo →"

**Columna C — Empaque y trabajo**
- Material para Empaque — Empaque / Cintas, Empaque / Cubetas, Empaque / Vitafilm (Vitafilm/película paletizado, fleje)
- Herramientas — Carretillas, Cavadores y Barretas, Herramienta Manual (Palas Classic, Zapapicos y Talachos), Varios
- Envases y Contenedores — Envases / Cestas, Envases / Gavetas, Envases / Tambos y Garrafones
- Enlace: "Ver todo Empaque y trabajo →"

**Columna D — Hogar y básicos**
- Artículos para el Hogar — cestas caladas, platos, bancos, mesas, sillas
- Artículos para Limpieza
- Artículos Desechables (38 fichas hoy: cuchara sopera, cuchillo, tenedor, platos, hielera, popote, tapa vaso térmico, tortillero — fusionar los 3 pares duplicados → 53 fichas únicas en total)
- Muebles (banco, mesa cuadrada/rectangular/redonda, silla Portugal)
- Tela Mosquitero
- Enlace: "Ver todo Hogar y básicos →"

**Reglas del mega-menú:** 4 columnas, no más; cada línea con su nombre limpio (renombrar antes de publicar los casi-duplicados: Macetas Vivero 1 vs 2, Cestas vs Cestas 2, Varios ×2 — Consejo 2, §5.2); cada subcategoría es un enlace real; el SKU ancla lleva foto 1:1 con plantilla hueso #F7F5EF y [RECREACIÓN] si no hay foto real; el mega-menú se abre por hover en escritorio y por clic/teclado (foco visible 2px #185231, roles ARIA, tecla Escape lo cierra); nunca autoplay, nunca rotación.

### 5.3 Escritorio y móvil — submenú Nosotros / About-Historia (concreto)

Nosotros no es un ítem: es la prueba de que la fábrica existe. Su submenú tiene 5 destinos, en este orden, cada uno con su ruta real y su contenido propio. Ninguno es una banda.

| # | Subítem | Ruta | Contenido concreto (solo hechos verificados o marcados [POR CONFIRMAR]) |
|---|---|---|---|
| 1 | Historia | `/nosotros/historia/` | Pioneros en bolsa para vivero; "Desde 1984" — con la discrepancia 1982/1984 marcada [POR CONFIRMAR], no impresa como hecho hasta discovery; "la empresa más importante en su suministro a nivel nacional" citada como afirmación del propio sitio, no como hecho verificado; frase del fundador [POR CONFIRMAR en discovery]. Sin año inventado, sin ISO, sin certificaciones no verificadas. |
| 2 | Nuestra fábrica | `/nosotros/fabrica/` | Av. Centenario No. 1, Col. CIVAC, Jiutepec, Morelos, CP 62578. 2º establecimiento DENUE: Centenario No. 12, Los Pinos Tejalpa, Jiutepec, CP 62570 — qué opera en cada sede [POR CONFIRMAR]. Actividad SCIAN 326110 Fabricación de bolsas y películas de plástico flexible. Tamaño 51–100 personas (DENUE/Probados) [CONFLICTO: monitor 101–250; lasempresas 84 — no publicar una cifra como única hasta discovery]. Fotos reales de planta/almacén/mostrador CIVAC en cuanto existan; mientras tanto, [RECREACIÓN] visible, nunca foto de Maps sin verificar presentada como real. |
| 3 | Sostenibilidad | `/nosotros/sostenibilidad/` | ~70% material reciclado, bolsas 100% reciclables (Diario de Morelos, 7 feb 2024, con fuente enlazada). Material de primera o reciclado, a elección del comprador. Sin sellos inventados. |
| 4 | Gobierno y clientes institucionales | `/nosotros/gobierno/` | Proveedor de gobierno — contratación pública 2026 [fuente: Postor, ranking 18 nov 2026]: 3 contratos SEPOMEX 2026 por $4,701,178. Solo como contratación pública con fuente y solo con el texto que PDS apruebe en discovery. Nunca logotipo de SEPOMEX, nunca testimonio, nunca "nos avala SEPOMEX". |
| 5 | Empresas filiales | — | **No se publica como subítem hasta confirmar.** El sitio enlaza polysur.com.mx como filial; PolySur S.A. de C.V. es empresa distinta en CIVAC [DISCREPANCIA: confirmar con PDS]. Mientras no se confirme, este destino no existe en el menú. Publicarlo sería publicar un hecho falso. |

**Regla:** About/Historia no es una banda verde oscuro encima del menú. Es `/nosotros/historia/` con su H1, su foto (real o [RECREACIÓN]) y sus fuentes. La banda de identidad de v10 se retira: la identidad está en el logo, en Bosque #185231 con blanco 9.17:1 AAA y en la banda de confianza con 4 sellos fechados (D-09), no en una franja añadida.

### 5.4 Móvil — lo que D-11 pedía y v9–v10 no entregaron

- **Header móvil, 56 px:** logo, buscador (icono que despliega), selector de idioma (código ES/EN/…), Cotización (insignia solo si >0). Nada más en el header.
- **Menú inferior fijo, 5 ítems:** Inicio / Tienda / Cotizar / Garden / Contacto. 44×44 px mínimo por ítem. Cotizar abre el cotizador como bottom-sheet, no como página nueva.
- **Drawer de Tienda:** al pulsar Tienda (en header o en menú inferior), drawer desde la izquierda con las 4 columnas de §5.2 convertidas en 4 acordeones por uso (Vivero y siembra / Invernadero y campo / Empaque y trabajo / Hogar y básicos), cada uno con sus líneas en acordeón anidado. Ningún acordeón abierto por defecto salvo Vivero y siembra.
- **Drawer de Nosotros:** al pulsar Nosotros en el drawer, acordeón con los 5 destinos de §5.3 (Historia, Nuestra fábrica, Sostenibilidad, Gobierno y clientes institucionales; Filiales ausente hasta confirmar). Nosotros existe en móvil con el mismo contenido que en escritorio. No hay versión móvil amputada.
- **Sin nav.main oculto sin sustituto:** nav.main no se oculta ≤1020px; se transforma en drawer + menú inferior. El breakpoint es un cambio de forma, no una desaparición.
- **Sin velo:** ningún .veil7 ni velo equivalente con pointer-events:auto. Todo velo decorativo es pointer-events:none. La foto es pulsable en móvil: pulsa la foto y llega a la ficha.
- **Sin rotación:** ningún autoplay, ninguna rotación global cada 3 s. El carrusel en móvil es por defecto (D-08), con scroll táctil y flechas, sin autoplay, con prefers-reduced-motion respetado.
- **Botón WhatsApp flotante persistente en móvil**, con texto prellenado por producto, al número único [POR CONFIRMAR]. No tapa el menú inferior: va por encima del contenido, no del menú.

### 5.5 Footer — lo que no cabe en el header va aquí, no en el menú agrupado
- Las 40 categorías en 4 columnas (las mismas 4 columnas por uso de §5.2), con enlaces reales.
- NAP único: Polietilenos del Sur, S.A. de C.V., Av. Centenario No. 1, Col. CIVAC, Jiutepec, Morelos, CP 62578; ventas@polietilenosdelsur.com.mx; tels (777) 319 25 00, 330 13 86, 330 13 87, 319 25 53, 319 25 44; horario Lun–Vie 8:30–17:00, Sáb 9:00–13:00, Dom cerrado [CONFLICTO: Sección Amarilla 9:00–17:00 — resolver en discovery]. Sin fax, sin correo Prodigy como contacto público, año vivo (no Copyright 2016).
- Legal: aviso de privacidad LFPDPPP, términos, factura. Enlace a /para-ia/ (página legible por máquinas).
- El footer es el inventario completo. El header es la navegación. Confundirlos es lo que hizo torpe al menú agrupado.

---

## 6. Checklist de aceptación para la próxima versión (v11)

Nada de lo siguiente es opcional. Si un ítem no se cumple, la versión no se presenta como "reparada".

- [ ] Menú de §5 construido tal cual: 8 ítems de nivel 1 en escritorio en ese orden; 4 columnas por uso en Tienda; 5 destinos en Nosotros (Filiales ausente hasta confirmar); 5 ítems en menú inferior móvil + drawer con los mismos contenidos.
- [ ] Clics: en móvil, pulsar la foto llega a la ficha; pulsar Cotizar llega al cotizador; pulsar Nosotros llega a Historia; carga directa en la ruta del cotizador no da página en blanco. Verificado en vivo en teléfono, no solo en probe.
- [ ] Sin velo con pointer-events:auto sobre contenido pulsable. Sin insignia "0". Sin nav.main oculto ≤1020px sin drawer. Sin rotación global cada 3 s. Sin autoplay en ningún carrusel. prefers-reduced-motion respetado.
- [ ] 7Q como diagnosticador B2B institucional, con los copies originales restaurados en v8 (bloque DIAG_QS de v2–v4, byte-idéntico). Sin juego, sin 20 preguntas, sin neuroventas en el instrumento. El 7Q es encontrable en Tienda, Cotizador y ficha; no persigue por Guías, Nosotros ni Garden.
- [ ] Banco fotográfico: 1 foto maestra por producto, 4 recortes derivados del mismo original. Ningún archivo repetido como producto distinto. Todo visual generado marcado [RECREACIÓN]. 0 nodisponible en sitemap.
- [ ] Contraste: ningún texto bajo 4.5:1. #53CD88 y #5B9976 nunca como texto. #278550 nunca sobre #185231. Test que lo bloquee.
- [ ] Un solo WhatsApp canónico en toda la UI [POR CONFIRMAR con PDS]; resto eliminado del diseño. Texto prellenado por producto.
- [ ] Brandbook mínimo aplicado: árbol conservado, versiones, área de seguridad = altura de la copa, prohibido sobre #53CD88 o sobre foto sin velo #185231 al 72%. Banda de identidad de v10 retirada.
- [ ] "Desde 1984" solo si PDS lo confirma por escrito; si no, "más de 40 años" [PROPUESTA] o sin año. PolySur no figura como filial hasta confirmar. SEPOMEX solo como contratación pública 2026 con fuente, sin logo ni testimonio.
- [ ] Precios, stock, MOQ, costo de envío por CP, rating Google en vivo, WhatsApp Business activo y tiempo de respuesta: siguen [POR CONFIRMAR]. Nada de eso se inventa en el menú, en la ficha ni en el cotizador.

---

## 7. Cierre del Consejo 1

El Consejo 1 no pide que se le haga caso por ser el consejo de diseño. Pide que se le haga caso porque el usuario ya dijo lo que el Consejo 1 viene diciendo desde v1: el menú agrupado se ve horrible, los clics no avanzan, la presentación es visualmente torpe y el 7Q no debe ser juego.

Un proveedor industrial que sirve a gobierno y a empresas de talla mundial, con décadas en el mercado, no necesita un juego, ni un menú agrupado, ni una banda verde oscuro, ni 67 imágenes de 10 archivos, ni una rotación cada 3 segundos. Necesita una tienda donde la bolsa se vea, la medida se lea, el calibre se entienda y el cotizador se pulse —en escritorio y en móvil, a la primera, sin velo de por medio.

Eso es lo que fija este informe. La próxima versión no se mide por cuántas cosas añade, sino por cuántas de las que sobran retira.

**Consejo 1 — Diseño / UX / Marca — 3 dic 2026.**
