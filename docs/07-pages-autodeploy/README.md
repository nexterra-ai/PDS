# Autodeploy GitHub Pages — estado y activación

Órdenes de Chris, 23 dic 2026: 11:09 CST «Déjalo autodeployable en
GitHub Pages» y 11:12 CST fotos curadas fraccionadas en tandas
(«Igual fraccionarlo con las tandas es sensato no?»).

## Qué quedó listo en el repo

- `site/index.html` — showcase build-in-public (estado corte P-68a,
  evidencia con alcance, clasificación de datos, enlaces al proceso),
  pusheado en `f9621ca`. Sin `<img>` a archivos ausentes: cero fotos
  rotas.
- Workflow listo en `pages.yml.txt` (copia en esta carpeta): en cada
  push a `main`, Actions publica solo `site/` vía
  checkout → configure-pages (enablement) → upload-pages-artifact →
  deploy-pages. Alcance: showcase del repo; NO fuente del website
  cliente (anti-REA) ni sincroniza el enlace público de Muse.

## Bloqueo verificado (evidencia, no supuesto)

1. **Workflow:** push de `.github/workflows/pages.yml` por el conector
   GitHub falló dos veces con
   `403 Resource not accessible by integration` al crear el árbol,
   mientras `site/index.html` sí subió (`f9621ca`). Aislamiento: la
   GitHub App de Muse no tiene permiso **Workflows** sobre este repo.
   Head remoto sin cambios tras cada intento fallido.
2. **Fotos binarias:** subset curado preparado local (16 WebP, 1 por
   línea, 800 px q80, 159,636 bytes totales desde
   `imagenes/mejoradas/`, no las 324 de golpe). Prueba con 1 archivo
   (6,948 B): el conector lo rechazó en validación previa,
   `snapshot file ... is not UTF-8`, nada subido. El snapshot push es
   solo UTF-8; binarios no pasan, ni fraccionados. Mismo límite que
   en Mi Cocina (~62 MB de assets, zip manual Cloudflare).

## Paso exacto que le toca a Chris (una de dos rutas)

**Ruta A — dar permiso y reintento automático (recomendada):**
GitHub → Settings → Applications → Installed GitHub Apps → Muse →
Repository access/permissions: conceder **Workflows: Read and write**
para `nexterra-ai/PDS` (si la App lo ofrece). Avisar y se re-pushea
el workflow; `configure-pages` con `enablement: true` habilita Pages
con fuente GitHub Actions.

**Ruta B — crear el workflow a mano (2 min):**
Repo `nexterra-ai/PDS` → Add file → Create new file →
`.github/workflows/pages.yml` → pegar el contenido de `pages.yml.txt`
de esta carpeta → Commit. Luego Settings → Pages → Source:
**GitHub Actions** (si no quedó así solo).

En ambas rutas, el primer push a `main` dispara el deploy y la URL
esperada es `https://nexterra-ai.github.io/PDS/` — **no verificada en
vivo todavía**: al corte de esta nota el workflow no está en el repo
y Pages no está confirmado activo. No afirmar deploy vivo hasta ver
la corrida verde y abrir la URL.

## Fotos: alternativas reales

- **Release asset:** subir el subset (o zip) como asset de un Release
  y que el workflow lo descargue a `site/img/` antes de publicar.
  Requiere subir el binario una vez por UI/API con permiso.
- **Git LFS / git local:** Chris (o quien tenga git con credenciales)
  commitea `site/img/` en tandas chicas; Pages sirve LFS vía Actions
  checkout con `lfs: true` (sumar al workflow).
- **Upload manual UI:** arrastrar los 16 WebP (160 KB) a `site/img/`
  en la web de GitHub; después se suman los `<img>` al showcase en
  una tanda documental.
- **Cloudflare zip manual:** como Mi Cocina, si se prefiere fuera de
  GitHub.

Hasta que una ruta suba los binarios, el showcase va sin fotos y sin
enlaces rotos. Hodl audio/video sigue vigente.
