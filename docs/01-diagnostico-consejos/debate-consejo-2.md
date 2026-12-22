# Debate GAN — Consejo 2: Ingeniería / Ecommerce / SEO / Fullstack
## Auditoría del website de Polietilenos del Sur, desde su génesis hasta hoy (3 dic 2026)

**Consejo:** 2 — Ingeniería, Ecommerce, SEO/AEO/GEO, Fullstack
**Artefacto auditado:** `polietilenos-del-sur-website` (website standalone, no el dashboard Top 100)
**Fecha del informe:** 3 de diciembre de 2026
**Formato del debate:** GAN — el Consejo 2 audita, critica a los Consejos 1 (Diseño/UX/Marca) y 3 (Comercial/Contenido/Expansión), y defiende su propio aporte.
**Fuentes leídas para este informe:**
- `~/workspace/polietilenos-del-sur/canonical-facts.md` (3 dic 2026, verificación en vivo: sitio rastreado 3 dic 07:45 UTC; curl 3 dic 12:39 CST)
- `~/workspace/polietilenos-del-sur/diagnostico-propuesta.md` (DiagnosticaDoc adaptado ad hoc — Polietilenos del Sur)
- `~/workspace/polietilenos-del-sur/consejo-2-ingenieria-ecommerce-seo.md` (auditoría de la v1 para la v2, 3 dic 2026)
- `~/workspace/polietilenos-del-sur/v2-consolidacion-3-consejos.md` (consolidación de los 3 consejos, 3 dic 2026)
- Historial de versiones del artefacto v1–v10 entregado por el padre en la tarea (incl. v10 post-corte, en paralelo)

**Reglas de este informe:** no se inventa ninguna cifra ni hecho fuera de las fuentes. Todo precio de PDS es [POR CONFIRMAR] y nunca se inventa. Los tres WhatsApps en circulación son [DECISIÓN PENDIENTE] y ningún número se imprime como canónico sin confirmar. La fundación 1984 vs 1982 sigue en conflicto y no se publica un año como cerrado. PolySur como "filial" sigue sin confirmar.

---

## 0. Resumen ejecutivo del veredicto del Consejo 2

El website real de Polietilenos del Sur, S.A. de C.V. es una fábrica real con un catálogo real y una web congelada desde marzo de 2016: Joomla + VirtueMart, PHP 7.3.33 fin de vida, sitemap de 811 URLs donde el 87% son imágenes y el 63% de esas imágenes son placeholder, 40 categorías reales de las que 36 no tienen ni una sola ficha de producto, y un `robots.txt` que bloquea el propio catálogo a Google. Sobre esa base, el artefacto standalone nació bien como diagnóstico (v1) y como especificación (v2), pero a partir de v5 entró en un ciclo que el Consejo 2 denuncia como **diseño por encima de ingeniería**: cada versión añadió superficie visual (hover, rotación, gamificación, menú agrupado) sin la contrapartida de ingeniería que la hiciera funcionar — rutas reales, orden de ejecución de scripts, `pointer-events`, unicidad de imágenes, regresión de copies — y el resultado a 3 dic 2026 es exactamente el estado que reporta el usuario: **menú agrupado que se ve horrible, clics que no avanzan, presentación visualmente torpe, y un 7Q que tuvo que ser des-ludificado y restaurado a sus copies originales**.

La v8 (restauración byte-idéntica de los copies del 7Q) y la v10 (diagnóstico de causa raíz del cotizador en blanco) son las dos reparaciones correctas del ciclo, y son ingeniería, no diseño. Pero ninguna de las dos cierra el debate: mientras no exista un checklist obligatorio de verificación en vivo antes de cada entrega — clic en vivo móvil, carga directa por deep link, regresión de copies, unicidad de imágenes, menú en escritorio y móvil — la v11 repetirá la v9.

**Veredicto en una frase:** el artefacto no está listo para presentarse como website institucional de un proveedor que sirve a gobierno y a empresas de talla mundial hasta que el menú agrupado y el 7Q se reimplementen con enlaces reales, sin velos que intercepten clics, sin rotación global, con un solo bloque de copies canónico y con el router ejecutándose después de definir las vistas — y eso se demuestre con un clic en vivo en móvil, no con un probe en verde.

---

## (a) Hallazgos de Ingeniería / Ecommerce / SEO / Fullstack, desde la génesis hasta hoy

Cada hallazgo indica la versión donde apareció (o "génesis / sitio real" cuando es anterior al artefacto), su causa raíz técnica y su evidencia concreta en las fuentes.

### A1. Génesis — El sitio real: PHP 7.3.33 fin de vida + Joomla/VirtueMart legacy

- **Versión:** génesis / sitio real, anterior a v1. Confirmado en el canónico §4 y en el informe del Consejo 2 §1 (C-07) y §2 (P0-05).
- **Causa raíz técnica:** el stack nunca se migró. El header `x-powered-by: PHP/7.3.33` está expuesto, PHP 7.3 está fin de vida desde diciembre de 2021, y el sitio corre Joomla + VirtueMart con jQuery + Bootstrap legacy, CloudZoom y módulo de chat de WhatsApp. Sin HSTS; CSP solo `upgrade-insecure-requests`; `Server: hcdn` (Hostinger).
- **Evidencia concreta:** `curl` 3 dic 2026 12:39 CST, headers leídos en vivo por el Consejo 2. Footer con copyright 2016. Diseño y hospedaje: Digital WEB (digitalweb.com.mx, en footer).
- **Consecuencia de ingeniería:** riesgo de seguridad y de continuidad. Ningún parche de color lo resuelve: la corrección es rebuild, no recolor — migrar fuera de PHP 7.3, ocultar `x-powered-by`, activar HSTS + CSP estricta + cabeceras `X-Content-Type-Options` / `X-Frame-Options`, WAF con reglas revisadas, backups diarios con prueba de restauración, y no reutilizar credenciales ni rutas `/administrator/` del Joomla actual. Stack recomendado [PROPUESTA] en el informe del Consejo 2 §7 (WooCommerce sobre WordPress como primera opción por operabilidad y por el referente Hydro; alternativas Shopify o headless Next.js + Medusa; decisión final en discovery). Criterio de done del Consejo 2: 0 componentes EOL en producción; auditoría de cabeceras en verde.

### A2. Génesis — Sitemap congelado desde marzo de 2016 y en `http://`, con lastmod mal citadas

- **Versión:** génesis / sitio real; corrección C-01 del Consejo 2 en la auditoría de v1.
- **Causa raíz técnica:** el sitemap no se regenera desde hace más de 10 años y se sirve en `http://`, no `https://`. El canónico y la v1 repetían el error de afirmar que "TODAS las lastmod son 2016-03-18".
- **Evidencia concreta:** lectura en vivo por `curl` del `sitemap.xml`, 3 dic 2026: 811 URLs; lastmod de 2014-11-24 a 2016-03-18, con distribución 2015-11-01: 257 · 2015-11-02: 130 · 2015-10-31: 116 · 2016-03-18: 107 · resto 2015-10-15 a 2016-03-01. Ninguna posterior a 2016-03-18. Composición exacta: 5 top + 40 categorías + 6 paginaciones + 56 fichas + 704 imágenes = 811. El 87% del sitemap son imágenes.
- **Consecuencia:** la corrección es "congelado desde mar 2016", no "todo 18 mar 2016" — y la v2 debe llevar sitemap index en `https://` con 4 sitemaps (páginas, categorías, productos, imágenes) + `lastmod` real por URL, redirección 301 total `http://` → `https://` y `www` → no-`www` (o inversa, una sola canónica), `canonical` autocontenido por ficha, y eliminación del sitemap de las 6 paginaciones `results,25-24` / `results,49-48` y de las 443 imágenes `nodisponible`.

### A3. Génesis — `robots.txt` bloquea el propio catálogo a Google

- **Versión:** génesis / sitio real; P0-04 del informe del Consejo 2.
- **Causa raíz técnica:** `robots.txt` es la plantilla Joomla sin adaptar: `Disallow: /components/` bloquea las fichas VirtueMart, que viven bajo `/component/virtuemart/`.
- **Evidencia concreta:** canónico §4 y Consejo 2 §2 (P0-04), verificados en vivo 3 dic 2026.
- **Consecuencia:** Search Console marcaría "bloqueada por robots" en las fichas. La v2 debe eliminar ese `Disallow` y cualquier bloqueo a rutas de producto/categoría, y añadir `Allow` explícito a GPTBot / PerplexityBot / Google-Extended [PROPUESTA, decisión de la empresa] + `llms.txt` con catálogo y contacto (modelo Hydro). Criterio de done: 0 fichas bloqueadas por robots; 0 URLs `http` en sitemap.

### A4. Génesis — 40 categorías reales, no 26 subcategorías: la v1 subcontaba el catálogo ~35%

- **Versión:** génesis (dato real) → v1 (error) → corrección C-02 del Consejo 2.
- **Causa raíz técnica:** la v1 reconstruyó el catálogo desde el menú visible del sitio actual, no desde el sitemap. El menú visible esconde categorías; el sitemap es la fuente completa.
- **Evidencia concreta:** sitemap: 46 URLs de categoría menos 6 de paginación = **40 categorías reales**. La v1 nombraba 21 subcategorías / el canónico hablaba de "10 líneas / 26 subcategorías". Faltaban en la v1, entre otras: Artículos Desechables (la única con 38 fichas), Muebles, Tela Mosquitero, Sistema de Calefacción, Palas Classic, Zapapicos y Talachos, Malla Sombra Monofilamento Redondo vs tipo Raschel.
- **Consecuencia:** el mapa de rutas de la v2 (§5 del informe del Consejo 2) parte de las 40 categorías en `/tienda/<slug>/`, con checklist de migración por categoría y su estado (con/sin fichas hoy). Además, los casi-duplicados heredados de VirtueMart — "Macetas Vivero 1" vs "Vivero 2", "Cestas" (línea) vs "Envases / Cestas 2", "Herramientas / Varios" vs "Macetas / Varios" — deben auditarse con la empresa y renombrarse con criterio de uso antes de publicar, no arrastrarse tal cual.

### A5. Génesis — Solo 56 fichas `-detail` en todo el sitemap, en solo 4 categorías; 36 categorías con CERO fichas, incluida la insignia

