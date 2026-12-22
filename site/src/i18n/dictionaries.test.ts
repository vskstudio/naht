import { describe, expect, test } from "bun:test"
import { en } from "./en"
import { fr } from "./fr"

type Tree = string | readonly Tree[] | { readonly [key: string]: Tree }

function shape(node: Tree, path = ""): string[] {
    if (typeof node === "string") return [path]
    if (Array.isArray(node)) {
        return [
            `${path}[${node.length}]`,
            ...node.flatMap((item, i) => shape(item, `${path}[${i}]`)),
        ]
    }
    return Object.entries(node).flatMap(([key, value]) =>
        shape(value, path ? `${path}.${key}` : key),
    )
}

function strings(node: Tree): string[] {
    if (typeof node === "string") return [node]
    if (Array.isArray(node)) return node.flatMap(strings)
    return Object.values(node).flatMap(strings)
}

describe("dictionaries", () => {
    test("French has the same keys and list lengths as English", () => {
        expect(shape(fr).sort()).toEqual(shape(en).sort())
    })

    test("no string is empty", () => {
        for (const value of [...strings(en), ...strings(fr)]) expect(value.trim()).not.toBe("")
    })

    test("no string uses an en dash or an em dash", () => {
        for (const value of [...strings(en), ...strings(fr)])
            expect(value).not.toMatch(/[\u2013\u2014]/)
    })
})
