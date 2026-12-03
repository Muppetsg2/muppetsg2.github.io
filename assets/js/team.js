/*
    ===============================================================================
    Team subpage – one file for everyone: team.html?id=<id from data/teams.js>
    ===============================================================================
*/

import { teamById, teamProjects, teamMembers, teamLogo, personName } from "./teams.js";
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

/** Initials for the circle next to the person: Patryk Antosik → PA */
function initials(name) {
    return name
        .split(/\s+/)
        .map((word) => word[0])
        .join("")
        .slice(0, 2);
}

function renderTeam(t) {
    document.title = `${t.name} – Muppetsg2`;
    const list = teamProjects(t);
    const members = teamMembers(t);
    const aliases = t.names.filter((n) => n !== t.name); // np. „Drop Table - 1”

    // People cards: initials, name (with a link), role from the most recent project, number of projects
    const memberCards = members
    .map(
        (m) => `
        <div class="member${m.me ? " is-me" : ""}">
            <span class="avatar" aria-hidden="true">${esc(initials(m.name))}</span>
            <div>
                <strong>${personName(m.name)}${m.me ? ` <span class="me-label">(me)</span>` : ""}</strong>
                ${m.roles[0]?.role ? `<p>${esc(m.roles[0].role)}</p>` : ""}
                <p class="member-count">${m.roles.length} of ${list.length} project${list.length === 1 ? "" : "s"}</p>
            </div>
        </div>`
    )
    .join("");

    // "Who’s on what" table: row = person, column = project. An empty dot = the person was not present at that time.
    const lineup =
    list.length > 1
        ? `<section class="team-block">
                <p class="eyebrow">// who made what</p>
                <div class="lineup">
                    <table>
                        <thead>
                            <tr>
                                <td></td>
                                ${list
                                    .map(
                                    (p) => `<th scope="col">
                                        ${p.icon ? `<img src="${href(p.icon)}" alt="">` : ""}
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
                                    return part
                                        ? `<td><span class="dot-on" title="${esc(part.role)}"></span><span class="sr-only">${esc(part.role) || "yes"}</span></td>`
                                        : `<td class="is-gap"><span class="dot-off"></span><span class="sr-only">not in this project</span></td>`;
                                    })
                                    .join("")}
                                </tr>`
                            )
                            .join("")}
                        </tbody>
                    </table>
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
                    ${aliases.map((a) => `<span class="stat is-alias">also as “${esc(a)}”</span>`).join("")}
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
}

// Tag on a project card → home page with a filter applied (just like on the project subpage)
document.addEventListener("click", (e) => {
    const tag = e.target.closest("[data-tag]");
    if (tag) location.href = `index.html?tag=${encodeURIComponent(tag.dataset.tag)}#all-projects`;
});
