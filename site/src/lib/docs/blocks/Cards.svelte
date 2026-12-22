<script lang="ts">
    import type { Snippet } from "svelte"

    let { children }: { children?: Snippet } = $props()
</script>

<div class="cards">{@render children?.()}</div>

<style>
    .cards {
        margin-top: 24px;
        display: grid;
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 14px;
    }

    @media (max-width: 640px) {
        .cards {
            grid-template-columns: 1fr;
        }
    }
</style>
