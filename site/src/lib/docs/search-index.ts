import { slug } from "github-slugger"

export type SearchEntry = {
    readonly slug: string
    readonly title: string
    readonly heading: string | null
    readonly id: string | null
}

export type SearchSource = { readonly slug: string; readonly title: string; readonly raw: string }

const HEADING = /^(#{2,3})\s+(.+)$/gm

function body(raw: string): string {
    return raw.replace(/^---[\s\S]*?---/, "").replace(/<script[\s\S]*?<\/script>/g, "")
}

export function buildSearchIndex(sources: readonly SearchSource[]): SearchEntry[] {
    return sources.flatMap(({ slug: page, title, raw }) => [
        { slug: page, title, heading: null, id: null },
        ...[...body(raw).matchAll(HEADING)].map((match) => {
            const heading = (match[2] ?? "").replace(/[*`_]/g, "").trim()
            return { slug: page, title, heading, id: slug(heading) }
        }),
    ])
}

export function searchEntries(
    index: readonly SearchEntry[],
    query: string,
    limit = 12,
): SearchEntry[] {
    const needle = query.trim().toLowerCase()
    if (!needle) return index.filter((entry) => entry.heading === null)
    return index
        .filter((entry) => (entry.heading ?? entry.title).toLowerCase().includes(needle))
        .slice(0, limit)
}
