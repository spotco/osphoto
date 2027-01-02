# OSPhoto

**Local, offline-first photo editor, standalone desktop app, headless CLI, MCP server, and Photoshop-grade + Pillow-compatible automation SDK** — running completely without cloud dependencies, ads, accounts, or external CDNs.

**[Launch Web Editor](https://spotco.github.io/osphoto/)** · **[Download Desktop & CLI Binaries](https://github.com/spotco/osphoto/releases/latest)** · **[CLI & SDK Guide](docs/CLI_AND_SDK_GUIDE.md)** · **[AI Agent Skill (`SKILL.md`)](SKILL.md)**

---

## Use OSPhoto in Your Browser (Web & Local Static Server)

- **Online (GitHub Pages):** Open **[https://spotco.github.io/osphoto/](https://spotco.github.io/osphoto/)** — all editing runs 100% locally inside your browser.
- **Run locally from this repository:**

```bash
# Linux / macOS
./run.sh

# Windows
run.bat

# Or directly with Python 3 (zero third-party packages)
python3 serve.py --port 8766
```

Then open `http://127.0.0.1:8766/`. *(Avoid opening `index.html` directly over `file://`; WASM, web workers, and font loaders require HTTP/HTTPS.)*

---

## Standalone Desktop App, Headless CLI & Automation SDK

Download the single-file standalone executable from **[GitHub Releases](https://github.com/spotco/osphoto/releases/latest)** — packaged with a tiny ~0.5 MiB native Rust (`zstd-6`) bootstrapper, embedded OSPhoto desktop icons, and a single-engine Electron `45.8.2` runtime with **no Chrome, Node.js, or Python installation required**:

| Platform | Binary | Checksum |
|---|---|---|
| **Linux x86_64** | `osphoto-linux-x64` | `osphoto-linux-x64.sha256` |
| **Windows 11 x64** | `osphoto-windows-x64.exe` | `osphoto-windows-x64.exe.sha256` |

### Quickstart

```bash
# Launch the interactive desktop GUI (or open a PSD/image directly)
osphoto
osphoto artwork.psd

# Discover any of the 257 live GUI operations & run one directly from the CLI
osphoto catalog search "surface blur" --json
osphoto op filter.surfaceBlur photo.png --param radius=8 --param threshold=20 -o smooth.png --json

# Start a warm background session for fast batch CLI ops & aspect-preserving responsive exports
osphoto session start --name work
osphoto pil fit hero.png -s 1200x630 -r lanczos -o dist/hero.webp -q 88 --session work --json
# Bare --sizes N preserves aspect ratio (longest edge = N via default --fit aspect; also supports 512xauto, --fit contain|stretch)
osphoto export dist/hero.webp --sizes 256,512,1024 --out "dist/hero-{size}.png" --session work --json

# Reveal the live editor window at any time without losing tabs or undo history
osphoto session show work
osphoto session stop work
```

### Scripted Multi-Layer PSD Composition (`osphoto run`)

```js
// card.mjs — run with: osphoto run card.mjs --json
export default async function ({ session }) {
  const doc = await session.createDocument({ width: 1200, height: 630, name: "Card", background: "#0f172a" });
  try {
    await doc.transaction("Build Card", async () => {
      await doc.addShapeLayer({ shape: "roundedRect", x: 40, y: 40, width: 1120, height: 550, radius: 24, fill: "#1e3a8a", name: "Panel" });
      await doc.styles.setDropShadow("Panel", { opacity: 65, distance: 12, size: 24, angle: 120, color: "#000000" });
      await doc.addTextLayer({ text: "OSPhoto", x: 96, y: 330, font: "DejaVuSans-Bold", size: 84, color: "#ffffff", name: "Title" });
      await doc.adjustments.addLayer("vibrance", { vibrance: 20 });
    });
    await doc.savePsd("dist/card.psd");
    return await doc.exportFile("dist/card.png");
  } finally {
    await doc.close();
  }
}
```

### Built for AI Coding Agents & Tooling

Top-level `--version` and `--help` skip payload extraction (`<15 ms`), and all discovery surfaces run offline with `bootMs === 0` and structured JSON output:

```bash
osphoto catalog list [--kind <k>] --json  # Compact index of 257 live GUI ops & 63 codecs (bootMs === 0)
osphoto catalog search <query> --json     # Search filters, gallery, adjustments, styles, retouch, tools, paths, studio, codecs
osphoto catalog describe <opId> --json    # Exact typed parameter schema, units, ranges & SDK/CLI examples
osphoto mcp                               # Start the offline stdio MCP server (8 discovery & editing tools)
osphoto docs [--sdk] [--json]             # Compact agent guide (SKILL.md) & full SDK quick reference
osphoto --help --json                     # Machine-readable top-level CLI schema
osphoto pil <op> --help --json            # Exact flags & aliases for all 39 pil operations
```

See **[docs/CLI_AND_SDK_GUIDE.md](docs/CLI_AND_SDK_GUIDE.md)** for the full CLI/SDK reference, method cheat sheet, Pillow 10.2.0 delta card, and production recipes, and **[SKILL.md](SKILL.md)** for the concise agent skill.

---

## Highlights

- **100% Offline-First:** Zero cloud storage dependencies, zero ads, zero telemetry, zero remote requests.
- **Full GUI Automation API (257 Ops across 18 Typed Namespaces):** Non-destructive PSD layers, clipping masks, 72 native filters (`doc.filters`), 47 Filter Gallery effects (`doc.gallery`), 17 adjustments & 16 Adjustment Layers (`doc.adjustments`), 10 Layer Styles (`doc.styles`), Smart Objects & Smart Filters (`doc.smartObjects`), Spot Heal / Clone / Patch / Magic Cut / Refine Edge / Content-Aware Fill & Scale (`doc.retouch`), interactive brushes & Liquify/Puppet Warp (`doc.tools`), Bezier paths & Pathfinder (`doc.paths`), editable typography & `text.addOnPath` (`doc.text`), selections, masks, channels, and atomic `doc.transaction(...)`.
- **Broad Format Support (63 Codecs):** Multi-layer **Photoshop PSD / PSB** (read & write), PNG/APNG, JPEG, WebP, GIF, TIFF, BMP, ICO/ICNS, TGA, DDS, **SVG** (read & write), **PDF** (read & write), **WMF/EMF**, camera RAW, plus zero-boot pure-TS codecs (`QOI`, `PCX`, `DCX`, `XBM`, `XPM`, `SGI`, `SUN`, `MSP`, `GBR`, `XVTHUMB`, `IMT`).
- **4-Tier Offline Font System:** Ships 15 core bundled fonts (`DejaVu Sans`, `DejaVu Sans Mono`, `Liberation Sans`, `Liberation Serif`, `Righteous`) with seamless local/system font loading and zero broken network font requests.
- **Pillow 10.2.0-Compatible Ops + Photoshop-Grade Layer Engine:** 39 `osphoto pil` operations and `session.pil` API bridged directly into editable PSD layers, masks, and layer styles (`im.toDocument()`, `im.toLayer()`, `Image.fromDocument()`).
- **Desktop & Mobile Ready:** Responsive Dark Grey & Light Grey studio workspace, native desktop file handles/clipboard/icons in Electron, and touch-friendly mobile layout.
