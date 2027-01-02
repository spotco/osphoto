# OSPhoto CLI & SDK — Agent Skill Guide (`v0.19.0`)

Use `osphoto` (`osphoto.exe` on Windows) for offline photo editing, retouching, multi-layer PSD composition & template automation (selections, Content-Aware Fill/Scale, Spot Heal/Clone/Magic Cut/Refine Edge, 72 filters, 47 Filter Gallery effects, 17 adjustments & 16 Adjustment Layers, 10 Layer Styles, Smart Objects/Smart Filters, interactive brush/warp tools, Bezier vector paths & Pathfinder, editable typography & text-on-path, masks, channels), Pillow 10.2.0 pixel ops, and live desktop GUI handoff—all from one standalone binary with zero Chrome/Node/Python setup.

## 1. Execution Mode Decision Matrix

| Task | Choose | Command |
|---|---|---|
| Discover GUI ops, params & SDK snippets (`<30 ms`) | Operation Catalog | `osphoto catalog search <q> --json` + `catalog describe <id> --json` |
| Single filter / gallery / adjustment on one image | Single-op runner | `osphoto op <opId> in.png [--param k=v] -o out.png --json` |
| Single pixel op / pure-TS format (`color`, `QOI`/`PCX`/`XBM`/`SGI`/`MSP`) | One-shot `pil` | `osphoto pil <op> ... --json` |
| Multiple CLI calls in a task or loop | Warm persistent session | `osphoto session start --name work` + `--session work` |
| Multi-step edits, retouching, PSD templates, non-destructive grades | `osphoto run` script | `osphoto run task.mjs [--session work] --json` |
| Automated edits → visual QA / human handoff | Hidden session → reveal | `session start --hidden` → edits → `osphoto session show work` |

## 2. Introspection & Self-Discovery (zero browser boot, `bootMs === 0`)

Never guess flags or drop down to raw RGBA loops when a native GUI API exists—query the binary directly (`--version` and top-level `--help` skip trailer extraction completely; the first JS command unpacks the cache once, then all discovery commands run warm with `bootMs === 0`):
```bash
osphoto --help --json                       # Top-level commands & flags (zero extraction)
osphoto catalog list [--kind <k>] --json    # Compact index of 257 live GUI ops & 63 codecs (bootMs === 0)
osphoto catalog search <query> --json       # Search filters, gallery, adjustments, styles, tools, paths, studio, codecs
osphoto catalog describe <opId> --json      # Exact parameter schema, units, ranges & SDK/CLI examples
osphoto <cmd> --help --json                 # run | inspect | export | catalog | op | mcp | session | open | pil
osphoto pil <op> --help --json              # Exact flags/aliases for any of the 39 pil ops
osphoto docs                                # Printable agent reference (aliases: help --agent, skill)
osphoto docs --sdk [--json]                 # OSPhotoSession & OSPhotoDocument SDK quick reference (alias: help sdk)
```

## 3. Warm-Session Lifecycle Rules

1. **Always start a named session** before running 2+ browser-backed commands (`PNG`/`JPG`/`WEBP`/`PSD`/`PDF`/`SVG`): `osphoto session start --name work` (defaults to `--hidden`; pass `--visible` for GUI).
2. **Pass `--session work`** on every `op`, `pil`, `inspect`, `export`, and `run` call—these require the session to already exist and will not close it.
3. **`osphoto open` / `osphoto gui`** defaults to visible and auto-starts `--session <name>` if absent; `osphoto file.psd` launches the GUI directly with that file.
4. **Always clean up** when done (unless handing off to the user): `osphoto session stop work` (or `--all`). Use `--session-dir <dir>` to isolate parallel jobs.

## 4. Zero-Import `osphoto run` Script Template

**CRITICAL:** Never `import` `tools/sdk/index.ts` or repo paths in scripts—use `ctx.session`, `ctx.sdk`, and `ctx.session.pil` (Node built-ins like `node:fs` and `node:path` are fine). Return any JSON-serializable object; it lands in `payload.result`.

```js
// task.mjs — osphoto run task.mjs --session work --json -- out.png
export default async function ({ session, sdk, cwd, args, root }) {
  const doc = await session.open("template.psd");
  try {
    await doc.transaction("Update Mockup", async () => {
      await doc.text.update("Headline", { text: "NEW LAUNCH", size: 72, color: "white", warp: { style: "arc", bend: 15 } });
      await doc.smartObjects.replaceContents("Screen", { file: "app-shot.png" });
      await doc.adjustments.addLayer("vibrance", { vibrance: 25 });
      await doc.layers.align(["Headline", "Badge"], "centerX", { alignTo: "canvas" });
    });
    const qa = await doc.renderPreview({ maxEdge: 768, outPath: "qa/preview.webp" });
    await doc.savePsd("out/updated.psd");
    const png = await doc.exportFile(args[0] || "out/updated.png");
    return { png: png.path, preview: qa.path };
  } finally {
    await doc.close();
  }
}
```

