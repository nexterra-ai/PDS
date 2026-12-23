# Polietilenos del Sur — Videopitch 3 min · Manifiesto de binarios NO subidos al repo

Corte de estado: 22 dic 2026 17:33 CST (render v2 en curso). Verificación de existencia/tamaños en disco y ffprobe al redactar, minutos después del corte; el segmento v2 en escritura puede haber crecido desde el corte.

Fuentes leídas: `videopitch-3min/00`–`07` (`*.md`) y filas P-30 a P-47 de `kaizen-p-21dic.md` (las filas P-33a/P-33b intercaladas son de otro frente y no entran). Ruta local base de todo lo listado: `~/workspace/polietilenos-del-sur/videopitch-3min/`.

Nota de repo: la carpeta local no es un repositorio git (`git rev-parse` falla en `polietilenos-del-sur/` y en `~/workspace/`), así que «no subidos» se registra tal como consta en el encargo; el estado contra cualquier repo remoto queda [POR VERIFICAR]. Nada de lo listado se editó en esta pasada.

## 1. Voces Gate 2 A/B/C (extracto, P-32, 22 dic 16:21 CST)

Mismo extracto (beats 1/4/6/7/10/12), velocidad 98, TTS sintético declarado, sin clonar persona real (P-32). Duraciones en MD/Kaizen: A/B 44.83 s, C 41.20 s; ffprobe confirma 44.828 / 44.828 / 41.195 s. Hashes A≠B verificados pese a igual duración y tamaño. Gate 2 cerrado eligiendo B (P-37); A y C quedan como alternativas conservadas, no elegidas.

| Pieza | Ruta local | Tamaño verificado | Duración | Estado / gate |
|---|---|---|---|---|
| Voz A grave ronca | `voz-gate2/voz-A-grave-ronca.mp3` | 738,404 B (0.74 MB) | 44.828 s (ffprobe; 44.83 en P-32) | Gate 2, no elegida |
| Voz A normalizada | `voz-gate2/voz-A-grave-ronca-norm.mp3` | 360,111 B (0.36 MB) | 44.828 s (ffprobe) | Gate 2, no elegida |
| Voz B resonante | `voz-gate2/voz-B-resonante.mp3` | 738,404 B (0.74 MB) | 44.828 s (ffprobe; 44.83 en P-32) | Gate 2, ELEGIDA (P-37) |
| Voz B normalizada | `voz-gate2/voz-B-resonante-norm.mp3` | 360,111 B (0.36 MB) | 44.828 s (ffprobe) | Gate 2, elegida |
| Voz C grave cálida | `voz-gate2/voz-C-grave-calida.mp3` | 680,420 B (0.68 MB) | 41.195 s (ffprobe; 41.20 en P-32) | Gate 2, no elegida |
| Voz C normalizada | `voz-gate2/voz-C-grave-calida-norm.mp3` | 331,119 B (0.33 MB) | 41.195 s (ffprobe) | Gate 2, no elegida |

Loudness de las alternativas: medido con ffmpeg según P-32, valor no anotado en los MDs leídos → [POR VERIFICAR].

## 2. VO completa B (guion v4, P-37, 22 dic 16:32 CST)

| Pieza | Ruta local | Tamaño verificado | Duración | Estado / gate |
|---|---|---|---|---|
| VO completa v4 voz B | `voz-gate2/vo-completa-v4-voz-B-resonante.mp3` | 2,154,980 B (2.15 MB) | 133.370 s (ffprobe; 133.37 s en P-37 y en 03-pipeline) | Gate 2 cerrado en B; base del render v1 |
| VO completa v4 voz B normalizada | `voz-gate2/vo-completa-v4-voz-B-resonante-norm.mp3` | 1,068,591 B (1.07 MB) | 133.370 s (ffprobe) | Normalizada −18.08 LUFS, pico −1.29 dBTP (P-37) |

Guion v4 de 339 palabras aprobado (P-36); retemporizado a 2:50 aprobado (P-38: voz 133.37 s + 36.63 s de aire = 170 s). Texto fuente junto al audio: `voz-gate2/guion-v4-vo-completa.txt` (1,990 B, no binario).

## 3. VO v5 Helio (guion v5, MD 07, literal 22 dic 17:26 CST)

| Pieza | Ruta local | Tamaño verificado | Duración | Estado / gate |
|---|---|---|---|---|
| VO v5 Helio | `render-v2/vo-v5-helio.mp3` | 2,790,500 B (2.79 MB) | 173.084 s (ffprobe; duración NO consta en MD 07 ni en P-30–P-47) | En uso por render v2 en curso; gate/veredicto [POR VERIFICAR] |

