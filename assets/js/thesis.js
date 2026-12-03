/*
    ===============================================================================
    Thesis subpage – one file for everyone: thesis.html?id=<id from data/theses.js>
    ===============================================================================
*/

import { theses } from "../../data/theses.js";
import { socials } from "../../data/socials.js";
import { findEntry, typeOf, TYPE_NAMES } from "./catalog.js";
import { renderHeader, renderFooter } from "./layout.js";
import { DEGREES } from "./cards.js";
import { icon } from "./icons.js";
import { esc, href, projectUrl } from "./utils.js";
import { richText, inlineText } from "./richtext.js";

const id = new URLSearchParams(location.search).get("id");
const thesis = theses.find((t) => t.id === id);
const main = document.getElementById("thesis");

// Abstract languages: code, tab name, keywords label
const LANGS = [
    { lang: "en", name: "English", keywords: "Keywords" },
    { lang: "pl", name: "Polski", keywords: "Słowa kluczowe" },
];

renderHeader();
renderFooter();

if (thesis) renderThesis(thesis);
else renderNotFound();

function renderNotFound() {
    document.title = "Thesis not found – Muppetsg2";
    main.innerHTML = `
    <div class="container not-found">
        <p class="eyebrow">// 404</p>
        <h1>Thesis not found</h1>
        <p class="lead">There is no thesis with the id “${esc(id || "")}”.</p>
        <a class="btn btn-primary" href="index.html#theses">${icon("arrowLeft", 18, "arrow is-back")} Back to theses</a>
    </div>`;
}

/** "1:04" → 64 seconds, "1:02:03" → 3723 */
function seconds(time) {
    return time.split(":").reduce((sum, part) => sum * 60 + Number(part), 0);
}