## 5. Compact `OSPhotoDocument` & `OSPhotoSession` Quick Reference

> **Targeting & Units:** `target` accepts layer name string, 0-based index, or stable **`{ id: layer.id }`** (PSD `lyid`, immune to reordering/renames). `opacity` is **`0..100` percent** (or `{ raw255: 0..255 }`); transform `scaleX`/`scaleY` are **multipliers** (`1.5` = 150%); text `size`/`leading`/`baselineShift` are **points**, `tracking` is **em/1000**; Magic Wand `tolerance` is **`0..255`**.
> **Native eval parameter order:** `session.evaluateNative((runtime, arg) => ..., arg?)` and `doc.evaluateNative((ctx, arg) => ..., arg?)` ALWAYS pass `runtime`/`ctx` **1st** and `arg` **2nd**; use `(_, arg) => ...` if you only need `arg`.

- **Filters & Gallery (`doc.filters`):** `apply(filterId, params?, { target?, smart?, foregroundColor?, backgroundColor? })` *(72 filters incl. `cameraRaw`, `blurGallery`, `surfaceBlur`, `unsharpMask`, `smartSharpen`, `highPass`, `shadowsHighlights`, `oilPaint`, `offset`, `colorToAlpha`, `normalMap`, `lensCorrection`)*, `applyGallery(effectId, params?, opts?)` *(all 47 Filter Gallery effects)*, `cameraRaw(params, opts?)`, `blurGallery("field"|"iris"|"tiltShift"|"path"|"spin", opts?)`, `shadowsHighlights(params, opts?)`, `list()`, `describe(id)`
- **Adjustments & LUTs (`doc.adjustments`):** `addLayer(adjId, params?, opts?)` *(16 PSD Adjustment Layers: `brightnessContrast`, `levels`, `curves`, `exposure`, `vibrance`, `hueSaturation`, `colorBalance`, `blackAndWhite`, `photoFilter`, `channelMixer`, `colorLookup`, `invert`, `posterize`, `threshold`, `gradientMap`, `selectiveColor`)*, `apply(adjId, params?, { target? })`, `getLayer`, `updateLayer`, `applyLut({ file|bytes }, { asLayer?, name? })`, `autoTone`, `autoContrast`, `autoColor`, `fade`, `matchColor`, `applyImage`
- **Layer Styles (`doc.styles`):** `setDropShadow`, `setInnerShadow`, `setOuterGlow`, `setInnerGlow`, `setBevelEmboss`, `setSatin`, `setColorOverlay`, `setGradientOverlay`, `setPatternOverlay`, `setStroke`, `add(target, kind, opts)` *(multi-instance stacking)*, `set(target, spec)`, `get`, `setEnabled`, `scaleEffects`, `copy`, `paste`, `clear`, `rasterize`
- **Selections (`doc.selection`):** `getState`, `getMaskAlpha`, `rect`, `ellipse`, `polygon`, `fromMask`, `all`, `none`/`clear`, `invert`, `fromLayerPixels`, `magicWand`, `colorRange`, `removeBackgroundHeuristic`, `modify`, `grow`, `similar`, `move`, `transform`, `fill`, `selection.stroke`, `deletePixels`, `copy`, `pasteInto`, `layerViaCopy`, `layerViaCut`
- **Retouching (`doc.retouch`):** `contentAwareFill`, `patch`, `spotHeal`, `heal`, `cloneStamp`, `redEye`, `contentAwareMove`, `chromaKey({ color?, tolerance?, softness?, spillSuppression?, output? })` *(neutral-clamped green/cyan/blue-screen despill)*, `magicCut({ foregroundStrokes, backgroundStrokes, output? })`, `refineEdge({ radius?, output?, decontaminate?, decontaminateAmount? })`
- **Interactive Tools & Warps (`doc.tools`):** `stroke(tool, { strokes, brush?, source?, target?, stepPx? })` *(16 zoom-invariant tools: `paintbrush`, `pencil`, `eraser`, `backgroundEraser`, `colorReplacement`, `spotHealing`, `healingBrush`, `cloneStamp`, `redEye`, `dodge`, `burn`, `sponge`, `blur`, `sharpen`, `smudge`, `quickSelect`)*, `bucketFill`, `magicEraser`, `gradient`, `eyedropper`, `redEye`, `liquify`, `puppetWarp`, `perspectiveWarp`, `contentAwareScale`
- **Vector Paths, Shapes & Pathfinder (`doc.paths`):** `list`, `get`, `create({ svgPath|subpaths })`, `delete`, `stroke`, `fill`, `toSelection`, `fromSelection`, `toVectorMask(layer, path)`, `addShape` *(`rect|roundedRect|ellipse|polygon|star|line|path`)*, `updateShape`, `boolean(targets, op, { name? })` *(`unite|subtract|intersect|exclude|divide|minusBack` — returns `{ resultLayer, resultLayers }`)*, `vectorizeBitmap(target, opts?)`
- **Layers, Fill Layers, Blending & Masks (`doc.layers`):** `list` *(exposes `opacityPercent` 0..100 & raw `opacity` 0..255)*, `get`, `duplicate(target, name?, { placement?: "top"|"aboveTarget" })` *(defaults `"top"`)*, `transform`, `reorder(target, index|"front"|"back"|"forward"|"backward"|{ above }|{ below })`, `moveToGroup`, `ungroup`, `align`, `distribute`, `mergeDown`, `mergeSelected`, `rasterize`, `setLock`, `setColorTag`, `link`, `unlink`, `addSolidFill`, `addGradientFill`, `addPatternFill`, `updateFillLayer`, `setFillOpacity`, `setBlendIf`, `setAdvancedBlending`, `setMaskProperties`, `getMaskAlpha`, `setMaskAlpha`, `setMaskGradient(target, { type?, from, to, stops?: [{ offset: 0..1, alpha: 0..100 }], mode? })`, `addVectorMask`, `removeVectorMask` *(+ `addLayerMask` `"revealRect"|"hideRect"` & `placement?: "top"|"aboveActive"|{ above }|{ below }` on layer creation methods)*
- **Typography (`doc.text`):** `get`, `update`, `create`, `convertToParagraph`, `convertToPoint`, `convertToShape`, `addOnPath(pathTarget, { text, ... })`
- **Smart Objects & Smart Filters (`doc.smartObjects`):** `convert`, `place`, `replaceContents`, `editContents`, `duplicateViaCopy`, `resetTransform`, `convertToLayers`, `rasterize`, `listSmartFilters`, `addSmartFilter`, `toggleSmartFilter`, `removeSmartFilter`, `setFilterBlendOptions`, `setStackMode`
- **Channels (`doc.channels`):** `list`, `getAlpha`, `setVisible`, `addAlpha`, `saveSelection`, `delete`, `toSelection`
- **Studio, Color, Actions & Templates (`M5`):** `doc.guides` (`add|addMany|fromLayer|list|remove|clear|setLocked`), `doc.artboards` (`create|list|resize|duplicate|exportAll`), `doc.layerComps` (`create|list|apply|update|rename|delete|exportAll`), `doc.slices` (`add|fromGuides|divide|list|clear|exportAll`), `doc.actions` (`loadAtn|list|play`), `doc.animation` (`listFrames|createFrame|setFrameDelay|exportAnimated`), `doc.variables` (`applyDataset|batchGenerate`), `doc.convertBitDepth(8|16|32)`, `doc.convertColorMode("RGB"|"CMYK")`, `doc.assignColorProfile`/`convertToColorProfile`/`getColorProfile`, `doc.getHistogram`, `doc.getLayerCss`, `doc.getMetadata`/`setMetadata`, `doc.listNotes`/`addNote`/`clearNotes`, `doc.autoAlignLayers`, `doc.autoBlendLayers`, `doc.duplicateLayerToDocument`, `doc.exportLayers`, `session.presets.load|list`, `session.createPdfPresentation`, `session.listCodecs`, `osphoto mcp` *(thin 8-tool STDIO MCP server)*
- **Document, Transactions, QA & Escape Hatches:** `doc.inspect`, `doc.listLayers`, `doc.resizeImage`, `doc.resizeCanvas`, `doc.crop`, `doc.rotate`, `doc.flip`, `doc.trim`, `doc.revealAll`, `doc.undo`, `doc.redo`, `doc.historyState`, `doc.transaction(name, fn)`, `doc.renderPreview({ maxEdge?, format?, outPath?, includeInspect? })`, `doc.setForegroundColor`/`setBackgroundColor`, `doc.batchPlay`, `doc.evaluateNative`, `doc.savePsd`, `doc.exportFile`, `doc.exportSizes`