- **Versión:** génesis / sitio real; corrección C-03 del Consejo 2 — el hallazgo P0 más grave del sitio real.
- **Causa raíz técnica:** VirtueMart se usó como listado de categorías sin fichas de producto. No hay URL de producto que responder a la búsqueda del comprador.
- **Evidencia concreta:** 56 fichas `-detail` en total: Artículos Desechables 38 · Cestas 5 · Muebles 5 · Tela Mosquitero 8. CERO fichas en Bolsa para Vivero, Línea Macetas, Insumos para Invernadero, Malla Sombra, Sustratos, Empaque y Herramientas. La tabla por código (ej. BOLVIV1020 10×20 cm cal. 500) existe solo como tabla dentro de la categoría, sin ficha propia.
- **Consecuencia:** el comprador que busca "bolsa vivero 40×60 cal 500" no encuentra ninguna URL de PDS. Corrección v2 (P0-01): reconstruir el catálogo como fichas individuales comprables por variante (modelo Hortomallas/Viveropack): cada medida × calibre = una URL `/tienda/bolsa-vivero/bolsa-vivero-40x60-cal-500/` con tabla técnica (medida, calibre, material primera/reciclado, perforación, bolsas/kg, MOQ). Mínimo: las medidas de bolsa vivero que hoy solo existen como tabla por código + malla sombra por %/color/medida + macetas por tipo. Criterio de done: ≥1 ficha indexable por cada una de las 40 categorías; 0 categorías con solo listado vacío.

### A6. Génesis — 443 de 704 imágenes (63%) son placeholder `nodisponible_*.jpg`; 357 solo en miniatura 150×150

- **Versión:** génesis / sitio real; corrección C-04 del Consejo 2 (P0-02).
- **Causa raíz técnica:** el catálogo se publicó sin fotografía. El sitemap de imágenes indexa el placeholder como si fuera contenido.
- **Evidencia concreta:** 704 URLs de imagen en el sitemap; 443 (63%) son `nodisponible_*.jpg`; 357 son solo miniatura 150×150. La v1 prometía "imagen en cada producto" con solo 2 ilustraciones generadas — inviable con el material actual.
- **Consecuencia:** (a) inventario foto por foto; (b) shooting en planta/tienda como entregable previo al build (foto real, nunca generada presentada como real — regla DiagnosticaDoc §9.10); (c) mientras un SKU no tenga foto, ficha con render técnico / esquema de medida etiquetado [RECREACIÓN/ESQUEMA], nunca placeholder "no disponible" indexado; (d) imágenes en WebP/AVIF + `srcset`, alt con medida y uso, nunca 150×150 como única versión. Las imágenes `nodisponible` **no** entran al sitemap de imágenes de la v2. Criterio de done: 0 URLs `nodisponible` en sitemap; cada ficha v2 con ≥1 imagen real o esquema etiquetado. Este hallazgo es el antecedente directo de la crisis de imágenes repetidas de v6 (A13).

### A7. Génesis — Fichas duplicadas canónicas: cuchara-sopera, cuchillo, tenedor (con y sin `-1`)

- **Versión:** génesis; corrección C-05 del Consejo 2 (P1-03).
- **Causa raíz técnica:** duplicación de fichas en VirtueMart sin canónica.
- **Evidencia concreta:** `cuchara-sopera-detail` vs `cuchara-sopera-1-detail`, `cuchillo` vs `cuchillo-1`, `tenedor` vs `tenedor-1`.
- **Consecuencia:** fusionar antes de migrar (regla DiagnosticaDoc §9.5): 1 ficha por producto; la duplicada → 301 a la canónica. Resultado: 53 fichas únicas (56 − 3 pares duplicados).

### A8. Génesis — La ruta canónica de la categoría insignia devuelve 403 "Malware detected"

- **Versión:** génesis; corrección C-06 del Consejo 2 (P1-04).
- **Causa raíz técnica:** el WAF de Hostinger marca la ruta VirtueMart como malware. No está establecido si es bloqueo real de ruta o falso positivo anti-bot.
- **Evidencia concreta:** `GET /component/virtuemart/bolsa-para-vivero.html` devuelve 403 "Malware detected" con `curl`, mientras la home responde 200 (lectura 3 dic 2026).
- **Consecuencia:** [VERIFICAR EN NAVEGADOR VIVO]. Si el WAF bloquea rutas VirtueMart, es un argumento más para el rebuild y para no reutilizar esas URLs: las URLs v2 son nuevas y limpias (§5 del informe del Consejo 2), con 301 desde las viejas que sí respondan 200. El Consejo 2 lo deja como [VERIFICAR] — no se afirma que la ruta esté bloqueada en navegador real hasta comprobarlo.

### A9. Génesis — Sin meta description, sin Open Graph, sin JSON-LD; sin HSTS; `x-powered-by` expuesto

- **Versión:** génesis; corrección C-07 del Consejo 2 (P0-06 / P1-05).
- **Causa raíz técnica:** la home nunca tuvo SEO on-page. Sin meta description ni OG ni JSON-LD verificado en home (confirmado por lectura 3 dic 2026). Además: sin HSTS, CSP solo `upgrade-insecure-requests`, `x-powered-by: PHP/7.3.33` expuesto, `Server: hcdn`.
- **Consecuencia:** title + meta description únicos por plantilla (categoría, ficha, guía, landing i18n); OG/Twitter con imagen real 1200×630; `hreflang` por idioma. Schema honesto (A11): sin precio inventado, sin rating en conflicto.

### A10. Génesis — Sin precio público, sin checkout verificado, sin cotizador: la v2 no puede ser "ecommerce full" solo con carrito

- **Versión:** génesis / sitio real; P0-03 del informe del Consejo 2; también gap P0-1 del diagnóstico-propuesta.
- **Causa raíz técnica:** la venta es teléfono/email/WhatsApp manual. No hay ninguno de los tres carriles que el benchmark valida: Hydro y Hortomallas venden con precio; Viveropack vende por kg; ProgruPACK sustituye el precio por cotizador. PDS no tiene ninguno de los tres.
- **Evidencia concreta:** canónico §3/§4 — sin precio público en el sitio [POR CONFIRMAR con la empresa — nunca inventar]; sin carrito con pago verificado; sin cotizador online; sin buscador con filtros útiles; fichas = tabla código/medida/calibre sin ficha técnica rica. Logo OpenPay visible en el sitio, checkout no verificado. Pagos según Sección Amarilla: Visa, Mastercard, efectivo.
- **Consecuencia (doble carril, especificación del Consejo 2):** Carril A — compra directa (SKUs ancla, solo con precio validado por la empresa): carrito + Mercado Pago / OpenPay [PROPUESTA] + transferencia + OXXO, factura CFDI, 6 MSI [PROPUESTA, por confirmar]. Si la empresa no valida precio de un SKU, ese SKU no va al carril A. Carril B — cotizador (todo lo a medida y todo lo mayoreo): configurador por familia — bolsa vivero (medida × calibre × material × perforación × kg), malla sombra (tipo Raschel/monofilamento × % sombra × color × ancho × largo), película/acolchado (ancho × calibre × color), bolsa impresa (medida × calibre × tintas). Entradas obligatorias: cantidad, CP de entrega, fecha requerida. Salida: folio de cotización, resumen imprimible, envío a WhatsApp único + email + CRM. Calculadoras en vivo: bolsas/kg, m² de malla/película, rollos necesarios por superficie. Regla dura: el cotizador calcula con reglas del negocio, nunca inventa precio; si falta un dato de precio, responde "asesor confirma precio final" con SLA visible. Carril C — mayoreo/RFQ (modelo Viveropack): compra rápida por kg hasta 300 kg + RFQ 325 kg+ [PROPUESTA, umbral a validar con la empresa]. Criterio de done: todo SKU v2 tiene carril A o B (o ambos) visible; 0 SKUs con solo "llámanos".

### A11. Génesis — Datos estructurados ausentes o imposibles de emitir con honestidad

- **Versión:** génesis; P0-06 del informe del Consejo 2.
- **Causa raíz técnica:** sin precio no se puede emitir `Offer` con precio; sin rating verificado no se puede emitir `aggregateRating`.
- **Evidencia concreta:** sin JSON-LD en home (canónico §4); rating Google en conflicto — 3.9/67 (exa.ai), 4.0/71 (industriadetransformacion, actual. 2 dic 2026), 3.9/62 (Cylex/Yably). Ninguna citable como "el rating" sin verificación en vivo. Fotos, publicaciones GBP, ficha reclamada: [NO VERIFICADO].
- **Consecuencia:** emitir por tipo de página, sin inventar: `Organization` + `LocalBusiness` (NAP único, ver A12) en home; `BreadcrumbList` + `ItemList` en categorías; `Product` + `FAQPage` en fichas cotizables **sin** `Offer` con precio (o con `Offer` solo si el precio está validado, con `priceCurrency: MXN`, `availability`, `priceValidUntil`); `WebSite` con `SearchAction`; `HowTo`/guías en el blog técnico. **Prohibido:** `price: 0`, precio inventado, `aggregateRating` con el rating en conflicto, reseñas inventadas. Criterio de done: Rich Results Test en verde por plantilla; 0 errores de Schema en Search Console.

### A12. Génesis — Tres WhatsApps, NAP inconsistente, fundación en conflicto, PolySur como "filial" sin confirmar

- **Versión:** génesis; P0-07 del informe del Consejo 2; también gap P0-2 del diagnóstico-propuesta.
- **Causa raíz técnica:** nunca se congeló un NAP canónico. Cada canal publicó un dato distinto.
- **Evidencia concreta:** WhatsApp: botón del sitio `wa.me/+527774227893` vs directorios +52 777 180 2740 vs posts 777 179 3662 — tres números distintos, P0, unificar antes de publicar. Email: `ventas@polietilenosdelsur.com.mx`; `polietilenos_delsur@prodigy.net.mx`. Tels: (777) 319 25 00, 330 13 86, 330 13 87, 319 25 53, 319 25 44. Fax (777) 319 27 22. Horario sitio Lun–Vie 8:30–17:00, Sáb 9:00–13:00, Dom cerrado [CONFLICTO: Sección Amarilla Lun–Vie 9:00–17:00]. Fundación: sitio propio + EMIS 29 sep 1984 vs lasempresas.com.mx inicio 13 mar 1982 — sin resolver. Tamaño: 51–100 personas (DENUE/Probados) [CONFLICTO: monitor 101–250; lasempresas 84]. Domicilio: Av. Centenario No. 1, Col. CIVAC, Jiutepec, Morelos, CP 62578; 2º establecimiento DENUE: Centenario No. 12, Los Pinos Tejalpa, Jiutepec, CP 62570. Coordenadas DENUE 18.91209, -99.18003 [DISCREPANCIA: All.biz 18.908295, -99.169106]. Filiales: el sitio tiene sección "Empresas filiales" y enlaza polysur.com.mx [DISCREPANCIA: PolySur S.A. de C.V. es empresa distinta en CIVAC — confirmar con PDS antes de publicar como filial].
- **Consecuencia:** un solo WhatsApp Business API como número canónico en web, GBP, directorios, Schema `LocalBusiness` y cotizador; los otros dos números se retiran o redirigen, nunca se publican los tres. NAP único congelado en un `nap.json` canónico que alimenta web + GBP + directorios. La discrepancia 1984/1982 y PolySur se resuelven en discovery y **no se publican hasta entonces** (en la v2, "desde 1984" solo si la empresa lo confirma por escrito; si no, "más de 40 años" [PROPUESTA] o sin año). Criterio de done: 1 número en toda la web v2; 0 menciones de PolySur como filial sin confirmación.

