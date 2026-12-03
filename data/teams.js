/*
    =====================================================================
    TEAMS – one entity = one subpage: team.html?id=…
    The page automatically selects the relevant projects and members: a project belongs to a team
    if its `info.team` property matches one of the names in the `names` list.
    Any team not included here remains in the project as plain text.
    =====================================================================
*/

/*
    Template team:
    {
        id: "drop-table",                           // unique, no spaces – address: team.html?id=drop-table
        name: "Drop Table",                         // name on the website
        names: ["Drop Table", "Drop Table - 1"],    // all names from info.team – including those from a roster that is missing someone
        logo: "",                                   // optional, e.g., "assets/img/teams/drop-table.webp"; empty = tile with initials
        description: [
            // optionally – paragraphs like the `description` field in `projects.js` (**, *, [link](…), lists)
            "A short description of the team – replace it with your own.",
        ],
    },
*/

export const teams = [
    {
        id: "drop-table",
        name: "Drop Table",
        names: ["Drop Table", "Drop Table - 1"],
        logo: "",
        description: [
            "A short description of the team - replace it with your own.",
        ],
    },
    {
        id: "lava-lamp-games",
        name: "Lava Lamp Games",
        names: ["Lava Lamp Games", "MAIPA.INC & Muppetsg2"],
        logo: "",
        description: [
            "A short description of the team - replace it with your own.",
        ],
    }
];
