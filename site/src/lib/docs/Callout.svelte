<script lang="ts">
    import type { Snippet } from "svelte"
    import { t } from "../../i18n"

    type Kind = keyof typeof t.docs.callouts

    let {
        type = "note",
        title = "",
        children,
    }: { type?: Kind; title?: string; children?: Snippet } = $props()
</script>

<div class={["callout", { strong: type === "warning" || type === "important" }]}>
    <div class="title">{title || t.docs.callouts[type]}</div>
    <div class="body">{@render children?.()}</div>
</div>

<style>
    .callout {
        margin-top: 24px;
        padding: 14px 18px;
        border-left: 3px solid var(--line-strong);
        background: var(--surface);
        border-radius: 0 10px 10px 0;
    }

    .callout.strong {
        border-left-color: var(--thread);
    }

    .title {
        font-weight: 700;
    }

    .body {
        font-size: 16px;
        color: var(--ink-soft);
    }

    .body :global(p:first-child) {
        margin-top: 0;
    }
</style>
