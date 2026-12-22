<script lang="ts">
    import type { Snippet } from "svelte"

    let { href, title, children }: { href: string; title: string; children?: Snippet } = $props()
</script>

<a class="card" {href}>
    <span class="title">
        <svg width="10" height="10" viewBox="0 0 10 10" aria-hidden="true">
            <path
                d="M1 1l8 8M9 1L1 9"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
            />
        </svg>
        {title}
    </span>
    <span class="text">{@render children?.()}</span>
</a>

<style>
    .card {
        display: flex;
        flex-direction: column;
        gap: 4px;
        padding: 16px 18px;
        border: 1.5px solid var(--line);
        border-radius: 12px;
        background: var(--surface);
        color: var(--ink);
        text-decoration: none;
        font-weight: 450;
        transition: border-color 0.15s;
    }

    .card:hover {
        border-color: var(--ink);
    }

    .title {
        display: flex;
        align-items: center;
        gap: 10px;
        font-weight: 700;
        letter-spacing: -0.02em;
    }

    .title svg {
        color: var(--thread);
        flex: none;
    }

    .text {
        font-size: 15px;
        line-height: 1.5;
        color: var(--muted);
    }

    .text :global(p) {
        margin: 0;
    }
</style>
