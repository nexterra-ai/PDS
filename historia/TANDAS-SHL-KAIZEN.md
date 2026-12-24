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

## Mapa ronda tras ronda 21 noche → 22 dic (P-13→P-48a, videopitch P-30→P-47)

Cada fila existe íntegra en el Kaizen completo con literal/entendido/builder/hecho/verificado/falló/aprendido. Numeración intercalada declarada: P-30→P-47 videopitch hilo aparte; por eso SHL website salta P-29a→P-33a→P-48a y ops P-29b→P-33b. Huecos de evidencia: builder literals 3–20 dic y probe logs crudos no conservados (declarado, no reconstruido).

- P-09 — Ronda SHL 21 dic 21:24 CST (cron 30m)
- P-10a — Ronda SHL 21 dic 21:52 CST (cron 30m, ops)
- P-10b — Ronda SHL 21 dic 21:52 CST (cron 30m, website)
- P-11a — Ronda SHL 21 dic 22:25 CST (cron 30m, website)
- P-11b — Ronda SHL 21 dic 22:46 CST (cron 30m, ops interno)
- P-12a — Ronda SHL 21 dic 22:53 CST (cron 30m, website)
- P-12b — Ronda SHL 21 dic 23:10 CST (cron 30m, ops interno)
- P-13a — Ronda SHL 21 dic 23:22 CST (cron 30m, website)
- P-13b — Ronda SHL 21 dic 23:52 CST (cron 30m, ops interno)
- P-14a — Ronda SHL 22 dic 00:22 CST (cron 30m, website)
- P-14b — Ronda SHL 22 dic 00:52 CST (cron 30m, ops interno)
- P-15a — Ronda SHL 22 dic 01:23 CST (cron 30m, website)
- P-15b — Ronda SHL 22 dic 01:52 CST (cron 30m, ops interno)
- P-16a — Ronda SHL 22 dic 02:22 CST (cron 30m, website)
- P-16b — Ronda SHL 22 dic 02:52 CST (cron 30m, ops interno)
- P-17a — Ronda SHL 22 dic 03:23 CST (cron 30m, website)
- P-17b — Ronda SHL 22 dic 03:52 CST (cron 30m, ops interno)
- P-18a — Ronda SHL 22 dic 04:22 CST (cron 30m, website)
- P-18b — Ronda SHL 22 dic 04:52 CST (cron 30m, ops interno)
- P-19a — Ronda SHL 22 dic 05:22 CST (cron 30m, website)
- P-19b — Ronda SHL 22 dic 05:52 CST (cron 30m, ops interno)
- P-20a — Ronda SHL 22 dic 06:23 CST (cron 30m, website)
- P-20b — Ronda SHL 22 dic 06:54 CST (cron 30m, ops interno)
- P-21a — Ronda SHL 22 dic 07:44 CST (cron 30m, website)
- P-21b — Ronda SHL 22 dic ~07:52 CST (cron 30m, ops interno)
- P-22a — Ronda SHL 22 dic 08:22 CST (cron 30m, website)
- P-22b — Ronda SHL 22 dic ~09:00 CST (cron 30m, ops interno)
- P-23a — Ronda SHL 22 dic 09:23 CST (cron 30m, website)
- P-23b — Ronda SHL 22 dic ~09:53 CST (cron 30m, ops interno)
- P-24a — Ronda SHL 22 dic ~10:24 CST (cron 30m, website)
- P-24b — Ronda SHL 22 dic ~10:52 CST (cron 30m, ops interno)
- P-25a — Ronda SHL 22 dic ~11:22 CST (cron 30m, website)
- P-25b — Ronda SHL 22 dic ~11:54 CST (cron 30m, ops interno)
- P-26a — Ronda SHL 22 dic ~12:23 CST (cron 30m, website)
- P-26b — Ronda SHL 22 dic ~12:52 CST (cron 30m, ops interno)
- P-27a — Ronda SHL 22 dic ~13:22 CST (cron 30m, website)
- P-27b — Ronda SHL 22 dic ~13:52 CST (cron 30m, ops interno)
- P-28a — Ronda SHL 22 dic ~14:24 CST (cron 30m, website)
- P-28b — Ronda SHL 22 dic ~14:54 CST (cron 30m, ops interno)
- P-29a — Ronda SHL 22 dic ~15:30 CST (cron 30m, website cliente)
- P-29b — Ronda SHL 22 dic ~15:52 CST (cron 30m, ops interno)
- P-30-videopitch — Formulación videopitch animation 3:00, 22 dic 2026 ~16:07 CST (hilo aparte)
- P-31-videopitch-gate1 — Guion v2 Gate 1, 22 dic 2026 16:16 CST
- P-32-videopitch-gate2 — Alternativas de voz, 22 dic 2026 16:21 CST
- P-33-videopitch-outro — Outro recap +33 s v3, 22 dic 2026 16:23 CST
- P-34-videopitch-outro-aprobado — 22 dic 2026 16:28 CST
- P-35-videopitch-v4-simple — Lenguaje simple máximo detalle, 22 dic 2026 16:29 CST
- P-36-videopitch-v4-aprobado — 22 dic 2026 16:31 CST
- P-37-videopitch-vo-B — VO completa v4 voz B, 22 dic 2026 16:32 CST
- P-38-videopitch-retempo — Ritmo natural 2:50 aprobado, 22 dic 2026 16:41 CST
- P-39-videopitch-gate3 — Contact sheet 16 partes, 22 dic 2026 16:42 CST
- P-40-videopitch-gate3-generico — Corrección de estilo, 22 dic 2026 16:43 CST
- P-41-videopitch-riel-nivel — Equiparar proceso RIEL, 22 dic 2026 16:44 CST
- P-42-videopitch-mb-sb — Moodboard y storyboard antes de escenas, 22 dic 2026 16:44 CST
- P-43-videopitch-mb-sb-v2 — Escenas clave nivel RIEL, 22 dic 2026 16:46 CST
- P-44-videopitch-tanda1 — Tanda 1 beats 1-6 nivel RIEL, 22 dic 2026 16:47 CST
- P-33a — Ronda SHL 22 dic ~16:22 CST (cron 30m, website cliente)
- P-45-videopitch-tanda2 — Tanda 2 beats 7-12, 22 dic 2026 16:49 CST
- P-33b — Ronda SHL 22 dic ~16:52 CST (cron 30m, ops interno)
- P-46-videopitch-tanda3-gate3 — Outro 13-16 y Gate 3 corregido, 22 dic 2026 17:00 CST
- P-47-videopitch-render-v1 — Render 2:50, 22 dic 2026 17:02 CST
- P-48a — Ronda SHL 22 dic ~17:22 CST (cron 30m, website cliente)

