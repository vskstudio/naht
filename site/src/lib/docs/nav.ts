import type { Dictionary } from "../../i18n/en"

export type SectionId = keyof Dictionary["docs"]["sections"]

export const SECTIONS: readonly { readonly id: SectionId; readonly slugs: readonly string[] }[] = [
    { id: "start", slugs: ["introduction", "quickstart", "installation"] },
    { id: "concepts", slugs: ["core-concepts", "architecture", "sync-engine", "conflicts"] },
    { id: "config", slugs: ["file-mapping", "configuration", "migrating"] },
    { id: "reference", slugs: ["cli", "protocol", "terrain-assets"] },
    { id: "project", slugs: ["troubleshooting"] },
]

export const ORDER: readonly string[] = SECTIONS.flatMap((section) => section.slugs)

export function sectionOf(slug: string): SectionId | null {
    return SECTIONS.find((section) => section.slugs.includes(slug))?.id ?? null
}

export function neighbours(slug: string): { previous: string | null; next: string | null } {
    const index = ORDER.indexOf(slug)
    if (index < 0) return { previous: null, next: null }
    return { previous: ORDER[index - 1] ?? null, next: ORDER[index + 1] ?? null }
}
