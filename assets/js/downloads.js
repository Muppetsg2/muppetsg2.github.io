/*
   ======================================================================================================================
   {ext} and {size} in download button notes.

   In data/projects.js, you might write, for example:
   { label: "Windows 64-bit", note: "{ext} · {size}", url: "Downloads/Game.exe", kind: "download" }
   The page will then display ".exe · 28.9 MB" – and if you replace the file, you don’t need to make any manual updates.

   {ext}  – derived from the end of the URL; works for any link.
   {size} – retrieved from the server; works for:
            • files hosted on your own site (e.g., "Downloads/…") → via a HEAD request
            • files from a GitHub release:
              https://github.com/<login>/<repo>/releases/latest/download/<file>
              https://github.com/<login>/<repo>/releases/download/<tag>/<file>
                                                                → via the GitHub API
            Other websites do not allow the browser to read their files (due to CORS),
            so in those cases, {size} simply disappears—along with its accompanying " · ".

    A permanent link from the muppetsg2-downloads repository, e.g., https://muppetsg2.github.io/muppetsg2-downloads/get/shooter/windows-x86_64/
    The page reads the corresponding `api/<application>.json` file and retrieves the latest file details:
    - URL,
    - {ext},
    - {size},
    - {version}, and
    - SHA-256.
    The button is then provided with the file's URL directly.
    
    SHA-256 under the button (fillDownloadHashes), in the following order:
        • the `sha256` field in the link – entered manually (e.g., for a file hosted on another site)
 ​​       • `data/hashes.json` – files from the `Downloads` folder; calculated by `tools/hashes.py` during deployment
        • a file from a GitHub release – the hash is calculated automatically by GitHub (the `digest` field in the API)
        applies to files uploaded from June 2025 onwards; for older files, enter the SHA-256 hash manually
   =======================================================================================================================
*/

import { icon } from "./icons.js";

const SEP = " · ";
const cache = new Map();

/** "Downloads/Gra x64.exe" → ".exe"; "" if the address does not end with an extension */
export function fileExt(url) {
    try {
        const name = decodeURIComponent(new URL(url, location.href).pathname.split("/").pop());
        const match = name.match(/\.([a-z0-9]{1,8})$/i);
        return match ? "." + match[1].toLowerCase() : "";
    } catch {
        return "";
    }
}

/** 30337021 → "28.9 MB" (calculated using 1024, as shown in Windows) */
export function formatSize(bytes) {
    const units = ["B", "KB", "MB", "GB"];
    let value = bytes;
    let i = 0;
    while (value >= 1024 && i < units.length - 1) {
        value /= 1024;
        ++i;
    }
    return `${value.toFixed(i === 0 || value >= 100 ? 0 : 1)} ${units[i]}`;
}

/** Inserts values ​​into {keys}; parts that turn out empty disappear, along with the " · " */
export function fillNote(note, values) {
    return note
        .split(SEP)
        .map((part) => part.replace(/\{(\w+)\}/g, (all, key) => (key in values ? values[key] ?? "" : all)).trim())
        .filter(Boolean)
        .join(SEP);
}

/** File size in bytes, or null if it cannot be read */
export function fileSize(url) {
    if (!cache.has(url)) cache.set(url, readSize(url).catch(() => null));
    return cache.get(url);
}

/** File from a GitHub release → its description from the API ({ name, size, digest }); any other address → null. */
async function releaseAsset(url) {
    const u = new URL(url, location.href);
    const gh = u.hostname === "github.com" && u.pathname.match(/^\/([^/]+)\/([^/]+)\/releases\/(?:latest\/download|download\/([^/]+))\/([^/]+)$/);
    if (!gh) return null;
    const [, user, repo, tag, file] = gh;
    const api = `https://api.github.com/repos/${user}/${repo}/releases/${tag ? "tags/" + tag : "latest"}`;
    const release = await cachedJson(api);
    return release?.assets?.find((a) => a.name === decodeURIComponent(file)) || null;
}

/* get/<application>/<platform>/ → { name, url, size, sha256, version } for the latest file, or null.
The JSON for a single application is fetched once, even if it has multiple buttons. */
const STABLE = /^(https?:\/\/[^/]+\/[^/]+\/)get\/([^/]+)\/([^/]+)\/?$/;
const apiFiles = new Map();
export function stableFile(url) {
    const m = new URL(url, location.href).href.match(STABLE);
    if (!m) return Promise.resolve(null);
    const [, base, app, platform] = m;
    const api = `${base}api/${app}.json`;
    if (!apiFiles.has(api)) apiFiles.set(api, fetch(api).then((res) => (res.ok ? res.json() : null)).catch(() => null));
        return apiFiles.get(api).then((data) => {
            const file = data?.files?.[platform];
            return file ? { ...file, version: data.version } : null;
        }
    );
}

async function readSize(url) {
    const u = new URL(url, location.href);

    const stable = await stableFile(url);
    if (stable) return stable.size;

    const asset = await releaseAsset(url);
    if (asset) return asset.size;

    if (u.origin === location.origin) {
        const res = await fetch(u, { method: "HEAD" });
        const length = Number(res.headers.get("Content-Length"));
        return res.ok && length > 0 ? length : null;
    }

    return null;
}

