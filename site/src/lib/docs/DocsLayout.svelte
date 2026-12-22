<script lang="ts">
    import { tick } from "svelte"
    import MarkdownView from "./MarkdownView.svelte"
    import Search from "./Search.svelte"
    import Sidebar from "./Sidebar.svelte"
    import TocRight from "./TocRight.svelte"
    import TopBar from "./TopBar.svelte"
    import type { TocEntry } from "./toc"

    let { slug, anchor }: { slug: string; anchor: string } = $props()

    let toc = $state<TocEntry[]>([])
    let searchOpen = $state(false)
    let menuOpen = $state(false)

    $effect(() => {
        void slug
        menuOpen = false
    })

    $effect(() => {
        const target = anchor
        void slug
        tick().then(() => {
            const element = target ? document.getElementById(target) : null
            if (element) element.scrollIntoView({ block: "start" })
            else window.scrollTo({ top: 0 })
        })
    })

    function onKeydown(event: KeyboardEvent) {
        if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
            event.preventDefault()
            searchOpen = !searchOpen
        }
    }
</script>

<svelte:window onkeydown={onKeydown} />

<TopBar {menuOpen} onSearch={() => (searchOpen = true)} onMenu={() => (menuOpen = !menuOpen)} />
<div class="shell">
    <Sidebar {slug} open={menuOpen} onClose={() => (menuOpen = false)} />
    {#key slug}
        <main class="content">
            <MarkdownView {slug} bind:toc />
        </main>
        <TocRight {slug} {toc} />
    {/key}
</div>
<Search bind:open={searchOpen} />

<style>
    .shell {
        display: flex;
        align-items: flex-start;
        gap: 40px;
        padding: 0 32px;
        font-size: 17px;
        line-height: 1.65;
    }

    .content {
        flex: 1 1 auto;
        min-width: 0;
        padding: 44px 0 96px;
    }

    @media (max-width: 760px) {
        .shell {
            padding: 0 20px;
        }

        .content {
            padding: 32px 0 72px;
        }
    }
</style>
