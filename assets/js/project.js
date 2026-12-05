/*
    =============================================================
    Project subpage – one file for everyone: project.html?id=<id>
    =============================================================
*/

import { findEntry, typeOf, TYPE_NAMES } from "./catalog.js";
import { privacyPolicies } from "../../data/privacy.js";
import { theses } from "../../data/theses.js";
import { renderHeader, renderFooter } from "./layout.js";
import { tagList, primaryLink, DEGREES } from "./cards.js";
import { codeWindow, addCopyButtons } from "./code.js";
import { icon, LINK_ICONS } from "./icons.js";
import { esc, href, targetAttrs, parseVideo, thesisUrl } from "./utils.js";
import { richText, inlineText } from "./richtext.js";
import { showUpdated } from "./updated.js";
import { noteNow, fillDownloadNotes, fillDownloadHashes, resolveStableLinks } from "./downloads.js";
import { findTeam, teamUrl, teamLogo, personName, avatar, kindChips } from "./teams.js";

const id = new URLSearchParams(location.search).get("id");
const project = findEntry(id); // a game, an app or a library
const main = document.getElementById("project");

renderHeader();
renderFooter();

if (project) renderProject(project);
else renderNotFound();

function renderNotFound() {
    document.title = "Project not found – Muppetsg2";
    main.innerHTML = `
    <div class="container not-found">
        <p class="eyebrow">// 404</p>
        <h1>Project not found</h1>
        <p class="lead">There is no project with the id “${esc(id || "")}”.</p>
        <a class="btn btn-primary" href="index.html#projects">${icon("arrowLeft", 18, "arrow is-back")} Back to projects</a>
    </div>`;
}