/** We memorize the answer for the duration of the card. */
async function cachedJson(url) {
    const key = "gh:" + url;
    try {
        const saved = sessionStorage.getItem(key);
        if (saved) return JSON.parse(saved);
    } catch {}
    const res = await fetch(url);
    if (!res.ok) return null;
    const data = await res.json();
    try {
        sessionStorage.setItem(key, JSON.stringify({ assets: data.assets.map(({ name, size, digest }) => ({ name, size, digest })) }));
    } catch {}
    return data;
}

/** The text is available immediately: {ext} is known right away (with the exception of the permanent link), while {size} and {version} display "…" until the data arrives. */
export function noteNow(note, url) {
    return fillNote(note, { ext: fileExt(url), size: "…", version: "…" });
}

/** It searches for all `<small data-note>` elements within `root` and populates `{size}` and `{version}` (as well as `{ext}` in the case of a permanent link). */
export function fillDownloadNotes(root) {
    root.querySelectorAll("small[data-note]").forEach(async (el) => {
        const note = el.dataset.note;
        const url = el.dataset.url;
        const stable = await stableFile(url);
        if (!stable && !/\{(size|version)\}/.test(note)) return;
        const bytes = await fileSize(url);
        const text = fillNote(note, {
            ext: fileExt(stable ? stable.name : url),
            size: bytes ? formatSize(bytes) : "",
            version: stable ? "v" + stable.version : "",
        });
        el.textContent = text;
        el.hidden = !text;
    });
}

/** data/hashes.json – loaded once. If the file is missing (e.g., on a Live Server without the script), it defaults to an empty object. */
let deployHashes;
function loadHashes() {
    deployHashes ??= fetch(new URL("../../data/hashes.json", import.meta.url))
        .then((res) => (res.ok ? res.json() : {}))
        .catch(() => ({}));
    return deployHashes;
}

/** Link address → path from the site's root folder, like the keys in `hashes.json` ("Downloads/Gra x64.exe").
    File from another site → `null`. */
function sitePath(url) {
    const root = new URL("../../", import.meta.url);
    const u = new URL(url, location.href);
    return u.href.startsWith(root.href) ? decodeURIComponent(u.pathname.slice(root.pathname.length)) : null;
}

/** SHA-256 of the file (64 characters, 0–9 and a–f) or null. Order: sha256 field from the data → hashes.json → GitHub. */
export async function fileHash(url, sha256) {
    if (sha256) {
        const hash = sha256.trim().toLowerCase();
        if (/^[0-9a-f]{64}$/.test(hash)) return hash;
        console.warn(`sha256 for "${url}" is not 64 hex characters – check what you pasted.`);
        return null;
    }
    const stable = await stableFile(url);
    if (stable) return stable.sha256 || null;

    const path = sitePath(url);
    if (path) {
        const hashes = await loadHashes();
        if (hashes[path]) return hashes[path];
    }
    const asset = await releaseAsset(url).catch(() => null);
    const digest = asset?.digest || "";
    return digest.startsWith("sha256:") ? digest.slice(7) : null;
}

/** Populates the <div class="file-hash"> element below the buttons with a hash and a "Copy" option. If no hash is present, the container remains hidden. */
export function fillDownloadHashes(root) {
    root.querySelectorAll(".file-hash").forEach(async (el) => {
        const hash = await fileHash(el.dataset.url, el.dataset.sha256);
        if (!hash) return;
        el.innerHTML = `
        <span class="file-hash-label">SHA-256:</span>
        <code title="${hash}">${hash.slice(0, 8)}…${hash.slice(-8)}</code>
        <button type="button" class="hash-copy" data-copy="${hash}" aria-label="Copy SHA-256">${icon("copy", 14)}<span>Copy</span></button>`;
        el.hidden = false;
    });
}

/** Text to clipboard. The clipboard function does not work without HTTPS (or in older browsers) – in such cases, a hidden text field is used instead. */
async function copyText(text) {
    try {
        await navigator.clipboard.writeText(text);
    } catch {
        const area = document.createElement("textarea");
        area.value = text;
        area.style.position = "fixed";
        area.style.opacity = "0";
        document.body.append(area);
        area.select();
        document.execCommand("copy");
        area.remove();
    }
}

// "Copy" next to the shortcut → full 64 characters to the clipboard, with "Copied" appearing briefly
document.addEventListener("click", async (e) => {
    const button = e.target.closest(".hash-copy");
    if (!button) return;
    await copyText(button.dataset.copy);
    const label = button.querySelector("span");
    button.classList.add("is-done");
    label.textContent = "Copied";
    setTimeout(() => {
        button.classList.remove("is-done");
        label.textContent = "Copy";
    }, 1600);
});

/** Buttons with a static link point to the address of the latest file—the download begins immediately, without any redirection. 
    If the JSON fails to load, the static link remains, which also leads to the file. */
export function resolveStableLinks(root) {
    root.querySelectorAll("a.btn-download").forEach(async (a) => {
        const file = await stableFile(a.getAttribute("href"));
        if (file) a.href = file.url;
    });
}