### A13. v1 — Artefacto estático demo, sin rutas reales; buen approach de diagnóstico, no un website

- **Versión:** v1 (creación del website standalone: router, 40 categorías con página propia, 45 fichas de producto, 7 idiomas ES/EN/FR/IT/DE/PT/NL, 4 vistas de tienda).
- **Causa raíz técnica:** la v1 se construyó como artefacto estático demo con 4 secciones por anclas, sin persistencia y sin routing real. El veredicto unánime de la consolidación de los 3 consejos lo registra: "v1 aprobada como approach, NO como website. V2 = rebuild standalone, no parche."
- **Evidencia concreta:** informe del Consejo 2 §3 (P1-01): "La v1 no tiene rutas reales — Artefacto estático demo, 4 secciones por anclas, sin persistencia". P1-02: subcuenta el catálogo (A4). Además, la v1 repite dos errores del canónico (lastmod única y conteo de categorías), corregidos por C-01 y C-02.
- **Consecuencia:** la v2 standalone debe tener routing real: cada categoría, ficha, guía y vista con URL propia, navegable sin JS (SSR o prerender) y con breadcrumb. Un probe en verde no es verificación en vivo. Las 4 vistas de la v1 (lista / galería / carrusel / mosaico) se conservan como especificación, pero con URL persistente `?vista=lista|galeria|carrusel|mosaico` (informe del Consejo 2 §6): Lista densa B2B por defecto en bolsa vivero, malla, película y empaque; Galería en macetas, hogar, desechables y muebles; Carrusel tipo Spotify por uso en home y `/tienda/` (sin autoplay, con flechas + scroll táctil + teclado); Mosaico editorial en `/garden-en-casa/` y campañas. Filtros facetados con URL addressable (ej. `/tienda/bolsa-vivero/?calibre=500&material=reciclado`); combinaciones sin resultados muestran sugerencias y nunca se indexan (`noindex` en filtros vacíos o con <3 resultados); el conteo por faceta se muestra antes de aplicar.

### A14. v2 — El cotizador 7Q (diagnosticador F.O.R.M.) y las 3 vistas de carrito: la especificación correcta, con el riesgo ya visible

- **Versión:** v2 (cotizador 7Q — diagnosticador F.O.R.M.: Familia, Ocupación, Recreación, Motivación — + 3 vistas de carrito: Comanda minimal, Swipe Tinder, Plancha Teppan).
- **Causa raíz técnica (lo bien planteado):** el 7Q nace como diagnosticador B2B, no como juego. Su bloque canónico de preguntas y copies es `DIAG_QS` (el bloque que v8 restaurará byte-idéntico desde v2–v4). Las 3 vistas de carrito son una decisión de ecommerce correcta en especificación: tres formas de revisar el mismo pedido (comanda minimal, swipe, plancha) sin cambiar el contenido del pedido.
- **Evidencia concreta:** historial de versiones entregado por el padre; consolidación v2 (doble carril precio-validado / cotizador configurador + RFQ 325 kg+; bot Modo B: captura 4 datos, escala a humano, sin cifras).
- **Riesgo que el Consejo 2 ya señaló en v2 y que se materializó después:** la especificación del cotizador no incluía todavía (a) un orden de carga garantizado entre la definición de `DIAG_QS`/`viewDiagnostico` y la ejecución del router (ver A20, v10), ni (b) una regla de unicidad de copias: un solo bloque `DIAG_QS` canónico, sin copias divergentes por versión. Sin esas dos guardas, cualquier reescritura posterior (v5 neuroventas, v7 ludificación) podía romper el cotizador o divergir los copies sin que nadie lo detectara hasta el clic en vivo. Esa es la causa estructural de v7–v10.
- **Consecuencia:** el 7Q institucional de la sección (d) se construye sobre `DIAG_QS` como única fuente de verdad, y el router no se ejecuta antes de que las vistas existan.

### A15. v3 — Se quitó la ruta `#/oportunidades`: separación correcta entre website y dashboard Top 100

- **Versión:** v3.
- **Causa raíz técnica:** el website y el dashboard Top 100 son dos artefactos con dos públicos distintos (cliente que compra/cotiza vs. operación comercial interna con 100 contratos filtrables). Mezclarlos en una ruta del website contaminaba la navegación del cliente con material interno.
- **Evidencia concreta:** historial de versiones: "v3 se quitó la ruta #/oportunidades (Top 100 va aparte en su propio dashboard)".
- **Consecuencia:** el Consejo 2 defiende esta decisión como correcta y la mantiene como regla: el Top 100 no vuelve al website en ninguna versión posterior. El website es visitante; el dashboard es interno. Cualquier reintroducción (como la que ocurrió brevemente en otro proyecto y tuvo que retirarse) se rechaza en revisión.

### A16. v5 — Imágenes / hover black-elegant + copies reescritos con neuroventas + 7Q hecho visible (botón dorado, flotante, hero)

- **Versión:** v5.
- **Causa raíz técnica:** decisión de visibilidad sin regresión. Hacer visible el 7Q (botón dorado, flotante, hero) es correcto como objetivo comercial — el cotizador no sirve si nadie lo encuentra — pero en v5 se hizo junto con dos cambios de riesgo que no se versionaron por separado: (a) reescritura de copies con neuroventas, que divergió los textos del 7Q respecto a su bloque canónico `DIAG_QS` de v2–v4; (b) hover black-elegant, un efecto visual global que añadió una capa de interacción (velo/overlay) sobre las fotos.
- **Evidencia concreta:** historial de versiones: "v5 imágenes/hover black-elegant + copies reescritos con neuroventas + 7Q hecho visible (botón dorado, flotante, hero)".
- **Consecuencia:** la divergencia de copies de v5 es el antecedente directo de la restauración de v8 (A18): los copies del 7Q "debieron restaurarse a los originales" porque la reescritura neuroventas rompió el tono institucional del diagnosticador B2B. Y el hover con velo es el antecedente directo del velo `.veil7` de v9 (A19): una capa visual que, si lleva `pointer-events:auto`, intercepta el clic que debía llegar a la foto. El Consejo 2 no objeta la visibilidad del 7Q; objeta hacerla en el mismo cambio que reescribe copies y añade overlays, sin prueba de clic después de cada cambio.

### A17. v6 — Reparación de imágenes repetidas: 67 imágenes con solo 10 archivos; rotación global cada 3 s sin fundido

- **Versión:** v6.
- **Causa raíz técnica (doble):** (a) **pool de assets insuficiente:** 67 posiciones de imagen alimentadas por solo 10 archivos — `prod-macetas` ×10, `prod-sustratos` ×10, `prod-empaque` ×10, `hero` ×7 (los 67 = 10+10+10+7 + resto según el historial). Es el mismo problema de A6 (63% placeholder en el sitio real) reproducido dentro del artefacto: sin fotografía real suficiente, el build rellena con repetición. (b) **Rotación global cada 3 s sin fundido:** un temporizador global que cambia todas las imágenes a la vez, sin transición, produce un parpadeo sincronizado que el usuario percibe como "visualmente torpe" y que además impide fijar la vista en un producto.
- **Evidencia concreta:** historial de versiones: "v6 reparación de imágenes repetidas (67 imágenes con solo 10 archivos: prod-macetas ×10, prod-sustratos ×10, prod-empaque ×10, hero ×7) y transiciones (rotación global cada 3 s sin fundido)".
- **Consecuencia:** la reparación de v6 fue necesaria pero incompleta si no se atacó la causa: sin inventario foto por foto y sin shooting real (A6), la repetición vuelve en la siguiente versión que añada posiciones de imagen. Regla del Consejo 2 para la siguiente versión: ninguna posición de imagen nueva sin archivo nuevo o esquema etiquetado [RECREACIÓN/ESQUEMA]; rotación, si existe, por rail y con fundido (`opacity` con transición, no sustitución brusca), con pausa en `prefers-reduced-motion` y con controles de teclado, nunca global y nunca cada 3 s en toda la página a la vez. Ver también P2-07 del informe del Consejo 2 (carrusel con controles de teclado, pausa y `aria-label` por rail; sin autoplay con sonido) y P1-11 (accesibilidad: contraste AA, foco visible, navegación por teclado, tap targets ≥44 px).

### A18. v7 — El 7Q convertido en juego tipo 20 preguntas + menú + fotos Google Maps

- **Versión:** v7.
- **Causa raíz técnica:** ludificación de un diagnosticador B2B. El 7Q pasó de diagnosticador institucional (F.O.R.M. de v2) a juego tipo 20 preguntas: progreso lúdico, tono de juego, expectativa de "adivinar" en lugar de diagnosticar. Eso rompe tres cosas a la vez: (a) el tono — un proveedor industrial que sirve a gobierno y empresas de talla mundial, con décadas en el mercado, no diagnostica jugando; (b) los copies — el juego exige textos cortos y lúdicos que divergen de `DIAG_QS`; (c) la interacción — el juego añade estados (puntuación, avance lúdico, revelado progresivo) que el diagnosticador no necesita y que multiplican los puntos de fallo de clic.
- **Evidencia concreta:** historial de versiones: "v7 7Q convertido en juego tipo 20 preguntas + menú + fotos Google Maps (Street View tienda Av. Centenario, cedro libanés extraído del logo)". El propio estado actual reportado por el usuario lo confirma: "el 7Q no debe ser juego (proveedor industrial que sirve a gobierno y empresas de talla mundial, décadas en el mercado), y los copies del 7Q debieron restaurarse a los originales".
- **Consecuencia:** v7 es la versión que el Consejo 2 señala como el error de concepto más grave del ciclo, por encima incluso de los errores de clic de v9: v9 se repara con CSS y orden de scripts; v7 se repara cambiando el concepto. La des-ludificación de v8 (A19 siguiente, segunda parte) es la corrección correcta. Las fotos de Google Maps (Street View tienda Av. Centenario, cedro libanés extraído del logo) no se objetan como material — se objetan solo si se presentan como fotografía propia sin etiquetar su origen, o si sustituyen al shooting real de planta/tienda (A6).

