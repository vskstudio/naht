import Prism from "prismjs"
import "prismjs/components/prism-lua.js"
import "prismjs/components/prism-toml.js"
import "prismjs/components/prism-bash.js"
import "prismjs/components/prism-json.js"
import "prismjs/components/prism-http.js"
import { escapeSvelte } from "mdsvex"

Prism.languages.luau = Prism.languages.extend("lua", {
    keyword:
        /\b(?:and|break|continue|do|else|elseif|end|export|false|for|function|if|in|local|nil|not|or|repeat|return|then|true|type|typeof|until|while)\b/,
})
Prism.languages.insertBefore("luau", "string", {
    template: {
        pattern: /`(?:\\.|[^`\\])*`/,
        greedy: true,
        alias: "string",
    },
})

const ALIASES = { lua: "luau", sh: "bash", shell: "bash", jsonc: "json" }
const LABELS = { console: "terminal", bash: "sh", text: "text" }

function escapeHtml(text) {
    return text.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;")
}

function grammarFor(lang) {
    return Prism.languages[ALIASES[lang] ?? lang]
}

function highlightWith(code, lang) {
    const grammar = grammarFor(lang)
    return grammar ? Prism.highlight(code, grammar, lang) : escapeHtml(code)
}

function highlightConsole(code) {
    return code
        .split("\n")
        .map((line) => {
            if (line.startsWith("$ ")) {
                return `<span class="prompt">$</span> ${highlightWith(line.slice(2), "bash")}`
            }
            if (line.startsWith("# "))
                return `<span class="token comment">${escapeHtml(line)}</span>`
            return `<span class="output">${escapeHtml(line)}</span>`
        })
        .join("\n")
}

function readTitle(meta) {
    const match = /title=(?:"([^"]+)"|(\S+))/.exec(meta ?? "")
    return match ? (match[1] ?? match[2]) : ""
}

export function highlight(code, lang, meta) {
    const language = (lang ?? "text").toLowerCase()
    const html = language === "console" ? highlightConsole(code) : highlightWith(code, language)
    const title = readTitle(meta)
    const label = LABELS[ALIASES[language] ?? language] ?? ALIASES[language] ?? language
    const attributes = [`class="language-${language}"`, `data-label="${escapeHtml(label)}"`]
    if (title) attributes.push(`data-title="${escapeHtml(title)}"`)
    return `<pre ${attributes.join(" ")}><code class="language-${language}">${escapeSvelte(html)}</code></pre>`
}
