/*
    ================================================================================
    Teams and individuals – common to both the project subpage and the team page.
    ================================================================================
*/

import { teams } from "../../data/teams.js";
import { people, me } from "../../data/people.js";
import { projects } from "../../data/projects.js";
import { icon } from "./icons.js";
import { esc, href, targetAttrs } from "./utils.js";

/** The team associated with the name from info.team („Drop Table - 1” → Drop Table), or undefined. */
export function findTeam(name) {
    return name ? teams.find((t) => t.names.includes(name)) : undefined;
}

/** A team with a given ID (at the address team.html?id=…). */
export function teamById(id) {
    return teams.find((t) => t.id === id);
}

/** Team website address. */
export function teamUrl(t) {
    return `team.html?id=${encodeURIComponent(t.id)}`;
}

/** Team projects – in the order given in projects.js. */
export function teamProjects(t) {
    return projects.filter((p) => t.names.includes(p.info?.team));
}

/** Members: You (in all projects) + everyone from the 'team' fields.
    Each: { name, me, roles: [{ project, role }] }. Order: You, followed by those who have been involved in a greater number of projects. */
export function teamMembers(t) {
    const members = new Map([[me, { name: me, me: true, roles: [] }]]);
    for (const p of teamProjects(t)) {
        members.get(me).roles.push({ project: p, role: p.role || "" });
        for (const m of p.team || []) {
            if (!members.has(m.name)) members.set(m.name, { name: m.name, me: false, roles: [] });
            const member = members.get(m.name);
            if (!member.roles.some((r) => r.project === p)) member.roles.push({ project: p, role: m.role });
        }
    }
    return [...members.values()].sort((a, b) => b.me - a.me || b.roles.length - a.roles.length);
}

/** Full name – with a link and an icon, if the person has a link in data/people.js. */
export function personName(name) {
    const url = people[name];
    if (!url) return esc(name);
    const kind = /github\.com/i.test(url) ? "github" : /itch\.io/i.test(url) ? "itch" : "globe";
    return `<a class="person-link" href="${href(url)}"${targetAttrs(url)}>${esc(name)}${icon(kind, 14)}</a>`;
}

/** Team logo or a tile with initials (Drop Table → DT). */
export function teamLogo(t, extraClass = "") {
    if (t.logo) return `<img class="team-logo ${extraClass}" src="${href(t.logo)}" alt="">`;
    const initials = t.name
        .split(/\s+/)
        .map((word) => word[0])
        .join("")
        .slice(0, 3)
        .toUpperCase();
    return `<span class="team-logo is-initials ${extraClass}" aria-hidden="true">${esc(initials)}</span>`;
}
