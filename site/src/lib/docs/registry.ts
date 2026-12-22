import type { Component } from "svelte"
import { locale } from "../../i18n"
import { ORDER } from "./nav"
import { buildSearchIndex, type SearchEntry } from "./search-index"

type DocModule = { default: Component; metadata?: Record<string, string | undefined> }

export type DocPage = {
    readonly component: Component
    readonly title: string
    readonly desc: string | null
    readonly raw: string
}

const FALLBACK = "en"
const PATH = /\/content\/([^/]+)\/([^/]+)\.svx$/

const modules = import.meta.glob<DocModule>("../../content/**/*.svx", { eager: true })
const sources = import.meta.glob<string>("../../content/**/*.svx", {
    eager: true,
    query: "?raw",
    import: "default",
})

const pages = new Map<string, DocPage>()
for (const [path, module] of Object.entries(modules)) {
    const match = PATH.exec(path)
    if (!match) continue
    const [, pageLocale, slug] = match
    pages.set(`${pageLocale}/${slug}`, {
        component: module.default,
        title: module.metadata?.title ?? slug ?? "",
        desc: module.metadata?.desc ?? null,
        raw: sources[path] ?? "",
    })
}

export function getDoc(slug: string): DocPage | null {
    return pages.get(`${locale}/${slug}`) ?? pages.get(`${FALLBACK}/${slug}`) ?? null
}

export function titleOf(slug: string): string {
    return getDoc(slug)?.title ?? slug
}

export const searchIndex: readonly SearchEntry[] = buildSearchIndex(
    ORDER.flatMap((slug) => {
        const page = getDoc(slug)
        return page ? [{ slug, title: page.title, raw: page.raw }] : []
    }),
)
