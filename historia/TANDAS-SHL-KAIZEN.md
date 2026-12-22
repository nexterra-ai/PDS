# Tandas, vueltas SHL, Kaizen / KAIRO / AARLODG

Método (regla de Chris): cada tanda lleva fila P-xx con qué pidió literal, qué se entendió, qué se mandó al builder, qué hizo, qué se verificó, qué falló y por qué, qué se aprendió. KAIRO/AARLODG Kaizen = mejora activa y SHL (self-healing loop): probar → defecto → corregir → re-probar, no nomás anotar. Detalle fila por fila en `docs/05-kaizen-shl-devlog/kaizen-p-21dic.md` y `devlog.md`; aquí el mapa.

## Tandas principales

| Tanda | Qué | Resultado / gate |
|---|---|---|
| Diagnóstico 3 dic | Investigación + 3 consejos + grid 36 + one-pager | Dashboard combinado entregado |
| Website v1–v14 | Tienda, 7Q, comanda, vistas, logo cedro | Enlace público autorizado; hoy versión anterior |
| Top 100→511 | Prospección gobierno/B2B/DENUE | CSV master 511 en `data/` |
| Refresh 27 | Reanálisis .com.mx/.com/PolySur + formulación | Aplicado 21 dic |
| Minería SKU | 4 frentes inventario en vivo | 279 registros estables + 9 † |
| Imágenes | Originales + mejoradas estudio | 324+324, manifiesto en `data/` |
| Migración SKU | 85→393 fichas | Probe; gate tap Chris |
| Navbar/guías | Nosotros/Mayoreo, 7 buyer personas, Garden→Guías | Probe; gate tap Chris |
| Móvil/ClaudIA/hero | Tienda/Catálogo primero, WikiRAG, hero minimal | Probe; Chris reporta involución 23:10, debug en curso |
| Ops interno | CRM/ERP/UE/SaaS/Gobierno aparte | ETL en carga; ref/link incompleto |
| ETL 2027/OSINT | 12+12+12 fuentes, Postor/dorks/31 | Extracts en `docs/04`; load a fichas incompleto |
| Repo PDS | Indexación retroactiva total | Este repo, 21 dic 23:14 |

## Vueltas SHL registradas (21 dic)

- P-01→P-08: vueltas SHL 1–5 tienda completa sin JS + foto, rutas, menú (detalle en kaizen-p-21dic.md).
- P-09: búsqueda `q` no vivía en URL → `replaceState`, BOLVIV1020 sobrevive recarga.
- P-10a ops: negativos corrompían pipeline/neto/LTV → clamp min/max. P-10b website: cotizador aceptaba CP «abc»/cantidad −5, Quitar borraba formulario → validación + preservar formulario + Vaciar comanda.
- P-11a website: ClaudIA desbordaba, nombre-espacios/cantidad 0, deep-links encoded/minúsculas/slash 404 → corregidos. P-11b ops: import JSON inválido borraba sesión (Gobierno 59→0, CRM 147→0) → validar antes de asignar.
- P-12a website: filtros URL pegados, foco drawer/ClaudIA, 320px/texto 200% → corregidos en probe.

## Aprendizajes que mandan

- Probe (VM Chromium/Firefox/headless) ≠ pantalla/webview de Chris ≠ Safari real. Su click manda; si dice que no jala, creerle y buscar workaround.
- Crítica ≠ rehacer/reemplazar: ensamble, suma y sinergia sobre base intacta. Involución = sustraer lo aprobado (hero minimal, ClaudIA) sin darse cuenta.
- Extract sin load no es ETL. Ref/link/cantidad/monto visibles en cada ficha o no cuenta.
- Escueto = chambón: densidad Decatur/Casa Torres SaaS desde primera vista en ops.
- Versiones conservadas con id; nunca encimar. Un solo frente por mensaje/hilo. Todo aparte: website / ops interno / público.
- P-12b ops: búsqueda acentos, duplicado, overflow 2,000 chars, ETL montos inventados → corregidos probe.
- Regresión 23:12/23:21 hero/ClaudIA/clicks → fix tap probe 23:39, gate Chris, pausa build.
- Recap/checklist/kaizen P01-P08/logs-refs 23:46: solo documentación, push repo.
