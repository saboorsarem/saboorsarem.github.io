# AVA — Your Voice. Your Words.

<video src="/AVA-intro.mp4" controls playsinline preload="metadata"></video>

Persian, English and Russian speech-to-text for Windows. One floating orb, nothing else: tap it, speak, tap again — the text is already typed into whatever application you were writing in.

## AVA v1.4.1.5 released

- **Installer** — <a href="https://github.com/saboorsarem/saboorsarem.github.io/releases/latest/download/AVA-Setup.exe" target="_blank" rel="noopener noreferrer">`AVA-Setup.exe`</a> (Windows 10 / 11 x64)
- **Size** — ~350 MB
- **Release notes** — <a href="https://github.com/saboorsarem/saboorsarem.github.io/releases/latest" target="_blank" rel="noopener noreferrer">latest release</a>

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
