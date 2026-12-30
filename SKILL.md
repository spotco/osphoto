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
    await doc.addSolidLayer({ color: "#2563eb", width: 960, height: 448, x: 32, y: 32, name: "Card" });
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

## 5. Top 6 Copy-Paste Recipes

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

**4. Multi-size responsive export:**
```bash
osphoto export assets/*.psd --sizes 128,256,512 --out "dist/{name}-{size}.webp" -q 90 --json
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

## 6. Pillow 10.2.0 vs. OSPhoto Delta (10-Line Cheat List)

1. `Image.open`, `im.save`, `im.toDocument`, `im.toLayer`, `Image.fromDocument` are **`async`**; in-memory pixel ops are **synchronous**.
2. No Python kwargs: use positional args for most pixel ops (`im.resize([w, h], Resampling.LANCZOS)`, `ImageOps.autocontrast(im, 2)`) and JS options objects where supported (`im.convert("P", { dither, palette, colors })`, `new ImageMorph.MorphOp({ op_name })`).
3. OSPhoto supersets: multi-layer PSD R/W, SVG R/W, PDF R/W, cross-platform WMF/EMF R/W, lossless QOI write.
4. No `Image.show()`/`ImageShow` (use `session.show()`), `ImageGrab`, `ImageQt`/`Tk`/`Win`, variable font axes, `libraqm` `features`/`language`, or `embedded_color` emoji bitmaps.
5. `EPS` and `JPEG2000` are read-only; lossy `JPEG`/`WEBP` have minor encoder deltas vs C `libjpeg`/`libwebp`.
6. Bundled offline fonts (15 faces): `DejaVuSans` (Regular/Bold), `DejaVuSansMono` (4 faces), `LiberationSans` (4), `LiberationSerif` (4), `Righteous-Regular`.
7. Unified color flag aliases across color-taking `pil` ops: `--fillcolor`, `--color`, `--fill`, `--bg`.
8. `pil filter` accepts `--name` (alias `--filter`) and `--kernel-size` (alias `-s`/`--size`).
9. Pure-TS fast-path ops (`color`, `gradient`, `noise`, `tobitmap`, `QOI`/`PCX`/`DCX`/`XBM`/`XPM`/`SGI`/`SUN`/`MSP`/`GBR`/`XVTHUMB`/`IMT`) run with `timingMs.bootMs === 0`.
10. Full guide: `docs/CLI_AND_SDK_GUIDE.md`.

## 7. Exit Codes, JSON & Strict Mode Contract

- Exit `0`: success (`{ "ok": true, ... }` on `stdout`).
- Exit `1`: runtime, telemetry, or user script error (`{ "ok": false, "error": ... }` on `stdout`).
- Exit `2`: usage error with `hint` (`{ "ok": false, "error": ... }` on `stdout`).
- Default CLI auto-coercions (e.g. `ops` RGBA→RGB, `chops`/`blend`/`composite` size matching, `math` → `L`) record `warnings: string[]` in JSON; pass `--strict` to fail closed like strict Python Pillow.
- Every browser-backed run enforces `assertCleanTelemetry()` (zero `pageErrors`, `consoleErrors`, or `remoteRequests`).
