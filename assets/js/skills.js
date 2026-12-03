/*
    =======================================================
    Skills subpage – skills.html, data from data/skills.js
    =======================================================
*/

import { skillGroups } from "../../data/skills.js";
import { entries } from "./catalog.js";
import { renderHeader, renderFooter } from "./layout.js";
import { icon } from "./icons.js";
import { esc } from "./utils.js";

// Level = number of illuminated dots → description in the legend and for screen readers
const LEVELS = { 3: "every day", 2: "regularly", 1: "used before" };

renderHeader();
renderFooter();

/** Three dots, with `level` of them lit up */
function pips(level) {
    return `<span class="pips" role="img" aria-label="${LEVELS[level]}">${[1, 2, 3]
        .map((i) => `<i${i <= level ? ' class="is-on"' : ""}></i>`)
        .join("")}</span>`;
}

/** How many projects have this tag – the number is a link to a filter on the main page */
function usedIn(tag) {
    const n = entries.filter((e) => (e.tags || []).includes(tag)).length;
    return n
    ? `<a class="used-in" href="index.html?tag=${encodeURIComponent(tag)}#all-projects">${n} project${n === 1 ? "" : "s"} →</a>`
    : `<span class="used-in is-none" aria-hidden="true">—</span>`;
}

document.getElementById("skills").innerHTML = `
<div class="container detail">
    <a class="back-link" href="index.html#about">${icon("arrowLeft", 16)} cd ..</a>

    <header class="skills-head">
        <p class="eyebrow">// skills</p>
        <h1>Skills & toolbox</h1>
        <p class="lead">Everything I work with. The number on the right is counted from my projects – click it to see them.</p>
    </header>

    <div class="level-legend" aria-hidden="true">${[3, 2, 1].map((l) => `<span>${pips(l)} ${LEVELS[l]}</span>`).join("")}</div>

    <div class="skill-groups">
        ${skillGroups
        .map(
            (g) => `
        <section class="skill-group">
            <h2>${g.icon ? icon(g.icon, 22) : ""}${esc(g.title)}</h2>
            ${g.note ? `<p class="skill-group-note">${esc(g.note)}</p>` : ""}
            <ul class="skill-list">
                ${g.skills
                    .map((s) => `
                    <li class="skill">
                        <span class="skill-name">${esc(s.name)}${s.note ? `<small>${esc(s.note)}</small>` : ""}</span>
                        ${s.label ? `<span class="skill-label">${esc(s.label)}</span>` : `${pips(s.level)}${usedIn(s.tag || s.name)}`}
                    </li>`
                    )
                    .join("")}
            </ul>
        </section>`
        )
        .join("")}
    </div>
</div>`;
