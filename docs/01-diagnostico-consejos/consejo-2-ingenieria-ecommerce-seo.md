# CONSEJO 2 — Ingeniería, ecommerce y SEO/AEO/GEO
## Auditoría de la v1 de Polietilenos del Sur · para la v2
**Fecha:** 3 dic 2026 · **Verificación:** sitemap.xml y headers leídos en vivo por curl este día (ver §8); resto de hechos citados del canónico (`canonical-facts.md`, 3 dic 2026). Nada inventado; precios y stack final van como [PROPUESTA].
**Roles (7):** 1 Arquitectura web · 2 Ecommerce B2B · 3 SEO técnico · 4 AEO/GEO · 5 Performance y seguridad · 6 Datos estructurados · 7 Analítica y CRM.
**Veredicto general:** la v1 es un buen primer approach de diagnóstico y demo, pero **no es un website**: no tiene rutas reales, subcuenta el catálogo (21 subcategorías nombradas vs 40 categorías reales en el sitemap) y repite dos errores del canónico. La v2 debe ser standalone, full navegable, con el sitemap completo como mapa de rutas, y con el catálogo reconstruido desde el sitemap — no desde el menú visible del sitio actual, que esconde 36 categorías sin ficha.

---

## §1. Correcciones al canónico y a la v1 (hechos verificados hoy, 3 dic 2026)

| # | Lo que decía v1 / canónico | Lo verificado en vivo hoy | Consecuencia |
|---|---|---|---|
| C-01 | Sitemap: 811 URLs, "TODAS lastmod 2016-03-18" | **FALSO.** lastmod distintas 2014-11-24 → 2016-03-18. Distribución: 2015-11-01: 257 · 2015-11-02: 130 · 2015-10-31: 116 · 2016-03-18: 107 · resto 2015-10-15 a 2016-03-01. Ninguna posterior a 2016-03-18 (hace >10 años), pero no es una sola fecha. | Corregir en canónico y en la v2: "congelado desde mar 2016", no "todo 18 mar 2016". |
| C-02 | "10 líneas / 26 subcategorías" | Sitemap: **40 categorías reales** (46 URLs de categoría menos 6 de paginación `results,25-24` / `results,49-48`). | La v1 subcuenta el catálogo en ~35%. La v2 parte de las 40 (§5). |
| C-03 | — (no detectado en v1) | **Solo 56 URLs de ficha de producto (`-detail`) en todo el sitemap, y solo en 4 categorías:** Artículos Desechables 38 · Cestas 5 · Muebles 5 · Tela Mosquitero 8. **Las otras 36 categorías tienen CERO fichas de producto** — incluidas las insignia: Bolsa para Vivero (0), Línea Macetas (0), Insumos para Invernadero (0), Malla Sombra (0), Sustratos (0). | P0 (§2). El producto estrella no existe como página indexable. |
| C-04 | — (no detectado en v1) | **704 URLs de imagen en el sitemap; 443 (63%) son `nodisponible_*.jpg`** (placeholder "sin imagen") y 357 son solo miniatura 150×150. | P0 (§2). El catálogo es mayoritariamente sin foto; la v2 no puede prometer "imagen en cada producto" con el material actual sin un shooting. |
| C-05 | — (no detectado en v1) | Duplicados de ficha: `cuchara-sopera-detail` vs `cuchara-sopera-1-detail`, `cuchillo` vs `cuchillo-1`, `tenedor` vs `tenedor-1`. | P1: contenido duplicado canónico. |
| C-06 | — (no detectado en v1) | `GET /component/virtuemart/bolsa-para-vivero.html` devuelve **403 "Malware detected"** (Hostinger/WAF) con curl, mientras la home responde 200. | P1: verificar en navegador vivo si es bloqueo real de ruta o falso positivo anti-bot; si es real, la ruta canónica de la categoría insignia está bloqueada. [VERIFICAR EN VIVO.] |
| C-07 | Canónico §4: "sin meta description, sin JSON-LD verificado en home" | Confirmado: home sin meta description ni OG ni JSON-LD (lectura 3 dic). Además headers: **sin HSTS**, CSP solo `upgrade-insecure-requests`, `x-powered-by: PHP/7.3.33` expuesto, `Server: hcdn`. | P0/P1 (§2–§3). |

