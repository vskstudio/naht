export type TocEntry = { readonly id: string; readonly text: string; readonly level: 2 | 3 }

export function readToc(root: ParentNode): TocEntry[] {
    return [...root.querySelectorAll<HTMLHeadingElement>("h2[id], h3[id]")].map((heading) => ({
        id: heading.id,
        text: heading.textContent?.trim() ?? "",
        level: heading.tagName === "H2" ? 2 : 3,
    }))
}