El MD 07 trae el texto VO v5 (ortografía/entonación, CIVAC, ClaudIA, recap de 4 ejes) pero ninguna medición de la pista ni fila Kaizen dentro de P-30–P-47 que la registre: ID de voz, loudness y aprobación quedan [POR VERIFICAR]. Texto junto al audio: `render-v2/vo-v5.txt` (2,409 B, no binario). Ojo: 173.08 s de voz supera los 170 s del timing 2:50 aprobado en P-38; cómo se resuelve en el render v2 queda [POR VERIFICAR].

## 4. Escenas tandas 1–3 (nivel RIEL, P-43–P-46)

Escenas densas generadas, declaradas [RECREACIÓN], nunca foto real de planta/personas (storyboard en `tanda1-nivel-riel/00-storyboard-moodboard.md`). Tanda 1 beats 1–6 (P-44, 16:47), tanda 2 beats 7–12 (P-45, 16:49; beat 7 ya aprobada en MB/SB v2 y beat 12 reusa la escena 2 como eco declarado), tanda 3 outro 13–16 (P-46, 17:00). Gate 3 corregido aprobado para renderizar (P-47, 17:02).

### 4.1 Contact sheets por tanda y boards previos

| Pieza | Ruta local | Tamaño verificado | Dimensiones (verificadas en disco; no constan en MDs) | Estado / gate |
|---|---|---|---|---|
| Moodboard nivel RIEL | `tanda1-nivel-riel/moodboard-nivel-riel.jpg` | 302,107 B (0.30 MB) | 1600×1000 | P-42; MB/SB v1 juzgado genérico (P-43) |
| Storyboard 16 partes | `tanda1-nivel-riel/storyboard-16partes-nivel-riel.jpg` | 551,740 B (0.55 MB) | 1600×1900 | P-42; idem |
| MB/SB v2 escenas clave beats 1/4/6/7 | `tanda1-nivel-riel/mb-sb-v2-escenas-clave.jpg` | 652,792 B (0.65 MB) | 1600×980 | P-43; nivel aprobado («Este es el nivel», P-44) |
| Tanda 1 beats 1–6 | `tanda1-nivel-riel/tanda1-beats1-6-nivel-riel.jpg` | 917,889 B (0.92 MB) | 1600×1430 | P-44, 6/6 |
| Tanda 2 beats 7–12 | `tanda1-nivel-riel/tanda2-beats7-12-nivel-riel.jpg` | 954,231 B (0.95 MB) | 1600×1430 | P-45 |
| Tanda 3 outro 13–16 | `tanda1-nivel-riel/tanda3-outro13-16-nivel-riel.jpg` | 672,039 B (0.67 MB) | 1600×980 | P-46; propuesta marcada en 15/16 |

### 4.2 Escenas fuente individuales
`tanda1-nivel-riel/escenas/` contiene 15 WebP de escena, todos 2048×1152 verificados en disco (dimensión no anotada en los MDs). Son 15 y no 16 porque el beat 12 reusa la escena 2 (P-45). La correspondencia archivo↔beat no consta en los MDs leídos → [POR VERIFICAR]; se listan como conjunto:

