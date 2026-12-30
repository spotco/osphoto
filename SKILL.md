# OSPhoto CLI & SDK — Agent Skill Guide (`v0.18.1`)

Use `osphoto` (`osphoto.exe` on Windows) for offline image processing, Pillow 10.2.0 pixel ops, multi-layer PSD composition (layers, masks, drop shadows, text), and live desktop GUI handoff—all from one standalone binary with zero Chrome/Node/Python setup.

## 1. Execution Mode Decision Matrix

| Task | Choose | Command |
|---|---|---|
| Single op / pure-TS format (`color`, `QOI`/`PCX`/`XBM`/`SGI`/`MSP`) | One-shot `pil` | `osphoto pil <op> ... --json` |
| Multiple CLI calls in a task or loop | Warm persistent session | `osphoto session start --name work` + `--session work` |
| Multi-layer PSD, masks, layer styles, PIL↔PSD bridge | `osphoto run` script | `osphoto run task.mjs [--session work] --json` |
| Automated edits → visual QA / human handoff | Hidden session → reveal | `session start --hidden` → edits → `osphoto session show work` |

## 2. Introspection & Discovery (`<30 ms`, zero extraction)

Never guess flags—query the binary directly:
```bash
osphoto --help --json                 # Top-level commands & flags
osphoto <cmd> --help --json           # run | inspect | export | session | session <subcmd> | open | pil
osphoto pil <op> --help --json        # Exact flags/aliases for any of the 39 pil ops
osphoto docs                          # Printable agent reference (aliases: help --agent, skill)
osphoto docs --sdk [--json]           # OSPhotoSession & OSPhotoDocument SDK quick reference (alias: help sdk)
```

## 3. Warm-Session Lifecycle Rules

1. **Always start a named session** before running 2+ browser-backed commands (`PNG`/`JPG`/`WEBP`/`PSD`/`PDF`/`SVG`): `osphoto session start --name work` (defaults to `--hidden`; pass `--visible` for GUI).
2. **Pass `--session work`** on every `pil`, `inspect`, `export`, and `run` call—these require the session to already exist and will not close it.
3. **`osphoto open` / `osphoto gui`** defaults to visible and auto-starts `--session <name>` if absent; `osphoto file.psd` launches the GUI directly with that file.
4. **Always clean up** when done (unless handing off to the user): `osphoto session stop work` (or `--all`). Use `--session-dir <dir>` to isolate parallel jobs.

## 4. Zero-Import `osphoto run` Script Template

**CRITICAL:** Never `import` `tools/sdk/index.ts` or repo paths in scripts—use `ctx.session`, `ctx.sdk`, and `ctx.session.pil` (Node built-ins like `node:fs` and `node:path` are fine). Return any JSON-serializable object; it lands in `payload.result`.

```js
// task.mjs — osphoto run task.mjs --session work --json -- out.png
export default async function ({ session, sdk, cwd, args, root }) {
  const doc = await session.createDocument({ width: 1024, height: 512, name: "Banner", background: "#1e1e1e" });
  try {
    await doc.addSolidLayer({ color: "#2563eb", width: 960, height: 448, x: 32, y: 32, opacity: 82, name: "Card" });
    await doc.setDropShadow("Card", { opacity: 65, distance: 10, size: 20, angle: 120, color: "#000000" });
    await doc.addTextLayer({ text: "Hello OSPhoto", x: 80, y: 270, font: "DejaVuSans-Bold", size: 64, color: "#ffffff", name: "Title" });
    await doc.savePsd("out/banner.psd");
    const png = await doc.exportFile(args[0] || "out/banner.png");
    return { png: png.path, bytes: png.bytes };
  } finally {
    await doc.close();
  }
}
```

## 5. Compact `OSPhotoDocument` & `OSPhotoSession` Quick Reference

> **Opacity rule:** `opacity` is **`0..100` percent** (or `{ raw255: 0..255 }`); out-of-range numeric values throw a clear error mentioning `{ raw255 }` (note: `inspect()` reports `opacity` in `0..255` plus `opacityPercent` in `0..100`). Run `osphoto docs --sdk --json` for structured signatures.
> **Native eval parameter order:** `session.evaluateNative((runtime, arg) => ..., arg?)` and `doc.evaluateNative((ctx, arg) => ..., arg?)` ALWAYS pass `runtime`/`ctx` **1st** and `arg` **2nd** (unlike Playwright `page.evaluate(arg => ..., arg)`); use `(_, arg) => ...` if you only need `arg` (omitting `arg` passes `undefined` in slot 2).

