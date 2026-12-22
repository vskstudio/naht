import { describe, expect, test } from "bun:test"
import { mergeScenario } from "./merge"

const markers = { file: "file", studio: "studio" }
const texts = (lines: { text: string }[]) => lines.map((line) => line.text)

describe("mergeScenario", () => {
    test("one side changed: the change goes through", () => {
        const merge = mergeScenario("files", markers)
        expect(merge.outcome).toBe("synced")
        expect(texts(merge.result)).toContain("  power = 52,")
    })

    test("both sides changed different lines: both changes are kept", () => {
        const merge = mergeScenario("both", markers)
        expect(merge.outcome).toBe("merged")
        expect(texts(merge.result)).toEqual([
            "return {",
            "  power = 52,",
            "  enabled = true,",
            "  cooldown = 0.8,",
            "}",
        ])
        expect(merge.result.filter((line) => line.tone === "changed")).toHaveLength(2)
    })

    test("both sides changed the same line: git markers around that line only", () => {
        const merge = mergeScenario("conflict", markers)
        expect(merge.outcome).toBe("conflict")
        expect(texts(merge.result)).toEqual([
            "return {",
            "<<<<<<< file",
            "  power = 52,",
            "=======",
            "  power = 60,",
            ">>>>>>> studio",
            "  enabled = true,",
            "  cooldown = 1,",
            "}",
        ])
    })
})