- `tanda1-nivel-riel/escenas/media-generation-cinematic-dense-illustrated-sc-0-0f6a74c6-3b3c-4d71-a231-42a48471b5e6.webp` — 998,560 B (1.00 MB), 2048×1152
- `tanda1-nivel-riel/escenas/media-generation-cinematic-dense-illustrated-sc-0-177655dc-a007-4dad-ad6e-8925ba75c0c2.webp` — 1,140,810 B (1.14 MB), 2048×1152
- `tanda1-nivel-riel/escenas/media-generation-cinematic-dense-illustrated-sc-0-2658baef-dee2-4e03-8212-33a5fa28465f.webp` — 910,720 B (0.91 MB), 2048×1152
- `tanda1-nivel-riel/escenas/media-generation-cinematic-dense-illustrated-sc-0-30870b37-a18a-4c13-a57e-3262ef3eef21.webp` — 1,023,466 B (1.02 MB), 2048×1152
- `tanda1-nivel-riel/escenas/media-generation-cinematic-dense-illustrated-sc-0-383ceb2a-89ba-4395-b392-cc6e91c2620e.webp` — 869,828 B (0.87 MB), 2048×1152
- `tanda1-nivel-riel/escenas/media-generation-cinematic-dense-illustrated-sc-0-3f4e54e3-d016-4268-b9be-ce4bec5b87d9.webp` — 1,140,068 B (1.14 MB), 2048×1152
- `tanda1-nivel-riel/escenas/media-generation-cinematic-dense-illustrated-sc-0-42263bf8-9cc5-4e74-b84d-52bf2ab8760b.webp` — 1,225,720 B (1.23 MB), 2048×1152
- `tanda1-nivel-riel/escenas/media-generation-cinematic-dense-illustrated-sc-0-52c3b680-a6de-4d90-aecd-210e5ec320f0.webp` — 893,250 B (0.89 MB), 2048×1152
- `tanda1-nivel-riel/escenas/media-generation-cinematic-dense-illustrated-sc-0-622c45ed-bef7-4c48-b4d6-a9a784e23636.webp` — 1,003,096 B (1.00 MB), 2048×1152
- `tanda1-nivel-riel/escenas/media-generation-cinematic-dense-illustrated-sc-0-6d87b0c0-25ae-44e3-a948-162c27a1c456.webp` — 1,119,048 B (1.12 MB), 2048×1152
- `tanda1-nivel-riel/escenas/media-generation-cinematic-dense-illustrated-sc-0-70fcea48-1af7-42e2-b80a-a2c45ad97f91.webp` — 1,273,146 B (1.27 MB), 2048×1152
- `tanda1-nivel-riel/escenas/media-generation-cinematic-dense-illustrated-sc-0-9312201e-43c9-47f3-807a-bc8a73ea63f1.webp` — 775,056 B (0.78 MB), 2048×1152
- `tanda1-nivel-riel/escenas/media-generation-cinematic-dense-illustrated-sc-0-b0b077f7-f3a9-4296-9566-6c9a0962a060.webp` — 1,037,784 B (1.04 MB), 2048×1152
- `tanda1-nivel-riel/escenas/media-generation-cinematic-dense-illustrated-sc-0-e8bd319e-3f9e-4feb-9b1a-7a1f9a7ae76d.webp` — 1,000,978 B (1.00 MB), 2048×1152
- `tanda1-nivel-riel/escenas/media-generation-cinematic-dense-illustrated-sc-0-f6cd9a42-0597-4370-acf6-11748fcb21e9.webp` — 1,106,398 B (1.11 MB), 2048×1152

Junto a ellas hay 15 sidecars `.json` de generación (402 B cada uno, no binarios de pieza); su contenido no se revisó en esta pasada.

## 5. Contact sheets Gate 3

| Pieza | Ruta local | Tamaño verificado | Dimensiones (disco) | Estado / gate |
|---|---|---|---|---|
| Contact sheet Gate 3 inicial 16 partes 2:50 | `contact-sheet/contact-sheet-gate3-16partes-2m50.jpg` | 483,590 B (0.48 MB) | 2560×1510 | P-39 (16:42); juzgado genérico, Gate 3 NO dado por bueno (P-40) |
| Contact sheet Gate 3 corregido 16 partes | `tanda1-nivel-riel/contact-sheet-gate3-corregido-16partes.jpg` | 1,662,151 B (1.66 MB) | 2560×1520 | P-46 (17:00); aprobado para render (P-47) |

Frames individuales del contact sheet inicial: `contact-sheet/frame-01.jpg` … `frame-16.jpg` (16 archivos, 640×360 cada uno, 469,932 B (0.47 MB) en conjunto) — placas PIL de aprobación del intento genérico (P-39/P-40), conservadas, no base del render.

## 6. Render v1 16:9 / 9:16 (P-47, 22 dic 17:02 CST)

Master 2:50 con voz B, captions, cama pad y zoom sutil sin distorsión (P-47). Gate 4 (escucha/clic en teléfono) pendiente al corte; sincronía fina voz–escena aproximada por timing aprobado (P-47).

| Pieza | Ruta local | Tamaño verificado | Duración / dimensiones | Estado / gate |
|---|---|---|---|---|
| Master v1 16:9 | `render-v1/videopitch-pds-2m50-16x9-v1.mp4` | 41,232,059 B (41.23 MB) | 170.000 s, 1280×720 h264 (ffprobe; coincide P-47) | Gate 4 pendiente |
| Master v1 9:16 | `render-v1/videopitch-pds-2m50-9x16-v1.mp4` | 22,335,326 B (22.34 MB) | 170.000 s, 720×1280 h264 (ffprobe; coincide P-47) | Gate 4 pendiente |
| Video sin audio (intermedio) | `render-v1/video-silencio.mp4` | 37,831,809 B (37.83 MB) | 170.000 s, 1280×720 h264 (ffprobe) | Intermedio de render; no consta en P-47 |