**Composición exacta del sitemap (811 URLs):** 5 páginas top (home + index.php + /categoria + /contacto + /nuestros-productos) + 40 categorías + 6 paginaciones + 56 fichas `-detail` + 704 imágenes = 811. **El 87% del sitemap son imágenes**, y el 63% de esas imágenes son placeholder.

---

## §2. Hallazgos P0 — sin esto, la v2 no convierte ni se indexa

### P0-01 · La categoría insignia no tiene páginas de producto
- **Evidencia:** Bolsa para Vivero = 0 fichas `-detail` (C-03). Tampoco Macetas, Insumos para Invernadero, Malla Sombra, Sustratos, Empaque ni Herramientas. El comprador que busca "bolsa vivero 40×60 cal 500" no encuentra ninguna URL de PDS que responderle; solo una página de categoría sin ficha.
- **Corrección v2:** reconstruir el catálogo como **fichas individuales comprables por variante** (modelo Hortomallas/Viveropack): cada medida × calibre = una URL `/tienda/bolsa-vivero/bolsa-vivero-40x60-cal-500/` con tabla técnica (medida, calibre, material primera/reciclado, perforación, bolsas/kg, MOQ). Mínimo v2: las medidas de bolsa vivero que hoy solo existen como tabla por código (ej. BOLVIV1020 10×20 cal. 500) + malla sombra por %/color/medida + macetas por tipo. Sin precio inventado: ficha con precio solo si la empresa lo valida; si no, ficha con cotizador (P0-03) y sin `Offer` con precio (ver P0-06).
- **Criterio de done:** ≥1 ficha indexable por cada una de las 40 categorías; 0 categorías con solo listado vacío.

### P0-02 · 63% del catálogo sin imagen real
- **Evidencia:** 443/704 imágenes `nodisponible` (C-04); 357 solo en 150×150. La v1 prometía "imagen en cada producto" con solo 2 ilustraciones generadas — eso es inviable con el material actual.
- **Corrección v2:** (a) inventario foto por foto: qué SKUs tienen foto real reutilizable y cuáles no; (b) shooting en planta/tienda como entregable previo al build (foto real, nunca generada presentada como real — regla DiagnosticaDoc §9.10); (c) mientras un SKU no tenga foto, ficha con **render técnico / esquema de medida** etiquetado [RECREACIÓN/ESQUEMA], nunca placeholder "no disponible" indexado; (d) imágenes en WebP/AVIF + `srcset`, alt con medida y uso, nunca 150×150 como única versión. Las imágenes `nodisponible` **no** entran al sitemap de imágenes de la v2.
- **Criterio de done:** 0 URLs `nodisponible` en sitemap; cada ficha v2 con ≥1 imagen real o esquema etiquetado.

### P0-03 · Sin precio ni cotizador: la v2 no puede ser "ecommerce full" solo con carrito
- **Evidencia:** canónico §3/§4 — sin precio público, sin checkout verificado, venta por teléfono/email/WhatsApp manual. El benchmark lo confirma: Hydro y Hortomallas venden con precio; Viveropack vende por kg; ProgruPACK sustituye el precio por cotizador. PDS no tiene ninguno de los tres.
- **Corrección v2:** doble carril, sin inventar precios:
  - **Carril A — compra directa (SKUs ancla, solo con precio validado por la empresa):** carrito + Mercado Pago / OpenPay [PROPUESTA] + transferencia + OXXO, factura CFDI, 6 MSI [PROPUESTA, por confirmar]. Si la empresa no valida precio de un SKU, ese SKU no va al carril A.
  - **Carril B — cotizador (todo lo a medida y todo lo mayoreo):** configurador por familia — bolsa vivero (medida × calibre × material × perforación × kg), malla sombra (tipo Raschel/monofilamento × % sombra × color × ancho × largo), película/acolchado (ancho × calibre × color), bolsa impresa (medida × calibre × tintas). Entradas obligatorias: cantidad, CP de entrega, fecha requerida. Salida: folio de cotización, resumen imprimible, envío a WhatsApp único + email + CRM. **Calculadoras en vivo:** bolsas/kg, m² de malla/película, rollos necesarios por superficie. Regla dura: el cotizador calcula con reglas del negocio, nunca inventa precio; si falta un dato de precio, responde "asesor confirma precio final" con SLA visible.
  - **Carril C — mayoreo/RFQ (modelo Viveropack):** compra rápida por kg hasta 300 kg + RFQ 325 kg+ [PROPUESTA, umbral a validar con la empresa].