## 6. Top Copy-Paste Recipes

**1. Discover any filter/gallery/adjustment before calling it (`<30 ms`):**
```bash
osphoto catalog search "surface blur" --json
osphoto catalog describe filter.surfaceBlur --json
osphoto op filter.surfaceBlur photo.png --param radius=8 --param threshold=20 -o smooth.png --json
```

**2. Non-destructive editorial grade + Smart Filter + Layer Styles (zero pixel loops!):**
```js
export default async function ({ session }) {
  const doc = await session.open("photo.jpg");
  try {
    await doc.transaction("Editorial Grade", async () => {
      await doc.smartObjects.convert("Background");
      await doc.smartObjects.addSmartFilter("Background", "highPass", { radius: 3 });
      await doc.smartObjects.setFilterBlendOptions("Background", 0, { opacity: 60, blendMode: "softLight" });
      await doc.adjustments.addLayer("curves", { rgb: [[0, 0], [64, 52], [192, 208], [255, 255]] });
      await doc.adjustments.addLayer("vibrance", { vibrance: 30 });
    });
    await doc.renderPreview({ maxEdge: 768, outPath: "qa/grade.webp" });
    await doc.savePsd("out/graded.psd");
    return await doc.exportFile("out/graded.png");
  } finally { await doc.close(); }
}
```

