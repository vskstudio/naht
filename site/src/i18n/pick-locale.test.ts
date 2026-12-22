import { describe, expect, test } from "bun:test"
import { pickLocale } from "./pick-locale"

describe("pickLocale", () => {
    test("takes the first supported language", () => {
        expect(pickLocale(["de-DE", "fr-FR", "en-US"])).toBe("fr")
    })

    test("reads the region-less prefix in any case", () => {
        expect(pickLocale(["FR"])).toBe("fr")
    })

    test("falls back to English when nothing matches", () => {
        expect(pickLocale(["de-DE", "ja"])).toBe("en")
        expect(pickLocale([])).toBe("en")
    })
})