- **Criterio de done:** todo SKU v2 tiene carril A o B (o ambos) visible; 0 SKUs con solo "llámanos".

### P0-04 · robots.txt bloquea el catálogo y el sitemap es http y de 2016
- **Evidencia:** `Disallow: /components/` (plantilla Joomla) bloquea las fichas VirtueMart; sitemap 811 URLs en `http://`, lastmod ≤2016-03-18 (C-01).
- **Corrección v2:** (a) eliminar `Disallow: /components/` y cualquier bloqueo a rutas de producto/categoría; (b) sitemap index en `https://` con 4 sitemaps (páginas, categorías, productos, imágenes) + `lastmod` real por URL; (c) redirección 301 total `http://` → `https://` y `www` → no-`www` (o inversa, una sola canónica); (d) cada ficha con `canonical` autocontenido; (e) eliminar del sitemap las 6 paginaciones `results,25-24` y las 443 imágenes `nodisponible`; (f) `robots.txt` con `Allow` explícito a GPTBot / PerplexityBot / Google-Extended [PROPUESTA, decisión de la empresa] + `llms.txt` con catálogo y contacto (modelo Hydro).
- **Criterio de done:** Search Console sin "bloqueada por robots" en ninguna ficha; 0 URLs http en sitemap.

### P0-05 · PHP 7.3 EOL + Joomla/VirtueMart legacy = riesgo de seguridad y de continuidad
- **Evidencia:** header `x-powered-by: PHP/7.3.33` (fin de vida desde dic 2021), Joomla + VirtueMart con CloudZoom/jQuery legacy, sin HSTS (C-07).
- **Corrección v2:** rebuild, no parche: migrar fuera de PHP 7.3. Stack recomendado [PROPUESTA] en §6. En la transición: ocultar `x-powered-by`, activar HSTS + CSP estricta + cabeceras `X-Content-Type-Options` / `X-Frame-Options`, WAF con reglas revisadas (ver P0-06/C-06), backups diarios con prueba de restauración, y **no reutilizar credenciales ni rutas `/administrator/`** del Joomla actual. La v2 standalone no hereda el VirtueMart: el catálogo se migra por CSV validado contra el sitemap (§5).
- **Criterio de done:** 0 componentes EOL en producción; auditoría de cabeceras en verde.

### P0-06 · Datos estructurados ausentes o imposibles de emitir con honestidad
- **Evidencia:** sin JSON-LD en home (canónico §4); sin precio no se puede emitir `Offer` con precio.
- **Corrección v2:** emitir por tipo de página, sin inventar: `Organization` + `LocalBusiness` (NAP único, ver P0-07) en home; `BreadcrumbList` + `ItemList` en categorías; `Product` + `FAQPage` en fichas cotizables **sin** `Offer` con precio (o con `Offer` solo si el precio está validado, con `priceCurrency: MXN`, `availability`, `priceValidUntil`); `WebSite` con `SearchAction`; `HowTo`/guías en el blog técnico. **Prohibido:** `price: 0`, precio inventado, `aggregateRating` con el rating en conflicto (67/71/62), reseñas inventadas.
- **Criterio de done:** Rich Results Test en verde por plantilla; 0 errores de Schema en Search Console.

### P0-07 · Tres WhatsApps y NAP inconsistente (heredado del diagnóstico, con impacto técnico)
- **Evidencia:** wa.me/+527774227893 (sitio) vs +52 777 180 2740 (directorios) vs 777 179 3662 (posts); horario 8:30 vs 9:00 apertura; fundación 1984 vs 1982; PolySur como "filial" sin confirmar.
- **Corrección v2:** un solo WhatsApp Business API como número canónico en web, GBP, directorios, Schema `LocalBusiness` y cotizador; los otros dos números se retiran o redirigen, nunca se publican los tres. NAP único congelado en un `nap.json` canónico que alimenta web + GBP + directorios. La discrepancia 1984/1982 y PolySur se resuelven en discovery y **no se publican hasta entonces** (en la v2, "desde 1984" solo si la empresa lo confirma por escrito; si no, "más de 40 años" [PROPUESTA] o sin año).
- **Criterio de done:** 1 número en toda la web v2; 0 menciones de PolySur como filial sin confirmación.

