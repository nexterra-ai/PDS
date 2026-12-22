# V2 — Consolidación de los 3 consejos (3 dic 2026)
Veredicto unánime: v1 aprobada como approach, NO como website. V2 = rebuild standalone, no parche.

## Correcciones al canónico (Consejo 2, verificadas por curl)
- C-01 sitemap lastmod 2014-11-24 a 2016-03-18, no todo 2016-03-18. Congelado >10 años.
- C-02 40 categorías reales, no 26 subcategorías. V1 subcontaba ~35%.
- C-03 56 fichas -detail en solo 4 categorías; 36 categorías con CERO fichas (incl. bolsa vivero, macetas, invernadero, malla sombra).
- C-04 443/704 imágenes (63%) son nodisponible_*.jpg; 357 solo miniatura 150×150.
- C-05 Duplicados cuchara-sopera/cuchillo/tenedor (+-1) → 53 únicas.
- C-06 /component/virtuemart/bolsa-para-vivero.html 403 "Malware detected" con curl [VERIFICAR vivo].

## P0 consolidados (20 aprox., sin duplicar)
Diseño: sistema fotográfico plantilla única (hueso #F7F5EF, 4:5 ficha, 1:1 mosaico, 16:9 áreas; [RECREACIÓN] visible); contraste — #53CD88/#5B9976 nunca texto (2.01:1 / 3.35:1), texto #1A2E22, blanco sobre #185231 9.17:1 AAA; router real + menú 3 niveles + breadcrumbs; WhatsApp único [POR CONFIRMAR]; brandbook mínimo (árbol conservado, terracota solo Garden en casa si se valida); grid publicable pieza por pieza + contact sheet.
Ingeniería: ≥1 ficha por cada una de las 40 categorías (medida×calibre = URL, tabla técnica, bolsas/kg, MOQ); 0 nodisponible en sitemap; doble carril precio-validado / cotizador configurador + RFQ 325 kg+; robots sin Disallow /components/, sitemap index https con lastmod real, 301 http→https, llms.txt, Allow GPTBot/PerplexityBot/Google-Extended [PROPUESTA]; rebuild PHP 7.3 EOL (HSTS, CSP, sin x-powered-by); Schema honesto sin Offer con precio ni aggregateRating en conflicto; NAP único en nap.json; "desde 1984"/PolySur filial solo tras discovery (si no, "más de 40 años" [PROPUESTA]).
Comercial: 6 SKUs ancla (A1 bolsa vivero BOLVIV1020, A2 malla sombra 90% 4 colores, A3 acolchado bicapa 4 configs cal. 110/125/150, A4 charolas+forestales, A5 macetas, A6 sustratos Perlita/Vermiculita/Peat Moss/Polvo Coco/BM2); grid 7 dic 2026–1 ene 2027, festivos movidos a jue 24 y jue 31 dic; bot Modo B (captura 4 datos, escala a humano, sin cifras); SEPOMEX solo como contratación pública 2026 con fuente, sin logo; expansión Fase 0 regional / Fase 1 nacional / Fase 2 internacional [PROPUESTA] (EE.UU., Guatemala/Centroamérica, España).

## Idiomas — reconciliación (2 de 3 consejos coinciden)
7 lenguas: ES / EN / FR / IT / DE / PT / NL. NL gana 2–1 sobre ZH (Consejo 1 y 2: Países Bajos = capital mundial del invernadero; Consejo 3 proponía ZH). V2 lanza ES+EN completos; FR/IT/PT/DE/NL en S5–S8 con traducción profesional o "próximamente". Se traduce UI/categorías/descripciones/guías/FAQs/CTAs; NO se traducen NAP, RFC, códigos SKU, marcas, precios MXN. Bandera + código + nombre en su idioma; hreflang completo + x-default.

## Rutas v2 (9 top + 40 categorías + 53 fichas únicas)
Top: / /nosotros/ /contacto/ /tienda/ /cotizador/ /mayoreo/ /garden-en-casa/ /guias/ /para-ia/. Categorías en /tienda/<slug>/. Renombrar antes de publicar casi-duplicados (Macetas Vivero 1 vs 2, Cestas vs Cestas 2, Varios ×2). Paginaciones results no se migran. Mega-menú Tienda 10 líneas + subcats + 3 anclas; menú/footer sin JavaScript.
Vistas producto (?vista=lista|galeria|carrusel|mosaico): Lista densa B2B (código, medida, calibre, bolsas/kg, MOQ); Galería 4:5; Carrusel tipo Spotify por uso (Para tu vivero / Para invernadero / Garden en casa / Lo más cotizado), sin autoplay; Mosaico editorial. Filtros facetados con URL (línea, medida, calibre, material, perforación, color, % sombra 35–98%, Raschel/monofilamento, uso, MOQ).
Grid Mes 1: 36 = 12 IG + 12 FB + 8 TikTok + 4 GMB, lun 7 dic 2026–vie 1 ene 2027, lun carrusel / mié reel / vie compartible, copy+CTA+imagen por pieza, contact sheet 1 página.
Informes: consejo-1-diseno-ux-marca-auditoria-v1.md · consejo-2-ingenieria-ecommerce-seo.md · consejo-3-comercial-contenido-expansion.md
