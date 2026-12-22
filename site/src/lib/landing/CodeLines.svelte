<script lang="ts">
    import type { CodeLine } from "./merge"

    let { lines }: { lines: readonly CodeLine[] } = $props()
</script>

<div class="mono code">
    {#each lines as line, index (index)}
        <div class="line {line.tone}">{line.text}</div>
    {/each}
</div>

<style>
    .code {
        font-size: 14px;
        line-height: 1.8;
        white-space: pre;
    }

    .line {
        padding: 0 8px;
        border-radius: 4px;
        color: var(--ink-soft);
    }

    .changed {
        background: var(--wash);
        color: var(--wash-ink);
    }

    .conflict {
        background: var(--wash);
        color: var(--conflict-ink);
    }
</style>