---

## §3. Hallazgos P1 — importantes, corrigen antes del lanzamiento

| # | Hallazgo | Evidencia | Corrección v2 |
|---|---|---|---|
| P1-01 | La v1 no tiene rutas reales | Artefacto estático demo, 4 secciones por anclas, sin persistencia (handoff v1). | v2 standalone con routing real (§5): cada categoría, ficha, guía y vista con URL propia, navegable sin JS (SSR o prerender) y con breadcrumb. Un probe en verde no es verificación en vivo. |
| P1-02 | La v1 subcuenta el catálogo | 21 subcategorías nombradas vs 40 reales (C-02). Faltan en la v1, entre otras: Artículos Desechables (la única con 38 fichas), Muebles, Tela Mosquitero, Sistema de Calefacción, Palas Classic, Zapapicos y Talachos, Malla Sombra Monofilamento Redondo vs tipo Raschel. | Mapa de rutas §5 completo; checklist de migración con las 40 categorías y su estado (con/sin fichas hoy). |
| P1-03 | Duplicados canónicos | `cuchara-sopera` vs `-1`, `cuchillo` vs `-1`, `tenedor` vs `-1` (C-05). | Fusionar antes de migrar (regla DiagnosticaDoc §9.5): 1 ficha por producto; la duplicada → 301 a la canónica. |
| P1-04 | Ruta de la categoría insignia devuelve 403 | C-06: `/component/virtuemart/bolsa-para-vivero.html` → 403 "Malware detected". | Verificar en navegador vivo; si el WAF bloquea rutas VirtueMart, es un argumento más para el rebuild y para no reutilizar esas URLs: las URLs v2 son nuevas y limpias (§5), con 301 desde las viejas que sí respondan 200. |
| P1-05 | Sin meta/OG por página | Home sin meta description ni OG (C-07). | Title + meta description únicos por plantilla (categoría, ficha, guía, landing i18n); OG/Twitter con imagen real 1200×630; `hreflang` por idioma (§7). |
| P1-06 | Imágenes solo 150×150 | 357 imágenes solo en miniatura (C-04). | Pipeline de imágenes: original + WebP/AVIF en 3 tamaños, `srcset`, lazy-load, `width/height` fijos (sin CLS), CDN [PROPUESTA]. |
| P1-07 | Sin buscador con filtros útiles | Canónico §4. | Buscador con autocompletado por código (BOLVIV…), medida y uso + filtros facetados con URL (§4). Sin resultados = sugerencias, nunca página vacía. |
| P1-08 | Contenido AEO/GEO cero | Sin guías, sin FAQ, sin página para IA (benchmark: Hydro 450 guías). | 12 guías Mes 1–2 + FAQ por ficha (respuesta directa bajo cada H2, 40–60 palabras) + página `/para-ia/` [PROPUESTA] con catálogo legible por máquinas. Ver §6. |
| P1-09 | Sin feed para comercio agéntico ni Merchant Center | Canónico §7: UCP/ACP exigen catálogo legible por máquinas. | Feed Google Merchant Center + feed JSON para agentes (UCP/ACP) [PROPUESTA], generado desde el mismo CSV canónico del catálogo; sin precio inventado (solo SKUs con precio validado entran al feed de compra; el resto, al feed RFQ). |
| P1-10 | Analítica/CRM ausentes | Sin analítica verificada; CRM = email manual (canónico). | GA4 + server-side + Search Console + Meta CAPI [PROPUESTA]; CRM con pipeline Cotización → Seguimiento → Pedido → Entrega → Reseña; eventos: `view_item`, `add_to_quote`, `begin_checkout`, `quote_submit` (§7 del consejo: analítica). Consentimiento LFPDPPP (México) visible. |
| P1-11 | Accesibilidad y móvil no verificados | Sin datos en canónico; template Bootstrap legacy. | v2: contraste AA, foco visible, navegación por teclado, menú móvil con las 10 líneas sin scroll horizontal, `prefers-reduced-motion`, tap targets ≥44 px. |
| P1-12 | "Empresas filiales" enlaza a un tercero | Canónico §5: PolySur es empresa distinta. | Retirar la sección o renombrarla [PROPUESTA] hasta confirmar; nunca enlazar a PolySur como filial. |