### A19. v8 — Restauración de los copies originales del 7Q (trasplante byte-idéntico del bloque `DIAG_QS` de v2–v4) + des-ludificación a diagnosticador B2B institucional

- **Versión:** v8.
- **Causa raíz técnica (la reparación correcta):** trasplante byte-idéntico del bloque `DIAG_QS` de v2–v4, en lugar de reescribir los copies "parecidos a los originales". La diferencia importa: una reescritura introduce divergencias silenciosas (una palabra, un orden de preguntas, un matiz de tono); un trasplante byte-idéntico garantiza que el 7Q vuelve a ser el diagnosticador aprobado en v2.
- **Evidencia concreta:** historial de versiones: "v8 restauración de los copies originales del 7Q (trasplante byte-idéntico del bloque DIAG_QS de v2–v4) + des-ludificación a diagnosticador B2B institucional".
- **Consecuencia:** el Consejo 2 defiende v8 como el procedimiento correcto y exige que se convierta en regla permanente: `DIAG_QS` tiene una sola fuente canónica; cualquier cambio de copy pasa por modificar esa fuente y por una regresión de copies (ver §(d)); nunca se edita una copia del bloque en otra versión. La des-ludificación — quitar progreso de juego, tono lúdico y estados de juego — es igualmente correcta y no se revierte.

### A20. v9 — Auditoría de menú agrupado y clics: cinco causas raíz concretas, todas de ingeniería

- **Versión:** v9.
- **Causa raíz técnica (cinco, cada una verificable en código):**
  1. **Velo `.veil7` con `pointer-events:auto` cubría la foto en móvil.** Un overlay decorativo (heredado del hover black-elegant de v5) interceptaba el puntero: el usuario tocaba la foto y el evento lo recibía el velo, no el enlace ni el botón. En escritorio con ratón el problema podía no notarse (hover distinto, puntero preciso); en móvil con toque, el clic no avanzaba.
  2. **`.qbtn .count` anulaba `hidden` y mostraba la insignia "0".** Una regla CSS con mayor especificidad que el atributo `hidden` (o un `display` que lo sobrescribía) hacía visible un contador en "0" que debía estar oculto. No es solo un defecto cosmético: una insignia "0" visible comunica "carrito vacío / sin avance" y confunde el estado del 7Q y de la comanda.
  3. **`nav.main` oculto ≤1020px.** El menú principal de escritorio desaparecía en el breakpoint móvil sin que el menú móvil lo sustituyera por completo. Resultado: en móvil no había navegación principal utilizable.
  4. **Submenú Nosotros inexistente en móvil.** La agrupación Nosotros/About-Historia existía (o se intentaba) en escritorio pero no tenía equivalente en el menú móvil. El usuario móvil no podía llegar a Nosotros/Historia.
  5. **Drawer de comanda con controles inalcanzables.** El drawer (carrito/comanda) tenía controles fuera del área alcanzable o cubiertos por otra capa: el usuario podía abrir la comanda pero no operar sus controles.
- **Evidencia concreta:** historial de versiones: "v9 auditoría de menú agrupado y clics (causas: velo .veil7 con pointer-events:auto cubría la foto en móvil; .qbtn .count anulaba hidden y mostraba insignia '0'; nav.main oculto ≤1020px, submenú Nosotros inexistente en móvil; drawer de comanda con controles inalcanzables)".
- **Consecuencia:** las cinco son reparaciones de una línea o de pocas líneas cada una — `pointer-events:none` en el velo, respetar `hidden` (`[hidden]{display:none!important}` o no sobrescribirlo), menú móvil completo con el mismo contenido que el de escritorio, drawer con controles dentro del flujo y del viewport — pero ninguna se detectó antes de la entrega porque no hubo clic en vivo móvil (ver §(d)). El estado actual reportado por el usuario ("el menú agrupado se ve horrible, los clics no avanzan y la presentación es visualmente torpe") es exactamente la suma de estas cinco causas más la rotación global de v6.

### A21. v10 (post-corte, en paralelo) — Causa raíz del cotizador "no funciona": carga directa en `#/diagnostico` daba página en blanco (`viewDiagnostico is not defined`)

- **Versión:** v10 (post-corte, trabajo en paralelo; no forma parte del corte v1–v9, pero es el hallazgo de ingeniería más importante del día).
- **Causa raíz técnica:** **orden de ejecución de scripts.** El script del router ejecutaba `buildMenus()+render()` antes de que `viewDiagnostico` / `DIAG_QS` se definieran en el script siguiente. En navegación interna desde la home, el orden podía no notarse (los scripts ya estaban cargados cuando el usuario navegaba); en **carga directa** en `#/diagnostico` (enlace compartido, recarga, deep link), el router intentaba renderizar una vista que aún no existía y lanzaba `viewDiagnostico is not defined`, dejando la página en blanco.
- **Evidencia concreta:** historial de versiones: "v10 (post-corte, en paralelo): causa raíz del cotizador 'no funciona' — carga directa en #/diagnostico daba página en blanco ('viewDiagnostico is not defined') porque el script del router ejecutaba buildMenus()+render() antes de que viewDiagnostico/DIAG_QS se definieran en el script siguiente; ya reparado y verificado en navegador real móvil; menú agrupado Nosotros/About-Historia elevado a nivel institucional".
- **Consecuencia:** la reparación — definir las vistas (y `DIAG_QS`) antes de ejecutar el router, o diferir el `render()` hasta que las vistas existan (con guarda `typeof viewDiagnostico === 'function'`) — es correcta, y la verificación en navegador real móvil es el procedimiento correcto. Pero el Consejo 2 advierte: **una reparación verificada en paralelo y post-corte no es una entrega.** Debe reintegrarse al artefacto principal, con regresión completa (carga directa en cada ruta: `#/`, `#/tienda`, `#/diagnostico`, `#/cotizador` si existe, `#/nosotros`), antes de presentarse al usuario. Además, el "menú agrupado Nosotros/About-Historia elevado a nivel institucional" de v10 es la dirección correcta de contenido, pero no resuelve por sí solo que el menú "se ve horrible" (A20): el contenido institucional necesita la implementación de menú de la sección (d) — enlaces reales, sin velo, con el mismo contenido en escritorio y móvil.
- **Lección estructural:** este es el tercer fallo del mismo patrón — **scripts incrustados que no se ejecutan en el orden esperado** (ver §(b)). El artefacto standalone con varios `<script>` incrustados es frágil por construcción: cada script nuevo puede romper el orden. La solución permanente es un solo punto de entrada (un solo script de arranque que define datos → vistas → router → render, en ese orden) o `defer` + guarda explícita, nunca `buildMenus()+render()` en un script anterior a las definiciones que usa.

### A22. Estado actual (3 dic 2026, reporte del usuario) — Menú agrupado horrible, clics que no avanzan, presentación torpe, 7Q que no debe ser juego, debug en curso ("sigue sin funcionar")

- **Versión:** estado actual reportado por el usuario, posterior a v9 y en paralelo a v10.
- **Causa raíz técnica (síntesis del Consejo 2):** no es un solo bug, es la acumulación de A17 (rotación global + imágenes repetidas) + A18 (ludificación) + A20 (cinco causas de clic) + A21 (orden de scripts). Cada versión reparó su síntoma sin cerrar su causa estructural: v6 reparó imágenes sin cerrar el pool de assets; v8 restauró copies sin cerrar la unicidad de `DIAG_QS`; v9 auditó clics sin imponer el clic en vivo como puerta de entrega; v10 reparó el orden de scripts en paralelo sin reintegrarlo al artefacto principal.
- **Evidencia concreta:** reporte del usuario recogido en la tarea: "el menú agrupado se ve horrible, los clics no avanzan y la presentación es visualmente torpe, el 7Q no debe ser juego (proveedor industrial que sirve a gobierno y empresas de talla mundial, décadas en el mercado), y los copies del 7Q debieron restaurarse a los originales. Hay además un debug en curso ('sigue sin funcionar')."
- **Consecuencia:** el debug en curso no se cierra con otro parche visual. Se cierra con la verificación de la sección (d): carga directa en `#/diagnostico` en móvil real, clic en cada ítem del menú agrupado en escritorio y móvil, y regresión de copies contra `DIAG_QS` de v2–v4. Si cualquiera de esas tres falla, la entrega no sale.

### A23. Ecommerce — Sin buscador con filtros útiles, sin feed para comercio agéntico, sin analítica/CRM

- **Versión:** génesis (sitio real) → v1/v2 (especificación, sin implementar en el artefacto).
- **Causa raíz técnica:** el sitio real no tiene buscador con filtros útiles (canónico §4); la v1 no lo resolvió; la especificación del Consejo 2 (§6, P1-07 a P1-10) sigue pendiente de implementación en el artefacto.
- **Evidencia concreta:** Consejo 2 §3: P1-07 buscador con autocompletado por código (BOLVIV…), medida y uso + filtros facetados con URL; P1-08 contenido AEO/GEO cero (sin guías, sin FAQ, sin página para IA; benchmark: Hydro 450 guías); P1-09 sin feed para comercio agéntico ni Merchant Center (UCP/ACP exigen catálogo legible por máquinas); P1-10 analítica/CRM ausentes (sin analítica verificada; CRM = email manual). P1-08 del diagnóstico: 12 guías Mes 1–2 + FAQ por ficha (respuesta directa bajo cada H2, 40–60 palabras) + página `/para-ia/` [PROPUESTA].
- **Consecuencia:** el artefacto standalone, aunque sea demo, debe demostrar el buscador por código y los filtros con URL (A13), y el rebuild debe incluir GA4 + server-side + Search Console + Meta CAPI [PROPUESTA], CRM con pipeline Cotización → Seguimiento → Pedido → Entrega → Reseña, y eventos `view_item`, `add_to_quote`, `begin_checkout`, `quote_submit` (con `quote_submit` como conversión principal, no solo compras). Consentimiento LFPDPPP (México) visible. Feed Google Merchant Center + feed JSON para agentes (UCP/ACP) [PROPUESTA], generado desde el mismo CSV canónico del catálogo; sin precio inventado (solo SKUs con precio validado entran al feed de compra; el resto, al feed RFQ).

### A24. SEO/AEO/GEO — Contenido cero para IA; 50+ páginas como umbral

