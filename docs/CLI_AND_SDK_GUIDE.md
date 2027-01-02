# OSPhoto CLI & Automation SDK Guide (`v0.19.0`)

OSPhoto ships a **Photoshop-grade multi-layer raster/vector engine** (editable PSD layers, masks, layer styles, typography, adjustments, SVG/PDF/RAW codecs) alongside a **Pillow 10.2.0-compatible pixel API** and a **live interactive desktop GUI**—all inside one offline standalone binary. You do not need Chrome, Node.js, Python, or external CDNs: run headless pixel pipelines, build editable multi-layer PSDs, and hand live documents straight into the desktop window on the same engine.

---

## 1. Execution-Mode Decision Matrix

| Need | Mode | Command / Entry | Typical Latency | Best For |
|---|---|---|---|---|
| **Quick single image op / pure-TS codec** | One-shot `osphoto pil` | `osphoto pil resize in.png -s 512 -o out.webp` | `<30 ms` (pure-TS) / ~1–2 s (cold browser codec) | Single transforms, color parsing, QOI/PCX/XBM/SGI/MSP, ad-hoc inspection |
| **Many CLI calls in a loop / CI** | Warm persistent session | `osphoto session start --name work` + `--session work` | One boot (~1–2 s), then ~30–120 ms/op | Shell loops, agent tool calls, batch `pil`/`inspect`/`export` |
| **Multi-layer PSD, masks, styles, PIL↔PSD** | Scripted `osphoto run` | `osphoto run compose.mjs [--session work]` | One session for entire workflow | Layer trees, Drop Shadow/Stroke, masks, hybrid `session.pil` → PSD layers |
| **Automated prep → human visual polish** | Headless-to-GUI handoff | `session start --hidden` → edits → `osphoto session show work` | Instant window reveal (state preserved) | Agent-drafted PSDs handed to a designer, screenshot QA, interactive tweaking |

---

## 2. Quick Install & Fast-Path Runtime Model

