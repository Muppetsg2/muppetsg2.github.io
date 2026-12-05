/* =====================================================================
   UMIEJĘTNOŚCI – strona skills.html. Grupa = ramka, skill = wiersz.
   level: 3 = every day, 2 = regularly, 1 = used before (ile kropek)
   label: zamiast level – krótki napis, np. "native" albo "B2" (bez kropek i licznika)
   tag:   tag z projects.js / libraries.js – strona policzy projekty z tym
          tagiem i zrobi z liczby link do filtra; bez pola = tag taki jak name
   note:  opcjonalnie – drobny podpis pod nazwą
   ===================================================================== */

/*
    Template skills category:
    {
        title: "Template Category",
        icon: "globe",                              // name from assets/js/icons.js
        note: "What I can.",
        skills: [
            { name: "SQL", level: 1 },              // level from 0 to 3 - dots indicating the level, and a counter of projects by tag
            { name: "Polish", label: "native" },    // label zamiast level – text instead of dots, and no project counter
        ],
    },
*/

export const skillGroups = [
    {
        title: "Languages",
        icon: "terminal", 
        note: "What I write code in.",
        skills: [
            { name: "C++", level: 3, note: "Games, engines & graphics" },
            { name: "C#", level: 3, note: "Unity gameplay" },
            { name: "C", level: 2, note: "Single-header libraries" },
            { name: "Python", level: 2, note: "Tools & scripts" },
            { name: "JavaScript", level: 2, note: "Websites & web games" },
            { name: "Java", level: 1, note: "Processing & studies" },
            { name: "SQL", level: 1 },
        ],
    },
    {
        title: "Editors & IDEs",
        icon: "code",
        note: "Where I write code.",
        skills: [
            { name: "Visual Studio", label: "ide", note: "C++, C# & C" },
            { name: "Visual Studio Code", label: "editor", note: "JavaScript & Python" },
            { name: "CLion", label: "ide", note: "C++" },
            { name: "IntelliJ IDEA", label: "ide", note: "Java" },
            { name: "Processing", label: "creative coding", note: "Java, Python & JavaScript" },
        ],
    },
    {
        title: "Engines",
        icon: "gamepad",
        note: "Where my games run.",
        skills: [
            { name: "Unity", level: 3, note: "PC, Android, VR & plugins" },
            { name: "Unreal Engine", level: 1, note: "PC, C++ & plugins" },
            { name: "Custom engines", level: 2, note: "Written from scratch", tag: "Custom Engine" },
        ],
    },
    {
        title: "Art & 3D",
        icon: "palette",
        note: "Models, sprites and textures.",
        skills: [
            { name: "Blender", label: "3D" },
            { name: "MagicaVoxel", label: "voxel" },
            { name: "Aseprite", label: "pixel art" },
            { name: "GIMP", label: "raster" },
            { name: "Inkscape", label: "vector" },
            { name: "Figma", label: "vector" },
        ],
    },
    {
        title: "Build & tools",
        icon: "chip",
        note: "Everything around the code.",
        skills: [
            { name: "CMake", level: 3 },
            { name: "Git", level: 3 },
            { name: "NSIS", level: 2, note: "Windows installers" },
        ],
    },
    {
        title: "Graphics & GPU",
        icon: "layers",
        note: "Rendering and compute.",
        skills: [
            { name: "OpenGL", level: 2 },
            { name: "Vulkan", level: 3 },
            { name: "CUDA", level: 1 },
        ],
    },
    {
        title: "Spoken languages",
        icon: "globe",
        note: "What I talk in.",
        skills: [
            { name: "Polish", label: "native" },
            { name: "English", label: "B2" },
        ],
    },
];