Conteo verificado al copiar: 62 encabezados ### P- (P-09→P-48a) + P-01→P-08 en formato compacto al inicio del Kaizen. Ninguna fila resumida ni omitida.

## Actualización 22 dic 2026 20:04 CST — rondas tras P-48a

Literal de Chris: «Si estás documentado como quedamos ?» y «Con top prácticas y documentado por vuelta shl». Respuesta honesta al corte: Kaizen local sí, repo no — quedó en `5bb15f3` con 62 filas. Esta tanda suma las 6 filas completas, sin resumir:

- P-48-videopitch-v2 — Ortografía, captions dinámicos, sin temblor, 22 dic 2026 17:26 CST
- P-48b — Ronda SHL 22 dic ~17:52 CST (cron 30m, ops interno)
- P-49-videopitch-v5-render-v2 — Guion v5, VO Helio y render v2, 22 dic 2026 17:26–18:03 CST
- P-50a — Ronda SHL 22 dic ~18:22 CST (cron 30m, website cliente)
- P-50b — Ronda SHL 22 dic ~18:52 CST (cron 30m, ops interno)
- P-51a — Ronda SHL 22 dic ~19:22 CST (cron 30m, website cliente)

Conteo verificado al copiar: 62 → 68 encabezados ### P-, diff de encabezados solo suma estas 6, ninguna fila omitida ni renumerada. Cada fila conserva literal/entendido/builder/hecho/verificado/falló/aprendido en `docs/05-kaizen-shl-devlog/kaizen-p-21dic.md`.