Download the standalone binary from [`spotco/osphoto` Releases](https://github.com/spotco/osphoto/releases/latest) (version `0.19.0 (cli-sdk-v1 + pil-10.2.0 + electron-desktop-v1)`):

- **Linux x86_64:** `osphoto-linux-x64` (+ `osphoto-linux-x64.sha256`)
- **Windows 11 x64:** `osphoto-windows-x64.exe` (+ `osphoto-windows-x64.exe.sha256`)

```bash
# Linux quick install
curl -fLO https://github.com/spotco/osphoto/releases/latest/download/osphoto-linux-x64
curl -fLO https://github.com/spotco/osphoto/releases/latest/download/osphoto-linux-x64.sha256
sha256sum -c osphoto-linux-x64.sha256
chmod +x osphoto-linux-x64 && sudo mv osphoto-linux-x64 /usr/local/bin/osphoto
osphoto --version
```

**Single-engine Electron `45.8.2` runtime (tiny native Rust bootstrapper via `ELECTRON_RUN_AS_NODE=1`):**
- **Zero-extraction stub & `bootMs === 0` pure-TS ops:** Top-level `--help` / `-h` / `help` and `--version` / `-v` / `version` (with or without `--json`) are served directly by the ~0.5 MiB native launcher with **zero trailer extraction** (`< 10 ms`). After the one-time cache unpack on the first JS command, `catalog`, `docs`/`skill`, `pil color`, `pil gradient`/`noise` writing pure-TS formats, `pil tobitmap` on pure-TS inputs, all 11 pure-TS codecs (`QOI`, `PCX`, `DCX`, `XBM`, `XPM`, `SGI`, `SUN`, `MSP`, `GBR`, `XVTHUMB`, `IMT`), `session list|show|hide|stop`, `mcp` catalog tools, and `--session <name>` IPC calls execute with `timingMs.bootMs === 0` (zero Chromium renderer launch).
- **One-time atomic cache:** On the first JS command, the `OSPA1` (`zstd-6`) trailer unpacks once (SHA-256 verified) into `$XDG_CACHE_HOME/osphoto-electron/<sha256-16>` (Linux) or `%LOCALAPPDATA%\osphoto-electron\<sha256-16>` (Windows). Override with `OSPHOTO_CACHE_DIR`.
- **OS prerequisites:** Windows uses built-in system DLLs only (no VC++ redistributable, Node, Python, or Chrome). Linux headless CLI runs with **no X11/Wayland display server**; minimal containers only need standard Chromium/Electron shared libs (`libgtk-3-0 libnss3 libgbm1 libdrm2 libasound2t64 libatk1.0-0 libatk-bridge2.0-0 libcups2 libxkbcommon0 libxcomposite1 libxdamage1 libxfixes3 libxrandr2`). Visible GUI requires `DISPLAY`, `WAYLAND_DISPLAY`, or `xvfb-run`.
- **Native WSL path auto-translation (Windows):** When running `osphoto.exe` from WSL, file-path arguments in CLI commands and SDK APIs automatically translate `/mnt/<drive>/...` to `<DRIVE>:\...` and Linux rootfs paths (`/tmp/...`, `/home/...`) to `\\wsl.localhost\<distro>\...` (or `\\wsl$\<distro>\...`) when the distro is known from the working directory or `WSL_DISTRO_NAME` (zero `wsl.exe` spawns; passthrough args after `--` and non-path flags like `--text` are never rewritten).

---

## 3. Machine-Readable Self-Discovery (`bootMs === 0`)

Top-level `--help` and `--version` run directly from the native launcher with zero extraction; after the one-time cache unpack on the first JS command, every discovery surface runs offline with `bootMs === 0` (zero browser launch) and supports `--json`:

```bash
osphoto --help [--json]                   # Top-level commands & global flags (zero extraction)
osphoto catalog list [--kind <k>] --json  # Compact index of 257 live GUI operations & 63 codecs (bootMs === 0)
osphoto catalog search <query> --json     # Search filters, gallery, adjustments, styles, selections, layers, masks, channels
osphoto catalog describe <opId> --json    # Exact typed parameter schema, units, ranges & SDK example
osphoto op <opId> <in> -o <out> [--param k=v] [--as-layer] [--smart] [--session <name>] --json
osphoto <cmd> --help [--json]             # run | op | inspect | export | catalog | mcp | session | session <subcmd> | open | pil
osphoto pil <op> --help [--json]          # Concrete flags & aliases for all 39 pil ops (zero "[opts]" stubs)
osphoto help --agent [--json]             # Compact agent guide (aliases: osphoto docs, osphoto skill, osphoto --agent-help)
osphoto docs --sdk [--json]               # Compact OSPhotoSession & OSPhotoDocument SDK quick reference (alias: osphoto help sdk)
osphoto --version [--json]                # 0.19.0 (cli-sdk-v1 + pil-10.2.0 + electron-desktop-v1)
```

---

## 4. JSON, Telemetry & Exit-Code Contract

| Exit Code | Meaning | `--json` Behavior |
| :---: | :--- | :--- |
| `0` | Success | Writes `{ "ok": true, ... }` to `stdout` |
| `1` | Runtime, telemetry, or user script error | Writes `{ "ok": false, "error": { "name", "code", "message", ... } }` to `stdout` |
| `2` | CLI usage / invalid argument error | Writes `{ "ok": false, "error": { "code": "OSPHOTO_CLI_USAGE", "message", "hint" } }` to `stdout` |

- **Stdout-only JSON:** With `-j` / `--json`, **both** success and error payloads go to `stdout` so `jq` / `JSON.parse` pipelines never break.
- **Zero-boot indicator:** `payload.timingMs.bootMs === 0` confirms pure-TS execution with zero browser launch.
- **Auto-coercions & `--strict`:** By default, CLI ergonomics auto-coerce safe mismatches (e.g., `pil ops` RGBA→RGB, `pil chops`/`blend`/`composite` resizing `input2` to match `input1`, `pil math` multi-band→`L`) and emit `warnings: string[]` in JSON. Pass `--strict` to fail closed on mode/size mismatches like strict Python Pillow.
- **Responsive export sizing & aspect-distortion warnings (`--fit <aspect|contain|stretch>`):** By default (`--fit aspect`), bare numeric export sizes (`--size 512`, `--sizes 256,512,1024`) scale the longest edge while preserving aspect ratio (e.g., `1024×576` → `256×144`, `512×288`, `1024×576`; square docs remain `N×N`), and `Wxauto` / `autoxH` (`512xauto`, `autox300`) pins one side proportionally. Explicit `WxH` exports exact `W×H` dimensions and emits an aspect-distortion entry in `warnings: string[]` when aspect ratio changes; pass `--fit contain` to fit proportionally inside `W×H` without distortion, or `--fit stretch` to force bare `N` → `N×N`.
- **Zero-error offline telemetry:** Every browser-backed command runs `session.assertCleanTelemetry()` and fails closed on any `pageErrors`, `consoleErrors`, or `remoteRequests`.

| Environment Variable | Purpose |
|---|---|
| `OSPHOTO_CACHE_DIR` | Override standalone binary extraction cache root |
| `OSPHOTO_SESSION_DIR` | Override private persistent session descriptor & IPC socket directory |
| `OSPHOTO_STATE_DIR` | Override desktop window state directory (`window-state.json`) |
| `OSPHOTO_ROOT` | Override static `offline-root` directory (auto-set by standalone binary) |
| `OSPHOTO_BACKEND` | `electron` (default in standalone binary) \| `playwright` \| `cdp` |
| `OSPHOTO_DEFAULT_GUI` | Bare `osphoto` / double-clicking `osphoto.exe` launches the desktop GUI by default when a display is available (Windows/macOS, or Linux with `DISPLAY`/`WAYLAND_DISPLAY`); set to `0` to print CLI help instead, or `1` to force GUI launch |
| `OSPHOTO_STANDALONE_VERBOSE` | Set to `1` to log cache hit / extraction timing to `stderr` |

---

## 5. Warm Persistent Sessions & GUI Handoff

Start one background Electron session and reuse it across any number of CLI commands over authenticated local IPC (zero exposed TCP debug ports):

```bash
osphoto session start --name work              # Starts hidden by default (pass --visible for GUI)
osphoto session list --json                    # Lists live sessions (prunes stale sockets automatically)
osphoto inspect hero.psd --session work --json # Reuses live session without closing it
osphoto pil resize a.png -s 512 -o a-512.webp --session work
osphoto session show work                      # Pops live desktop window open with all open tabs/undo intact
osphoto session hide work                      # Returns window to background without losing state
osphoto session stop work                      # Gracefully shuts down session (or --all for every session)
```

- **Session existence rule:** `run`, `inspect`, `export`, and `pil` with `--session <name>` require that session to already exist (fail fast otherwise). `osphoto open` / `osphoto gui` defaults to **visible** and auto-starts `--session <name>` if it does not exist yet.
- **Direct file-association launch:** `osphoto artwork.psd` (any existing supported image/PSD path) opens the desktop GUI with that file loaded.
- **Custom isolation:** Pass `--session-dir <dir>` across `session`, `open`, `run`, `inspect`, `export`, and `pil` to isolate parallel CI jobs or agent sandboxes.

---

## 6. `osphoto run` Script Contract (`ctx`)

`osphoto run <script.mjs|script.ts|script.js>` boots one session (or attaches via `--session <name>`) and invokes `export default async function(ctx)` or `export async function run(ctx)`:

```ts
ctx = {
  session, // Active OSPhotoSession (includes ctx.session.pil)
  sdk,     // Full SDK namespace (errors, normalizeColorInput, pil, session helpers)
  cwd,     // Process working directory
  args,    // Positional args after script path + everything after `--`
  root,    // Resolved offline-root path
}
```

> **Critical Zero-Import Rule:** In standalone `osphoto run` scripts, **never** `import` `tools/sdk/index.ts` or repo-relative SDK paths—the standalone binary is self-contained and has no external `node_modules`. Always access the SDK through `ctx.sdk`, `ctx.session`, and `ctx.session.pil` (Node built-ins like `node:fs` and `node:path` work normally).

Whatever your script returns is serialized into `payload.result` (or printed in human mode), and `session.assertCleanTelemetry()` runs automatically before exit.

```js
// starter.mjs — run via: osphoto run starter.mjs --json -- out/card.png
export default async function ({ session, args }) {
  const outPng = args[0] || "out/card.png";
  const doc = await session.createDocument({ width: 800, height: 420, name: "Card", background: "#1e1e1e" });
  try {
    await doc.addSolidLayer({ color: "#2b6cb0", width: 720, height: 340, x: 40, y: 40, name: "Panel" });
    await doc.setDropShadow("Panel", { opacity: 65, distance: 12, size: 24, angle: 120, color: "#000000" });
    await doc.addTextLayer({ text: "OSPhoto CLI", x: 90, y: 225, font: "DejaVuSans-Bold", size: 64, color: "#ffffff", name: "Title" });
    const exported = await doc.exportFile(outPng);
    return { path: exported.path, bytes: exported.bytes, sha256: exported.sha256 };
  } finally {
    await doc.close();
  }
}
```

---

## 7. `OSPhotoSession` & `OSPhotoDocument` Method Cheat Sheet

### Session & Window (`ctx.session` & `ctx.sdk`)
- **Lifecycle:** `ctx.sdk.createSession(opts)`, `ctx.sdk.connectSession(nameOrId?, opts)`, `ctx.sdk.listSessions(opts)`, `ctx.sdk.openEditor(opts)`, `ctx.sdk.withSession(opts?, fn)`, `ctx.sdk.normalizeColorInput(color)`
- **Documents:** `session.open(pathOrBuf, name?)`, `session.openLocalFile(path)`, `session.createDocument({ width, height, dpi?, name?, background?, depth?, globalLightAngle?, globalLightAltitude? })`, `session.listOpenDocuments()`, `session.getActiveDocument()`, `session.closeAll()`, `session.batch(items, fn, { stopOnError? })`
- **Window & QA (Electron):** `session.show()`, `session.hide()`, `session.isVisible()`, `session.focus()`, `session.captureScreenshot(outPath?)`
- **Telemetry & Escape Hatch:** `session.getMetrics()`, `session.getTelemetry()`, `session.assertCleanTelemetry()`, `session.evaluateNative((runtime, arg) => ..., arg?)`, `session.detach()`, `session.close()`, `session.shutdown()`, `session.pil` (lazy `PilContext`)
  - **`evaluateNative` parameter order:** Unlike Playwright's `page.evaluate(arg => ..., arg)`, `session.evaluateNative((runtime, arg) => ..., arg?)` ALWAYS passes `runtime` **1st** and `arg` **2nd** (omitting `arg` passes `undefined`); use `(_, arg) => ...` when you only need `arg`.

### Layers (`doc` — `target` accepts layer name string or numeric index)
- **Inspect & Pixels:** `doc.inspect()`, `doc.listLayers()` (includes `isClippingMask`, `isVectorShape`, `hasVectorStroke`), `doc.getCompositeRgba()`, `doc.getLayerRgba(target?)`, `doc.getLayerBounds(target?)`, `doc.measureText({ text, font?, size?, align?, anchor?, x?, y? })`, `doc.isDirty()`, `doc.flush()`, `doc.getCompletionState()`
- **Create & Organize:** `doc.addRasterLayer({ file|bytes|rgba, width?, height?, name?, x?, y?, opacity?, blendMode?, visible?, clipToLayerBelow? })` *(rejects `.svg`/SVG XML — use `doc.addSvgLayer`)*, `doc.paintLayer({ name?, width?, height?, x?, y?, opacity?, blendMode?, visible?, clipToLayerBelow? }, (ctx, arg) => ..., arg?)`, `doc.addSvgLayer({ svg|file|bytes, mode?: "raster"|"vector", x?, y?, width?, height?, name?, opacity?, blendMode?, visible?, clipToLayerBelow? })`, `doc.addSolidLayer({ color, width?, height?, name?, x?, y?, opacity?, blendMode?, visible?, clipToLayerBelow? })`, `doc.addShapeLayer({ shape?, x?, y?, width, height, radius?, fill?, stroke?, name?, opacity?, blendMode?, visible?, clipToLayerBelow? })`, `doc.addTextLayer({ text, x?, y?, font?, size?, align?, anchor?, color?, name?, opacity?, blendMode?, visible?, clipToLayerBelow? })`, `doc.duplicateLayer(target?, name?, { placement?: "top"|"aboveTarget" })`, `doc.removeLayer(target?)`, `doc.renameLayer(target, name)`, `doc.selectLayers(targets)`, `doc.groupLayers(targets, name?, { expanded? })`, `doc.flatten()`, `doc.mergeVisible()`
- **Appearance & Placement:** `doc.setLayerOpacity(target, pct | { raw255 })`, `doc.setLayerBlendMode(target, mode)`, `doc.setLayerVisible(target, visible)`, `doc.moveLayer(target, dx, dy)`, `doc.setLayerPosition(target, x, y)`
- **Opacity Units (Fail-Closed):** `setLayerOpacity`, `addRasterLayer`, `paintLayer`, `addSvgLayer`, `addSolidLayer`, `addShapeLayer`, and `addTextLayer` all accept `opacity` as **`0..100` percent** or `{ raw255: 0..255 }` (plus `blendMode?` and `visible?`). Numeric `opacity` outside `0..100` fails closed with an error mentioning `{ raw255 }` instead of silently clamping (note: `doc.inspect()` outputs both `opacity` in `0..255` and `opacityPercent` in `0..100`). For `addShapeLayer`, `fill` must be opaque (or `null` for stroke-only shapes) because PSD `SoCo` fills are RGB-only; use layer `opacity` for translucent fills.

### Masks & Layer Styles (`doc`)
- **Masks:** `doc.addLayerMask(target?, { mode?: "reveal"|"hide"|"revealRect"|"hideRect"|"revealSelection"|"hideSelection"|"transparency", alpha?, rect? })` *(prefer `"revealRect"` to show only inside `rect` and `"hideRect"` to hide inside `rect`; note `"listLayers()"` exposes both `opacityPercent` (`0..100`) and raw `opacity` (`0..255`))*, `doc.removeLayerMask(target?, { apply? })`, `doc.setLayerClippingMask(target, clipped)`
- **Styles:** `doc.setDropShadow(target, opts)`, `doc.setInnerShadow(target, opts)`, `doc.setOuterGlow(target, opts)`, `doc.setColorOverlay(target, opts)`, `doc.setStroke(target, opts)`, `doc.setGlobalLight(angle, altitude?)`, `doc.clearLayerStyles(target?)`

### GUI Namespaces (`doc.selection`, `doc.retouch`, `doc.layers`, `doc.text`, `doc.smartObjects`, `doc.filters`, `doc.adjustments`, `doc.styles`, `doc.channels`)
- **Selections (`doc.selection`):** `getState()`, `getMaskAlpha()`, `rect()`, `ellipse()`, `polygon()`, `fromMask()`, `all()`, `none()`/`clear()`, `invert()`, `fromLayerPixels()`, `magicWand(x, y, { tolerance?: 0..255, contiguous?, antiAlias?, sampleAllLayers? })`, `colorRange({ color, fuzziness } | { preset: "shadows"|"midtones"|"highlights" })`, `removeBackgroundHeuristic()`, `modify({ expand?, contract?, border?, smooth?, feather? })`, `grow()`, `similar()`, `move()`, `transform()`, `fill({ using: "color"|"contentAware"|"foreground"|"background"|"black"|"white"|"gray50"|"pattern", ... })`, `stroke({ width, color, location? })`, `deletePixels()`, `copy()`, `pasteInto()`, `layerViaCopy()`, `layerViaCut()`
- **Retouching (`doc.retouch`):** `contentAwareFill({ region?: { rect|polygon|alpha|useSelection }, target?, restoreSelection? })`, `patch({ region, dx, dy, mode?: "source"|"destination", target? })`
- **Layers, Fill Layers, Blending & Masks (`doc.layers`):** `list()`, `get(target)`, `transform(target, { scaleX?, scaleY?, width?, height?, rotateDeg?, skewXDeg?, skewYDeg?, dx?, dy?, flipX?, flipY?, perspective?, anchor? })`, `reorder(target, index|"front"|"back"|"forward"|"backward"|{ above: ref }|{ below: ref })`, `moveToGroup()`, `ungroup()`, `align()`, `distribute()`, `mergeDown()`, `mergeSelected()`, `rasterize(target, what?)`, `setLock(target, { transparent?, image?, position?, all? })`, `setColorTag()`, `link()`, `unlink()`, `addSolidFill()`, `addGradientFill()`, `addPatternFill()`, `updateFillLayer()`, `setFillOpacity()`, `setBlendIf()`, `setAdvancedBlending()`, `setMaskProperties()`, `getMaskAlpha()`, `setMaskAlpha()`, `setMaskGradient(target, { type?, from, to, stops?: [{ offset: 0..1, alpha: 0..100 }], mode?, invert?, dither? })`, `addVectorMask()`, `removeVectorMask()` *(plus compat aliases for existing flat layer methods; `target` also accepts stable `{ id: layer.id }`; layer creation methods accept `placement?: "top"|"aboveActive"|{ above: ref }|{ below: ref }`)*
- **Editable Typography (`doc.text`):** `get(target)`, `update(target, { text?, font?, size?, color?, style?, paragraph?, spans?, warp?, boxSize?, antiAlias? })`, `create(...)`, `convertToParagraph()`, `convertToPoint()`
- **Smart Objects, Smart Filters & Stack Modes (`doc.smartObjects`):** `convert()`, `place({ file|bytes, ... })`, `replaceContents(target, { file }|{ bytes, name })`, `editContents(target, async (innerDoc) => ..., { save? })`, `duplicateViaCopy()`, `resetTransform()`, `convertToLayers()`, `rasterize()`, `listSmartFilters()`, `addSmartFilter()`, `toggleSmartFilter()`, `removeSmartFilter()`, `setFilterBlendOptions()`, `setStackMode(target, mode)`
- **Filters & Filter Gallery (`doc.filters`):** `list()`, `describe(id)`, `apply(filterId, params?, { target?, smart?, foregroundColor?, backgroundColor? })` *(all 72 engine filters)*, `applyGallery(effectId, params?, { target?, smart?, foregroundColor?, backgroundColor? })` *(all 47 Filter Gallery effects)*, `cameraRaw(params, opts?)`, `shadowsHighlights(params, opts?)`, `blurGallery(mode, opts?)` *(field/iris/tiltShift/path/spin)*
- **Adjustments, Adjustment Layers & LUTs (`doc.adjustments`):** `list()`, `describe(id)`, `apply(adjId, params?, { target? })` *(all 17 engine adjustments)*, `addLayer(adjId, params?, { name?, opacity?, blendMode?, clipToLayerBelow? })` *(all 16 PSD Adjustment Layers)*, `getLayer(target)`, `updateLayer(target, params)`, `applyLut(source, { asLayer?, name?, target? })` *(`.cube`/`.3dl`/`.look`/`.icc`)*, `autoTone()`, `autoContrast()`, `autoColor()`, `fade({ opacity, blendMode? })`, `matchColor()`, `applyImage()`
- **Layer Styles (`doc.styles`):** `get(target)`, `set(target, styles)`, `add(target, kind, opts)`, `setDropShadow()`, `setInnerShadow()`, `setOuterGlow()`, `setInnerGlow()`, `setBevelEmboss()`, `setSatin()`, `setColorOverlay()`, `setGradientOverlay()`, `setPatternOverlay()`, `setStroke()`, `setEnabled(target, enabled, { kind?, index? })`, `scaleEffects(target, percent)`, `copy(target)`, `paste(target)`, `clear(target)`, `rasterize(target)`
- **Channels (`doc.channels`):** `list()`, `getAlpha(channel)`, `setVisible(channel, visible)`, `addAlpha({ name?, alpha?, width?, height?, x?, y?, fromSelection? })`, `saveSelection(name?)`, `delete(channel)`, `toSelection(channel)`
- **Interactive Tools & Warps (`doc.tools`):** `stroke(tool, { strokes, brush?: { size?, hardness?, opacity?, flow?, color?, blendMode?, range?, exposure?, strength?, spongeMode?, aligned?, sample?, pressureDynamics? }, source?, target?, stepPx? })` *(16 tools: `paintbrush`, `pencil`, `eraser`, `backgroundEraser`, `colorReplacement`, `spotHealing`, `healingBrush`, `cloneStamp`, `redEye`, `dodge`, `burn`, `sponge`, `blur`, `sharpen`, `smudge`, `quickSelect` — zoom/pan/rotation-invariant)*, `bucketFill(x, y, opts?)`, `magicEraser(x, y, opts?)`, `gradient({ from, to, stops: [{ offset, color }], type?, opacity?, blendMode? })`, `eyedropper(x, y, opts?)`, `redEye(x, y, opts?)`, `liquify(strokes, opts?)`, `puppetWarp({ pins, mode?, density?, expansion?, target?, smart? })`, `perspectiveWarp({ sourceQuads, destQuads, target?, smart? })`, `contentAwareScale(target, { width?, height?, scaleX?, scaleY?, protectChannel? })`
- **Extended Retouching (`doc.retouch`):** `spotHeal({ strokes, radius, hardness?, target? })`, `heal({ source, strokes, radius, hardness?, aligned?, target? })`, `cloneStamp({ source, strokes, brush, aligned?, sample?, target? })`, `redEye({ x, y, target? })`, `contentAwareMove({ region, dx, dy, mode?, target? })`, `chromaKey({ color?, tolerance?, softness?, spillSuppression?, edgeChoke?, feather?, output?, name?, target? })`, `magicCut({ foregroundStrokes, backgroundStrokes, borderRadius?, output? })`, `refineEdge({ radius?, output?, decontaminate?, decontaminateAmount?, backgroundColor?, name?, target? })`
- **Vector Paths, Shapes, Pathfinder & Vectorizer (`doc.paths`):** `list()`, `get(target)`, `create({ name?, svgPath?, subpaths? })`, `delete(target)`, `stroke(target, { tool?, brush?, color?, simulatePressure? })`, `fill(target, opts?)`, `toSelection(target, opts?)`, `fromSelection({ name? })`, `toVectorMask(layerTarget, pathTarget)`, `addShape({ shape: "rect"|"roundedRect"|"ellipse"|"polygon"|"star"|"line"|"path", ... })`, `updateShape(target, { fill?, stroke? })`, `boolean(targets, "unite"|"subtract"|"intersect"|"exclude"|"divide"|"minusBack", { name? })` *(returns `{ op, resultLayer, resultLayers }`)*, `vectorizeBitmap(target, { colors?, mode?, includeStroke?, name? })`
- **Extended Typography (`doc.text`):** `convertToShape(target)`, `addOnPath(pathTarget, { text, font?, size?, color?, name?, reversed?, tRange? })`
- **Studio, Color, Actions, Animation & Templates (`M5`):**
  - `doc.guides`: `list()`, `add(orientation, pos)`, `addMany(items)`, `fromLayer(target?)`, `remove(idx)`, `clear()`, `setLocked(bool)`
  - `doc.artboards`: `list()`, `create({ x, y, width, height, name?, background?, wrapSelectedLayers? })`, `resize(target, opts)`, `duplicate(target, opts?)`, `exportAll(outTemplate, opts?)`
  - `doc.layerComps`: `list()`, `create(name, opts?)`, `apply(target)`, `update(target)`, `rename(target, name)`, `delete(target)`, `exportAll(outTemplate, opts?)`
  - `doc.slices`: `list()`, `add({ x, y, width, height, name?, url?, altTag? })`, `fromGuides()`, `divide({ slicesAcross?, slicesDown?, pixelsAcross?, pixelsDown? })`, `clear()`, `exportAll(outTemplate, opts?)`
  - `doc.actions`: `loadAtn({ file }|{ bytes, name? })`, `list()`, `play(actionNameOrIdx, setNameOrIdx?, opts?)`
  - `doc.animation`: `listFrames()`, `createFrame({ label?, delayMs?, duplicateFrom?, color? })`, `setFrameDelay(target, delayMs)`, `exportAnimated(outPath, { format?: "GIF"|"PNG"|"WEBP"|"MP4", quality? })`
  - `doc.variables`: `applyDataset(record, bindings)`, `batchGenerate(datasets, bindings, { outTemplate, format?, savePsdTemplate?, quality? })`
  - **Color, Inspection, Notes & Batch:** `doc.convertBitDepth(8|16|32)`, `doc.convertColorMode("RGB"|"CMYK")`, `doc.assignColorProfile(profile)`, `doc.convertToColorProfile(profile)`, `doc.getColorProfile()`, `doc.getHistogram({ target? })`, `doc.getLayerCss(target?)`, `doc.getMetadata()`, `doc.setMetadata({ dpi?, xmp? })`, `doc.listNotes()`, `doc.addNote({ x, y, text, author?, color? })`, `doc.clearNotes()`, `doc.autoAlignLayers(targets, opts?)`, `doc.autoBlendLayers(targets)`, `doc.duplicateLayerToDocument(target, destDoc)`, `doc.exportLayers(outTemplate, opts?)`
  - **Session Studio & MCP:** `session.presets.load({ file }|{ bytes, name })`, `session.presets.list(kind?)`, `session.createPdfPresentation(docsOrPaths, outPath, opts?)`, `session.listCodecs()`, and `osphoto mcp [--session <name>]` (thin 8-tool STDIO JSON-RPC 2.0 MCP server)

### Geometry, Filters, Adjustments, Transactions, QA & Export (`doc`)
- **Geometry:** `doc.resizeImage(w, h, { resample?: "nearest"|"bilinear"|"bicubic", dpi? })`, `doc.resizeCanvas(w, h, { anchor?, relative? })`, `doc.crop(x, y, w, h, { deleteCroppedPixels? })`, `doc.rotate(angleDeg)`, `doc.flip("horizontal"|"vertical")`, `doc.trim({ basedOn?, top?, bottom?, left?, right? })`, `doc.revealAll()`
- **Filters & Adjustments:** `doc.applyGaussianBlur(radius, { target? })`, `doc.applyInvert({ target? })`, `doc.applyBrightnessContrast(brightness, contrast, { target?, useLegacy? })`, `doc.applyHueSaturation(hue, sat, light, { target?, colorize? })`, `doc.applyDesaturate({ target? })`
- **History, Transactions, QA & Escape Hatches:** `doc.undo(steps?)`, `doc.redo(steps?)`, `doc.historyState()`, `doc.transaction(name, async (doc) => ..., { rollbackOnError? })`, `doc.renderPreview({ maxEdge?, format?, quality?, outPath?, includeInspect? })`, `doc.setForegroundColor(c)` / `doc.setBackgroundColor(c)`, `doc.batchPlay(steps, { transactionName?, onConfirm?, allowAlerts? })`, `doc.evaluateNative((ctx, arg) => ..., arg?)`, `doc.close()`
  - **`doc.evaluateNative` parameter order:** `ctx` (`{ doc, runtime, app, modules }`) is ALWAYS passed **1st** and `arg` **2nd** (unlike Playwright's `page.evaluate(arg => ..., arg)`); use `(_, arg) => ...` when you only need `arg` (omitting `arg` passes `undefined`).
- **Export:** `doc.savePsd(outPath, { markSaved? })`, `doc.exportFile(outPath, { format?, width?, height?, fit?, quality?, formatOptions?, markSaved? })`, `doc.exportBytes(format, opts?)`, `doc.exportSizes(templateOrDir, sizes, { format?, fit?, quality?, name? })`
  - **`fit` sizing modes (`"aspect"` default | `"contain"` | `"stretch"`):** With `"aspect"`, bare `N` scales longest edge preserving aspect ratio (`1024×576` → `256×144`, `512×288`, `1024×576`), `Wxauto` / `autoxH` computes the other side proportionally, and explicit `WxH` exports exact dimensions (CLI `osphoto export --json` appends an aspect-distortion entry to `warnings[]` if the ratio changes; SDK receipts do not include `warnings`). Use `"contain"` to fit proportionally inside `WxH` without distortion, or `"stretch"` to force bare `N` → `N×N`.

### PIL ↔ PSD Bridge (`ctx.session.pil`)
- `await im.toDocument(opts?)` / `await pil.toDocument(im, opts?)` — promotes a `PilImage` into a live `OSPhotoDocument`
- `await im.toLayer(doc, { name?, x?, y?, opacity?, blendMode?, visible?, clipToLayerBelow? })` / `await pil.toLayer(im, doc, opts?)` — inserts a `PilImage` as a real editable raster layer
- `await pil.Image.fromDocument(doc)` / `await pil.fromDocument(doc)` — snapshots an `OSPhotoDocument` composite into an `RGBA` `PilImage`

---

## 8. Pillow 10.2.0 vs. OSPhoto `session.pil` Delta Card

| Topic | Python Pillow `10.2.0` | OSPhoto `session.pil` / `osphoto pil` |
|---|---|---|
| **Sync vs. Async** | All calls synchronous | I/O & PSD bridges are **`async`** (`Image.open`, `im.save`, `im.toDocument`, `im.toLayer`, `Image.fromDocument`); in-memory pixel ops (`resize`, `crop`, `rotate`, `filter`, `ImageOps`, `ImageChops`, `ImageDraw`, `ImageEnhance`, `ImageMath`, `ImageMorph`, `ImageStat`, `ImageCms`) are **synchronous** and retain their warm session automatically |
| **JS Constructors & Generators** | Class calls omit `new` (`ImageEnhance.Contrast(im)`) | JS classes require **`new`**: `new ImageEnhance.Contrast(im).enhance(1.25)` (`Brightness`/`Contrast`/`Color`/`Sharpness`), `new ImageFilter.GaussianBlur(r)`, `new ImageFilter.UnsharpMask(r, pct, thr)`, `new ImageMorph.MorphOp({ op_name })`, `new ImageStat.Stat(im)`. Static presets (`ImageFilter.BLUR`/`SHARPEN`) and `ImageDraw.Draw(im)` take no `new`. `Image.radial_gradient("L")` and `Image.linear_gradient("L")` always return `256×256`—resize to match your canvas |
| **Named Arguments** | Python kwargs (`im.resize((w,h), resample=...)`, `im.convert("P", palette=...)`) | Positional args for most pixel ops (`im.resize([w, h], Resampling.LANCZOS)`, `ImageOps.autocontrast(im, 2)`), and JS options objects where multiple optional args exist (`im.convert("P", { dither, palette, colors })`, `new ImageMorph.MorphOp({ op_name })`) |
| **OSPhoto Supersets** | Read-only PSD, write-only PDF, no SVG, Win32-only WMF, read-only QOI | **Multi-layer PSD R/W**, **SVG R/W**, **PDF R/W**, **cross-platform WMF/EMF R/W**, **lossless QOI R/W**, plus full PSD layer/mask/style engine |
| **Practical Exclusions** | `ImageShow`/`Image.show()`, `ImageGrab`, `ImageQt`/`ImageTk`/`ImageWin`, variable font axes (`*_variation_*`), `libraqm` `features`/`language`, color emoji bitmaps (`embedded_color`), `EPS`/`JPEG2000` write | Use `session.show()` / `osphoto session show` instead of `Image.show()`; `EPS`/`JPEG2000` are read-only; lossy `JPEG`/`WEBP` encoders have bounded perceptual deltas vs C `libjpeg`/`libwebp` |
| **CLI Ergonomics** | Strict mode/size errors | Auto-coercions emit `warnings[]` in JSON (pass `--strict` for strict Pillow errors); unified color flags (`--fillcolor`/`--color`/`--fill`/`--bg`); `pil filter` accepts `--name`/`--filter` and `--kernel-size`/`-s`/`--size` |
| **Bundled Offline Fonts (15 faces)** | Relies on OS fonts | Always available offline: `DejaVuSans.otf`, `DejaVuSans-Bold.ttf`, `DejaVuSansMono.otf`, `DejaVuSansMono-Bold.ttf`, `DejaVuSansMono-Oblique.ttf`, `DejaVuSansMono-BoldOblique.ttf`, `LiberationSans-{Regular,Bold,Italic,BoldItalic}.ttf`, `LiberationSerif-{Regular,Bold,Italic,BoldItalic}.ttf`, `Righteous-Regular.ttf` (plus any local `.ttf`/`.otf` path) |

---

## 9. Seven Copy-Paste Production Recipes

### Recipe 1 — Warm Persistent Session Batch (`pil` + `export`)
```bash
osphoto session start --name batch --json
for img in raw/*.png; do
  base="$(basename "$img" .png)"
  osphoto pil fit "$img" -s 1200x800 -r lanczos -o "out/${base}.webp" -q 88 --session batch --json
done
osphoto export out/*.webp --format JPG -q 90 --out "jpg/{name}.jpg" --session batch --json
osphoto session stop batch
```

### Recipe 2 — Multi-Layer PSD Composition in `osphoto run`
```js
// compose-banner.mjs — osphoto run compose-banner.mjs --json
export default async function ({ session }) {
  const doc = await session.createDocument({ width: 1200, height: 630, name: "Banner", background: "#141820" });
  try {
    await doc.addRasterLayer({ file: "assets/photo.png", x: 0, y: 0, name: "Hero" });
    await doc.addLayerMask("Hero", { mode: "hide", rect: { x: 40, y: 40, width: 520, height: 550 } });
    await doc.addTextLayer({ text: "Launch Ready", x: 600, y: 310, font: "Righteous-Regular", size: 76, color: "#f8fafc", name: "Headline" });
    await doc.setDropShadow("Headline", { opacity: 75, distance: 8, size: 18, angle: 135, color: "#000000" });
    const psd = await doc.savePsd("dist/banner.psd");
    const png = await doc.exportFile("dist/banner.png");
    return { psd: psd.path, png: png.path, layers: (await doc.listLayers()).map((l) => l.name) };
  } finally {
    await doc.close();
  }
}
```

### Recipe 3 — Hybrid Pillow Pixel Processing → Editable PSD Layer
```js
// hybrid-pil-psd.mjs — osphoto run hybrid-pil-psd.mjs --json
export default async function ({ session }) {
  const { Image, ImageOps, ImageFilter } = session.pil;
  const raw = await Image.open("assets/portrait.png");
  const stylized = ImageOps.autocontrast(raw.convert("RGB"), 2).filter(new ImageFilter.UnsharpMask(2, 140, 3));

  const doc = await session.createDocument({ width: stylized.width, height: stylized.height, name: "Composite", background: "transparent" });
  try {
    await stylized.toLayer(doc, { name: "Enhanced Portrait", opacity: 100 });
    await doc.addSolidLayer({ color: "#1d4ed8", name: "Tint", opacity: 18, blendMode: "screen" });
    await doc.savePsd("dist/portrait-layered.psd");
    return { size: stylized.size, saved: "dist/portrait-layered.psd" };
  } finally {
    await doc.close();
  }
}
```

### Recipe 4 — Multi-Size Responsive Export (`--fit aspect|contain|stretch`)
```bash
# Default (--fit aspect): bare N scales longest edge while preserving aspect ratio
# e.g. a 1024x576 (16:9) PSD exports 256x144, 512x288, and 1024x576 (square docs stay NxN)
osphoto export assets/*.psd --sizes 256,512,1024 --out "dist/{name}-{size}.webp" -q 90 --json

# Pin width or height proportionally (Wxauto / autoxH), or fit inside WxH without distortion:
osphoto export assets/hero.psd --size 512xauto --out "dist/hero-512w.png" --json
osphoto export assets/hero.psd --size autox300 --out "dist/hero-300h.png" --json
osphoto export assets/hero.psd --size 800x800 --fit contain --out "dist/hero-fit.png" --json

# Explicit WxH exports exact WxH (and records warnings[] if aspect ratio changes);
# pass --fit stretch to force bare N -> NxN squares:
osphoto export icons/*.psd --sizes 128,256,512 --fit stretch --out "dist/{name}-{size}.png" --json
```

### Recipe 5 — Anchored Typography with Bundled or Custom TTF/OTF Fonts
```bash
osphoto pil draw assets/bg.png --shape text --coords 600,315 \
  --text "OSPhoto Studio" \
  --font DejaVuSans-Bold --font-size 52 --anchor mm --align center \
  --fill "#ffffff" --stroke-width 3 --stroke-fill "#0f172a" \
  -o dist/titled.png --json
```

### Recipe 6 — Headless Edit → Screenshot QA → Pop GUI Open
```bash
osphoto session start --name review --hidden
osphoto run qa-edit.mjs --session review --json   # inside script: await session.captureScreenshot("qa/preview.png")
osphoto session show review                       # designer inspects/edits live layers, then closes or runs `session stop review`
```

### Recipe 7 — Pure-TS Zero-Boot Fast-Path Ops (`bootMs === 0`)
```bash
osphoto pil color "rebeccapurple" -m RGBA --json
osphoto pil gradient --kind radial -s 256x256 -o dist/vignette.qoi --json
osphoto pil noise -s 256x256 --sigma 32 -o dist/grain.qoi --json
osphoto pil tobitmap dist/vignette.qoi --name vignette_bits -o dist/vignette.xbm --json
```
Check `timingMs.bootMs === 0` in each JSON payload—no browser renderer launches (after the standalone binary's one-time cold cache unpack).
