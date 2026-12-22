import { en, type Dictionary } from "./en"
import { fr } from "./fr"
import { pickLocale, type Locale } from "./pick-locale"

const dictionaries: Record<Locale, Dictionary> = { en, fr }

const browserLanguages = navigator.languages.length > 0 ? navigator.languages : [navigator.language]

export const locale: Locale = pickLocale(browserLanguages)

export const t: Dictionary = dictionaries[locale]

export function applyDocumentLocale(): void {
    document.documentElement.lang = t.meta.lang
    document.title = t.meta.title
    const setContent = (selector: string, value: string) => {
        document.head.querySelector(selector)?.setAttribute("content", value)
    }
    setContent('meta[name="description"]', t.meta.description)
    setContent('meta[property="og:title"]', t.meta.title)
    setContent('meta[property="og:description"]', t.meta.description)
    setContent('meta[property="og:locale"]', t.meta.ogLocale)
    setContent('meta[name="twitter:title"]', t.meta.title)
    setContent('meta[name="twitter:description"]', t.meta.description)
}