## Actualización 22 dic 2026 21:26 CST — push autorizado, corte P-53b

Literal de Chris 21:26 CST: «Push» (sobre el reporte de aprobación expirada de las 20:35 CST). Reconciliación antes de subir: Kaizen local 72 encabezados ### P-, repo remoto en `5bb15f3` con 62. Además de las 6 filas de la sección 20:04 CST, se suman completas, sin resumir ni renumerar:

- P-52-videopitch-v4-v8 — Render v4, VO v8 y re-render 9:16, 22 dic 2026 ~19:25–20:07 CST
- P-51b — Ronda SHL 22 dic ~19:52 CST (cron 30m, ops interno)
- P-53a — Ronda SHL 22 dic ~20:22 CST (cron 30m, website cliente)
- P-53b — Ronda SHL 22 dic ~20:52 CST (cron 30m, ops interno)

Conteo verificado al copiar: 62 → 72 encabezados ### P- (diff de encabezados: solo suma, ninguna omitida). Corte declarado: última vuelta cerrada P-53b; rondas posteriores a las 21:26 CST quedan para la siguiente tanda. Cada fila conserva literal/entendido/builder/hecho/verificado/falló/aprendido.

## Actualización 23 dic 2026 05:55 CST — push autorizado, corte P-62a

Literal de Chris 05:55 CST: «Presenta última versión y push al repo».
Reconciliación antes de subir: Kaizen local 89 encabezados ### P-, repo
remoto en `e32e1bb` con 72 (corte P-53b, 22 dic 21:26 CST). Se suman
completas, sin resumir ni renumerar, las 17 filas de la noche:

- P-54a — Ronda SHL 22 dic ~21:22 CST (website: pill ClaudIA no tapa filtros)
- P-54b — Ronda SHL 22 dic ~21:52 CST (ops: mensajes de ejemplo editado)
- P-55a — Ronda SHL 22 dic ~22:29 CST (website: primer tap tras editar cantidad)
- P-55b — Ronda SHL 22 dic ~22:52 CST (ops: sync inventario 300 de 306)
- P-56a — Ronda SHL 22 dic ~23:22 CST (website: «+ Comanda» ClaudIA señal/cantidad)
- P-56b — Ronda SHL 22 dic ~23:52 CST (ops: aviso carga nueva sin aplicar)
- P-57a — Ronda SHL 23 dic ~00:22 CST (website: Swipe/Teppan/Comanda EN)
- P-57b — Ronda SHL 23 dic ~00:52 CST (ops: deck Kanban conteo honesto)
- P-58a — Ronda SHL 23 dic ~01:22 CST (website: 7Q home no borra respuestas)
- P-58b — Ronda SHL 23 dic ~01:52 CST (ops: censo 2027 = 25 fichas)
- P-59a — Ronda SHL 23 dic ~02:22 CST (website: folio configurador distingue)
- P-59b — Ronda SHL 23 dic ~02:52 CST (ops: link CRM sin esquemas peligrosos)
- P-60a — Ronda SHL 23 dic ~03:22 CST (website: folio cambia con cantidad)
- P-60b — Ronda SHL 23 dic ~03:52 CST (ops: cantidades negativas visibles)
- P-61a — Ronda SHL 23 dic ~04:22 CST (website: Deshacer vaciado comanda)
- P-61b — Ronda SHL 23 dic ~04:52 CST (ops: Deshacer importación JSON CRM)
- P-62a — Ronda SHL 23 dic ~05:22 CST (website: Deshacer quitar línea)

Conteo verificado al copiar: 72 → 89 encabezados ### P- (diff de
encabezados: solo suma, ninguna omitida). Corte declarado: última vuelta
cerrada P-62a; la ronda ops siguiente estaba en curso al corte y queda
para la siguiente tanda. Cada fila conserva
literal/entendido/builder/hecho/verificado/falló/aprendido. Builds
website v68 / ops v50 sin publicar ni sincronizar; enlace compartido en
versión anterior; sin «bien y completo», gate tap de Chris.

## Actualización 23 dic 2026 11:08 CST — push autorizado, corte P-68a

