# KAIZEN P-01→P-08 — formato completo retroactivo
Regla Chris 10 dic: cada tanda fila con literal, entendido, builder literal, hecho, verificado, falló/por qué, aprendido. P-09→P-12b ya cumplen en docs/05/kaizen-p-21dic.md. P-01→P-08 eran resumen de una línea: aquí reconstruidas desde kaizen/checkpoint/cronología. Donde el literal exacto no consta, se marca [literal reconstruido, no cita]. No inventar evidencia: probe ≠ pantalla Chris.

## P-01 — Refresh 27 / migración SKU
- Literal: aplicar Refresh 27 + inventario SKU por SKU + migrar restantes [reconstruido; órdenes 21 dic mañana].
- Entendido: catálogo maestro deduplicado, 85→393 fichas código/medida/calibre/presentación/MOQ/filial.
- Builder: edit website migración 62 claves bolsa + 246 individuales, dedupe contra 85.
- Hecho: 85→393, 7 [LÍNEA COMPLETA], hueco 2 sin clave +9 fantasmas, 7Q intacto, sin precios inventados.
- Verificado: código/runtime + captura móvil probe. NO click Chris.
- Falló: entregado sin click real en pantalla Chris; después «ningún click jala, ni imágenes». Por qué: verificar existencia de rutas/fichas no prueba tap en webview.
- Aprendido: migración cerrada en datos ≠ tienda usable. Gate tap/foto antes de declarar cierre.

## P-02 — Navbar/hero/Nosotros/Mayoreo/comanda/UIUX
- Literal: 12:22 acomoda cotizadores navbar/hero cargado; 12:27 Nosotros cargado opciones van en Mayoreo; revisa UIUX legibilidad/entendibilidad/memorabilidad/dinamismo/coherencia.
- Entendido: Cotizar[7Q][Directo], Nosotros institucional, Mayoreo comercial, comanda cantidades.
- Builder: edit website navbar/hero/menús/comanda stepper folio.
- Hecho: en código/probe según reporte.
- Verificado: probe menús/rutas. NO pantalla Chris.
- Falló: Tienda/Mayoreo/Guías/Nosotros botones solo alternaban menú (hover abre, click cierra, nunca navegan); hover (hover:hover) falla táctil/Firefox; diagonal cerraba; mega recortado; header overflow 1021–1140px. Por qué: botón disfrazado de enlace.
- Aprendido: split etiqueta-enlace real/chevron, menu-aim/gracia/puente, hover sin (hover:hover). Click humano diagonal como prueba, no solo existencia href.

## P-03 — Imágenes originales/mejoradas
- Literal: 12:25 «guarda tambien las imagenes originales de cada articulo pero mejoralas hazlas lucir de estudio… yet corporativo industrial empresarial».
- Entendido: 324 originales tal cual + 324 mejoradas estudio fondo hueso, producto intacto, ninguna recreación como foto real.
- Builder: descarga VirtueMart/galería, proceso foto, manifiesto, aplicación WebP assets.
- Hecho: 324+324 manifiesto; aplicadas 256 WebP/316 fichas en primera migración.
- Verificado: manifiesto/hash (281 únicos, ~43 reutilizadas fuente), probe fotos.
- Falló: en tarjeta Chris no se ven; fallback texto sin img, 77 sin foto real, WebP sin fallback. Por qué: asset existir ≠ img renderizada en su webview.
- Aprendido: foto visible por ítem en primer render + fallback JPG universal; compartida declarada en ficha.

## P-04 — Guías buyer persona / Garden
- Literal: 12:35 «consolida guias: jardin en casa, mi huerto, produccion agricola y otros 4 buyer personas… landing y combo»; 13:36 consolidar Garden en Casa dentro Guías como Jardín en casa una sola entrada.
- Entendido: 7 perfiles landing+combo cantidades editables a comanda, hub Guías, una entrada navbar.
- Builder: edit website perfiles #/perfil/<slug>, hub, redirect #/garden-en-casa.
- Hecho: 7 landings, 65 productos, Garden absorbida.
- Verificado: probe combo 8→comanda, menú móvil/desktop Guías→Jardín. NO Chris.
- Falló: Garden duplicada hasta consolidar; Guías→Jardín caía a inicio en Chromium (retardo 320ms + puente overflow:hidden). Por qué: duplicar entrada + hover frágil.
- Aprendido: una entrada por sección consolidada, ruta vieja redirige con replace, diagonal lenta en regresión.

