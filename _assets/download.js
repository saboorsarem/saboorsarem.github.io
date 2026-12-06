const RELEASE = "https://github.com/saboorsarem/AVA/releases/tag/v1.4.1.5";
const DOWNLOAD = "https://github.com/saboorsarem/AVA/releases/download/v1.4.1.5";

const FALLBACK = {
  version: "1.4.1.5",
  windows: { msi: `${DOWNLOAD}/AVA-1.4.1.5-win-x64.msi` },
  macos: {
    arm64: { pkg: `${DOWNLOAD}/AVA-macos-arm64.pkg` },
    x64: { pkg: `${DOWNLOAD}/AVA-macos-x64.pkg` },
  },
  github: RELEASE,
};

function isMac() {
  return /Mac|iPhone|iPad|iPod/.test(navigator.platform || "") ||
    /Macintosh|Mac OS X/.test(navigator.userAgent || "");
}

function isWindows() {
  return /Win/.test(navigator.platform || "") ||
    /Windows/.test(navigator.userAgent || "");
}

async function macArchitecture() {
  try {
    if (navigator.userAgentData?.getHighEntropyValues) {
      const { architecture } = await navigator.userAgentData.getHighEntropyValues(["architecture"]);
      if (architecture === "x86") return "x64";
      if (architecture === "arm") return "arm64";
    }
  } catch {
    // Safari and hardened browsers do not expose CPU architecture.
  }
  // Apple has shipped Apple Silicon since 2020. Safari reports "MacIntel" on
  // both architectures, so arm64 is the safer default with an explicit Intel link.
  return "arm64";
}

async function manifest() {
  try {
    const res = await fetch("/downloads/latest.json", { cache: "no-store" });
    if (!res.ok) throw new Error(String(res.status));
    const data = await res.json();
    return {
      ...FALLBACK,
      ...data,
      windows: { ...FALLBACK.windows, ...(data.windows || {}) },
      macos: {
        arm64: { ...FALLBACK.macos.arm64, ...(data.macos?.arm64 || {}) },
        x64: { ...FALLBACK.macos.x64, ...(data.macos?.x64 || {}) },
      },
      github: data.github || FALLBACK.github,
    };
  } catch {
    return FALLBACK;
  }
}

export async function wireDownloads() {
  const data = await manifest();
  const links = document.querySelectorAll("[data-download]");
  if (!links.length) return;

  const winUrl = data.windows?.msi || FALLBACK.windows.msi;
  const armUrl = data.macos?.arm64?.pkg || FALLBACK.macos.arm64.pkg;
  const intelUrl = data.macos?.x64?.pkg || FALLBACK.macos.x64.pkg;

  for (const link of links) {
    const kind = link.getAttribute("data-download");
    if (kind === "windows") link.setAttribute("href", winUrl);
    else if (kind === "mac-arm64") link.setAttribute("href", armUrl);
    else if (kind === "mac-x64") link.setAttribute("href", intelUrl);
    else if (kind === "github") link.setAttribute("href", data.github || RELEASE);
  }

  const primary = document.querySelector('[data-download="primary"]');
  const meta = document.querySelector("[data-download-meta]");
  if (!primary) return;

  if (isMac()) {
    const arch = await macArchitecture();
    const url = arch === "x64" ? intelUrl : armUrl;
    primary.setAttribute("href", url);
    primary.textContent = "Download for macOS";
    if (meta) {
      meta.textContent = arch === "x64"
        ? "Intel installer · AVA-macos-x64.pkg"
        : "Apple Silicon installer · AVA-macos-arm64.pkg";
    }
  } else if (isWindows()) {
    primary.setAttribute("href", winUrl);
    primary.textContent = "Download for Windows";
    if (meta) meta.textContent = `Windows 10/11 x64 · AVA-${data.version}-win-x64.msi`;
  } else {
    primary.setAttribute("href", data.github || RELEASE);
    primary.textContent = "View all downloads";
    if (meta) meta.textContent = "Choose Windows or macOS on the release page.";
  }
}
