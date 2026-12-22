export type Route =
    | { readonly name: "landing" }
    | { readonly name: "legal" }
    | { readonly name: "docs"; readonly slug: string; readonly anchor: string }

export const DEFAULT_DOC = "introduction"

export function parseHash(hash: string): Route {
    if (hash === "#/docs" || hash.startsWith("#/docs/")) {
        const [slug = "", anchor = ""] = hash.slice("#/docs/".length).split("#")
        return { name: "docs", slug: slug || DEFAULT_DOC, anchor }
    }
    if (hash === "#/legal" || hash.startsWith("#/legal#")) return { name: "legal" }
    return { name: "landing" }
}
