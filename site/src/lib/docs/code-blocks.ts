type Labels = { readonly copy: string; readonly copied: string }

const RESET_MS = 1400

function tabFor(pre: HTMLPreElement): HTMLDivElement {
    const tab = document.createElement("div")
    tab.className = "sheet-tab"
    const title = pre.dataset["title"]
    const label = pre.dataset["label"] ?? "text"
    const name = document.createElement("span")
    name.className = title ? "sheet-file" : "sheet-lang"
    name.textContent = title ?? label
    tab.append(name)
    if (title) {
        const lang = document.createElement("span")
        lang.className = "sheet-lang"
        lang.textContent = label
        tab.append(lang)
    }
    return tab
}

function copyableText(pre: HTMLPreElement): string {
    if (!pre.classList.contains("language-console")) return pre.innerText
    const commands = pre.innerText
        .split("\n")
        .filter((line) => line.startsWith("$ "))
        .map((line) => line.slice(2))
    return commands.length > 0 ? commands.join("\n") : pre.innerText
}

export function enhanceCodeBlocks(root: HTMLElement, labels: Labels): () => void {
    const timers = new Set<ReturnType<typeof setTimeout>>()
    for (const pre of root.querySelectorAll<HTMLPreElement>("pre")) {
        if (pre.parentElement?.classList.contains("sheet")) continue
        const sheet = document.createElement("div")
        sheet.className = pre.classList.contains("language-console") ? "sheet terminal" : "sheet"
        const tab = tabFor(pre)
        const button = document.createElement("button")
        button.type = "button"
        button.className = "sheet-copy"
        button.textContent = labels.copy
        button.addEventListener("click", async () => {
            try {
                await navigator.clipboard.writeText(copyableText(pre))
            } catch {
                return
            }
            button.textContent = labels.copied
            const timer = setTimeout(() => {
                button.textContent = labels.copy
                timers.delete(timer)
            }, RESET_MS)
            timers.add(timer)
        })
        pre.before(sheet)
        sheet.append(tab, pre, button)
    }
    return () => {
        for (const timer of timers) clearTimeout(timer)
    }
}