- **Inspect / Query:** `doc.inspect()`, `doc.listLayers()` *(not `getLayers()`; includes `isClippingMask`, `isVectorShape`, `hasVectorStroke`)*, `doc.getCompositeRgba()`, `doc.getLayerRgba(target?)`, `doc.getLayerBounds(target?)`, `doc.measureText({ text, font?, size?, align?, anchor?, x?, y? })`, `doc.historyState()`, `doc.isDirty()`, `doc.evaluateNative((ctx, arg) => ..., arg?)`
- **Create Layers:** `doc.addRasterLayer({ file|bytes|rgba, name?, x?, y?, width?, height?, opacity?, blendMode?, visible?, clipToLayerBelow? })` *(rejects SVG — use `addSvgLayer`)*, `doc.paintLayer({ name?, width?, height?, x?, y?, opacity?, blendMode?, visible?, clipToLayerBelow? }, (ctx, arg) => ..., arg?)`, `doc.addSvgLayer({ svg|file|bytes, mode?: "raster"|"vector", x?, y?, width?, height?, name?, opacity?, blendMode?, visible?, clipToLayerBelow? })`, `doc.addSolidLayer({ color, name?, width?, height?, x?, y?, opacity?, blendMode?, visible?, clipToLayerBelow? })`, `doc.addShapeLayer({ shape?, x?, y?, width, height, radius?, fill?, stroke?, name?, opacity?, blendMode?, visible?, clipToLayerBelow? })`, `doc.addTextLayer({ text, x?, y?, font?, size?, align?, anchor?, color?, name?, opacity?, blendMode?, visible?, clipToLayerBelow? })`
- **Modify Layers:** `doc.setLayerPosition(target, x, y)`, `doc.moveLayer(target, dx, dy)`, `doc.setLayerOpacity(target, pct | { raw255 })`, `doc.setLayerBlendMode(target, mode)`, `doc.setLayerVisible(target, bool)`, `doc.renameLayer(target, name)`, `doc.duplicateLayer(target?, name?)`, `doc.removeLayer(target?)`, `doc.selectLayers(targets)`, `doc.groupLayers(targets, name?)`, `doc.flatten()`, `doc.mergeVisible()`
- **Masks & Styles:** `doc.addLayerMask(target?, { mode?, alpha?, rect? })`, `doc.removeLayerMask(target?, { apply? })`, `doc.setLayerClippingMask(target, bool)`, `doc.setDropShadow`, `doc.setInnerShadow`, `doc.setOuterGlow`, `doc.setColorOverlay`, `doc.setStroke`, `doc.setGlobalLight`, `doc.clearLayerStyles`
- **Geometry / Filters / History:** `doc.resizeImage`, `doc.resizeCanvas`, `doc.crop`, `doc.rotate`, `doc.flip`, `doc.applyGaussianBlur`, `doc.applyInvert`, `doc.applyBrightnessContrast`, `doc.applyHueSaturation`, `doc.applyDesaturate`, `doc.undo(n?)`, `doc.redo(n?)`
- **Export & PIL Bridge:** `doc.savePsd(path)`, `doc.exportFile(path, { format?, width?, height?, fit?, quality? })`, `doc.exportSizes(template, sizes, { format?, fit?, quality? })`, `im.toDocument(opts?)`, `im.toLayer(doc, { name?, x?, y?, opacity?, blendMode?, visible?, clipToLayerBelow? })`, `Image.fromDocument(doc)`
- **Session / GUI:** `session.createDocument`, `session.open`, `session.openLocalFile`, `session.show`, `session.hide`, `session.captureScreenshot`, `session.listOpenDocuments`, `session.getActiveDocument`, `session.evaluateNative((runtime, arg) => ..., arg?)`

## 6. Top 6 Copy-Paste Recipes

**1. Warm batch resize + convert:**
```bash
osphoto session start --name w --json
for f in in/*.png; do osphoto pil fit "$f" -s 800x600 -r lanczos -o "out/$(basename "$f" .png).webp" -q 85 --session w --json; done
osphoto session stop w
```

**2. Multi-layer PSD with mask + style (`osphoto run`):**
```js
export default async function ({ session }) {
  const doc = await session.createDocument({ width: 800, height: 600, name: "Hero", background: "#111827" });
  try {
    await doc.addRasterLayer({ file: "photo.png", name: "Photo" });
    await doc.addLayerMask("Photo", { mode: "hide", rect: { x: 40, y: 40, width: 720, height: 520 } });
    await doc.setStroke("Photo", { size: 4, position: "inside", color: "#ffffff" });
    await doc.savePsd("hero.psd");
    return await doc.exportFile("hero.png");
  } finally { await doc.close(); }
}
```

**3. PIL pixel processing → editable PSD layer (`ctx.session.pil`):**
```js
export default async function ({ session }) {
  const { Image, ImageOps, ImageFilter } = session.pil;
  const im = ImageOps.autocontrast((await Image.open("in.png")).convert("RGB")).filter(new ImageFilter.UnsharpMask(2, 130, 3));
  const doc = await im.toDocument({ name: "Processed", layerName: "Base" });
  try {
    await im.toLayer(doc, { name: "Overlay", opacity: 35, blendMode: "screen" });
    return await doc.savePsd("processed.psd");
  } finally { await doc.close(); }
}
```