- **Versión:** génesis → v2 (especificación).
- **Causa raíz técnica:** sin guías, sin FAQ, sin página para IA, el sitio es invisible para Google y para ChatGPT/Gemini. El canónico §7 lo cuantifica con fuentes externas (AMVO 2026; Google guía búsqueda con IA may 2026; BrightEdge): SEO base manda — GEO/AEO sin buen SEO no funciona; AI Overviews: impresiones +49%, clics −30%; consultas de 7 palabras, fan-out de 5–8 subpreguntas; sitios con +50 páginas: 651 visitas/mes de asistentes IA vs 21 (1–5 págs).
- **Evidencia concreta:** gap P0-3 del diagnóstico-propuesta (visibilidad SEO/AEO/GEO); Consejo 2 §3 P1-08.
- **Consecuencia:** 50+ fichas/guías en HTML con Schema Product/FAQ/Organization, página para IA, blog técnico, sitemap vivo (diagnóstico-propuesta, gap 3). El artefacto debe demostrar la plantilla de guía y de FAQ, no solo la tienda.

### A25. Accesibilidad y móvil no verificados en el sitio real ni en el artefacto hasta v9

- **Versión:** génesis → v9.
- **Causa raíz técnica:** sin datos en el canónico; template Bootstrap legacy en el sitio real; en el artefacto, la accesibilidad no se probó hasta que v9 auditó los clics en móvil.
- **Evidencia concreta:** Consejo 2 §3 P1-11: "Accesibilidad y móvil no verificados — Sin datos en canónico; template Bootstrap legacy."
- **Consecuencia (especificación del Consejo 2, vigente):** contraste AA, foco visible, navegación por teclado, menú móvil con las 10 líneas sin scroll horizontal, `prefers-reduced-motion`, tap targets ≥44 px. El menú agrupado de la sección (d) debe cumplirlo: si un ítem del menú no se puede alcanzar con teclado o con toque de 44 px, no está entregado.

---

## (b) Crítica del Consejo 2 al trabajo de los otros dos consejos

El Consejo 2 no critica personas; critica decisiones que rompieron la ingeniería, con versión y mecanismo. Cuando la atribución a Diseño (Consejo 1) o Comercial (Consejo 3) se deduce del historial de versiones y de la consolidación — y no de un informe propio de ese consejo leído por el Consejo 2 — se dice explícitamente.

### B1. Diseño — El hover black-elegant y los velos: una capa decorativa que se convirtió en una capa que intercepta clics

- **Decisión criticada:** hover black-elegant con velo sobre las fotos (v5), mantenido en v6–v9.
- **Cómo rompió la ingeniería:** un velo es un elemento posicionado sobre la foto. Si ese velo lleva `pointer-events:auto` (el valor por defecto), el navegador entrega el clic al velo, no al enlace o botón que está debajo. En escritorio el defecto puede pasar desapercibido; en móvil, donde el toque es el único puntero, el clic "no avanza". Eso es exactamente la causa 1 de v9: "velo .veil7 con pointer-events:auto cubría la foto en móvil".
- **Qué debió hacer Diseño:** especificar el velo como `pointer-events:none` desde v5, o no usar velo sobre zonas clicables. Un efecto visual nunca debe ser un elemento que reciba eventos. La regla es de una línea y debió estar en la especificación de diseño, no descubrirse en una auditoría de clics cuatro versiones después.
- **Agravante:** el mismo patrón se repitió en el drawer de comanda (v9, causa 5: controles inalcanzables) — otra capa por encima del contenido interactivo. Dos veces el mismo error indica que no había una regla de "ninguna capa decorativa sobre un control".

### B2. Diseño — La rotación global cada 3 s sin fundido: movimiento por movimiento

- **Decisión criticada:** rotación global de imágenes cada 3 s sin fundido (v6, como "reparación" de transiciones).
- **Cómo rompió la ingeniería:** un temporizador global que sustituye todas las imágenes a la vez, sin transición de opacidad, produce un cambio brusco sincronizado en toda la página. El usuario no puede fijar la vista en un producto; el cambio coincide con el momento en que intenta tocarlo; y en móvil el repintado constante degrada la percepción de rendimiento. Es una causa directa de la "presentación visualmente torpe" que reporta el usuario.
- **Qué debió hacer Diseño:** rotación por rail (no global), con fundido (`opacity` con transición), con pausa en `prefers-reduced-motion`, con controles de pausa y teclado, y sin autoplay con sonido (P2-07 del informe del Consejo 2). Si no hay suficientes imágenes distintas (A17), la respuesta no es rotar más rápido: es no rotar hasta tener el pool.
- **Agravante:** la rotación se presentó como reparación de las imágenes repetidas, cuando la causa de la repetición era el pool de 10 archivos para 67 posiciones. Rotar imágenes repetidas no las hace distintas; las hace repetidas y en movimiento.

### B3. Diseño + Comercial — La gamificación del 7Q en v7: convertir un diagnosticador B2B en un juego tipo 20 preguntas

- **Decisión criticada:** v7 — 7Q convertido en juego tipo 20 preguntas.
- **Cómo rompió la ingeniería:** (a) **Tono:** el juego exige textos cortos, lúdicos y de revelado progresivo; el diagnosticador B2B exige preguntas institucionales, directas y completas. Los copies del juego divergen de `DIAG_QS` por construcción, no por descuido. (b) **Estado:** el juego añade estados que el diagnosticador no tiene (avance lúdico, puntuación implícita, revelado por turnos), y cada estado nuevo es un punto de fallo de clic y de render. (c) **Expectativa del cliente:** un proveedor que sirve a gobierno y a empresas de talla mundial, con décadas en el mercado, no puede presentar su cotizador como un juego; el cliente B2B interpreta el juego como falta de seriedad, y el cliente de gobierno no puede justificar internamente una cotización obtenida jugando.
- **Atribución:** el Consejo 2 atribuye la ludificación a la intersección de Diseño (forma de juego) y Comercial (hacer el cotizador "atractivo" / "visible"), no a Ingeniería: el informe del Consejo 2 para v2 especificó el 7Q como diagnosticador F.O.R.M. (Familia, Ocupación, Recreación, Motivación), no como juego. La v7 invirtió esa especificación sin una decisión de ingeniería que la validara.
- **Qué debió ocurrir:** cualquier propuesta de gamificar el 7Q debió pasar por la guarda G1 (aprobación de Chris) con la advertencia explícita de que rompía el tono institucional y los copies canónicos. No ocurrió: la corrección llegó en v8, por restauración, después de que el usuario lo rechazara.

### B4. Comercial — La reescritura de copies con neuroventas en v5 sin regresión de copies

- **Decisión criticada:** v5 — copies reescritos con neuroventas, en el mismo cambio que el hover y la visibilidad del 7Q.
- **Cómo rompió la ingeniería:** la neuroventas es una técnica de copy legítima para el cliente B2C ("Garden en casa", mosaico editorial), pero aplicada al 7Q — un diagnosticador B2B — cambió las preguntas que el cotizador hace y, por tanto, cambió lo que el cotizador diagnostica. Sin una regresión de copies (comparar cada texto entregado contra `DIAG_QS` de v2–v4), la divergencia no se detectó hasta que el usuario dijo que los copies "debieron restaurarse a los originales".
- **Qué debió hacer Comercial:** separar los cambios: (1) visibilidad del 7Q (botón dorado, flotante, hero) — correcto, sin tocar los textos; (2) reescritura de copies — solo para las superficies B2C, nunca para el bloque `DIAG_QS`, y con revisión humana antes de publicar (nada se publica solo, regla DiagnosticaDoc). La v8 lo corrigió con el procedimiento correcto (trasplante byte-idéntico), pero el coste fue una versión entera (v7) más una restauración (v8).
- **Agravante:** el mismo riesgo existe en el grid comercial (36 publicaciones Mes 1, 7 dic 2026–1 ene 2027, según la consolidación): si los copies del grid reescriben los datos del canónico (precios, WhatsApp, fundación, SEPOMEX), el daño es el mismo. El Consejo 2 exige que el grid pase por la misma regresión de datos que el 7Q.

### B5. Diseño — El menú agrupado: agrupar sin especificar el comportamiento en móvil

- **Decisión criticada:** menú agrupado (Nosotros/About-Historia y resto de agrupaciones), desarrollado en v7–v9 y "elevado a nivel institucional" en v10, sin especificación de comportamiento en móvil.
- **Cómo rompió la ingeniería:** agrupar es una decisión de información (qué va junto), pero su implementación es de ingeniería (cómo se despliega en escritorio y en móvil, con qué enlaces, con qué breakpoint). El historial muestra que la agrupación se diseñó para escritorio y se descubrió en v9 que `nav.main` estaba oculto ≤1020px y que el submenú Nosotros no existía en móvil. Es decir: la agrupación existía en el diseño, pero el usuario móvil no podía usarla.
- **Qué debió hacer Diseño:** especificar el menú agrupado como dos vistas del mismo contenido (escritorio: mega-menú o desplegable; móvil: menú completo con los mismos ítems, sin scroll horizontal), con enlaces reales en ambos casos (informe del Consejo 2 §5.4: "el menú funciona sin JavaScript (enlaces reales) y en móvil sin scroll horizontal"). El Consejo 2 especificó en v2 un menú de Nivel 1 (Tienda · Cotizador · Mayoreo · Garden en Casa · Guías · Nosotros · Contacto + buscador + selector idioma + carrito/cotización) y un mega-menú Tienda de 10 líneas con subcategorías + 3 SKUs ancla + enlace "Ver todo". Esa especificación no se siguió como contrato: se agrupó sin verificar que la agrupación existiera en móvil.
- **Resultado:** el estado actual — "el menú agrupado se ve horrible" — no es un problema de gusto; es un problema de que la agrupación no tiene una implementación móvil que la sostenga.

### B6. Diseño — La insignia "0" (`.qbtn .count` anulando `hidden`): un detalle visual que comunica un estado falso

- **Decisión criticada:** insignia de contador en el botón del 7Q / comanda, visible en "0" (v9, causa 2).
- **Cómo rompió la ingeniería:** una regla CSS (`.qbtn .count`) con mayor especificidad que el atributo `hidden` anulaba el ocultamiento. El usuario veía "0" donde debía ver nada. En un cotizador B2B, "0" no es neutro: comunica "sin avance", "sin productos" o "sin cotización", y empuja al usuario a abandonar.
- **Qué debió ocurrir:** la regla de CSS debió ser `[hidden]{display:none!important}` como base global, y ningún componente debió sobrescribir `hidden` con `display`. Es un error de una línea, pero revela que no había una prueba de estados (vacío / 1 ítem / varios ítems) del botón antes de entregar.

