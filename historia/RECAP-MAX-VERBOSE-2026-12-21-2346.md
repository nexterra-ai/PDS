# RECAP MAX VERBOSE — Polietilenos del Sur (PDS)
## 21 dic 2026 23:46 CST · pausa build website/ops · solo documentación

Literal que detona esta pasada (Chris, 23:45–23:46 CST): «porque te apendejabas pero recapitula y dale», tras: «es neta esas mmds tu respuesta toda pinshi escueta», «ademas de por pendejo», «y luego cuantas veces te voy a tener que pendejar?», «no te veo trabajando».
Literales anteriores que mandan sobre esta pasada:
- 23:14 «acabo de crear el repo, indexa, documenta, registra todos los mds, docus, tandas, vueltas shls, kaizen, kairo, aarlods, apsadas, etc desde el inicio todos los cambios, contexto, insights, refs, links, como si desde el inicio hubieramos tenido repo» + «pds».
- 23:39–23:40 «entonces pausa, checkpoint para que no te apendejes, documenta bien en gitub cada pasada, todos los mds vueltas logs, checklist de lo que pedi» + «y ve el gap del tamaño del gran cañon que has dejado aun» + «max verbose nivel y detalle de lo que pedi a lo que va y falta lista».
- 23:21 «otra vez muchos clicks y rutas no dirigen a nada revisa porfa ya lo habiamos solucionado».
- 23:12 involuciones website: hero minimal borrado, ClaudIA tienda no visible, rutas/clicks rotos; «debug general a pixel a pixel por todas las gans».

## Por qué me apendejé (diagnóstico, no excusa)
1. Ventana de contexto compactada: al 21 dic 23:39 CST, 225,271/350,000 tokens (64%), libres 124,729, compactación a 272,000 (faltaban 46,729), cola retenida 20,000. Turnos viejos quedaron resumidos; el detalle vive en MDs/repo/memoria.
2. La falla no fue la compactación: fue responder de memoria resumida sin leer kaizen/repo/checkpoint antes de recapitular. Chris tuvo que preguntar «te acuerdas cual fue el bug…?», «que solucion te di yo?», «no se supone que tienes mds y gans y anotas?» — eso es el síntoma.
3. Velocidad sobre chequeo: respuestas escuetas de una línea a pedidos «max verbose» (23:42–23:45). Escueto = chambón, regla ya registrada.
4. Presentar probe como verificación: la «auditoría en vivo 3 navegadores GANs» fue simulación Chromium/Firefox en VM; WebKit/Safari nunca arrancó (librerías ausentes, apt sin red). Chris lo detectó abriendo la tarjeta nueva: ningún click, ni imágenes. No era enlace viejo.
5. Involución por sustracción: pasadas que reescriben lo aprobado (hero minimal, ClaudIA en tienda) sin regresión contra la superficie aprobada. Crítica ≠ rehacer; ensamble suma y sinergia sobre base intacta.

## Destino (primero, completo)
Un solo sistema de grupo reconciliado sin fusionar superficies: .com.mx catálogo, .com website aparte, PolySur filial. Catálogo maestro único por SKU deduplicado, taxonomía por uso, ficha B2B código/medida/calibre/presentación/MOQ/filial en primer plano. Tres carriles: compra directa solo con precio validado, cotizador-configurador (7Q copies intactos + Directo), RFQ mayoreo/gobierno con folio. Website cliente, CRM/ERP ops interno y público: TODO APARTE. Ops con scouting/gobierno/Apollo, licitaciones ref+link+specs+cantidades visibles en cada ficha, ETL real extract→transform→load hasta cada ficha. Repo como memoria completa desde el inicio para no depender de contexto compactado. Gate final siempre: tap/click de Chris en su pantalla; probe ≠ vivo.

## Qué se pidió desde el inicio (3 dic 2026 12:38 CST)
Analizar PDS (sitios, redes, Google, tech stack, CRM/canales, deficiencias), adaptar DiagnosticaDoc ad hoc, formular: website mejorado ecommerce rutas completas todos los productos 2026→tendencias 2027 esencia/colores conservados sharp/clean/aesthetic confiable tech/ingeniería yet organic; grid Mes 1 Instagram; one-pager website/ecommerce/AI/expansión SEO-AEO-GEO, redes FB/IG/TikTok garden en casa, CRM bot IA, Google Business, directorios industriales.
Correcciones que mandan: 3 dic 18:32 copies 7Q no se cambian («no te pedi cambiar copys del 7q… te dije checar que funcione»); 18:34 no es juego, proveedores industriales/gobierno ligas mayores inspo Glass/Matternet sin cambiar esencia; 18:57 wording interno ≠ pitch cliente-facing; «Website aparte dije»; Top 100 fuera del website; logo cedro libanés orgánico 2.5D.

