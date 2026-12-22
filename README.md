# PDS — Polietilenos del Sur

Repo de registro del proyecto Polietilenos del Sur (PDS), creado el 21 dic 2026 e indexado retroactivamente como si hubiera existido desde el inicio del trabajo (3 dic 2026): documentos, tandas, vueltas SHL, Kaizen/KAIRO/AARLODG, cambios, contexto, insights, refs y links.

## Qué es el proyecto

Polietilenos del Sur, S.A. de C.V. — fabricante en CIVAC, Jiutepec, Morelos (Av. Centenario No. 1, CP 62578), pionero en bolsa para vivero. Grupo con tres superficies a reconciliar sin fusionar: `polietilenosdelsur.com.mx` (catálogo), `polietilenosdelsur.com` (website aparte) y PolySur (filial confirmada por Chris, 21 dic 2026). PECSA y Acolchados/Rafia: giro/rol `[POR CONFIRMAR]`.

Síndrome DiagnosticaDoc: «Autoridad fabril silenciosa: décadas fabricando lo que el campo mexicano siembra, invisible donde el comprador ya compara y compra — sin precio, sin cotizador y sin nadie respondiendo.»

## Destino formulado (Refresh 27, 21 dic 2026)

- Catálogo maestro único por SKU: registros .com.mx + galería .com + líneas PolySur, deduplicado.
- Taxonomía por uso y ficha B2B con código, medida, calibre, presentación, MOQ y filial en primer plano.
- Carriles: compra directa solo con precio validado; cotizador-configurador; RFQ mayoreo/gobierno con folio. Cotizador 7Q con copies originales intactos, presentación institucional.
- Website cliente, CRM/ERP ops interno y público: **todo aparte** (regla de Chris, 21 dic 2026).
- Nada inventado: precio/contacto/monto sin fuente va `[POR CONFIRMAR]`, `[PROPUESTA]` o `[NO PUBLICADO]`. Nada se envía/publica/contacta sin aprobación de Chris.

## Estado al 21 dic 2026 (cierre de esta indexación)

- Website: 393 fichas con foto real (273 propia/mejorada, 120 compartida declarada), Tienda/Catálogo primero en móvil, ClaudIA WikiRAG, hero móvil minimal. **Gate pendiente: tap de Chris en su pantalla** — reportó involuciones (hero/ClaudIA no visibles, rutas/clicks rotos) la noche del 21 dic; debug general en curso. El enlace público sigue sirviendo una versión anterior.
- Ops interno aparte: CRM/ERP/Unit Economics/Renta SaaS/Gobierno-scouting, registro licitaciones con ref/link/specs/cantidades en carga ETL; ref/link y cantidades aún incompletos en fichas (mayoría en bases/PAAAS por bajar).
- Catálogo real: 279 registros estables minados SKU por SKU + 9 fantasmas de primera carga; 324 imágenes originales + 324 mejoradas indexadas en `data/imagenes-manifiesto.csv`.
- Prospección: Top 511 (191 reales + 320 vigilancia) en `data/top-500-polietilenos-csv-master.csv`.
- Bloqueos P0: WhatsApp único (3 números en conflicto), precios/MOQ/stock, giro PECSA, link Sheets inventario real.

## Cómo leer este repo

- `INDEX.md` — índice maestro archivo por archivo, con exclusiones declaradas.
- `historia/CRONOLOGIA.md` — línea de tiempo 3→21 dic 2026.
- `historia/TANDAS-SHL-KAIZEN.md` — tandas, vueltas SHL P-01→P-12, Kaizen/KAIRO/AARLODG.
- `historia/ARTEFACTOS.md` — piezas vivas por slug/versión (fuente no publicada, anti-REA).
- `historia/DECISIONES-Y-GATES.md` — decisiones de Chris que mandan y gates abiertos.
- `historia/REFS-LINKS.md` — URLs extraídas de los documentos.
- `docs/01…05` — documentos originales por frente. `data/` — CSV master y manifiesto de imágenes. `capturas-sitio-original/` — HTML crudo del sitio original (CSRF redactado).

- `historia/CHECKPOINT-2026-12-21-2340.md` — pausa, bug clicks causa/solución, checklist pedidos, tokens, gate.
- `historia/RECAP-MAX-VERBOSE-2026-12-21-2346.md` — recap completo pedido/va/falta, por qué se apendejó, bug clicks.
- `historia/CHECKLIST-LITERAL-PEDIDOS-CHRIS.md` — checklist por literal con evidencia/gate.
- `historia/KAIZEN-P01-P08-FORMATO-COMPLETO.md` — P-01→P-08 formato completo retroactivo.
- `historia/LOGS-REFS-Y-GAP-REPO.md` — logs/refs medidos y gap repo/producto.