Segmentos v1 `render-v1/seg-01.mp4` … `seg-16.mp4` (16 archivos, duraciones ffprobe 10/8/12/16/12/13/13/14/14/12/6/7/10/7/10/6 s = 170 s):

- `render-v1/seg-01.mp4` — 2,759,574 B (2.76 MB)
- `render-v1/seg-02.mp4` — 2,272,212 B (2.27 MB)
- `render-v1/seg-03.mp4` — 1,925,650 B (1.93 MB)
- `render-v1/seg-04.mp4` — 2,552,608 B (2.55 MB)
- `render-v1/seg-05.mp4` — 1,894,913 B (1.89 MB)
- `render-v1/seg-06.mp4` — 2,384,804 B (2.38 MB)
- `render-v1/seg-07.mp4` — 2,658,277 B (2.66 MB)
- `render-v1/seg-08.mp4` — 2,431,677 B (2.43 MB)
- `render-v1/seg-09.mp4` — 2,829,330 B (2.83 MB)
- `render-v1/seg-10.mp4` — 1,879,589 B (1.88 MB)
- `render-v1/seg-11.mp4` — 1,849,480 B (1.85 MB)
- `render-v1/seg-12.mp4` — 2,297,655 B (2.30 MB)
- `render-v1/seg-13.mp4` — 3,138,946 B (3.14 MB)
- `render-v1/seg-14.mp4` — 1,622,480 B (1.62 MB)
- `render-v1/seg-15.mp4` — 2,675,425 B (2.68 MB)
- `render-v1/seg-16.mp4` — 2,671,117 B (2.67 MB)

Frames reales extraídos del render: `render-v1/frame-01.jpg` … `frame-16.jpg` (16 archivos, 1920×1080, 11,426,141 B (11.43 MB) en conjunto) y hoja `render-v1/frames-reales-render.jpg` (399,886 B (0.40 MB), 2560×1440). Lista de concatenación `render-v1/concat.txt` (1,392 B, no binario).

Loudness del master v1: medido según P-47, valor no anotado en los MDs/Kaizen leídos → [POR VERIFICAR].

## 7. Render v2 en curso (corte 22 dic 17:33 CST)

Sin fila Kaizen dentro de P-30–P-47 ni MD que lo describa: todo lo de esta sección es verificación en disco al redactar, y su gate/aprobación queda [POR VERIFICAR]. Al verificar: escenas compuestas 16/16, segmentos 01–14 cerrados y legibles por ffprobe, segmento 15 en escritura (ffprobe: «moov atom not found», tamaño creciendo entre dos lecturas), sin `seg-16.mp4` y sin master v2 (ni 16:9 ni 9:16) en la carpeta.

Escenas compuestas v2 `render-v2/scene-01.jpg` … `scene-16.jpg` (16 archivos, 2560×1440 cada uno verificados en disco, 18,212,692 B (18.21 MB) en conjunto; `scene-12.jpg` tiene el mismo tamaño que `scene-02.jpg`, consistente con el reuso declarado en P-45):

- `render-v2/scene-01.jpg` — 1,163,335 B (1.16 MB)
- `render-v2/scene-02.jpg` — 1,204,519 B (1.20 MB)
- `render-v2/scene-03.jpg` — 953,247 B (0.95 MB)
- `render-v2/scene-04.jpg` — 1,121,986 B (1.12 MB)
- `render-v2/scene-05.jpg` — 957,564 B (0.96 MB)
- `render-v2/scene-06.jpg` — 1,091,496 B (1.09 MB)
- `render-v2/scene-07.jpg` — 1,220,324 B (1.22 MB)
- `render-v2/scene-08.jpg` — 1,089,573 B (1.09 MB)
- `render-v2/scene-09.jpg` — 1,268,706 B (1.27 MB)
- `render-v2/scene-10.jpg` — 974,511 B (0.97 MB)
- `render-v2/scene-11.jpg` — 1,072,128 B (1.07 MB)
- `render-v2/scene-12.jpg` — 1,204,519 B (1.20 MB)
- `render-v2/scene-13.jpg` — 1,316,504 B (1.32 MB)
- `render-v2/scene-14.jpg` — 1,010,623 B (1.01 MB)
- `render-v2/scene-15.jpg` — 1,199,225 B (1.20 MB)
- `render-v2/scene-16.jpg` — 1,364,432 B (1.36 MB)