**4. Multi-size responsive export (aspect-preserving by default):**
```bash
# Default --fit aspect: bare N sets longest edge (1024x576 -> 256x144, 512x288, 1024x576; square stays NxN)
osphoto export assets/*.psd --sizes 256,512,1024 --out "dist/{name}-{size}.webp" -q 90 --json
# Also supports 512xauto / autox300, --fit contain (fit inside WxH), or --fit stretch (force N -> NxN)
```

**5. Anchored typography (15 bundled offline fonts + custom TTF/OTF paths):**
```bash
osphoto pil draw bg.png --shape text --coords 400,200 --text "Ship It" \
  --font DejaVuSans-Bold --font-size 48 --anchor mm --align center \
  --fill "#ffffff" --stroke-width 2 --stroke-fill "#000000" -o out.png --json
```

**6. Headless edit → screenshot QA → reveal GUI:**
```bash
osphoto session start --name qa --hidden
osphoto run edit-and-screenshot.mjs --session qa --json   # calls await session.captureScreenshot("qa.png")
osphoto session show qa
```

## 7. Pillow 10.2.0 vs. OSPhoto Delta (10-Line Cheat List)

1. `Image.open`, `im.save`, `im.toDocument`, `im.toLayer`, `Image.fromDocument` are **`async`**; in-memory pixel ops are **synchronous**.
2. JS constructors require `new`: `new ImageEnhance.Sharpness(im).enhance(1.3)` (`Brightness`/`Contrast`/`Color`/`Sharpness`), `new ImageFilter.GaussianBlur(r)`, `new ImageFilter.UnsharpMask(r, pct, thr)`, `new ImageMorph.MorphOp({ op_name })`, `new ImageStat.Stat(im)`. Static filter presets (`ImageFilter.BLUR`/`SHARPEN`/`DETAIL`) and `ImageDraw.Draw(im)` take no `new`.
3. No Python kwargs: use positional args for most pixel ops (`im.resize([w, h], Resampling.LANCZOS)`, `ImageOps.autocontrast(im, 2)`) and JS options objects where supported (`im.convert("P", { dither, palette, colors })`, `new ImageMorph.MorphOp({ op_name })`).
4. `Image.radial_gradient("L")` and `Image.linear_gradient("L")` always return a **`256×256`** image (Pillow 10.2.0 behavior)—call `.resize([w, h], Resampling.BILINEAR)` to match your canvas.
5. OSPhoto supersets: multi-layer PSD R/W, SVG R/W, PDF R/W, cross-platform WMF/EMF R/W, lossless QOI write.
6. No `Image.show()`/`ImageShow` (use `session.show()`), `ImageGrab`, `ImageQt`/`Tk`/`Win`, variable font axes, `libraqm` `features`/`language`, or `embedded_color` emoji bitmaps.
7. `EPS` and `JPEG2000` are read-only; lossy `JPEG`/`WEBP` have minor encoder deltas vs C `libjpeg`/`libwebp`.
8. Bundled offline fonts (15 faces): `DejaVuSans` (Regular/Bold), `DejaVuSansMono` (4 faces), `LiberationSans` (4), `LiberationSerif` (4), `Righteous-Regular`.
9. Unified color flag aliases across color-taking `pil` ops: `--fillcolor`, `--color`, `--fill`, `--bg`; `pil filter` accepts `--name`/`--filter` and `--kernel-size`/`-s`/`--size`.
10. Derived `session.pil` images (`split`, `convert`, `filter`, `ImageOps`, `ImageChops`, `ImageMath`, `ImageMorph`, `ImageCms`, `merge`, `blend`) preserve warm-session binding automatically; pure-TS fast-path ops run with `timingMs.bootMs === 0`. Full guide: `docs/CLI_AND_SDK_GUIDE.md`.

## 8. Exit Codes, JSON & Strict Mode Contract

- Exit `0`: success (`{ "ok": true, ... }` on `stdout`).
- Exit `1`: runtime, telemetry, or user script error (`{ "ok": false, "error": ... }` on `stdout`).
- Exit `2`: usage error with `hint` (`{ "ok": false, "error": ... }` on `stdout`).
- Default CLI auto-coercions (e.g. `ops` RGBA→RGB, `chops`/`blend`/`composite` size matching, `math` → `L`) record `warnings: string[]` in JSON; pass `--strict` to fail closed like strict Python Pillow.
- Every browser-backed run enforces `assertCleanTelemetry()` (zero `pageErrors`, `consoleErrors`, or `remoteRequests`).