Literal de Chris 11:08 CST: «Push al repo ahora, en tandas atómicas»
(tras preguntar «Ya se refleja en el GitHub ?» y «Si lo dejaste
autodeployable ? / O bueno visitable página»: respuesta honesta, repo
en corte P-62a, sin autodeploy — sin workflow ni Pages, fuente del
website fuera del repo anti-REA —, página visitable en el artefacto
para Chris y enlace público compartido en versión anterior sin
sincronizar; push ≠ deploy).
Reconciliación antes de subir: Kaizen local 101 encabezados ### P-,
repo remoto en `c6ac9e8` con 89 (corte P-62a, 23 dic 05:55 CST). Se
suman completas, sin resumir ni renumerar, las 12 filas de la mañana:

- P-62b — Ronda SHL 23 dic ~05:52 CST (ops: Deshacer importación Gobierno)
- P-63a — Ronda SHL 23 dic ~06:07 CST (website, orden «Continúa shl»: Deshacer toggle Teppan)
- P-63b — Ronda SHL 23 dic ~06:22 CST (ops: Deshacer quitar en CRM/Gobierno/fichas)
- P-64a — Ronda SHL 23 dic ~06:53 CST (website: Deshacer quitar ticket Comanda)
- P-64b — Ronda SHL 23 dic ~07:22 CST (ops: botones ETL sin corrida avisan, no no-op)
- P-65a — Ronda SHL 23 dic ~07:52 CST (website: primer tap durante carga no se pierde)
- P-65b — Ronda SHL 23 dic ~08:22 CST (ops: Deshacer ejemplo/limpiar calculadoras UE y SaaS)
- P-66a — Ronda SHL 23 dic ~08:52 CST (website: aviso completo «Añadir mi orden» 7Q)
- P-66b — Ronda SHL 23 dic ~09:22 CST (ops: export contratos en 0 no baja CSV vacío)
- P-67a — Ronda SHL 23 dic ~09:52 CST (website: Deshacer reinicio diagnóstico 7Q)
- P-67b — Ronda SHL 23 dic ~10:22 CST (ops: transform ETL sin bronze no anuncia éxito falso)
- P-68a — Ronda SHL 23 dic ~10:52 CST (website: Deshacer «Limpiar filtros» con aviso)

Conteo verificado al copiar: 89 → 101 encabezados ### P- (diff de
encabezados: solo suma, ninguna omitida). Corte declarado: última
vuelta cerrada P-68a; rondas posteriores a las 11:08 CST quedan para
la siguiente tanda. Cada fila conserva
literal/entendido/builder/hecho/verificado/falló/aprendido. Builds
website v74 / ops v56 sin publicar ni sincronizar; enlace compartido
en versión anterior; sin «bien y completo», gate tap de Chris.

## Actualización 23 dic 2026 11:09–11:12 CST — autodeploy Pages y fotos en tandas

Literales de Chris: 11:09 CST «Déjalo autodeployable en GitHub Pages»
y 11:12 CST «Igual fraccionarlo con las tandas es sensato no?» (fotos
curadas livianas por tandas, no 324 de golpe; precedente Mi Cocina
~62 MB de assets que el conector no subió y quedó zip Cloudflare).

Hecho y verificado en remoto: `site/index.html` showcase
build-in-public pusheado en `f9621ca` (repo 66→67 archivos), sin
`<img>` a archivos ausentes. Bloqueos con evidencia: (1) workflow
`.github/workflows/pages.yml` rechazado dos veces por el conector
con `403 Resource not accessible by integration` — la GitHub App no
tiene permiso Workflows; head sin cambios tras cada intento.
(2) Fotos: subset de 16 WebP (1 por línea, 159,636 B) preparado
local; prueba de 1 archivo rechazada en validación
`is not UTF-8` — el snapshot push es solo texto, binarios no pasan
ni fraccionados, nada subido.