function renderProject(p) {
    document.title = `${p.title} – Muppetsg2`;
    const type = typeOf(p);

    // Trailer as a "facade": an image plus a button. The player loads only after being clicked.
    const video = parseVideo(p.trailer);
    const poster = p.cover || video?.thumb || null;
    const posterImg = poster
    ? `<img src="${href(poster)}" alt="${esc(p.title)} screenshot">`
    : `<div class="media-placeholder is-large"><span>${esc(p.title)}</span></div>`;
    const media = video
    ? `<div class="video" data-embed="${esc(video.embed)}" data-title="${esc(p.title)} trailer">
            ${posterImg}
            <button type="button" class="video-play" aria-label="Play ${esc(p.title)} trailer">${icon("play", 36)}</button>
            <span class="badge badge-dark">${video.provider} · trailer</span>
        </div>`
    : poster || type !== "library"
        ? `<div class="video is-static">${posterImg}</div>`
        : ""; // a library without a cover – the code example is enough

    const description = richText(p.description || [p.summary]);

    // Libraries: usage example and installation. The field can be one block or an array of blocks.
    const codeSection = (title, blocks) =>
        blocks.length
            ? `<section class="detail-text">
                <p class="eyebrow">// ${title}</p>
                ${blocks.map((b) => (b.text ? `<p>${inlineText(b.text)}</p>` : "") + codeWindow(b)).join("")}
            </section>`
            : "";
    const code = codeSection("example", [].concat(p.example || [])) + codeSection("installation", [].concat(p.install || []));

    const policy = privacyPolicies.find((x) => x.project === p.id);
    const policyLink = policy
    ? `<a class="policy-link" href="privacy.html?id=${encodeURIComponent(policy.id)}">
            ${icon("shield", 18)}
            <span><strong>Privacy policy</strong><small>how this game handles your data</small></span>
            ${icon("arrowRight", 16, "arrow")}
        </a>`
    : "";

    const mainLink = primaryLink(p);
    const links = (p.links || []).length
    ? p.links
        .map(
            (l) => `
            <a class="btn-download${l === mainLink ? " is-primary" : ""}" href="${href(l.url)}"${targetAttrs(l.url)}>
                <span><strong>${esc(l.label)}</strong>${l.note ? `<small data-note="${esc(l.note)}" data-url="${esc(l.url)}">${esc(noteNow(l.note, l.url))}</small>` : ""}</span>
                ${icon(LINK_ICONS[l.kind] || "external", 20, "arrow")}
            </a>
            <div class="file-hash" data-url="${esc(l.url)}"${l.sha256 ? ` data-sha256="${esc(l.sha256)}"` : ""} hidden></div>`
        )
        .join("")
    : `<p class="muted">No downloads available right now.</p>`;
	
    const teamPage = findTeam(p.info?.team);

    const info = p.info
    ? `<dl class="info-table" id="project-info">${Object.entries(p.info)
        .map(([k, v]) => {
            const value = k === "team" && teamPage ? `<a class="rich-link" href="${teamUrl(teamPage)}">${esc(v)}</a>` : esc(v);
            return `<div><dt>${esc(k)}</dt><dd>${value}</dd></div>`;
        })
        .join("")}</dl>`
    : "";

    const features = p.features?.length
    ? `<section class="detail-text">
            <p class="eyebrow">// under the hood</p>
            <div class="feature-grid">
            ${p.features
                .map(
                (f) => `<div class="feature">
                    <strong class="feature-title">${f.icon ? icon(f.icon, 20) : ""}${esc(f.title)}</strong>
                    <span>${inlineText(f.text)}</span>
                </div>`
                )
                .join("")}
            </div>
            ${p.stack?.length ? `<div class="tag-list is-static">${p.stack.map((s) => `<span class="tag">${esc(s)}</span>`).join("")}</div>` : ""}
        </section>`
    : "";

    const teamLink = teamPage
    ? `<a class="team-link" href="${teamUrl(teamPage)}">
         ${teamLogo(teamPage, "is-small")}
         <span class="team-link-text"><strong>${esc(p.info.team)}</strong><small>${p.info.team === teamPage.name ? "team page" : `part of ${esc(teamPage.name)}`}</small></span>
         ${icon("arrowRight", 16, "arrow")}
       </a>`
    : "";

    const team = p.role || p.team?.length || teamLink
    ? `<div class="panel">
        ${p.role ? `<h2 class="panel-title">My role</h2><p>${esc(p.role)}</p>${kindChips(p.roleKinds)}` : ""}
        ${p.team?.length || teamLink ? `<h2 class="panel-title">Team</h2>${teamLink}` : ""}
        ${
            p.team?.length
            ? `<ul class="crew">${p.team
                .map(
                    (m) => `<li>
                        ${avatar(m.name, "is-small")}
                        <div>
                            <strong>${personName(m.name)}</strong>
                            ${m.role ? `<p>${esc(m.role)}</p>` : ""}
                            ${kindChips(m.kinds)}
                        </div>
                    </li>`
                )
                .join("")}</ul>`
            : ""
        }
        </div>`
    : "";

    const thesisLinks = theses
    .filter((t) => (t.related || []).includes(p.id))
    .map((t) => {
        const degree = DEGREES[t.degree] || { short: "", name: "Thesis" };
        return `
        <a class="related" href="${thesisUrl(t)}">
            <span class="degree-stamp is-small" aria-hidden="true">${degree.short}</span>
            <span class="related-text"><strong>${esc(t.title)}</strong><small>${degree.name.toLowerCase()}</small></span>
            ${icon("arrowRight", 16, "arrow")}
        </a>`;
    })
    .join("");
    const thesisPanel = thesisLinks ? `<div class="panel"><h2 class="panel-title">Thesis</h2>${thesisLinks}</div>` : "";

    main.innerHTML = `
    <div class="container detail">
        <a class="back-link" href="index.html#projects">${icon("arrowLeft", 16)} cd ../projects</a>

        <header class="detail-head">
            ${p.icon ? `<img class="detail-icon${type === "library" ? " is-logo" : ""}" src="${href(p.icon)}" alt="" width="88" height="88">` : ""}
            <div>
                ${p.award ? `<p class="award">★ ${esc(p.award)}</p>` : ""}
                <h1>${esc(p.title)}</h1>
                ${tagList(p.tags)}
            </div>
        </header>

        <div class="detail-layout">
            <div class="detail-main">
                ${media}
                <section class="detail-text">
                    <p class="eyebrow">// about the ${TYPE_NAMES[type].toLowerCase()}</p>
                    ${description}
                </section>
                ${features}
                ${code}
            </div>

            <aside class="detail-side">
                <div class="panel">
                    <h2 class="panel-title">${type === "library" ? "Links" : "Download"}</h2>
                    <div class="download-list">${links}</div>
                    ${info}
                    ${policyLink}
                </div>
                ${team}
                ${thesisPanel}
            </aside>
        </div>
    </div>`;

    fillDownloadNotes(main);
    fillDownloadHashes(main);
    resolveStableLinks(main);
    showUpdated(p.updated);
    addCopyButtons(main); // "Copy" buttons on the library examples
}

document.addEventListener("click", (e) => {
    // Tag on a subpage → home page with a filter enabled
    const tag = e.target.closest("[data-tag]");
    if (tag) location.href = `index.html?tag=${encodeURIComponent(tag.dataset.tag)}#all-projects`;

    // Clicking "play" → only then do we insert the player
    const play = e.target.closest(".video-play");
    if (play) {
        const box = play.closest(".video");
        const iframe = document.createElement("iframe");
        iframe.src = box.dataset.embed;
        iframe.title = box.dataset.title;
        iframe.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen";
        box.replaceChildren(iframe);
    }
});
