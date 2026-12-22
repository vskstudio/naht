import { describe, expect, test } from "bun:test"
import { parseHash } from "./route"

describe("parseHash", () => {
    test("opens the introduction for a bare docs link", () => {
        expect(parseHash("#/docs")).toEqual({ name: "docs", slug: "introduction", anchor: "" })
    })

    test("reads the page and the heading", () => {
        expect(parseHash("#/docs/cli#naht-serve")).toEqual({
            name: "docs",
            slug: "cli",
            anchor: "naht-serve",
        })
    })

    test("routes the legal notice", () => {
        expect(parseHash("#/legal")).toEqual({ name: "legal" })
    })

    test("treats a section anchor as the landing page", () => {
        expect(parseHash("#merge")).toEqual({ name: "landing" })
        expect(parseHash("")).toEqual({ name: "landing" })
    })
})
