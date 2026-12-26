# OSPhoto

**OSPhoto** is a self-contained, offline-first raster and vector photo editor that runs entirely in your browser — zero uploads, zero ads, zero accounts, and zero cloud dependencies.

- **Live Demo (GitHub Pages):** https://spotco.github.io/osphoto/
- **Offline Local Run:** Clone or download this repository and run:
  - **macOS / Linux:** `./run.sh` (or `python3 serve.py`)
  - **Windows:** `run.bat` (or `python serve.py`)

## Highlights

- **100% Local & Offline-First:** All image processing, layers, masks, filters, adjustments, RAW decoding, and exports happen locally on your CPU/GPU.
- **Broad Format Support:** PSD, PSB, PNG, JPG, WEBP, GIF, BMP, SVG, PDF, AI, AVIF, HEIC, JXL, TIFF, TGA, DDS, EPS, RAW (DNG, CR2, CR3, NEF, ARW, RW2, RAF, ORF), and more.
- **Offline-First 4-Tier Font System:** Ships with 15 bundled offline fonts (DejaVu Sans, DejaVu Sans Mono, Liberation Sans, Liberation Serif, Righteous — SIL OFL / open-source licenses), plus lazy local system fonts, offline `.ttf`/`.otf`/`.woff` import (persisted in IndexedDB), and optional opt-in Google Fonts (OFF by default).
- **Desktop & Mobile Ready:** Full workspace support across desktop and mobile viewports with 7 studio themes (Dark Grey, Light Grey, and more).
