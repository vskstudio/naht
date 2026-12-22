<script lang="ts">
    import type { Snippet } from "svelte"

    let { title, children }: { title: string; children?: Snippet } = $props()
</script>

<li class="step">
    <span class="number" aria-hidden="true"></span>
    <div class="title">{title}</div>
    <div class="body">{@render children?.()}</div>
</li>

<style>
    .step {
        position: relative;
        counter-increment: step;
        padding: 0 0 30px 52px;
        min-height: 34px;
    }

    .step:last-child {
        padding-bottom: 0;
    }

    .step::before {
        content: "";
        position: absolute;
        left: 16px;
        top: 40px;
        bottom: 6px;
        border-left: 2px dashed var(--thread);
        opacity: 0.55;
    }

    .step:last-child::before {
        display: none;
    }

    .number {
        position: absolute;
        left: 0;
        top: 0;
        width: 34px;
        height: 34px;
        display: grid;
        place-items: center;
        border: 1.5px solid var(--line-strong);
        border-radius: 9px;
        background: var(--surface);
        font-family: var(--mono);
        font-size: 15px;
        font-weight: 500;
    }

    .number::after {
        content: counter(step);
    }

    .title {
        font-size: 18px;
        font-weight: 700;
        line-height: 34px;
        letter-spacing: -0.02em;
    }

    .body {
        color: var(--ink-soft);
    }

    .body :global(p:first-child) {
        margin-top: 4px;
    }

    .body :global(.sheet) {
        margin-top: 40px;
    }
</style>
