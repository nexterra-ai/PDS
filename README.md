# Polietilenos del Sur — Refresh 27 · build in public

Proceso abierto y auditable, ronda tras ronda: decisiones, errores y evidencia
documentados en público, con límites claros (abajo). Operador/orquestador:
Chris (Master Broker, Cuernavaca/Jiutepec y Riviera Maya), trabajando con
agentes de IA bajo gates humanos (HITL: human-in-the-loop, nada irreversible,
publicado, enviado ni gastado sin su aprobación). Repo creado el 21 dic 2026 e
indexado retroactivamente desde el inicio del trabajo (3 dic 2026).

## Qué es el proyecto

Polietilenos del Sur, S.A. de C.V. (Jiutepec, Morelos; bolsas y películas de
plástico flexible, SCIAN 326110) y su filial PolySur. El trabajo: diagnóstico
de presencia digital, website ecommerce B2B con catálogo maestro SKU,
CRM/ERP interno con unit economics, prospección gobierno/B2B con ETL sobre
fuentes públicas y videopitch de propuesta. **Es una propuesta en
construcción, no un cliente cerrado**: nada ha sido enviado a la empresa ni
aprobado por ella; las cifras de pipeline son estimaciones internas de
trabajo, no ingreso.

## Evidencia (cifras con alcance exacto)

| Evidencia | Cifra | Alcance |
|---|---|---|
| Catálogo website | 393 fichas, 45 categorías | Migración SKU 85→393, foto real 393/393 en probe (273 propia, 120 compartida declarada) |
| Imágenes | 324 originales + 324 mejoradas | Manifiesto en `data/`; binarios fuera del repo |
| Inventario fuente | 279 registros estables + 9 fantasmas † | Minería en vivo .com.mx 21 dic 2026 |
| Prospección | Top 511 (191 reales + 320 vigilancia) | CSV master 511×19 en `data/`; vigilancia ≠ prospecto confirmado |
| Rondas SHL/Kaizen | P-01→P-88b, 142 filas, fila por pasada (corte 24 dic 2026 07:45 CST) | Literal→entendido→builder→hecho→verificado→falló→aprendido |
| Videopitch | Render v4 210.000 s 16:9+9:16, voz Helio, loudness medido | Concurso 12→7→3→1, gates HITL; Gate 4 pendiente, binarios fuera del repo por hodl |

Métodos: SHL/Kaizen (self-healing loop: probar → defecto → corregir →
re-probar, anotado por pasada), consejos GAN canónicos, ETL
extract→transform→load hasta cada ficha, QA con evidencia (probe declarado
como probe, nunca como verificación en pantalla del cliente), commits
atómicos documentados.

## Clasificación de datos: fuente pública vs trabajo interno

No todo es público: la fuente puede ser pública y la síntesis seguir siendo
interna. Clasificación auditable de este repo:

| Clase | Qué | Ejemplos en el repo |
|---|---|---|
| Data pública de origen | Publicada oficialmente por terceros | Convocatorias/contratos (ComprasMX, DOF, portales), DENUE, sitios oficiales .com.mx/.com, contactos laborales publicados oficialmente en el CSV |
| Trabajo interno derivado | Síntesis, juicio y estrategia propios | Diagnóstico, scoring/pipeline, unit economics propuestos, guiones videopitch, Kaizen/errores, bloqueos discovery, estrategia comercial |

Método y límites, en positivo y sin letra chica: ETL de OSINT libre sobre
fuentes públicas (Postor/DOF/ComprasMX/portales/DENUE/dorks abiertos), sin
bypass, sin credenciales ajenas, sin datos privados. Contactos solo laborales
publicados oficialmente. Nadie ha sido contactado; nada enviado ni publicado
al cliente sin gate. Propuestas marcadas [PROPUESTA], no aprobadas por PDS.
No se expone fuente de artefactos web (anti-REA), secretos ni datos
personales. La decisión de visibilidad (público vs privado vs showcase
saneado) es de Chris y queda documentada como actionable, no resuelta en
silencio.

## Estado al 24 dic 2026

Sin «bien y completo» del operador: gate vigente su tap/veredicto en pantalla.
Builds website/ops sin publicar ni sincronizar (enlace compartido en versión
anterior). Rondas P-68b→P-88b reflejadas en este checkpoint: reversibilidad/
Deshacer, accesibilidad website y ops (foco, aria, skip-link, tablas,
Label in Name, Language of Parts) y validación/cálculo (CP, cuentas SaaS,
búsqueda numérica, LTV prorrateado), todo probado en headless local, que no
sustituye su pantalla; Safari/WebKit real y lector real sin probar. Showcase
`site/` listo para GitHub Pages; autodeploy bloqueado por permiso Workflows
de la GitHub App y fotos binarias fuera del conector (push ≠ deploy, Pages
sin confirmar vivo): ver `docs/07-pages-autodeploy/`. Detalle:
`historia/CHECKPOINT-2026-12-24-0745.md`, cronología en
`historia/CRONOLOGIA.md`, índice completo en `INDEX.md`, convenciones en
`CONTRIBUTING.md`.