## §4. Hallazgos P2 — pulido, no bloquean
- P2-01 · Footer con copyright 2016 y fax: actualizar año dinámico; retirar el fax o moverlo a "datos históricos".
- P2-02 · Email legacy `polietilenos_delsur@prodigy.net.mx`: mantener solo como alias interno, no como contacto público principal.
- P2-03 · Slug `tela_mosquitero` con guion bajo y `art%C3%ADculos-desechables` con acento codificado: las URLs v2 usan slugs limpios sin acentos ni guiones bajos (`/tela-mosquitero/`), con 301 desde las viejas.
- P2-04 · `?Itemid=140/176` en URLs VirtueMart: las URLs v2 no llevan parámetros de menú; los parámetros de filtro usan `?` limpios y canónicos.
- P2-05 · "CAMPAÑA DE DIFUSIÓN" y `/difusion.pdf` en el menú actual: si el PDF sigue vigente, migrarlo como landing con HTML equivalente; si no, retirarlo, no arrastrar PDFs como contenido principal (la IA no cita PDFs igual que HTML).
- P2-06 · Selector de idioma: banderas + nombre del idioma en su propio idioma (Español, English, Français…), nunca solo banderas (una bandera ≠ un idioma: ES es 20 países). Ver §7.
- P2-07 · El carrusel "tipo Spotify" debe tener controles de teclado, pausa y `aria-label` por rail; sin autoplay con sonido.
- P2-08 · Contact sheet (ficha de contacto imprimible por SKU): incluir código, medida, calibre, MOQ y QR al cotizador — solo con datos validados.

---

## §5. Mapa de rutas completo para la v2 (desde el sitemap verificado hoy)

**Principio:** la v2 migra las 40 categorías + 56 fichas + 5 páginas top. Nada se pierde; lo que no tiene ficha hoy se crea como ficha en v2 (P0-01). Slugs v2 limpios, en español canónico, sin `index.php`, sin `component/virtuemart`, sin `?Itemid`.

### 5.1 Páginas top (5)
| Ruta v2 [PROPUESTA] | Origen | Nota |
|---|---|---|
| `/` | home | Hero + buscador + rails + prueba social real |
| `/nosotros/` | `/categoria` ("Nuestra Empresa") | Historia (año [POR CONFIRMAR]), 70% reciclado, SEPOMEX |
| `/contacto/` | `/contacto` | Formulario + NAP único + mapa + horarios |
| `/tienda/` | `/nuestros-productos` | Todas las líneas + vistas (§4) |
| `/cotizador/` | — (nuevo) | Configurador + folio + envío a WhatsApp/CRM |
| `/mayoreo/` | — (nuevo) | Compra por kg + RFQ 325 kg+ [PROPUESTA] |
| `/garden-en-casa/` | — (nuevo) | Línea B2C/TikTok: huerto urbano, patio, terraza |
| `/guias/` | — (nuevo) | Blog técnico SEO/AEO (12 guías Mes 1–2) |
| `/para-ia/` | — (nuevo) | Página legible por máquinas (modelo Hydro) |

