import { readable } from "svelte/store"
import { parseHash } from "./route"

export const route = readable(parseHash(location.hash), (set) => {
    const update = () => set(parseHash(location.hash))
    window.addEventListener("hashchange", update)
    return () => window.removeEventListener("hashchange", update)
})

export function navigate(to: string): void {
    if (location.hash !== to) location.hash = to
}
