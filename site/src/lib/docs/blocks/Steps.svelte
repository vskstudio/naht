<script lang="ts">
    import type { Snippet } from "svelte"

    let { children }: { children?: Snippet } = $props()
</script>

<ol class="steps">{@render children?.()}</ol>

<style>
    .steps {
        margin: 28px 0 0;
        padding: 0;
        list-style: none;
        counter-reset: step;
    }
</style>