### B7. Comercial — Visibilidad sin embudo: botón dorado, flotante y hero para un cotizador que daba página en blanco en carga directa

- **Decisión criticada:** v5 hizo el 7Q muy visible (botón dorado, flotante, hero) mientras el cotizador tenía el defecto de orden de scripts que v10 diagnosticó (A21).
- **Cómo rompió la ingeniería:** la visibilidad multiplica el tráfico hacia una ruta rota. Cada usuario que llegaba por el botón dorado, el flotante o el hero a `#/diagnostico` en carga directa encontraba una página en blanco (`viewDiagnostico is not defined`). Hacer visible lo que no funciona no es captación: es demostrar el fallo a más gente.
- **Qué debió ocurrir:** la visibilidad (v5) debió ir después de la prueba de carga directa (A21), no antes. El orden correcto es: (1) el cotizador funciona en carga directa y en navegación interna; (2) luego se hace visible. El Consejo 2 lo formula como regla en la sección (d): ninguna CTA nueva hacia una ruta que no haya pasado la prueba de carga directa.

### B8. Crítica general a ambos consejos: cada versión añadió superficie sin añadir verificación

- **Patrón común a Diseño y Comercial en v5–v9:** cada versión añadió algo visible (hover, rotación, juego, menú agrupado, botón dorado, flotante) y ninguna añadió la verificación que ese añadido exigía (clic en vivo móvil, carga directa, regresión de copies, unicidad de imágenes). El resultado es un artefacto que se ve más completo en cada versión y funciona peor en la mano del usuario.
- **Lo que el Consejo 2 no critica:** el Consejo 2 no critica que Diseño busque una presentación elegante (el hover black-elegant como intención es legítimo) ni que Comercial busque visibilidad y conversión (el botón dorado y el flotante son correctos como objetivo). Critica que ambas cosas se hicieran sin el contrato de ingeniería que las sostiene: `pointer-events:none` en velos, `hidden` respetado, mismo menú en escritorio y móvil, un solo `DIAG_QS`, router después de las vistas, y clic en vivo antes de entregar. Sin ese contrato, el diseño y lo comercial no son entregas: son maquetas que se rompen al tocarlas.

---

## (c) Defensa del Consejo 2: lo que la Ingeniería aportó bien

El Consejo 2 defiende lo siguiente, con su evidencia en las fuentes. Nada de esto es autoelogio sin prueba: cada punto cita su fuente.

### D1. Las correcciones C-01 a C-07: el canónico dejó de mentir sobre su propio catálogo

- El Consejo 2 leyó el sitemap en vivo por `curl` el 3 dic 2026 y corrigió siete errores que la v1 y el canónico repetían: lastmod (C-01), 40 categorías reales (C-02), 56 fichas en solo 4 categorías (C-03), 63% de imágenes placeholder (C-04), duplicados (C-05), 403 en la ruta insignia (C-06), sin meta/OG/JSON-LD + PHP 7.3 expuesto + sin HSTS (C-07).
- Sin C-02 y C-03, la v2 habría construido una tienda con 21 subcategorías y habría dejado fuera a Desechables (la única línea con fichas) y a Bolsa para Vivero (la insignia sin fichas). La corrección no es un detalle: es el mapa del catálogo.
- La consolidación de los 3 consejos adoptó las siete correcciones como "Correcciones al canónico (Consejo 2, verificadas por curl)". Ningún otro consejo las había detectado.

### D2. El mapa de rutas completo (§5 del informe del Consejo 2): 40 categorías + 53 fichas únicas + 9 páginas top

- El Consejo 2 entregó el mapa de rutas desde el sitemap verificado: 9 páginas top (`/`, `/nosotros/`, `/contacto/`, `/tienda/`, `/cotizador/`, `/mayoreo/`, `/garden-en-casa/`, `/guias/`, `/para-ia/`), 40 categorías en `/tienda/<slug>/`, 53 fichas únicas en `/tienda/<categoria>/<slug>/`, con slugs limpios (sin acentos, sin guiones bajos, sin `index.php`, sin `component/virtuemart`, sin `?Itemid`), con 301 desde las viejas que respondan 200, y sin migrar las 6 paginaciones `results,25-24` / `results,49-48`.
- También especificó el menú de Nivel 1 y el mega-menú Tienda de 10 líneas con subcategorías + 3 SKUs ancla + "Ver todo", y la regla de que el menú funciona sin JavaScript (enlaces reales) y en móvil sin scroll horizontal. Esa especificación es el contrato que la implementación del menú agrupado de v7–v10 debió seguir y no siguió (B5).

### D3. El doble carril (P0-03): ecommerce honesto sin inventar precios

- El Consejo 2 especificó el doble carril (compra directa solo con precio validado + cotizador configurador + RFQ 325 kg+ [PROPUESTA]) con calculadoras en vivo (bolsas/kg, m², rollos por superficie) y con la regla dura de que el cotizador nunca inventa precio y responde "asesor confirma precio final" con SLA visible si falta un dato.
- Esta es la única especificación de ecommerce del proyecto que respeta a la vez el benchmark (Hydro/Hortomallas con precio, Viveropack por kg, ProgruPACK con cotizador) y la guarda de no inventar precios de PDS [POR CONFIRMAR]. Cualquier propuesta de "poner precios" sin validación de la empresa se rechaza por esta especificación.

### D4. Robots, sitemap, Schema honesto y NAP único (P0-04, P0-06, P0-07)

- El Consejo 2 especificó: eliminar `Disallow: /components/`, sitemap index en `https://` con `lastmod` real, 301 `http`→`https`, `llms.txt` + `Allow` a GPTBot/PerplexityBot/Google-Extended [PROPUESTA]; Schema por plantilla sin `Offer` con precio inventado, sin `price: 0`, sin `aggregateRating` con el rating en conflicto (67/71/62); un solo WhatsApp Business API y NAP único en `nap.json`, con 1984/1982 y PolySur sin publicar hasta discovery.
- Estas son guardas, no mejoras: impiden que la v2 publique datos falsos (precio, rating, fundación, filial, WhatsApp) aunque el diseño o lo comercial los pidan.

### D5. Las 4 vistas con URL persistente y los filtros facetados con URL (§6)

- El Consejo 2 especificó las 4 vistas (Lista densa B2B, Galería, Carrusel tipo Spotify sin autoplay, Mosaico editorial) con URL persistente `?vista=lista|galeria|carrusel|mosaico` y con vista por defecto por familia, y los filtros facetados con URL addressable (línea, medida, calibre, material, perforación, color, % sombra 35–98%, Raschel/monofilamento, uso, MOQ), con `noindex` en filtros vacíos o con <3 resultados y conteo por faceta antes de aplicar.
- Esto es lo que hace que la tienda sea navegable, compartible y medible — y es lo que la v1 no tenía (4 secciones por anclas, sin persistencia).

### D6. El stack recomendado 2027 y la decisión de rebuild, no parche (§7)

- El Consejo 2 recomendó rebuild fuera de PHP 7.3 (WooCommerce sobre WordPress como primera opción por operabilidad y por el referente Hydro; Shopify o headless Next.js + Medusa como alternativas; decisión final en discovery), con Mercado Pago + OpenPay [PROPUESTA] + transferencia + OXXO, factura CFDI, cotizador de envío por CP, hosting gestionado con PHP 8.3+ o Vercel/Netlify, CDN + WAF + backups diarios probados, i18n con WPML/Polylang o `next-intl`, y CRM/bot con WhatsApp Business API + CRM (HubSpot / Zoho / Twenty [PROPUESTA]) + GA4 server-side + Search Console + Merchant Center + Meta CAPI.
- El Consejo 2 no impuso el stack: lo dejó como [PROPUESTA] con decisión en discovery, porque el riesgo no es la tecnología, es la operación (que el equipo de PDS cargue SKUs sin programar).

### D7. Los 7 idiomas con justificación de mercado agro (ES/EN/FR/IT/DE/PT/NL)

- El Consejo 2 justificó cada idioma por mercado (EN: USA/Canadá, mayor importador agro de México; PT: Brasil, mayor mercado agro de LatAm; NL: Países Bajos, capital mundial del invernadero — Westland; DE: Alemania, comprador industrial y ferias IPM Essen; FR: Francia + África francófona hortícola; IT: Italia, horticultura y floricultura de alto valor), con reglas de qué SÍ se traduce (UI, categorías, descripciones, guías, FAQs, CTAs, atributos) y qué NO se traduce (NAP, RFC, códigos SKU como BOLVIV1020, marcas, precios en MXN), con `hreflang` completo + `x-default` → ES, y con fases (v2 ES+EN; FR/IT/PT/DE/NL en S5–S8).
- La consolidación registra que NL ganó 2–1 sobre ZH (Consejo 1 y 2: Países Bajos = capital mundial del invernadero; Consejo 3 proponía ZH). El Consejo 2 defiende NL con ese argumento de mercado, no con preferencia.

### D8. El procedimiento de v8 y el diagnóstico de v10: ingeniería que repara sin reescribir

- **v8:** el trasplante byte-idéntico de `DIAG_QS` de v2–v4 es el procedimiento que el Consejo 2 defiende como estándar para cualquier restauración de copies: no se reescribe "parecido", se trasplanta idéntico. Es la única forma de garantizar que la restauración no introduce una segunda divergencia.
- **v10:** el diagnóstico de causa raíz — `viewDiagnostico is not defined` por ejecutar `buildMenus()+render()` antes de definir `viewDiagnostico`/`DIAG_QS` en el script siguiente, solo visible en carga directa en `#/diagnostico` — es el tipo de diagnóstico que el Consejo 2 aporta: no "el cotizador no funciona", sino qué línea, en qué orden, en qué modo de carga, con qué error exacto. Y la verificación en navegador real móvil es el procedimiento correcto. Lo que el Consejo 2 exige ahora es que ese diagnóstico y esa reparación se reintegren al artefacto principal con regresión completa, no que queden en un trabajo paralelo post-corte.

### D9. Lo que el Consejo 2 NO hizo (y por qué es una defensa, no una omisión)

