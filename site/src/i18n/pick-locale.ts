export const LOCALES = ["en", "fr"] as const

export type Locale = (typeof LOCALES)[number]

const isLocale = (code: string): code is Locale => (LOCALES as readonly string[]).includes(code)

export function pickLocale(languages: readonly string[]): Locale {
    for (const language of languages) {
        const code = language.slice(0, 2).toLowerCase()
        if (isLocale(code)) return code
    }
    return "en"
}
