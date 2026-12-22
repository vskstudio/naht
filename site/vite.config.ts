import { svelte } from "@sveltejs/vite-plugin-svelte"
import { defineConfig } from "vite"

export default defineConfig({
    base: "./",
    build: { sourcemap: false },
    plugins: [svelte()],
})
