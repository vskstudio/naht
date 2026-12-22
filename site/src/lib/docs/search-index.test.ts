import { describe, expect, test } from "bun:test"
import { buildSearchIndex, searchEntries } from "./search-index"

const raw = `---
title: Conflicts
---

<script>
  import Callout from "x"
</script>

## How a conflict *looks*

### Résoudre à la main
`

describe("search index", () => {
    const index = buildSearchIndex([{ slug: "conflicts", title: "Conflicts", raw }])

    test("lists the page then its headings, without markdown marks", () => {
        expect(index.map((entry) => entry.heading)).toEqual([
            null,
            "How a conflict looks",
            "Résoudre à la main",
        ])
    })

    test("gives each heading the id rehype-slug writes", () => {
        expect(index[2]?.id).toBe("résoudre-à-la-main")
    })

    test("shows pages only for an empty query", () => {
        expect(searchEntries(index, "  ")).toHaveLength(1)
    })

    test("matches headings case-insensitively", () => {
        expect(searchEntries(index, "MAIN").map((entry) => entry.id)).toEqual([
            "résoudre-à-la-main",
        ])
    })
})