- El Consejo 2 no construyó nada: su informe es solo auditoría ("este informe es solo auditoría. No construye nada. Las correcciones van a la v2 con G1 (aprobación de Chris) antes de construir"). No prometió "imagen en cada producto" con 2 ilustraciones generadas, no publicó precios, no publicó un WhatsApp, no publicó "desde 1984" ni PolySur como filial, no emitió Schema con precio inventado ni rating en conflicto.
- Esa contención es deliberada: en un proyecto donde el 63% del catálogo no tiene foto y el precio es [POR CONFIRMAR], prometer lo que no existe es peor que no prometerlo. El Consejo 2 prefiere una especificación honesta con [POR CONFIRMAR] y [PROPUESTA] que una demo que inventa datos.

---

## (d) Veredicto técnico del Consejo 2

### D.1 Qué debe verificarse obligatoriamente antes de cada entrega (puerta de salida, sin excepciones)

Ninguna versión sale — ni al usuario ni al cliente — sin pasar las 10 comprobaciones siguientes. Un probe en verde no sustituye ninguna. El clic en vivo en el teléfono de Chris es la verificación que decide; la verificación en código es necesaria pero no suficiente.

| # | Verificación obligatoria | Cómo se comprueba (mínimo) | Qué fallo bloquea la entrega |
|---|---|---|---|
| V-01 | **Clic en vivo móvil** | En navegador real móvil (no emulador, no probe): tocar cada ítem del menú, cada foto de producto, cada CTA del 7Q y cada control del drawer de comanda. | Cualquier toque que no avance, que abra lo incorrecto o que no responda. (Causas v9: velo, `nav.main` oculto, drawer inalcanzable.) |
| V-02 | **Clic en vivo escritorio** | Misma recorrido en escritorio con ratón y con teclado (Tab + Enter). | Ítem alcanzable con ratón pero no con teclado, o viceversa. Foco no visible. |
| V-03 | **Carga directa por deep link** | Abrir directamente (sin pasar por la home) cada ruta: `#/` (o `/`), `#/tienda`, `#/diagnostico` (y `#/cotizador` si existe), `#/nosotros`, cada categoría principal. Recargar en cada una. | Página en blanco, `viewDiagnostico is not defined` o cualquier `ReferenceError` en consola. (Causa v10.) |
| V-04 | **Consola sin errores** | Abrir la consola en cada ruta de V-03, en móvil y escritorio. | Cualquier error (`ReferenceError`, `TypeError`, recurso 404 de script/CSS/imagen crítica). Advertencias de assets no críticos se registran, no bloquean. |
| V-05 | **Regresión de copies del 7Q** | Comparar (diff) el bloque `DIAG_QS` entregado contra el bloque canónico de v2–v4, byte a byte. | Cualquier diferencia no aprobada por Chris en G1. La restauración debe ser trasplante byte-idéntico (v8), no reescritura. |
| V-06 | **Regresión de datos del canónico** | Comparar cada dato visible (precios — debe no haber ninguno inventado —, WhatsApp, teléfonos, email, horarios, fundación, SEPOMEX, rating) contra `canonical-facts.md`. | Precio inventado, WhatsApp no canónico, "desde 1984" sin confirmación escrita, PolySur como filial, rating citado como único, logo SEPOMEX sin fuente. |
| V-07 | **Unicidad de imágenes** | Contar archivos de imagen únicos vs posiciones de imagen. Listar repeticiones (archivo × N posiciones). | Cualquier archivo usado ≥3 veces en la misma vista sin justificación, o cualquier posición sin archivo propio ni esquema etiquetado [RECREACIÓN/ESQUEMA]. (Causa v6: 67 posiciones / 10 archivos.) |
| V-08 | **Menú en escritorio y móvil** | Escritorio: desplegar cada agrupación, comprobar que cada ítem es un enlace real y lleva a su ruta. Móvil (≤1020px): abrir el menú móvil, comprobar que contiene los mismos ítems que el de escritorio (incl. Nosotros/About-Historia), sin scroll horizontal, con tap targets ≥44 px. | Ítem que existe en escritorio y no en móvil (causa v9), ítem sin enlace real (solo `javascript:` o `#`), menú que exige scroll horizontal, target <44 px. |
| V-09 | **Estados del botón del 7Q / comanda** | Probar los tres estados: vacío (sin avance / sin ítems), 1 ítem / avance parcial, varios ítems / avance completo. | Insignia "0" visible cuando debe estar oculta (causa v9: `.qbtn .count` anulando `hidden`); contador que no se actualiza; drawer que se abre pero cuyos controles no se alcanzan. |
| V-10 | **Rotación y movimiento** | Observar la página 10 s sin tocarla; luego interactuar con un rail. Comprobar `prefers-reduced-motion`. | Rotación global que cambia toda la página a la vez; cambio sin fundido; rotación que impide tocar un producto; movimiento que no se pausa con `prefers-reduced-motion` o con control de pausa. |

**Regla de puerta:** si falla V-01, V-03, V-05 o V-08, la entrega no sale, aunque las demás pasen. Son las cuatro que el usuario ya ha sufrido (clics que no avanzan, página en blanco, copies divergentes, menú roto en móvil).

**Regla de evidencia:** cada verificación se registra con fecha, dispositivo (móvil real / escritorio), ruta probada y resultado (pasa / falla + captura o descripción del fallo). "Verificado en navegador real móvil" (como en v10) es el estándar; "probe en verde" se registra como tal y no sustituye al clic en vivo.

### D.2 Cómo debe implementarse el menú agrupado (sin romper nada)

El menú agrupado Nosotros/About-Historia "elevado a nivel institucional" en v10 es la dirección correcta de contenido. La implementación que el Consejo 2 exige es la siguiente — cada punto es una regla, no una sugerencia:

1. **Un solo contenido, dos presentaciones.** El menú tiene una sola fuente de ítems (un array/objeto canónico de navegación). Escritorio y móvil son dos presentaciones de esa misma fuente, no dos menús distintos. Si un ítem se añade en escritorio y no aparece en móvil, es un bug de sincronización, no un "detalle móvil". Esto cierra la causa v9 (submenú Nosotros inexistente en móvil).
2. **Enlaces reales, siempre.** Cada ítem del menú es un `<a href="#/ruta">` (o `/ruta` en el rebuild) real. Nunca un `<span>` con `onclick`, nunca `href="#"`, nunca `href="javascript:"`. El menú funciona sin JavaScript: con JS desactivado, cada enlace debe llevar a su ruta. Esta es la regla del informe del Consejo 2 §5.4 ("el menú funciona sin JavaScript (enlaces reales)").
3. **Sin velo sobre zonas clicables.** Ningún overlay decorativo (`.veil`, `.veil7` o equivalente) cubre un ítem de menú, una foto clicable o un botón. Si el diseño exige un velo visual, ese velo lleva `pointer-events:none` y se verifica con V-01. Base global recomendada: `[hidden]{display:none!important}` y `.veil, [class*="veil"]{pointer-events:none}` salvo que un velo concreto necesite recibir eventos — en cuyo caso se documenta por qué y se prueba con V-01.
4. **Breakpoint único y probado.** `nav.main` no se oculta en ≤1020px sin que el menú móvil lo sustituya en ese mismo breakpoint. La regla es: en cada ancho (360px, 768px, 1020px, 1280px, 1920px), o está visible el menú de escritorio o está disponible el menú móvil — nunca ninguno de los dos. Se prueba con V-08 en los cinco anchos.
5. **Agrupación institucional, no decorativa.** La agrupación Nosotros/About-Historia se implementa como: Nivel 1 "Nosotros" → subítems "Historia", "Planta y procesos" (si existe contenido verificado), "Sustentabilidad / 70% reciclado" (si existe fuente), "Gobierno y contratación pública (SEPOMEX 2026, con fuente)" — solo con contenido verificado en el canónico. Nada de "Historia" sin texto de historia verificado; nada de SEPOMEX sin fuente y sin aclarar que es contratación pública 2026. La fundación se presenta como "más de 40 años" [PROPUESTA] o sin año hasta que discovery resuelva 1984 vs 1982; nunca "desde 1984" sin confirmación escrita de la empresa.
6. **Sin scroll horizontal, tap targets ≥44 px.** El menú móvil no exige scroll horizontal en 360px; cada ítem tiene altura mínima de 44 px; el foco es visible con teclado; el menú se cierra con Escape y con toque fuera; el submenú se abre con toque (no solo con hover, que no existe en móvil).
7. **El drawer de comanda es parte del menú, no un añadido.** El drawer (carrito/comanda) se prueba con V-09 en sus tres estados, con sus controles dentro del viewport y del flujo (sin `position` que los saque de la pantalla en móvil), y con cierre accesible. Si el drawer se abre, sus controles deben ser alcanzables con toque y con teclado; si no lo son, el drawer no está entregado.
8. **Cambio por cambio, con verificación después de cada cambio.** El menú agrupado no se entrega junto con un cambio de hover, de rotación o de copies en la misma versión. Un cambio = una verificación (V-01 + V-08). Si el menú se ve "horrible" después de un cambio, se revierte ese cambio, no se añade otro encima.

### D.3 Cómo debe implementarse el 7Q institucional (sin romper nada)

El 7Q es un diagnosticador B2B institucional, no un juego. Su implementación correcta, según el Consejo 2, es:

