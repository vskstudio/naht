<script lang="ts">
    import DocsLayout from "./lib/docs/DocsLayout.svelte"
    import { route } from "./lib/docs/router"
    import Landing from "./lib/landing/Landing.svelte"
    import Legal from "./lib/Legal.svelte"

    let previousPage = $state($route.name)

    $effect(() => {
        if ($route.name === previousPage) return
        previousPage = $route.name
        if ($route.name !== "docs") window.scrollTo({ top: 0 })
    })
</script>

{#if $route.name === "docs"}
    <DocsLayout slug={$route.slug} anchor={$route.anchor} />
{:else if $route.name === "legal"}
    <Legal />
{:else}
    <Landing />
{/if}