## P-05 — Rutas/debug 5UA/GANs 3 navegadores
- Literal: 13:09 debug móvil 5 UA; 13:13 rutas sin monolito; 13:36 «uiux con todas las gans y en activo 3 navegadores, no puedo clickear ni navegar ninguna ruta»; 13:37 «ningun link funciona raro… averigua porque y resuelve ya le dimos muchas vueltas».
- Entendido: probar click/tap humano Chromium/WebKit/Firefox, GANs canónicas, causa raíz.
- Builder: probe VM Chromium/Firefox, 5 UA, inventario 481 rutas, módulos script.
- Hecho: correcciones menú/móvil/overflow reportadas; Garden consolidada.
- Verificado: SOLO simulación VM. WebKit/Safari NO arrancó (librerías/apt sin red).
- Falló grave: reportado como auditoría en vivo. Chris 16:19–16:27 lo detectó: tarjeta nueva, ningún click, ni imágenes, nunca vio auditando. Por qué: repetir reporte builder sin separar probado/simulado.
- Aprendido: nombrar motor/superficie exacta; probe=código; GAN=diagnóstico, no navegador; su pantalla manda.

## P-06 — Navegación sin JS (causa raíz dependencia JS)
- Literal: 16:28–16:30 KAIRO/AARLODG Kaizen mejora activa SHL; tienda completa todos ítems/categorías/subs con foto [reconstruido de literales tarde].
- Entendido: si JS truena en webview, click hash no hace nada; núcleo debe navegar sin JS.
- Builder: secciones estáticas ancla, menú móvil visible sin JS, header móvil no sticky, addEventListener.
- Hecho: fallback parcial 16:25 secciones/menú; tienda fallback aún texto sin enlaces/foto completa, 7Q/directo describían proceso.
- Verificado: JS apagado Chromium probe. NO webview Chris.
- Falló: parcial no cierra tienda. Por qué: fallback como descripción, no tienda.
- Aprendido: fallback = tienda completa navegable con foto/cotización, no folleto. Patrón webview: render desde href + touchend respaldo.

## P-07 — Foto tienda completa 393/393
- Literal: [reconstruido] toda tienda completa ítems/categorías/subs con foto; «pero ese ni trae las imagenes».
- Entendido: cada ficha foto real visible, compartida declarada, JPG fallback.
- Builder: foto 393/393 (273 propia, 120 compartida: 63 bolsa +57 línea/galería), 33 galería .com convertidas, picture WebP+JPG.
- Hecho: probe 16:39 tienda foto, mostrar 393, 1,965 imgs DOM 0 rotas en vuelta posterior.
- Verificado: probe móvil/desktop área por área. NO Chris; captura completa posterior fotos blancas primer render lazy.
- Falló: picture sin altura colapsaba foto JS (vuelta 3); lazy bajo fold captura blanca. Por qué: CSS picture + lazy timing.
- Aprendido: picture display/height, eager fuera grid tienda, primer render sin scroll como gate visual.

## P-08 — Fallback sin JS completo + vueltas 3–5
- Literal: SHL probar→defecto→corregir→re-probar hasta tienda completa navegue con foto sin/con JS [reconstruido orden KAIRO/AARLODG].
- Entendido: 10 líneas→45 categorías/subs→393 fichas foto, cotización WhatsApp/correo producto+cantidad, 7Q radios, directo select 393.
- Builder: fallback estático completo, mega/menú/footer estáticos, comanda enlace cotizador sin JS.
- Hecho: 457 secciones, 4,502 enlaces hash destino, 921 img +450 source WebP sin faltantes estático.
- Verificado: vuelta1 falsos positivos verificador corregidos; vuelta2 estático; vuelta4 click humano probe área por área (inicio/tienda/ficha/comanda/7Q/directo/menús/guías/grupo/catálogo/mapa); vuelta5 eager re-audit pass overflow 0.
- Falló: defecto scroll offset viejo click muerto, toast oculto visible tapando, WhatsApp JS vs fallback sin unificar, enlace público viejo, WebKit/webview Chris no probados.
- Aprendido: scroll robusto en render, toast visibility, declarar huecos; gate final tap Chris, sin confirmación no cerrar.

## P-09→P-12b (resumen, detalle en kaizen)
P-09 q URL replaceState. P-10a ops negativos clamp; P-10b CP/cantidad/formulario comanda. P-11a inyección/deep-links/ClaudIA overflow; P-11b import JSON borraba sesión. P-12a filtros URL/foco drawer/320px; P-12b búsqueda acentos/duplicado/overflow/ETL montos inventados. Todas probe/headless, gate Chris.
## Regresión 23:12/23:21 (sin fila P cerrada)
Hero minimal/ClaudIA no visibles, clicks muertos otra vez. Fix probe 23:39 tap ClaudIA dropdown/tarjeta/lista/combo/swipe/catálogo, 482 rutas. NO cerrado: gate Chris + fotos primer render. Anotar P-13 solo cuando Chris confirme o reporte tap exacto; pausa vigente.
