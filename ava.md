# AVA — Your Voice. Your Words.

<video src="/AVA-intro.mp4" controls playsinline preload="metadata"></video>

Persian, English and Russian speech-to-text for Windows and macOS. One floating orb, nothing else: tap it, speak, tap again — the text is already typed into whatever application you were writing in.

## Download AVA v1.4.1.5

<div class="download-panel">
  <div class="download-primary-row">
    <a class="download-primary" data-download="primary" href="https://saboorsarem.github.io/downloads/AVA-1.4.1.5-win-x64.msi" target="_blank" rel="noopener noreferrer">Download AVA</a>
    <span class="download-meta" data-download-meta>Detecting your system…</span>
  </div>
  <div class="download-variants">
    <a class="download-variant" data-download="windows" href="https://saboorsarem.github.io/downloads/AVA-1.4.1.5-win-x64.msi" target="_blank" rel="noopener noreferrer">
      <strong>Windows 10 / 11</strong>
      <span>x64 · MSI installer</span>
    </a>
    <a class="download-variant" data-download="mac-arm64" href="https://github.com/saboorsarem/AVA/releases/download/v1.4.1.5/AVA-macos-arm64.pkg" target="_blank" rel="noopener noreferrer">
      <strong>macOS · Apple Silicon</strong>
      <span>AVA-macos-arm64 · PKG installer</span>
    </a>
    <a class="download-variant" data-download="mac-x64" href="https://github.com/saboorsarem/AVA/releases/download/v1.4.1.5/AVA-macos-x64.pkg" target="_blank" rel="noopener noreferrer">
      <strong>macOS · Intel</strong>
      <span>AVA-macos-x64 · PKG installer</span>
    </a>
  </div>
  <p class="download-note">The main button selects the installer for this computer. macOS 11+ and Python 3 are required. ZIP archives are available only on <a data-download="github" href="https://github.com/saboorsarem/AVA/releases/tag/v1.4.1.5" target="_blank" rel="noopener noreferrer">GitHub Releases</a>.</p>
</div>

*Single-line top navigation bar with icons, Dynamic Island status capsule, 4-button AI Toolbar, faster streaming dictation without text deletion/repeats, and fixed wake-word & instant voice command execution.*

## Automatic language detection, four engines

**Auto** is the default card: it identifies the spoken language on every phrase on your PC and sends the audio to the matching offline model.

| Engine | Language | Size | Speed |
| --- | --- | --- | --- |
| Koochik (fast) | Persian | ~0.45 GB | about 5× faster than real time |
| Nemotron (accurate) | Persian | ~2.5 GB | slower than real time on a CPU |
| Parakeet (English) | English | ~670 MB | about 1 s per phrase |
| GigaAM (Russian) | Russian | ~225 MB | about 0.3 s per phrase |

Models are downloaded once, on first use, and cached locally; after that AVA works fully offline.

## Privacy

- **100% offline** — all audio processing and transcription run entirely on your machine
- **Private by design** — voice and text never leave the PC; audio chunks live in RAM and are discarded after typing
- **Direct typing** — Unicode input events, works in any app and any keyboard layout
- **One network call** — the only outbound request is the one-time model download from Hugging Face

---

AVA — Your Voice. Your Words.
Built &amp; engineered by DANISHYARSI.