1. **Una sola fuente canónica de copies: `DIAG_QS`.** El bloque `DIAG_QS` de v2–v4, restaurado byte-idéntico en v8, es la única fuente de preguntas y textos del 7Q. No hay copias del bloque en otras versiones, en otros scripts ni en otros idiomas sin revisión humana. Cualquier cambio de copy pasa por modificar esa fuente y por la regresión V-05. La neuroventas no se aplica a `DIAG_QS`; se aplica, si se aprueba, a las superficies B2C (Garden en casa, mosaico editorial), nunca al diagnosticador.
2. **Sin ludificación: ni juego tipo 20 preguntas, ni progreso lúdico, ni tono de juego.** El 7Q se presenta como lo que es: "Diagnóstico en 7 preguntas" / "Cotizador: 7 preguntas para recomendarte el producto" (título exacto a confirmar con Chris en G1, sin cambiar las preguntas). Sin puntuación, sin "adivina", sin revelado por turnos como juego, sin animaciones de juego. El avance es un indicador institucional de progreso ("Pregunta 3 de 7"), no una barra de juego. La estructura F.O.R.M. (Familia, Ocupación, Recreación, Motivación) se mantiene como marco de diagnóstico, no como niveles de juego.
3. **Orden de scripts garantizado (cierre de v10).** Un solo punto de entrada: los datos (`DIAG_QS`) se definen primero, las vistas (`viewDiagnostico` y demás) después, el router (`buildMenus()` + `render()`) al final. Nunca `buildMenus()+render()` en un script anterior a las definiciones que usa. Guarda explícita: el router comprueba `typeof viewDiagnostico === 'function'` (y lo mismo para cada vista) antes de renderizar, y si falta, muestra un mensaje de error visible en lugar de una página en blanco. Alternativa aceptada: un solo `<script>` de arranque con `defer`, o módulos con orden explícito. Lo que no se acepta es volver a depender del orden accidental de varios `<script>` incrustados.
4. **Carga directa primero, visibilidad después.** El 7Q debe pasar V-03 (carga directa en `#/diagnostico`, recarga incluida) antes de que se le añada visibilidad (botón dorado, flotante, hero). Ninguna CTA nueva hacia `#/diagnostico` sin V-03 en verde. Esto cierra B7: no se multiplica el tráfico hacia una ruta rota.
5. **Sin velo sobre el 7Q.** Ningún overlay decorativo cubre las preguntas, las opciones ni el botón de avance del 7Q. `pointer-events:none` en cualquier velo (D.2.3). Cada opción del 7Q es un botón real (`<button>`), alcanzable con toque y con teclado, con foco visible.
6. **Salida institucional, no lúdica.** Al completar las 7 preguntas, la salida es: recomendación de familia de producto (bolsa vivero / malla sombra / macetas / etc., según las respuestas), resumen imprimible, folio de cotización, y envío a WhatsApp único + email + CRM — con la regla dura de que el cotizador nunca inventa precio y responde "asesor confirma precio final" con SLA visible si falta un dato (P0-03). Nada de "¡Felicidades, acertaste!" ni de resultado de juego. El bot que recibe la cotización es Modo B (captura 4 datos: clave/medida, cantidad, CP, fecha; escala a humano; sin cifras), según la consolidación.
7. **Visible sin ser invasivo.** La visibilidad de v5 (botón dorado, flotante, hero) se mantiene como objetivo, pero con dos condiciones: (a) el botón dorado y el flotante llevan al 7Q institucional (no al juego), y (b) el flotante no cubre el menú ni el drawer ni los controles del 7Q en móvil (se prueba con V-01 + V-09). Si el flotante cubre un control, se mueve o se quita en móvil.
8. **Fotos con origen etiquetado.** Las fotos de Google Maps (Street View tienda Av. Centenario, cedro libanés extraído del logo) que v7 añadió se mantienen solo si se etiquetan con su origen y no se presentan como fotografía propia de planta/tienda. No sustituyen al shooting real (A6). Si no hay foto real de un producto del 7Q, se usa esquema técnico etiquetado [RECREACIÓN/ESQUEMA], nunca placeholder `nodisponible` ni imagen repetida de otro producto.

### D.4 Lo que el Consejo 2 exige que NO se haga en la siguiente versión

1. No se gamifica el 7Q de nuevo, en ninguna forma (ni "20 preguntas", ni progreso lúdico, ni tono de juego).
2. No se reescriben los copies de `DIAG_QS` sin G1 y sin regresión V-05.
3. No se añade rotación global de imágenes; la rotación, si existe, es por rail, con fundido, con pausa y con `prefers-reduced-motion`.
4. No se añade ninguna posición de imagen sin archivo nuevo o esquema etiquetado; no se repite un archivo ≥3 veces en la misma vista.
5. No se añade ningún velo, overlay o capa decorativa sobre una zona clicable sin `pointer-events:none` y sin V-01.
6. No se añade ninguna CTA hacia una ruta que no haya pasado V-03 (carga directa).
7. No se publica ningún precio, WhatsApp, fundación, rating, logo SEPOMEX ni "filial" PolySur sin la confirmación que exige V-06.
8. No se reintroduce `#/oportunidades` ni el Top 100 en el website: el dashboard va aparte (v3).
9. No se entrega ninguna versión sin las 10 verificaciones de D.1 registradas con fecha, dispositivo y ruta.

---

## Anexo 1. Tabla de trazabilidad: hallazgo → versión → causa raíz → evidencia

| ID | Hallazgo | Versión | Causa raíz | Evidencia |
|---|---|---|---|---|
| A1 | PHP 7.3 EOL + Joomla/VirtueMart | Génesis | Sin migración | Headers curl 3 dic 12:39 CST; canónico §4; Consejo 2 C-07/P0-05 |
| A2 | Sitemap congelado, en http, lastmod mal citadas | Génesis | Sin regeneración | curl sitemap 3 dic; Consejo 2 C-01 |
| A3 | robots bloquea /components/ | Génesis | Plantilla Joomla sin adaptar | Canónico §4; Consejo 2 P0-04 |
| A4 | 40 categorías, v1 subcontaba ~35% | Génesis → v1 | Catálogo desde menú visible, no sitemap | Sitemap 46−6=40; Consejo 2 C-02/P1-02 |
| A5 | 56 fichas en 4 categorías; 36 con 0 | Génesis | VirtueMart sin fichas | Sitemap; Consejo 2 C-03/P0-01 |
| A6 | 63% imágenes placeholder; 357 solo 150×150 | Génesis | Catálogo sin foto | Sitemap 443/704; Consejo 2 C-04/P0-02 |
| A7 | Duplicados cuchara/cuchillo/tenedor | Génesis | Sin canónica | Sitemap; Consejo 2 C-05/P1-03 |
| A8 | Ruta insignia 403 "Malware detected" | Génesis | WAF Hostinger | curl; Consejo 2 C-06/P1-04 [VERIFICAR vivo] |
| A9 | Sin meta/OG/JSON-LD; sin HSTS | Génesis | Sin SEO on-page | Lectura home 3 dic; Consejo 2 C-07 |
| A10 | Sin precio/checkout/cotizador | Génesis | Venta manual | Canónico §3/§4; Consejo 2 P0-03 |
| A11 | Schema imposible con honestidad | Génesis | Sin precio; rating en conflicto 67/71/62 | Canónico §5; Consejo 2 P0-06 |
| A12 | 3 WhatsApps; NAP; 1984 vs 1982; PolySur | Génesis | Sin NAP canónico | Canónico §1/§2/§5; Consejo 2 P0-07 |
| A13 | v1 estática, sin rutas reales | v1 | Artefacto demo por anclas | Consejo 2 P1-01; consolidación |
| A14 | 7Q F.O.R.M. + 3 vistas carrito | v2 | Especificación correcta sin guardas de orden/unicidad | Historial v2; Consejo 2 §6 |
| A15 | #/oportunidades quitada | v3 | Website ≠ dashboard interno | Historial v3 |
| A16 | Hover black-elegant + neuroventas + 7Q visible | v5 | Visibilidad sin regresión; velo sin pointer-events | Historial v5 |
| A17 | 67 imágenes / 10 archivos; rotación 3 s sin fundido | v6 | Pool insuficiente; temporizador global | Historial v6 |
| A18 | 7Q como juego 20 preguntas | v7 | Ludificación de diagnosticador B2B | Historial v7; reporte usuario 3 dic |
| A19 | Restauración byte-idéntica DIAG_QS + des-ludificación | v8 | Trasplante v2–v4 (reparación correcta) | Historial v8 |
| A20 | 5 causas de clic (velo, count, nav, Nosotros móvil, drawer) | v9 | Capas sobre controles; menú incompleto en móvil | Historial v9 |
| A21 | Cotizador en blanco en carga directa | v10 post-corte | Router antes de definir vistas | Historial v10; error `viewDiagnostico is not defined` |
| A22 | Estado actual: menú horrible, clics no avanzan, torpe | Actual 3 dic | Acumulación A17+A18+A20+A21 | Reporte usuario en tarea |
| A23 | Sin buscador/filtros, feed, analítica/CRM | Génesis → v2 | Especificación sin implementar | Consejo 2 P1-07–P1-10 |
| A24 | Contenido AEO/GEO cero | Génesis → v2 | Sin guías/FAQ/página IA | Canónico §7; Consejo 2 P1-08 |
| A25 | Accesibilidad/móvil no verificados | Génesis → v9 | Sin pruebas hasta v9 | Consejo 2 P1-11 |

## Anexo 2. Datos que este informe NO afirma (porque las fuentes no los verifican)

- Precios de PDS: [POR CONFIRMAR], nunca inventados.
- WhatsApp canónico: [DECISIÓN PENDIENTE] entre los tres números en circulación; ningún número se imprime como canónico en este informe.
- Fundación: 1984 (sitio + EMIS 29 sep 1984) vs 1982 (lasempresas.com.mx 13 mar 1982) — sin resolver.
- PolySur como filial: sin confirmar; empresa distinta en CIVAC según las fuentes.
- Rating Google: en conflicto (3.9/67, 4.0/71, 3.9/62 según agregador); ninguna citable como "el rating" sin verificación en vivo.
- Seguidores Facebook (~1.3K): [NO VERIFICADO en vivo en la página].
- Checkout OpenPay / VirtueMart: no verificado; logo visible, funcionamiento no verificado.
- Contenido real de las fichas VirtueMart por categoría: no verificado por el Consejo 2 (el sitemap no trae sus títulos).
- Horarios: 8:30 vs 9:00 apertura en conflicto (sitio vs Sección Amarilla).
- Tamaño: 51–100 (DENUE/Probados) vs 101–250 (monitor) vs 84 (lasempresas) — en conflicto.

## Anexo 3. Fuentes

- `canonical-facts.md` (3 dic 2026) — §§1–8.
- `diagnostico-propuesta.md` — síndrome, status quo, gap P0, Tx 4 rubros, timeline 12 semanas, guardas G0/G1/G2.
- `consejo-2-ingenieria-ecommerce-seo.md` (3 dic 2026) — C-01–C-07, P0-01–P0-07, P1-01–P1-12, P2-01–P2-08, mapa de rutas §5, vistas/filtros §6, stack §7, idiomas §7, verificación §8.
- `v2-consolidacion-3-consejos.md` (3 dic 2026) — correcciones al canónico, P0 consolidados, idiomas (NL 2–1 sobre ZH), rutas v2, grid Mes 1 (36 = 12 IG + 12 FB + 8 TikTok + 4 GMB, 7 dic 2026–1 ene 2027).
- Historial de versiones v1–v10 del artefacto `polietilenos-del-sur-website` entregado por el padre en la tarea (incl. v10 post-corte, en paralelo, y estado actual reportado por el usuario el 3 dic 2026).

---

*Consejo 2 — Ingeniería / Ecommerce / SEO / Fullstack. 3 dic 2026. Este informe es auditoría y veredicto técnico; no construye nada. Las correcciones van con G1 (aprobación de Chris) antes de construir, y ninguna versión sale sin las 10 verificaciones de D.1.*
