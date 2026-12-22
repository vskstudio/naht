import { vitePreprocess } from "@sveltejs/vite-plugin-svelte"
import { mdsvex } from "mdsvex"
import rehypeSlug from "rehype-slug"

export default {
    onwarn: (warning, handle) => {
        if (warning.code === "script_context_deprecated" && warning.filename?.endsWith(".svx"))
            return
        handle(warning)
    },
    extensions: [".svelte", ".svx"],
    preprocess: [vitePreprocess(), mdsvex({ extensions: [".svx"], rehypePlugins: [rehypeSlug] })],
}
