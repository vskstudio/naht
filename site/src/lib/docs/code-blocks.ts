type Labels = { readonly copy: string; readonly copied: string }

const RESET_MS = 1400

function languageOf(pre: HTMLPreElement): string {
    const match = /language-([\w-]+)/.exec(pre.className)
    return match?.[1] ?? "text"
}

export function enhanceCodeBlocks(root: HTMLElement, labels: Labels): () => void {
    const timers = new Set<ReturnType<typeof setTimeout>>()
    for (const pre of root.querySelectorAll<HTMLPreElement>("pre")) {
        if (pre.parentElement?.classList.contains("sheet")) continue
        const sheet = document.createElement("div")
        sheet.className = "sheet"
        const tab = document.createElement("div")
        tab.className = "sheet-tab"
        tab.textContent = languageOf(pre)
        const button = document.createElement("button")
        button.type = "button"
        button.className = "sheet-copy"
        button.textContent = labels.copy
        button.addEventListener("click", async () => {
            try {
                await navigator.clipboard.writeText(pre.innerText)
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
