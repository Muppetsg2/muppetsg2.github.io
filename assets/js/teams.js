/*
    ================================================================================
    Teams and individuals – common to both the project subpage and the team page.
    ================================================================================
*/

import { teams } from "../../data/teams.js";
import { people, me, myAvatar } from "../../data/people.js";
import { roleKinds } from "../../data/roles.js";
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
    Each: { name, me, roles: [{ project, role, kinds }] }. Order: You, followed by those who have been involved in a greater number of projects. */
export function teamMembers(t) {
    const members = new Map([[me, { name: me, me: true, roles: [] }]]);
    for (const p of teamProjects(t)) {
        members.get(me).roles.push({ project: p, role: p.role || "", kinds: p.roleKinds || [] });
        for (const m of p.team || []) {
            if (!members.has(m.name)) members.set(m.name, { name: m.name, me: false, roles: [] });
            const member = members.get(m.name);
            if (!member.roles.some((r) => r.project === p)) member.roles.push({ project: p, role: m.role, kinds: m.kinds || [] });
        }
    }
    return [...members.values()].sort((a, b) => b.me - a.me || b.roles.length - a.roles.length);
}

/** An entry from data/people.js in the format { url, avatar } – a simple URL (the old format) also works. */
function person(name) {
  const entry = people[name];
  return typeof entry === "string" ? { url: entry } : entry || {};
}

/** Full name – with a link and an icon, if the person has a URL in data/people.js. */
export function personName(name) {
    const { url } = person(name);
    if (!url) return esc(name);
    const kind = /github\.com/i.test(url) ? "github" : /itch\.io/i.test(url) ? "itch" : "globe";
    return `<a class="person-link" href="${href(url)}"${targetAttrs(url)}>${esc(name)}${icon(kind, 14)}</a>`;
}

/** User circle: an image from `data/people.js` or initials (Patryk Antosik → PA).
    For "You" – displayed on a gradient background; if an image is used, it should have a gradient border. */
export function avatar(name, extraClass = "") {
    const pic = name === me ? myAvatar || person(name).avatar : person(name).avatar;
    const cls = `avatar${name === me ? " is-me" : ""} ${extraClass}`;
    if (pic) return `<img class="${cls}" src="${href(pic)}" alt="" loading="lazy">`;
    const initials = name
        .split(/\s+/)
        .map((word) => word[0])
        .join("")
        .slice(0, 2);
    return `<span class="${cls}" aria-hidden="true">${esc(initials)}</span>`;
}

/** Role type badge from data/roles.js; n – number of projects (omitted if n is not provided; displays only the name). */
export function kindChip(key, n) {
    const kind = roleKinds[key];
    if (!kind) {
        console.warn(`data/roles.js: no role kind "${key}"`);
        return "";
    }
    return `<span class="kind-chip" style="--kind: var(--kind-${esc(kind.group)})">${esc(kind.label)}${n ? `<b>×${n}</b>` : ""}</span>`;
}

/** Single-role badges – project subpage and "who made what" table cell. */
export function kindChips(keys) {
    return keys?.length ? `<span class="kind-chips">${keys.map((k) => kindChip(k)).join("")}</span>` : "";
}

/** Types across all roles, by number of projects—most frequent first: [["gameplay", 2], ["animation", 1]] */
export function kindCounts(roles) {
    const counts = new Map();
    for (const r of roles) for (const k of new Set(r.kinds)) counts.set(k, (counts.get(k) || 0) + 1);
    return [...counts].sort((a, b) => b[1] - a[1]);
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