**3. Retouching, Cutout & Vector Emblem (zero pixel loops!):**
```js
export default async function ({ session }) {
  const doc = await session.open("photo.jpg");
  try {
    await doc.retouch.spotHeal({ strokes: [[[260, 210], [290, 215]]], radius: 14 });
    await doc.tools.gradient({ from: [0, 0], to: [0, 600], stops: [{ offset: 0, color: "#0f172a" }, { offset: 1, color: "#1e3a8a" }] });
    await doc.paths.create({ name: "Arc", svgPath: "M 100 300 Q 300 180 500 300" });
    await doc.text.addOnPath("Arc", { text: "STUDIO EDITION", size: 36, color: "#ffffff" });
    return await doc.exportFile("out/edited.png");
  } finally { await doc.close(); }
}
```

**4. Warm batch resize + responsive multi-size export:**
```bash
osphoto session start --name w --json
osphoto export assets/*.psd --sizes 256,512,1024 --out "dist/{name}-{size}.webp" -q 90 --session w --json
osphoto session stop w
```

## 7. Pillow 10.2.0 vs. OSPhoto Delta (Key Rules)

1. `Image.open`, `im.save`, `im.toDocument`, `im.toLayer`, `Image.fromDocument` are **`async`**; in-memory pixel ops are **synchronous**.
2. JS constructors require `new`: `new ImageEnhance.Sharpness(im).enhance(1.3)`, `new ImageFilter.GaussianBlur(r)`, `new ImageFilter.UnsharpMask(r, pct, thr)`, `new ImageMorph.MorphOp({ op_name })`, `new ImageStat.Stat(im)`. Static presets (`ImageFilter.BLUR`) and `ImageDraw.Draw(im)` take no `new`.
3. `Image.radial_gradient("L")` and `Image.linear_gradient("L")` always return `256×256`—call `.resize([w, h], Resampling.BILINEAR)` to match your canvas.
4. Bundled offline fonts (15 faces): `DejaVuSans` (Regular/Bold), `DejaVuSansMono` (4), `LiberationSans` (4), `LiberationSerif` (4), `Righteous-Regular`.
5. Pure-TS fast-path ops (`catalog`, `pil color`, pure-TS codecs) run with `timingMs.bootMs === 0` (zero browser launch; `--version` and top-level `--help` also skip standalone trailer extraction). Full guide: `docs/CLI_AND_SDK_GUIDE.md`.

## 8. Exit Codes, JSON & Strict Mode Contract

- Exit `0`: success (`{ "ok": true, ... }` on `stdout`).
- Exit `1`: runtime, telemetry, or user script error (`{ "ok": false, "error": ... }` on `stdout`).
- Exit `2`: usage error with `hint` (`{ "ok": false, "error": ... }` on `stdout`).
- Engine refusals (missing selection, unrasterized text/Smart Object target, disabled cloud AI) throw `OSPhotoEngineAlertError` (`code: "OSPHOTO_ENGINE_ALERT"`) with an actionable `hint` instead of silently no-oping.
- Every browser-backed run enforces `assertCleanTelemetry()` (zero `pageErrors`, `consoleErrors`, or `remoteRequests`).