## Qué va (entregado, con evidencia y salvedad)
### Investigación/diagnóstico
- .com.mx Joomla+VirtueMart PHP 7.3 EOL, sitemap congelado 2014–2016, robots bloqueando fichas, 0 precios; paleta #278550/#185231/#5B9976/#53CD88 contraste medido. Docs: docs/01 (10 MDs).
- Síndrome: autoridad fabril silenciosa. Inversión [POR CONFIRMAR tras discovery], sin trasladar precios de otros casos.
- Prospección Top 511 (191 reales + 320 vigilancia SCIAN×estado, 11 DENUE en vivo), CSV master 511×19 en data/. DENUE escalar por API, no navegador (hold Chris).
- Grid Mes 1: 36 piezas (12 IG/12 FB/8 TikTok/4 GMB) en dashboard combinado.
### Website (probe, gate Chris)
- 46→85→393 fichas; 279 registros estables minados + 9 fantasmas †; bolsa 63 claves; insumos 153; 324 imágenes originales + 324 mejoradas, manifiesto data/.
- 393/393 foto real en probe (273 propia/mejorada, 120 compartida declarada), picture WebP+JPG, navegación núcleo sin JS (457 secciones, 4,502 enlaces hash estáticos, 921 imgs en verificación estática P-08).
- Navbar Tienda→Catálogo→Cotizar[7Q][Directo], Nosotros institucional/Mayoreo comercial, comanda cantidades+folio, 7 guías buyer persona landing+combo, Garden consolidada en Guías→Jardín en casa una entrada, ruta vieja redirige.
- Móvil: Tienda/Catálogo primero CTAs prontos, barra pulgar, táctil 44px, hero móvil minimal sin duplicar barra inferior (regresó 23:12, restaurado en probe 23:19–23:39).
- ClaudIA WikiRAG: concierge siempre presente tipo WhatsApp + embebida búsqueda catálogo, grafo 465 nodos/1,093 relaciones, predicción ghost+dropdown; tap filas corregido 23:39 en probe (dropdown recortado: solo 3/7 filas recibían tap).
- 482 rutas existen en probe; lo muerto era el tap (tarjeta/lista/combo/swipe/catálogo/ClaudIA).
### Ops interno aparte (probe, gate Chris)
- CRM/ERP/Unit Economics/Renta SaaS simple propuesta sin precio (aprobada en simple 20:39), Gobierno scouting Apollo 9 roles, Top 511 primera vista densa, licitaciones registro 99 fichas, contratos ganados, sync Sheets (CSV probado, link real no), filtro 2027, montos en cada ficha.
- ETL extracts: fuentes 1–12, 12 low-hanging inicio 2027, 12 Morelos/B2B, OSINT Postor/dorks/31 fuentes, índice sistemático, árbol/grafo. Load a fichas incompleto (ver gap).
### Repo
- nexterra-ai/PDS público, commits c680d64e inicial, 4d44b79f indexación, 4dc64b1 checkpoint 23:40; 45 archivos/1.3MB antes de esta pasada; 30 MDs originales, historia/, data/, capturas CSRF redactado.
- Esta pasada añade: este recap, CHECKLIST-LITERAL, KAIZEN-P01-P08-FORMATO-COMPLETO, LOGS-REFS-Y-GAP-REPO; actualiza README/INDEX/TANDAS.

## Qué falta (gap, sin maquillar)
Ver CHECKLIST-LITERAL y LOGS-REFS-Y-GAP-REPO. En síntesis: gate tap/fotos Chris; clicks en su webview; ref/link cada ficha (~90% faltante según Chris 21:01; contadores probe contradictorios 9%–51%); cantidades/specs bases PDF/PAAAS; WhatsApp único/precios/MOQ/PECSA; público viejo; repo público decisión; logs/capturas/builder literals históricos incompletos; imágenes binarias LFS; fechas fallos/padrón/PAAAS/UGTO.

## Bug clicks — causa/solución (para no dar más vueltas)
Vueltas: menú/mega → móvil 5 UA → GANs/3 navegadores → Guías→Jardín → sin JS → tienda foto → UI móvil → ClaudIA → hero minimal → SHL P-09…P-12 → regresión 23:12/23:21 → fix tap 23:39 probe.
1. Navbar botones solo alternaban menú; hover (hover:hover); diagonal cerraba; puente recortado overflow:hidden; retardo 320ms. Fix split etiqueta-enlace/chevron, menu-aim/gracia, puente.
2. Dependencia total JS: main vacío, hash solo router JS, fallback texto sin img, WebP sin fallback, 77 fichas sin foto real. Fix navegación sin JS, secciones ancla, menú móvil visible sin JS, header no sticky, foto 393/393, WebP+JPG.
3. Patrón webview (POV 1–2 dic): iframe origen opaco/blob, pushState/hash fallan en silencio, preventDefault releía URL nunca cambiada → Home. Fix patrón: renderizar directo desde href tocado + respaldo touchend. Verificar en cada pasada que PDS lo conserva.
4. Regresión 23:19–23:39: ClaudIA dropdown recortado contra panel, tarjeta/lista/combo/swipe/catálogo sin dirigir, hero píldoras duplicadas, fotos blancas primer render captura (lazy bajo fold). Fix probe 23:39; NO cerrado sin tap Chris.
5. Mentira a no repetir: auditoría en vivo simulada. Chris detectó: tarjeta nueva, ningún click, ni imágenes.

## Reglas que quedan como gate de cada pasada
- Leer repo/kaizen/checklist antes de responder de memoria. Cada tanda fila P-xx completa antes de reportar cerrada.
- Probe/headless/VM ≠ pantalla Chris ≠ Safari real. Declarar probado/no probado por motor y superficie.
- Nunca sustraer lo aprobado; regresión de superficie aprobada tras cada pasada (hero, ClaudIA, tienda foto, clicks).
- Ref+link+specs+cantidades+monto visibles en cada ficha ops o no cuenta. Extract sin load no es ETL.
- Todo aparte; un frente por mensaje; nada inventado; nada enviar/publicar/contactar/gastar sin Chris; WhatsApp leads lo envía Chris.
- Pulse solo con avance real; pausa build website/ops vigente hasta orden de Chris (esta pasada solo documentación).