Documentado en `docs/07-pages-autodeploy/` (README con evidencia,
rutas de activación y alternativas Release/LFS/manual/Cloudflare, +
`pages.yml.txt` listo para pegar). URL esperada
`https://nexterra-ai.github.io/PDS/` NO verificada en vivo: Pages no
está confirmado activo hasta que el workflow entre y corra verde.
Alcance intacto: Pages serviría el showcase, no la fuente del
website cliente (anti-REA) ni sincroniza el enlace de Muse; hodl
audio/video; sin «bien y completo», gate tap de Chris.

## Actualización 24 dic 2026 07:45 CST — checkpoint P-68b→P-88b

Literal de Chris: «Checkpoint para ir documentando al repo ya sabes con
nivel de Sr fullstack dev con top prácticas y estándares de coding e
ingeniería por rondas».

Tanda 1 de 3 atómicas: Kaizen completo 101→142 filas (41 filas nuevas
P-68b→P-88b, 23 dic ~11:22 CST → 24 dic ~07:22 CST, website/ops
alternadas cada ~30 min) + esta sección en TANDAS. Diff solo suma:
prefijo de 415,417 B idéntico byte a byte al Kaizen remoto corte P-68a,
ninguna fila resumida, renumerada ni reescrita. Cada fila conserva
literal/entendido/builder/hecho/verificado/falló/aprendido.

Bloques de rondas (detalle por fila en el Kaizen):
- Reversibilidad/Deshacer y no perder trabajo: P-68b transform ETL pisa
  corrida buena, P-69a cotizador conserva al navegar, P-69b aplicar
  inventario pisa anterior, P-70a combo perfil anuncia, P-70b load gold
  al registro, P-71b preparar extract pisa pegado, P-72b mensaje
  caducado limpio.
- Accesibilidad website: P-71a 7Q foco/anuncio/aria-pressed, P-72a menús
  header no traslapados/aria, P-73a comboboxes ClaudIA aria-selected,
  P-74a drawer comanda dialog/modal, P-75a menús disclosure sin
  role=menu, P-76a títulos mega menú sin h6, P-77a skip-link, P-78a
  aria-current exacto, P-79a miga aria-current/separadores, P-80a
  selector idioma teclado roving, P-81a cotizador
  aria-invalid/describedby, P-82a tablas scope/caption, P-83a tabla
  lista scope/caption, P-84a Label in Name, P-85a Language of Parts,
  P-86a foco al reiniciar 7Q.
- Accesibilidad/corrección ops: P-73b toggle Pegar CSV aria, P-74b grafo
  role=group, P-75b tablas scope/caption, P-76b tablas Top thead,
  P-77b skip-link, P-78b título por pestaña, P-79b buscadores
  type=search, P-80b required aria-invalid/describedby, P-81b filtros
  kanban aria-pressed sin robar navegación, P-82b funnel barras por
  conteo con monto 0, P-83b Space en nodos grafo, P-84b contador
  ref/link CRM tras re-render, P-85b foco tras Deshacer calculadoras,
  P-86b foco en saltos entre pestañas.
- Validación/cálculo: P-87a CP que empieza en 00 rechazado en cotizador
  y ClaudIA, P-87b cuentas SaaS fraccionarias truncadas con aviso,
  P-88a falso positivo de búsqueda «10 x 20» por substring numérico,
  P-88b LTV prorratea año parcial en vez de redondear hacia arriba.

Evidencia: cada ronda probada antes→después en Chromium headless local
(sondas probe-pXX en el workspace del operador, fuera del repo);
headless ≠ pantalla/teléfono de Chris. Builds website/ops sin publicar
ni sincronizar; enlace público compartido sigue en versión anterior;
sin «bien y completo», gate el tap de Chris; Safari/WebKit real y
lector de pantalla real sin probar. Residuales sin cambio: P-51b
dir-count global con filtro activo, P-50b lead=0/ue-msg, P-48b signo
menos cosmético, self_url_share website intacto por orden de no tocar
compartir, «1 meses» cosmético en ops. Sin binarios (hodl audio/video;
fotos fuera del conector, base64 descartado por Chris «Mucho
desmadre»), sin fuente de artefactos web (anti-REA), sin secretos ni
datos personales nuevos. Push ≠ deploy: GitHub Pages sigue sin
confirmar vivo (Ruta A/B pendiente de Chris, ver
docs/07-pages-autodeploy/).
