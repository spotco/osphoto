# OSPhoto

**Local, offline-first photo editor, standalone desktop app, headless CLI, and Pillow-compatible automation SDK** — running completely without cloud dependencies, ads, accounts, or external CDNs.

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

Download the single-file standalone executable from **[GitHub Releases](https://github.com/spotco/osphoto/releases/latest)** — powered by a single-engine Electron `45.8.2` runtime with **no Chrome, Node.js, or Python installation required**:

| Platform | Binary | Checksum |
|---|---|---|
| **Linux x86_64** | `osphoto-linux-x64` | `osphoto-linux-x64.sha256` |
| **Windows 11 x64** | `osphoto-windows-x64.exe` | `osphoto-windows-x64.exe.sha256` |

### Quickstart

```bash
# Launch the interactive desktop GUI (or open a PSD/image directly)
osphoto open
osphoto artwork.psd

# Start a warm background session and run Pillow-compatible CLI ops & aspect-preserving responsive exports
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
  const doc = await session.createDocument({ width: 1200, height: 630, name: "Card", background: "#1e1e1e" });
  try {
    await doc.addSolidLayer({ color: "#2563eb", width: 1120, height: 550, x: 40, y: 40, name: "Panel" });
    await doc.setDropShadow("Panel", { opacity: 65, distance: 12, size: 24, angle: 120, color: "#000000" });
    await doc.addTextLayer({ text: "OSPhoto", x: 96, y: 330, font: "DejaVuSans-Bold", size: 84, color: "#ffffff", name: "Title" });
    await doc.savePsd("dist/card.psd");
    return await doc.exportFile("dist/card.png");
  } finally {
    await doc.close();
  }
}
```

### Built for AI Coding Agents & Tooling

Every command supports fast `<30 ms` offline self-discovery with structured JSON output:

```bash
osphoto docs                      # Compact agent guide (see SKILL.md)
osphoto docs --sdk [--json]       # Full OSPhotoSession & OSPhotoDocument SDK quick reference
osphoto --help --json             # Machine-readable top-level CLI schema
osphoto pil <op> --help --json    # Exact flags & aliases for all 39 pil operations
```

See **[docs/CLI_AND_SDK_GUIDE.md](docs/CLI_AND_SDK_GUIDE.md)** for the full CLI/SDK reference, method cheat sheet, Pillow 10.2.0 delta card, and production recipes, and **[SKILL.md](SKILL.md)** for the concise agent skill.

---

## Highlights

- **100% Offline-First:** Zero cloud storage dependencies, zero ads, zero telemetry, zero remote requests.
- **Broad Format Support:** Multi-layer **Photoshop PSD / PSB** (read & write), PNG/APNG, JPEG, WebP, GIF, TIFF, BMP, ICO/ICNS, TGA, DDS, **SVG** (read & write), **PDF** (read & write), **WMF/EMF**, camera RAW, plus zero-boot pure-TS codecs (`QOI`, `PCX`, `DCX`, `XBM`, `XPM`, `SGI`, `SUN`, `MSP`, `GBR`, `XVTHUMB`, `IMT`).
- **4-Tier Offline Font System:** Ships 15 core bundled fonts (`DejaVu Sans`, `DejaVu Sans Mono`, `Liberation Sans`, `Liberation Serif`, `Righteous`) with seamless local/system font loading and zero broken network font requests.
- **Pillow 10.2.0-Compatible Ops + Photoshop-Grade Layer Engine:** 39 `osphoto pil` operations and `session.pil` API bridged directly into editable PSD layers, masks, and layer styles (`im.toDocument()`, `im.toLayer()`, `Image.fromDocument()`).
- **Desktop & Mobile Ready:** Responsive Dark Grey & Light Grey studio workspace, native desktop file handles/clipboard in Electron, and touch-friendly mobile layout.
