/*
    ===============================================================================
    Team subpage – one file for everyone: team.html?id=<id from data/teams.js>
    ===============================================================================
*/

import { teamById, teamProjects, teamMembers, teamLogo, personName, avatar, kindChip, kindChips, kindCounts } from "./teams.js";
import { renderHeader, renderFooter } from "./layout.js";
import { projectCard } from "./cards.js";
import { icon } from "./icons.js";
import { esc, href, projectUrl } from "./utils.js";
import { richText } from "./richtext.js";

const id = new URLSearchParams(location.search).get("id");
const team = teamById(id);
const main = document.getElementById("team");

renderHeader();
renderFooter();

if (team) renderTeam(team);
else renderNotFound();

function renderNotFound() {
    document.title = "Team not found – Muppetsg2";
    main.innerHTML = `
    <div class="container not-found">
        <p class="eyebrow">// 404</p>
        <h1>Team not found</h1>
        <p class="lead">There is no team with the id “${esc(id || "")}”.</p>
        <a class="btn btn-primary" href="index.html#projects">${icon("arrowLeft", 18, "arrow is-back")} Back to projects</a>
    </div>`;
}

/** „1 project”, „3 projects” */
function count(n, word) {
    return `<b>${n}</b> ${word}${n === 1 ? "" : "s"}`;
}

/** Project logo above the column – like on a small card: an icon, a cover image, or two letters from the title. */
function projectLogo(p) {
    const image = p.icon || p.cover;
    return image
    ? `<img class="lineup-logo" src="${href(image)}" alt="" loading="lazy">`
    : `<span class="lineup-logo" aria-hidden="true">${esc(p.title.slice(0, 2))}</span>`;
}

function renderTeam(t) {
    document.title = `${t.name} – Muppetsg2`;
    const list = teamProjects(t);
    const members = teamMembers(t);
    const aliases = t.names.filter((n) => n !== t.name); // np. „Drop Table - 1”
    
    const MAX_KINDS = 4;
    const memberCards = members
    .map((m) => {
        const chips = kindCounts(m.roles).map(([key, n]) => kindChip(key, n));
        const shown = chips.length > MAX_KINDS + 1 ? MAX_KINDS : chips.length;
        const roles = chips.length
        ? `<div class="kind-chips">${chips.slice(0, shown).join("")}${
            shown < chips.length
                ? `<details class="kind-more">
                        <summary><span class="when-closed">+${chips.length - shown} more</span><span class="when-open">less</span></summary>
                        <div class="kind-chips">${chips.slice(shown).join("")}</div>
                    </details>`
                : ""
            }</div>`
        : m.roles[0]?.role
            ? `<p>${esc(m.roles[0].role)}</p>`
            : "";
        return `
        <div class="member${m.me ? " is-me" : ""}">
            ${avatar(m.name)}
            <div>
                <strong>${personName(m.name)}${m.me ? ` <span class="me-label">(me)</span>` : ""}</strong>
                ${roles}
                <p class="member-count">${m.roles.length} of ${list.length} project${list.length === 1 ? "" : "s"}</p>
            </div>
        </div>`;
    })
    .join("");

    const lineup = list.length > 1
    ? `<section class="team-block">
            <p class="eyebrow">// who made what</p>
            <div class="lineup">
                <div class="lineup-scroll" tabindex="0" role="region" aria-label="Who made what">
                    <table>
                        <thead>
                            <tr>
                                <td></td>
                                ${list
                                .map(
                                    (p) => `<th scope="col">
                                    ${projectLogo(p)}
                                    <a href="${projectUrl(p)}">${esc(p.title)}</a>
                                    ${p.info.team !== t.name ? `<small>as ${esc(p.info.team)}</small>` : ""}
                                    </th>`
                                )
                                .join("")}
                            </tr>
                        </thead>
                        <tbody>
                        ${members
                            .map(
                            (m) => `<tr>
                                <th scope="row">${esc(m.name)}</th>
                                ${list
                                .map((p) => {
                                    const part = m.roles.find((r) => r.project === p);
                                    if (!part) return `<td class="is-gap"><span class="dot-off"></span><span class="sr-only">not in this project</span></td>`;
                                    const chips = kindChips(part.kinds) || `<span class="dot-on"></span>`;
                                    return `<td title="${esc(part.role)}">${chips}<span class="sr-only">${esc(part.role) || "yes"}</span></td>`;
                                })
                                .join("")}
                            </tr>`
                            )
                            .join("")}
                        </tbody>
                    </table>
                </div>
                <div class="lineup-bar" hidden><span></span></div>
            </div>
        </section>`
    : "";

    main.innerHTML = `
    <div class="container detail">
        <a class="back-link" href="index.html#projects">${icon("arrowLeft", 16)} cd ../projects</a>

        <header class="team-head">
            ${teamLogo(t)}
            <div>
                <p class="eyebrow">// team</p>
                <h1>${esc(t.name)}</h1>
                <div class="team-stats">
                    <span class="stat">${count(list.length, "project")}</span>
                    <span class="stat">${count(members.length, "member")}</span>
                    ${aliases.map((a) => `<span class="stat is-alias">aka ${esc(a)}</span>`).join("")}
                </div>
            </div>
        </header>

        ${t.description?.length ? `<div class="detail-text team-text">${richText(t.description)}</div>` : ""}

        <section class="team-block">
            <p class="eyebrow">// members</p>
            <div class="members">${memberCards}</div>
        </section>

        ${lineup}

        <section class="team-block">
            <p class="eyebrow">// projects</p>
            ${list.length ? `<div class="project-grid">${list.map((p) => projectCard(p)).join("")}</div>` : `<p class="muted">No projects yet.</p>`}
        </section>
    </div>`;

    const scroller = main.querySelector(".lineup-scroll");
    if (scroller) scrollBar(scroller);
}

/** The bar below the “who made what” table—it’s also visible on mobile, where the browser’s own scrollbar is hidden.
    It only appears when the projects don’t fit within the frame. The slider can be dragged. */
function scrollBar(box) {
    const bar = box.nextElementSibling;
    const thumb = bar.firstElementChild;
    const update = () => {
        const visible = box.clientWidth / box.scrollWidth;
        bar.hidden = visible >= 1;
        thumb.style.width = `${visible * 100}%`;
        thumb.style.left = `${(box.scrollLeft / box.scrollWidth) * 100}%`;
    };
    box.addEventListener("scroll", update, { passive: true });
    new ResizeObserver(update).observe(box);

    thumb.addEventListener("pointerdown", (e) => {
        const startX = e.clientX;
        const startLeft = box.scrollLeft;
        const scale = box.scrollWidth / bar.clientWidth;
        const move = (ev) => (box.scrollLeft = startLeft + (ev.clientX - startX) * scale);
        thumb.setPointerCapture(e.pointerId);
        thumb.addEventListener("pointermove", move);
        thumb.addEventListener("lostpointercapture", () => thumb.removeEventListener("pointermove", move), { once: true });
    });
}

// Tag on a project card → home page with a filter applied (just like on the project subpage)
document.addEventListener("click", (e) => {
    const tag = e.target.closest("[data-tag]");
    if (tag) location.href = `index.html?tag=${encodeURIComponent(tag.dataset.tag)}#all-projects`;
});
