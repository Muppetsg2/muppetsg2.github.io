/* 
    =====================================================================================
    PEOPLE – a link and a circular image for individuals listed in the `team` field within `projects.js`.
    Key = full name, EXACTLY as it appears in the `team` field in `projects.js`.
    For individuals not listed here: their name will appear without a link, and their initials will be displayed inside a circle.
    `url`    – a single link (e.g., a personal website, GitHub profile, itch.io page, etc.); the icon is determined automatically based on the URL.
    `avatar` – a photo or logo displayed in a circle; this can be a local file (e.g., `assets/img/people/...`) 
            or an external web URL (e.g., from GitHub: `"https://github.com/login.png"`).
    =====================================================================================

/*
    You – listed on the team page with the note "(me)" and included in all team projects.
    Your role in a project is defined in the "role" field (and if you also add yourself to the team, there will be no duplication).
*/
export const me = "Marceli Antosik";
export const myAvatar = "https://avatars.githubusercontent.com/u/54802675?v=4";

export const people = {
    // "Jacob Hajduk": { url: "https://github.com/login", avatar: "https://github.com/login.png" },
    // The link itself, as before, also works: "Jacob Hajduk": "https://github.com/login",
    "Patryk Antosik": { url: "https://maipa01.github.io/", avatar: "https://avatars.githubusercontent.com/u/47190521?v=4" },
    "Katarzyna Tyszka": { url: "https://github.com/KatieT6", avatar: "https://avatars.githubusercontent.com/u/91150647?v=4" },
    "Jakub Biniek": "https://adanadhar.itch.io/",
    "Mateusz Rybicki": "https://itch.io/profile/matryb",
    "Mateusz Gapiński": "https://github.com/mateusz-gapinski",
    "Łukasz Gapiński": "https://github.com/lgapinski18",
    "Maja Ochmańska": "https://github.com/Maikomi",
    "Bartłomiej Włodarski": "https://magnar303.itch.io/",
    "Grzegorz Ludziejewski": { url: "https://cheily.itch.io/", avatar: "https://img.itch.zone/aW1nLzMxMzYyOTIucG5n/35x35%23c/v1vY5u.png" },
    "Jakub Rajczyk": "https://itch.io/profile/kipek",
    "Magdalena Siuda": "https://itch.io/profile/alais",
    "Łukasz Śmieszek": { url: "https://github.com/3Kudo", avatar: "https://avatars.githubusercontent.com/u/116746067?v=4" },
    "Mikołaj Kisiel": { url: "https://github.com/Westesc", avatar: "https://avatars.githubusercontent.com/u/94128318?v=4" },
    "Konrad Karwowski": { url: "https://karvovski.itch.io/", avatar: "https://img.itch.zone/aW1nLzIyMTI1MjU4LnBuZw==/35x35%23c/vR%2FobD.png" },
    "Maciej Poncyleusz": "https://merloran.github.io/",
    "Agata Granosik": "https://agaa3.itch.io/",
};
