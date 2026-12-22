# Convenciones de trabajo — repo PDS

Prácticas de top Sr dev aplicadas a este repo (orden de Chris, 22 dic 2026:
«Usa prácticas de top Sr devs», «No todo de golpe», «Commits bien
documentados», «No subir de golpe todo almadrazo»).

## Commits atómicos y documentados

- Una tanda lógica por commit; nunca un push monolítico. Cada snapshot suma
  solo la tanda siguiente; diff revisado antes de cada push; verificación
  remota entre tanda y tanda; si una tanda no verifica, se para ahí.
- Mensaje convencional con cuerpo completo: título `tipo(alcance): resumen`,
  qué cambió, por qué (literal de Chris cuando aplica), alcance (qué toca y
  qué no), evidencia/verificación, salvedades y referencias a filas Kaizen
  P-xx. Nada de mensajes escuetos tipo «update docs».
- Sin mezclar frentes en un commit (website / ops / videopitch / historia).

## Trazabilidad ronda tras ronda

- Cada pasada lleva fila P-xx en el Kaizen con literal, entendido, builder
  literal, hecho, verificado, falló/por qué y aprendido. Sin anotación, la
  tanda no se reporta cerrada. Incluye rondas sin defecto e inspecciones.
- Huecos de evidencia se declaran explícitos, nunca se reconstruyen.
- Versiones conservadas con id; nunca encimar ni reescribir historia previa.
  Crítica ≠ rehacer: ensamble, suma y sinergia sobre base intacta.

## Límites (open building con gates)

- Build in public: proceso, decisiones y errores auditables en público.
- OSINT libre sobre fuentes públicas; sin bypass, sin credenciales ajenas,
  sin datos privados. Contactos solo laborales publicados oficialmente.
- Nada de binarios (video/audio/imágenes se indexan con manifiesto), nada de
  secretos, nada de fuente de artefactos web (anti-REA), nada de memoria
  personal ni datos personales nuevos.
- Propuestas marcadas [PROPUESTA]/[POR CONFIRMAR]; nadie contactado, nada
  publicado/enviado/gastado sin gate de Chris.
- Limitación de mecánica declarada: el conector es snapshot-push sin checkout
  local, así que no hay worktrees reales; el equivalente es commits atómicos
  secuenciales verificados. Subs en paralelo para redactar/verificar
  secciones, integrados con diff revisado.