### 5.2 Las 40 categorías (ruta v2 = `/tienda/<slug>/`)
1. Artículos Desechables (38 fichas hoy — la única línea con fichas) · 2. Artículos para Limpieza · 3. Bolsa para Vivero · 4. Cestas · 5. Envases y Contenedores · 6. Envases / Cestas 2 · 7. Envases / Gavetas · 8. Envases / Tambos y Garrafones · 9. Herramientas · 10. Herramientas / Carretillas · 11. Herramientas / Cavadores y Barretas · 12. Herramientas / Herramienta Manual · 13. Herramienta Manual / Palas Classic · 14. Herramienta Manual / Zapapicos y Talachos · 15. Herramientas / Varios · 16. Insumos para Invernadero · 17. Insumos / Charolas de Germinación · 18. Insumos / Cubiertas para Invernadero · 19. Cubiertas / Malla Sombra Monofilamento Redondo · 20. Cubiertas / Malla Sombra tipo Raschel · 21. Insumos / Equipo de Protección · 22. Insumos / Equipos de Medición · 23. Insumos / Equipos para Riego · 24. Insumos / Herramientas para Jardín · 25. Insumos / Material de Sujeción · 26. Insumos / Sistema de Calefacción · 27. Insumos / Sustratos y Fertilizantes · 28. Sustratos y Fertilizantes / Sustratos · 29. Línea Macetas · 30. Macetas / Decorativas · 31. Macetas / Sopladas · 32. Macetas / Vivero 1 · 33. Macetas / Vivero 2 · 34. Macetas / Varios · 35. Material para Empaque · 36. Empaque / Cintas · 37. Empaque / Cubetas · 38. Empaque / Vitafilm · 39. Muebles (5 fichas hoy) · 40. Tela Mosquitero (8 fichas hoy).
- **Advertencia de migración:** "Macetas Vivero 1" vs "Vivero 2", "Cestas" (línea) vs "Envases / Cestas 2", "Herramientas / Varios" vs "Macetas / Varios": nombres casi duplicados heredados de VirtueMart. La v2 los audita con la empresa y los renombra con criterio de uso (ej. "Macetas para vivero — termoformadas" vs "— sopladas") antes de publicar; no se arrastran los nombres confusos tal cual.
- Las 6 URLs `results,25-24` / `results,49-48` **no** se migran: son paginación legacy; la v2 pagina con `?pagina=2` y `rel=next/prev` o scroll con URL canónica.

### 5.3 Las 56 fichas `-detail` (ruta v2 = `/tienda/<categoria>/<slug>/`)
- Desechables (38): cuchara sopera, cuchillo, tenedor, plato tampiqueño/taquero/pastelero/pozolero/con y sin división, hielera lisa/decorada, popote, tapa vaso térmico, tortillero (con impresión / unicel), etc. — fusionar los 3 pares duplicados (P1-03) → **53 fichas únicas**.
- Cestas (5), Muebles (5: banco, mesa cuadrada/rectangular/redonda, silla Portugal), Tela Mosquitero (8).
- **Las 36 categorías sin ficha hoy no se migran como "vacías":** se crean fichas nuevas por variante (P0-01) a partir del CSV canónico que la empresa valide en discovery. La v2 no publica categorías vacías.

### 5.4 Menú de navegación v2 [PROPUESTA]
- **Nivel 1 (header):** Tienda · Cotizador · Mayoreo · Garden en Casa · Guías · Nosotros · Contacto + buscador + selector idioma + carrito/cotización.
- **Mega-menú Tienda (10 líneas):** Bolsa para Vivero · Insumos para Invernadero · Línea Macetas · Malla Sombra y Cubiertas (agrupa 19+20) · Sustratos y Fertilizantes · Material para Empaque · Herramientas · Envases y Contenedores · Hogar y Limpieza · Desechables y Muebles. Cada línea despliega sus subcategorías (§5.2) + 3 SKUs ancla + enlace "Ver todo".
- **Footer:** las 40 categorías en 4 columnas + NAP + horarios + legal (aviso de privacidad LFPDPPP, términos, factura) + directorios.
- Regla: el menú funciona sin JavaScript (enlaces reales) y en móvil sin scroll horizontal.

---

## §6. Vistas de producto y filtros (especificación v2)

### Vistas (las 4, conmutable, con URL persistente `?vista=lista|galeria|carrusel|mosaico`)
| Vista | Para quién | Contenido por ítem | Cuándo es la vista por defecto |
|---|---|---|---|
| **Lista** (densa B2B) | Comprador mayoreo que compara | Código SKU · medida · calibre · material · bolsas/kg o m² · MOQ · disponibilidad · CTA "Cotizar" / "Añadir" | Bolsa vivero, malla, película, empaque (donde manda la tabla técnica) |
| **Galería** (cards) | Comprador que explora | Foto real · nombre · 3 atributos clave · CTA | Macetas, hogar, desechables, muebles |
| **Carrusel tipo Spotify** (rails horizontales) | Descubrimiento por uso | Rails por ocasión: "Para tu vivero" · "Para invernadero" · "Garden en casa" · "Lo más cotizado" · "Recién llegado". Tarjeta compacta con foto, nombre, 1 atributo y quick-add. Flechas + scroll táctil + teclado; sin autoplay. | Home y `/tienda/` (encima de la lista) |
| **Mosaico** (editorial) | Inspiración / temporada | Hero grande + tiles de distinto tamaño por campaña (ej. "Prepara tu vivero", "Sombra para terraza") con foto y CTA a la categoría | `/garden-en-casa/` y campañas |

