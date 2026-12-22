export const en = {
    meta: {
        lang: "en",
        title: "Naht: two-way sync between your files and Roblox Studio",
        description:
            "Naht syncs your scripts between your files and Roblox Studio in both directions, with a real three-way merge and a sync state kept in SQLite.",
        ogLocale: "en_US",
    },
    nav: {
        how: "How it works",
        comparison: "Comparison",
        docs: "Docs",
        github: "GitHub",
        home: "Naht home",
    },
    hero: {
        line1: "From your files",
        line2: "to Roblox Studio.",
        turn: "And back again.",
        lead: "Naht syncs your scripts both ways. Changed the same script on both sides? Naht merges what fits together and leaves the rest to you.",
        install: "Install Naht",
        seeMerge: "See a merge",
        facts: ["Open source", "Written in Rust", "Linux, macOS, Windows"],
        artLabel: "The Jump.luau file sewn to a Roblox Studio brick.",
        artFiles: "your files",
        artStudio: "Roblox Studio",
    },
    merge: {
        title: "What if you change both?",
        lead: "Naht keeps the last synced version of every script. When both sides change, it compares three versions, like git, instead of overwriting one with the other.",
        pickLabel: "Who changed Jump.luau?",
        base: "Last common version",
        file: "File",
        studio: "Studio",
        result: "Result",
        markerFile: "file",
        markerStudio: "studio",
        tags: { synced: "synced", merged: "merged", conflict: "conflict" },
        scenarios: {
            files: {
                label: "Your files",
                hint: "power",
                sentence: "You save. Studio gets the change.",
            },
            studio: {
                label: "Studio",
                hint: "cooldown",
                sentence: "You tune the jump in Studio. The file updates.",
            },
            both: {
                label: "Both",
                hint: "2 lines",
                sentence: "Naht compares three versions and keeps both changes.",
            },
            conflict: {
                label: "The same line",
                hint: "conflict",
                sentence: "Your call. Only Jump.luau is paused, everything else keeps going.",
            },
        },
    },
    guarantees: {
        title: "What if the session drops?",
        items: [
            {
                title: "The last version stays on disk.",
                text: "When you come back, Naht reads the last synced version from SQLite and checks what changed since.",
            },
            {
                title: "An error stays local.",
                text: "If a write fails, only that file waits. The session stays open and every other file keeps syncing.",
            },
            {
                title: "Limits are visible.",
                text: "Naht reports the properties Studio blocks and tells you how to move on, instead of dropping them silently.",
            },
        ],
    },
    comparison: {
        title: "Naht next to Rojo and Argon",
        lead: "Rojo and Argon paved the way. The difference shows when both sides move at once.",
        criterion: "Criterion",
        others: "Rojo and Argon",
        rows: [
            { label: "Two-way sync", naht: "The core of the tool", others: "Experimental" },
            {
                label: "Same script changed on both sides",
                naht: "Three-way merge, markers on conflict",
                others: "Last write wins",
            },
            {
                label: "Last sync state",
                naht: "Kept in SQLite",
                others: "In memory, lost on restart",
            },
            { label: "A write fails", naht: "Only that file waits", others: "Can stop the server" },
            {
                label: "A property that cannot sync",
                naht: "Reported, with next steps",
                others: "Dropped silently",
            },
        ],
        migrate: "Already on Rojo?",
        migrateLink: "See the migration",
    },
    install: {
        title: "Coming from Rojo, in three commands",
        lead: "Install the CLI and put it on your PATH.",
        guide: "Installation guide",
        fresh: "Starting a new project",
        copy: "Copy",
        copied: "Copied",
        steps: [
            {
                where: "In your Rojo project, next to default.project.json",
                note: "Reads your Rojo config and writes naht.toml.",
            },
            {
                where: "Build the Studio plugin",
                note: "Or grab naht-plugin.rbxmx from the release of the same version. Drop it in your local plugins.",
            },
            {
                where: "Back in your project",
                note: "In Studio, click Naht Sync and wait for Connected.",
            },
        ],
    },
    footer: {
        meaning: "is German for “seam”.",
        docs: "Documentation",
        github: "GitHub",
        legal: "Legal notice",
        license: "MIT or Apache-2.0",
    },
    docs: {
        label: "docs",
        search: "Search the docs",
        searchPlaceholder: "Search the docs",
        noMatch: "No matches",
        onThisPage: "On this page",
        previous: "Previous",
        next: "Next",
        notFound: "Page not found",
        notFoundText: "There is no page at this address.",
        openMenu: "Open the menu",
        closeMenu: "Close the menu",
        copy: "Copy",
        copied: "Copied",
        callouts: { note: "Note", tip: "Tip", important: "Important", warning: "Warning" },
        sections: {
            start: "Getting started",
            concepts: "Concepts",
            config: "Configuration",
            reference: "Reference",
            project: "Project",
        },
    },
    legal: {
        title: "Legal notice",
        back: "Back to home",
        intro: "Identification of the Service's editor in accordance with French law (LCEN).",
        rows: [
            { k: "Legal name", v: "VSK" },
            { k: "Legal form", v: "SARL with variable capital" },
            { k: "Share capital", v: "€3 (variable capital, minimum €1)" },
            { k: "SIREN", v: "105 185 789" },
            { k: "Trade Register (RCS)", v: "Paris, 105 185 789 (registered on 2026-05-20)" },
            { k: "Intra-EU VAT number", v: "FR83 105 185 789" },
            { k: "Registered office", v: "47, rue Vivienne, 75002 Paris, France" },
            { k: "Contact email", v: "contact@vskstudio.fr" },
            {
                k: "Hosting provider",
                v: "Contabo GmbH, Aschauer Straße 32a, 81549 München, Germany",
            },
        ],
    },
}

export type Dictionary = typeof en
