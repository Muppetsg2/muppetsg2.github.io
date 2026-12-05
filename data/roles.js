/*
    =====================================================================================
    ROLE TYPES – badges displayed next to individuals (on the team page or project subpage).
    In `projects.js`, assign keys from this list to the `kinds` array for a given role, e.g.:
        role: "Stamp Programmer & Physics Objects Technical Designer",
        kinds: ["gameplay", "technical-design"],
    `label` – the text shown on the badge; `group` – the badge color (defined as `--kind-<group>` in `colors.css`).
    Using a key not included in the list will prevent the badge from appearing,
    and a warning will be logged to the console.
    =====================================================================================
*/

export const roleKinds = {
    // Programming (Core -> Gameplay Systems -> Infrastructure & Platforms)
    engine: { label: "Engine Programming", group: "programming" },
    graphics: { label: "Graphics Programming", group: "programming" },
    physics: { label: "Physics Programming", group: "programming" },
    ai: { label: "AI Programming", group: "programming" },
    gameplay: { label: "Gameplay Programming", group: "programming" },
    procedural: { label: "Procedural Generation Programmer", group: "programming" },
    "animation-programming": { label: "Animation Programming", group: "programming" },
    "narrative-system": { label: "Narrative System Programmer", group: "programming" },
    ui: { label: "UI Programming", group: "programming" },
    network: { label: "Network Programming", group: "programming" },
    tools: { label: "Tools Programming", group: "programming" },
    "platform-services": { label: "Platform Services Integration", group: "programming" },
    porting: { label: "Porting / Platform Programming", group: "programming" },

    // Design (Core & World -> Implementation & Interface)
    "game-design": { label: "Game Design", group: "design" },
    "level-design": { label: "Level Design", group: "design" },
    "narrative-design": { label: "Narrative Design", group: "design" },
    "technical-design": { label: "Technical Design", group: "design" },
    "ux-design": { label: "UI/UX Design", group: "design" },

    // Art (Direction -> Asset Creation -> Motion & Engine Integration)
    "art-direction": { label: "Art Direction", group: "art" },
    "2d-art": { label: "2D Art", group: "art" },
    "3d-art": { label: "3D Art", group: "art" },
    animation: { label: "Animation", group: "art" },
    "3d-integration": { label: "3D Model Integration", group: "art" },

    // Effects
    vfx: { label: "VFX", group: "vfx" },
    shaders: { label: "Shaders", group: "vfx" },
    lighting: { label: "Lighting", group: "vfx" },

    // Sound
    "sound-design": { label: "Sound Design", group: "audio" },
    sfx: { label: "SFX", group: "audio" },
    music: { label: "Music", group: "audio" },

    // Tests
    testing: { label: "Testing", group: "qa" },
    "compatibility-testing": { label: "Compatibility Testing", group: "qa" },

    // Data & Operations
    "data-curator": { label: "Data Curator", group: "data" },
};