### Filtros (facetados, con URL addressable: `/tienda/bolsa-vivero/?calibre=500&material=reciclado`)
- **Universales:** línea, subcategoría, búsqueda por código/nombre, disponibilidad, orden (relevancia · medida asc/desc · calibre · más cotizado).
- **Por familia:** medida (cm / pulgadas — ver §7) · calibre (100–600) · material (primera / reciclado) · perforación (sí/no, tipo) · color (malla: beige/verde/azul/negro) · % sombra (35–98%) · tipo (Raschel / monofilamento) · uso/cultivo (vivero, forestal, hortícola, hogar) · MOQ.
- **Reglas:** cada combinación de filtros con volumen de búsqueda tiene URL canónica propia; combinaciones sin resultados muestran sugerencias y nunca se indexan (`noindex` en filtros vacíos o con <3 resultados); el conteo por faceta se muestra antes de aplicar.

---

## §7. Stack recomendado 2027 [PROPUESTA — no aprobado por la empresa]

| Decisión | Recomendación del consejo | Alternativa | Por qué |
|---|---|---|---|
| Plataforma | **WooCommerce sobre WordPress** (continuidad con el referente Hydro; plugins Mercado Pago/OpenPay; equipo local lo opera) | Shopify (SaaS, menos mantenimiento, más costo/mes) o headless Next.js + Medusa (máximo rendimiento, mayor costo de build) | El riesgo no es la tecnología, es la operación: PDS necesita que su equipo cargue SKUs sin programar. WooCommerce gana por operabilidad y por el benchmark. Decisión final en discovery. |
| Frontend | Tema a medida, no plantilla de mercado; SSR/prerender; Tailwind o CSS propio | Headless (Next.js) si se elige Medusa/Shopify | Velocidad + SEO: cada ficha debe servir HTML completo sin JS. |
| Pagos | Mercado Pago + OpenPay [PROPUESTA] + transferencia + OXXO; factura CFDI | Stripe (menor adopción MX) | Lo que el comprador mexicano ya usa; Hydro lo valida. |
| Envíos | Cotizador por CP + paquetería con guía [PROPUESTA]; retiro en tienda CIVAC | Solo "envío a convenir" | Sin costo de envío por CP, el carrito se abandona. |
| Hosting/CDN | Hosting gestionado con PHP 8.3+ (si WooCommerce) o Vercel/Netlify (si headless); CDN + WAF + backups diarios probados | Seguir en Hostinger compartido sin WAF revisado | PHP 7.3 EOL es innegociable (P0-05). |
| i18n | WPML/Polylang (si WooCommerce) o `next-intl` (si headless); URLs por idioma `/en/`, `/fr/`… con `hreflang` | Subdominios por idioma (peor SEO) | Ver §7 (idiomas). |
| CRM/bot | WhatsApp Business API (Meta) + CRM (HubSpot / Zoho / Twenty [PROPUESTA]) + bot cotizador con reglas del negocio | WhatsApp app gratuita (sin API, sin CRM, sin SLA) | El bot nunca inventa precios; escala a humano para precio/crédito. |
| Analítica | GA4 server-side + Search Console + Merchant Center + Meta CAPI | Solo GA4 cliente | Medir `quote_submit` como conversión principal, no solo compras. |