Segmentos v2 (duraciones ffprobe donde el archivo ya cerró: 10/8/12/16/12/13/13/14/14/12/6/7/10/7 s para seg-01…14, mismo timing por parte que v1):

- `render-v2/seg-01.mp4` — 5,927,844 B (5.93 MB)
- `render-v2/seg-02.mp4` — 4,853,004 B (4.85 MB)
- `render-v2/seg-03.mp4` — 4,484,995 B (4.48 MB)
- `render-v2/seg-04.mp4` — 6,956,185 B (6.96 MB)
- `render-v2/seg-05.mp4` — 4,307,038 B (4.31 MB)
- `render-v2/seg-06.mp4` — 5,706,042 B (5.71 MB)
- `render-v2/seg-07.mp4` — 6,943,168 B (6.94 MB)
- `render-v2/seg-08.mp4` — 5,942,667 B (5.94 MB)
- `render-v2/seg-09.mp4` — 7,540,670 B (7.54 MB)
- `render-v2/seg-10.mp4` — 4,175,062 B (4.18 MB)
- `render-v2/seg-11.mp4` — 3,311,704 B (3.31 MB)
- `render-v2/seg-12.mp4` — 4,126,906 B (4.13 MB)
- `render-v2/seg-13.mp4` — 7,004,515 B (7.00 MB)
- `render-v2/seg-14.mp4` — 2,886,161 B (2.89 MB)
- `render-v2/seg-15.mp4` — 8,779,426 B (8.78 MB) — EN ESCRITURA al verificar, ffprobe no lo puede leer aún
- `render-v2/seg-16.mp4` — 4,456,496 B (4.46 MB)
- `render-v2/seg-16.mp4` — NO EXISTE al verificar
- Master v2 16:9 / 9:16 — NO EXISTE al verificar [POR VERIFICAR nombre final]

La VO que acompaña a v2 en la misma carpeta es la v5 Helio de la sección 3 (173.084 s ffprobe). Dimensiones de los segmentos v2 no verificadas por ffprobe en esta pasada → [POR VERIFICAR]; captions/cama/sincronía de v2 tampoco constan → [POR VERIFICAR].

## 8. Totales por carpeta (disco, al verificar)

- `voz-gate2/` — 9 archivos, 6,434,130 B (6.43 MB)
- `tanda1-nivel-riel/` — 38 archivos, 21,237,657 B (21.24 MB)
- `contact-sheet/` — 17 archivos, 953,522 B (0.95 MB)
- `render-v1/` — 37 archivos, 151,070,350 B (151.07 MB)
- `render-v2/` — 34 archivos, 108,407,484 B (108.41 MB)

## 9. Huecos [POR VERIFICAR]

- Estado de subida contra el repo remoto (la carpeta local no es repo git).
- Loudness de voces Gate 2 A/B/C y del master v1 (medidos según P-32/P-47, valores no anotados).
- ID de voz, loudness, aprobación y gate de la VO v5 Helio; y cómo encajan sus 173.08 s en el timing 2:50 (170 s).
- Correspondencia archivo WebP ↔ beat en `tanda1-nivel-riel/escenas/`.
- Render v2: gate que lo autorizó, dimensiones de segmentos, captions/cama, nombre y formatos del master final, y su Gate 4.
- Gate 4 del render v1 (escucha/clic en teléfono) seguía pendiente en P-47; sin constancia posterior dentro de P-30–P-47.

## 10. Actualización 22 dic 2026 20:04 CST (v3/v4, hodl binarios)

Sin subir audio/video por hodl de Chris; solo manifiesto. Detalle en `09-estado-v3-v4-2026-12-22-2004.md`: v3 16:9 185.000 s / 124,552,671 B y 9:16 40,632,368 B; v4 VO v8 Helio 204.513 s, master 16:9 210.000 s / 130,300,472 B, 9:16 crop truncado 48,758,832 B sin moov y re-render marco completo 720×1280 SAR 1:1, 210.000 s, 56,991,540 B verificado en disco. Contact sheets v4 revisados y loudness master −18.01 LUFS TP −1.38 dBTP (P-52); Gate 4 pendiente.