function renderThesis(t) {
    document.title = `${t.title} – Muppetsg2`;
    const degree = DEGREES[t.degree] || { short: "", name: "Thesis" };

    // Video from this page. <source> in order: AV1 (smaller), then H.264 – the browser selects the first one it supports.
    // preload="none" – nothing is downloaded until someone clicks "play".
    const v = t.video;
    const video = v
    ? `<div class="thesis-video">
            <video controls preload="none" playsinline${v.poster ? ` poster="${href(v.poster)}"` : ""}>
                ${v.webm ? `<source src="${href(v.webm)}" type="video/webm; codecs=av01.0.08M.08">` : ""}
                ${v.mp4 ? `<source src="${href(v.mp4)}" type="video/mp4">` : ""}
                Your browser can't play this video.
            </video>
            ${v.chapters?.length
            ? `<div class="chapters">${v.chapters
                .map(([time, label]) => `<button type="button" class="chapter" data-time="${seconds(time)}"><code>${esc(time)}</code> ${esc(label)}</button>`)
                .join("")}</div>`
            : ""
            }
        </div>`
    : "";

    const langs = LANGS.filter(({ lang }) => t.abstract?.[lang]?.length);
    const tabs = langs.length > 1
    ? `<div class="lang-tabs" role="tablist" aria-label="Abstract language">${langs
        .map(({ lang, name }, i) => `<button type="button" role="tab" id="tab-${lang}" aria-selected="${i === 0}" aria-controls="abstract-${lang}">${name}</button>`)
        .join("")}</div>`
    : "";
    const abstract = langs
    .map(
        ({ lang, keywords }, i) => `
        <div class="abstract-text" id="abstract-${lang}" lang="${lang}" role="tabpanel" aria-labelledby="tab-${lang}"${i ? " hidden" : ""}>
            ${richText(t.abstract[lang])}
            ${t.keywords?.[lang]?.length ? `<p class="keywords"><b>${keywords}:</b> ${t.keywords[lang].map(esc).join(" · ")}</p>` : ""}
        </div>`
    )
    .join("");

    const results = t.results?.length
    ? `<section class="detail-text">
            <p class="eyebrow">// key results</p>
            <div class="feature-grid">${t.results
            .map(
                (r) => `<div class="feature">
                <strong class="feature-title">${r.icon ? icon(r.icon, 20) : ""}${esc(r.title)}</strong>
                <span>${inlineText(r.text)}</span>
                </div>`
            )
            .join("")}</div>
        </section>`
    : "";

    const rows = Object.entries(t.info || {}).filter(([, value]) => value);
    const info = rows.length
    ? `<dl class="info-table">${rows.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join("")}</dl>`
    : "";

    const mail = socials.find((s) => s.url.startsWith("mailto:"));
    const ask = mail
    ? `<a class="btn btn-secondary btn-small" href="${href(`${mail.url}?subject=${encodeURIComponent(t.title)}`)}">${icon("mail", 16)} Ask me about it</a>`
    : "";

    const related = (t.related || [])
    .map((r) => {
        if (typeof r !== "string") {
            return `
            <div class="related is-private">
                <span class="related-icon">${icon("shield", 20)}</span>
                <span class="related-text"><strong>${esc(r.title)}</strong><small>${esc(r.note || "not public")}</small></span>
            </div>`;
        }
        const p = findEntry(r);
        if (!p) {
            console.warn(`Thesis "${t.id}": there is no project with the id "${r}".`);
            return "";
        }
        return `
        <a class="related" href="${projectUrl(p)}">
            ${p.icon ? `<img src="${href(p.icon)}" alt="">` : `<span class="related-icon">${icon("link", 20)}</span>`}
            <span class="related-text"><strong>${esc(p.title)}</strong><small>${TYPE_NAMES[typeOf(p)].toLowerCase()} · details</small></span>
            ${icon("arrowRight", 16, "arrow")}
        </a>`;
    })
    .filter(Boolean);

    main.innerHTML = `
    <div class="container detail">
        <a class="back-link" href="index.html#theses">${icon("arrowLeft", 16)} cd ../theses</a>

        <header class="detail-head thesis-head">
            <span class="degree-stamp is-large" aria-hidden="true">${degree.short}</span>
            <div>
                <p class="eyebrow">// ${degree.name.toLowerCase()}${t.year ? ` · ${esc(t.year)}` : ""}</p>
                <h1 class="thesis-title">${esc(t.title)}</h1>
                ${t.titlePl ? `<p class="title-pl" lang="pl">${esc(t.titlePl)}</p>` : ""}
                <div class="tag-list is-static">${(t.tags || []).map((tag) => `<span class="tag">${esc(tag)}</span>`).join("")}</div>
            </div>
        </header>

        <div class="detail-layout">
            <div class="detail-main">
                ${video}
                <section class="detail-text">
                    <div class="abstract-head">
                        <p class="eyebrow">// abstract</p>
                        ${tabs}
                    </div>
                    <div class="abstract">${abstract}</div>
                </section>
                ${results}
            </div>

            <aside class="detail-side">
                <div class="panel">
                    <h2 class="panel-title">Thesis</h2>
                    ${info}
                    <div class="request-box">
                        <p>${icon("shield", 16)} The full text belongs to the university and is not published here.</p>
                        ${ask}
                    </div>
                </div>
                ${related.length ? `<div class="panel"><h2 class="panel-title">${related.length > 1 ? "Projects" : "Project"}</h2>${related.join("")}</div>` : ""}
            </aside>
        </div>
    </div>`;

    const player = main.querySelector("video");
    player?.addEventListener("timeupdate", () => {
        const buttons = [...main.querySelectorAll(".chapter")];
        const current = buttons.filter((b) => Number(b.dataset.time) <= player.currentTime).pop();
        buttons.forEach((b) => b.classList.toggle("is-on", b === current));
    });
}

document.addEventListener("click", (e) => {
    const chapter = e.target.closest(".chapter");
    if (chapter) {
        const player = main.querySelector("video");
        const time = Number(chapter.dataset.time);
        if (player.readyState) player.currentTime = time;
        else player.addEventListener("loadedmetadata", () => (player.currentTime = time), { once: true });
        player.play();
    }

    const tab = e.target.closest('[role="tab"]');
    if (tab) {
        main.querySelectorAll('[role="tab"]').forEach((b) => {
            const on = b === tab;
            b.setAttribute("aria-selected", on);
            document.getElementById(b.getAttribute("aria-controls")).hidden = !on;
        });
    }
});