### Idiomas — 7 lenguas [PROPUESTA] con justificación de mercado agro
| # | Idioma | Bandera (dropdown) | Ruta | Justificación |
|---|---|---|---|---|
| 1 | Español | 🇲🇽 MX (con selector LatAm/ES en el pie) | `/` (canónico) | Mercado base: México + LatAm + España. |
| 2 | English | 🇺🇸 | `/en/` | USA/Canadá: mayor importador agro de México; compradores B2B buscan en inglés. |
| 3 | Français | 🇫🇷 | `/fr/` | Francia + África francófona hortícola; mercado de invernadero europeo. |
| 4 | Italiano | 🇮🇹 | `/it/` | Italia: horticultura, vivero y floricultura de alto valor. |
| 5 | Português | 🇧🇷 | `/pt/` | **Brasil: el mayor mercado agro de LatAm**; vivero, forestal y horticultura a escala continental. |
| 6 | Deutsch | 🇩🇪 | `/de/` | Alemania: comprador industrial europeo, ferias (IPM Essen) y distribuidores de insumos. |
| 7 | Nederlands | 🇳🇱 | `/nl/` | **Países Bajos: capital mundial del invernadero** (Westland); el comprador más técnico del sector. |

- **Qué SÍ se traduce:** UI, nombres de categoría (con slug localizado), descripciones, guías, FAQs, CTAs, atributos (etiquetas, no valores), políticas, emails del cotizador.
- **Qué NO se traduce:** NAP (nombre legal, dirección, teléfonos), RFC, códigos SKU (`BOLVIV1020`), nombres de marca propia, certificaciones, precios en MXN (se muestran con conversión informativa, nunca como precio en otra moneda sin validación), unidades base (el sistema métrico es canónico; en EN se muestra la conversión a pulgadas como dato secundario, no como medida principal).
- **Reglas:** español canónico con `hreflang` completo (incl. `x-default` → ES); sin traducción automática sin revisión humana (nada se publica solo); `llms.txt` y Schema por idioma; el selector muestra bandera + nombre en su idioma; la moneda es MXN salvo que la empresa apruebe multi-moneda [POR CONFIRMAR].
- **Fases:** v2 lanza ES + EN; FR/IT/PT/DE/NL en S5–S8 por orden de mercado (PT antes que FR si el primer distribuidor es brasileño — decisión en discovery).

---

## §8. Fuentes y verificación de este informe
- Sitemap y headers leídos en vivo por el consejo, 3 dic 2026: `curl https://polietilenosdelsur.com.mx/sitemap.xml` (811 URLs; conteos en §1) y headers (PHP/7.3.33, sin HSTS). El 403 "Malware detected" en `/component/virtuemart/bolsa-para-vivero.html` es de esa misma lectura.
- Canónico y propuesta: `~/workspace/polietilenos-del-sur/canonical-facts.md` y `diagnostico-propuesta.md` (3 dic 2026).
- Benchmark: Hydro Environment, Hortomallas, Viveropack, ProgruPACK, PolySur, Mercado Libre/AMVO 2026 (según canónico §6–§7).
- **No verificado por este consejo:** contenido real de las fichas VirtueMart por categoría (el sitemap no trae sus títulos), checkout OpenPay, rating Google en vivo, WhatsApp Business, seguidores FB exactos. Todo ello queda como [VERIFICAR] para la v2 y el discovery.
- **Archivo:** este informe es solo auditoría. No construye nada. Las correcciones van a la v2 con G1 (aprobación de Chris) antes de construir.

## §9. Resumen para el padre (qué debe cambiar en la v2, en 10 líneas)
1. Corregir C-01–C-07 en canónico y v2 (lastmod, 40 categorías, 56 fichas, 63% sin imagen, duplicados, 403).
2. Fichas individuales por variante para las 36 categorías sin ficha (P0-01) — la insignia primero.
3. Shooting real antes de prometer imagen por producto (P0-02); 0 `nodisponible` en sitemap.
4. Doble carril: compra directa solo con precio validado + cotizador con calculadoras (P0-03).
5. robots/sitemap https con lastmod real; 301 http→https (P0-04).
6. Rebuild fuera de PHP 7.3 (P0-05); stack [PROPUESTA] §7, decisión en discovery.
7. Schema honesto: sin precio inventado, sin rating en conflicto (P0-06).
8. Un solo WhatsApp + NAP canónico (P0-07).
9. Rutas reales §5 (40 categorías, 53 fichas únicas, 9 páginas top) + 4 vistas + filtros con URL (§6).
10. i18n ES+EN en v2 y PT/FR/IT/DE/NL en S5–S8; traducir UI y contenido, nunca NAP, SKU ni medidas base (§7).
