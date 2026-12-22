import type { Dictionary } from "./en"

export const fr: Dictionary = {
    meta: {
        lang: "fr",
        title: "Naht : la synchro dans les deux sens entre tes fichiers et Roblox Studio",
        description:
            "Naht synchronise tes scripts entre tes fichiers et Roblox Studio dans les deux sens, avec une vraie fusion à trois et un état de synchro gardé dans SQLite.",
        ogLocale: "fr_FR",
    },
    nav: {
        how: "Fonctionnement",
        comparison: "Comparatif",
        docs: "Documentation",
        github: "GitHub",
        home: "Accueil de Naht",
    },
    hero: {
        line1: "De tes fichiers à",
        line2: "Roblox Studio.",
        turn: "Et vice versa.",
        lead: "Naht synchronise tes scripts dans les deux sens. Tu as modifié le même script des deux côtés ? Naht fusionne les changements compatibles et te laisse trancher le reste.",
        install: "Installer Naht",
        seeMerge: "Voir une fusion",
        facts: ["Open source", "Écrit en Rust", "Linux, macOS, Windows"],
        artLabel: "Le fichier Jump.luau est cousu à un bloc de Roblox Studio.",
        artFiles: "tes fichiers",
        artStudio: "Roblox Studio",
    },
    merge: {
        title: "Et si tu modifies les deux ?",
        lead: "Naht garde la dernière version synchronisée de chaque script. Quand les deux côtés changent, il compare trois versions, comme git, au lieu d'écraser l'une par l'autre.",
        pickLabel: "Qui a modifié Jump.luau ?",
        base: "Dernière version commune",
        file: "Fichier",
        studio: "Studio",
        result: "Résultat",
        markerFile: "fichier",
        markerStudio: "studio",
        tags: { synced: "synchronisé", merged: "fusionné", conflict: "conflit" },
        scenarios: {
            files: {
                label: "Tes fichiers",
                hint: "power",
                sentence: "Tu enregistres. Studio reçoit la modification.",
            },
            studio: {
                label: "Studio",
                hint: "cooldown",
                sentence: "Tu ajustes le saut dans Studio. Le fichier se met à jour.",
            },
            both: {
                label: "Les deux",
                hint: "2 lignes",
                sentence: "Naht compare trois versions et garde les deux changements.",
            },
            conflict: {
                label: "La même ligne",
                hint: "conflit",
                sentence: "À toi de choisir. Seul Jump.luau est en pause, le reste continue.",
            },
        },
    },
    guarantees: {
        title: "Et si la session s'interrompt ?",
        items: [
            {
                title: "La dernière version reste sur disque.",
                text: "Au retour, Naht retrouve dans SQLite la dernière version synchronisée et vérifie ce qui a changé depuis.",
            },
            {
                title: "Une erreur reste locale.",
                text: "Si une écriture échoue, seul ce fichier attend. La session reste ouverte et les autres fichiers continuent de se synchroniser.",
            },
            {
                title: "Les limites sont visibles.",
                text: "Naht signale les propriétés que Studio bloque et t'indique comment continuer, au lieu de les ignorer en silence.",
            },
        ],
    },
    comparison: {
        title: "Naht face à Rojo et Argon",
        lead: "Rojo et Argon ont ouvert la voie. La différence se joue quand les deux côtés bougent en même temps.",
        criterion: "Critère",
        others: "Rojo et Argon",
        rows: [
            {
                label: "Synchro dans les deux sens",
                naht: "Le cœur de l'outil",
                others: "Expérimentale",
            },
            {
                label: "Même script modifié des deux côtés",
                naht: "Fusion à trois, marqueurs si conflit",
                others: "La dernière écriture gagne",
            },
            {
                label: "État de la dernière synchro",
                naht: "Gardé dans SQLite",
                others: "En mémoire, perdu au redémarrage",
            },
            {
                label: "Une écriture échoue",
                naht: "Seul ce fichier attend",
                others: "Peut arrêter le serveur",
            },
            {
                label: "Propriété impossible à synchroniser",
                naht: "Signalée, avec la marche à suivre",
                others: "Ignorée sans prévenir",
            },
        ],
        migrate: "Tu as déjà un projet Rojo ?",
        migrateLink: "Voir la migration",
    },
    install: {
        title: "Depuis Rojo, en trois commandes",
        lead: "Installe la CLI et ajoute-la à ton PATH.",
        guide: "Guide d'installation",
        fresh: "Je démarre un nouveau projet",
        copy: "Copier",
        copied: "Copié",
        steps: [
            {
                where: "Dans ton projet Rojo, à côté de default.project.json",
                note: "Lit ta config Rojo et écrit naht.toml.",
            },
            {
                where: "Génère le plugin Studio",
                note: "Ou prends naht-plugin.rbxmx dans la release de la même version. Place-le dans tes plugins locaux.",
            },
            {
                where: "De retour dans ton projet",
                note: "Dans Studio, clique sur Naht Sync et attends Connected.",
            },
        ],
    },
    footer: {
        meaning: "signifie « couture » en allemand.",
        docs: "Documentation",
        github: "GitHub",
        legal: "Mentions légales",
        license: "MIT ou Apache-2.0",
    },
    docs: {
        label: "docs",
        search: "Rechercher dans la doc",
        searchPlaceholder: "Rechercher dans la doc",
        noMatch: "Aucun résultat",
        onThisPage: "Sur cette page",
        previous: "Précédent",
        next: "Suivant",
        notFound: "Page introuvable",
        notFoundText: "Aucune page à cette adresse.",
        openMenu: "Ouvrir le menu",
        closeMenu: "Fermer le menu",
        copy: "Copier",
        copied: "Copié",
        callouts: { note: "Note", tip: "Astuce", important: "Important", warning: "Attention" },
        sections: {
            start: "Démarrer",
            concepts: "Concepts",
            config: "Configuration",
            reference: "Référence",
            project: "Projet",
        },
    },
    legal: {
        title: "Mentions légales",
        back: "Retour à l'accueil",
        intro: "Identification de l'éditeur du Service conformément à la loi française pour la confiance dans l'économie numérique (LCEN).",
        rows: [
            { k: "Raison sociale", v: "VSK" },
            { k: "Forme juridique", v: "SARL à capital variable" },
            { k: "Capital social", v: "3 € (capital variable, minimum 1 €)" },
            { k: "SIREN", v: "105 185 789" },
            { k: "RCS", v: "Paris, 105 185 789 (immatriculée le 20/05/2026)" },
            { k: "TVA intracommunautaire", v: "FR83 105 185 789" },
            { k: "Siège social", v: "47, rue Vivienne, 75002 Paris, France" },
            { k: "E-mail de contact", v: "contact@vskstudio.fr" },
            {
                k: "Hébergeur",
                v: "Contabo GmbH, Aschauer Straße 32a, 81549 München, Allemagne",
            },
        ],
    },
}
