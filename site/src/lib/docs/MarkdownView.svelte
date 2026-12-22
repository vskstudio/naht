<script lang="ts">
    import { t } from "../../i18n"
    import { doc } from "../links"
    import { neighbours, sectionOf } from "./nav"
    import { getDoc, titleOf } from "./registry"
    import { readToc, type TocEntry } from "./toc"
    import { enhanceCodeBlocks } from "./code-blocks"

    let { slug, toc = $bindable([]) }: { slug: string; toc?: TocEntry[] } = $props()

    const page = $derived(getDoc(slug))
    const section = $derived(sectionOf(slug))
    const pager = $derived(neighbours(slug))

    let article = $state<HTMLElement>()

    $effect(() => {
        if (!article) return
        toc = readToc(article)
        return enhanceCodeBlocks(article, { copy: t.docs.copy, copied: t.docs.copied })
    })
</script>

<article class="doc">
    {#if page}
        {#if section}
            <div class="section">{t.docs.sections[section]}</div>
        {/if}
        <h1>{page.title}</h1>
        {#if page.desc}
            <p class="lead">{page.desc}</p>
        {/if}
        <div class="prose" bind:this={article}>
            <page.component />
        </div>
        <nav class="pager" aria-label={`${t.docs.previous} / ${t.docs.next}`}>
            {#if pager.previous}
                <a class="card" href={doc(pager.previous)}>
                    <span class="direction">{t.docs.previous}</span>
                    <span class="name">{titleOf(pager.previous)}</span>
                </a>
            {:else}
                <span></span>
            {/if}
            {#if pager.next}
                <a class="card next" href={doc(pager.next)}>
                    <span class="direction">{t.docs.next}</span>
                    <span class="name">{titleOf(pager.next)}</span>
                </a>
            {/if}
        </nav>
    {:else}
        <h1>{t.docs.notFound}</h1>
        <p class="lead">{t.docs.notFoundText}</p>
    {/if}
</article>

<style>
    .doc {
        max-width: 68ch;
    }

    .section {
        font-size: 15px;
        color: var(--muted);
        font-weight: 600;
    }

    h1 {
        margin: 6px 0 0;
        font-size: 42px;
        line-height: 1.08;
        letter-spacing: -0.035em;
        font-weight: 700;
    }

    .lead {
        margin: 14px 0 0;
        font-size: 19px;
        color: var(--ink-soft);
    }

    .prose :global(h1) {
        display: none;
    }

    .prose :global(h2) {
        margin: 52px 0 0;
        font-size: 28px;
        line-height: 1.18;
        letter-spacing: -0.035em;
        font-weight: 700;
        scroll-margin-top: 88px;
    }

    .prose :global(h3) {
        margin: 32px 0 0;
        font-size: 21px;
        line-height: 1.25;
        letter-spacing: -0.02em;
        font-weight: 700;
        scroll-margin-top: 88px;
    }

    .prose :global(p) {
        margin: 14px 0 0;
    }

    .prose :global(ul),
    .prose :global(ol) {
        margin: 14px 0 0;
        padding-left: 22px;
    }

    .prose :global(li + li) {
        margin-top: 4px;
    }

    .prose :global(li::marker) {
        color: var(--faint);
    }

    .prose :global(strong) {
        font-weight: 650;
    }

    .prose :global(a) {
        color: var(--thread);
        font-weight: 600;
        text-decoration: underline;
        text-decoration-color: rgba(224, 72, 43, 0.45);
        text-underline-offset: 4px;
    }

    .prose :global(a:hover) {
        text-decoration-color: var(--thread);
    }

    .prose :global(:not(pre) > code) {
        font-family: var(--mono);
        font-size: 0.88em;
        letter-spacing: -0.015em;
        background: var(--surface);
        border: 1px solid var(--line);
        border-radius: 5px;
        padding: 0 5px;
        overflow-wrap: anywhere;
    }

    .prose :global(blockquote) {
        margin: 24px 0 0;
        padding: 2px 18px;
        border-left: 3px solid var(--line-strong);
        color: var(--ink-soft);
    }

    .prose :global(table) {
        display: block;
        overflow-x: auto;
        margin-top: 18px;
        width: fit-content;
        max-width: 100%;
        border-collapse: collapse;
        border: 1.5px solid var(--line-strong);
        border-radius: 12px;
        background: var(--surface);
        font-size: 15px;
    }

    .prose :global(th),
    .prose :global(td) {
        text-align: left;
        padding: 10px 14px;
        border-bottom: 1px solid var(--line);
        vertical-align: top;
    }

    .prose :global(thead th) {
        color: var(--muted);
        font-size: 14px;
        font-weight: 600;
    }

    .prose :global(tbody tr:last-child > *) {
        border-bottom: none;
    }

    .prose :global(.sheet) {
        position: relative;
        margin: 44px 0 0;
        background: var(--surface);
        border: 1.5px solid var(--line-strong);
        border-radius: 0 12px 12px 12px;
    }

    .prose :global(.sheet-tab) {
        position: absolute;
        left: -1.5px;
        top: -31px;
        height: 30px;
        padding: 0 12px;
        display: flex;
        align-items: center;
        gap: 8px;
        background: var(--surface);
        border: 1.5px solid var(--line-strong);
        border-bottom: none;
        border-radius: 8px 8px 0 0;
        font-family: var(--mono);
        font-size: 13px;
    }

    .prose :global(.sheet-copy) {
        position: absolute;
        top: 10px;
        right: 10px;
        font: inherit;
        font-size: 12px;
        font-weight: 600;
        color: var(--ink);
        border: 1.5px solid var(--line);
        background: var(--surface);
        border-radius: 6px;
        padding: 0 8px;
        height: 24px;
        cursor: pointer;
    }

    .prose :global(.sheet-copy:hover) {
        border-color: var(--faint);
    }

    .prose :global(pre) {
        margin: 0;
        padding: 14px 18px;
        font-family: var(--mono);
        font-size: 14px;
        line-height: 1.65;
        letter-spacing: -0.015em;
        overflow-x: auto;
        color: var(--ink);
    }

    .prose :global(pre code) {
        font: inherit;
    }

    .prose :global(.sheet-file) {
        color: var(--ink);
        font-weight: 500;
    }

    .prose :global(.sheet-file + .sheet-lang) {
        color: var(--faint);
    }

    .prose :global(.sheet-lang) {
        color: var(--muted);
    }

    .prose :global(.sheet.terminal) {
        background: var(--bg);
    }

    .prose :global(.sheet.terminal .sheet-tab) {
        background: var(--bg);
    }

    .prose :global(.sheet.terminal pre) {
        color: var(--ink);
    }

    .prose :global(.prompt) {
        color: var(--thread);
        font-weight: 500;
        user-select: none;
    }

    .prose :global(.output) {
        color: var(--muted);
    }

    .prose :global(.token.comment) {
        color: var(--faint);
        font-style: italic;
    }

    .prose :global(.token.keyword),
    .prose :global(.token.boolean),
    .prose :global(.token.method) {
        color: var(--code-keyword);
    }

    .prose :global(.token.string),
    .prose :global(.token.header-value) {
        color: var(--code-string);
    }

    .prose :global(.token.number) {
        color: var(--code-number);
    }

    .prose :global(.token.function),
    .prose :global(.token.table) {
        color: var(--ink);
        font-weight: 500;
    }

    .prose :global(.token.key),
    .prose :global(.token.property),
    .prose :global(.token.header-name),
    .prose :global(.token.parameter) {
        color: var(--code-key);
    }

    .prose :global(.token.punctuation),
    .prose :global(.token.operator) {
        color: var(--muted);
    }

    .pager {
        margin-top: 64px;
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 16px;
    }

    .card {
        display: flex;
        flex-direction: column;
        border: 1.5px solid var(--line);
        border-radius: 12px;
        padding: 14px 18px;
        transition: border-color 0.15s;
    }

    .card:hover {
        text-decoration: none;
        border-color: var(--faint);
    }

    .card.next {
        text-align: right;
        border-color: var(--ink);
    }

    .direction {
        font-size: 14px;
        color: var(--muted);
    }

    .name {
        font-weight: 700;
    }

    .next .name {
        color: var(--thread);
    }

    @media (max-width: 560px) {
        h1 {
            font-size: 34px;
        }

        .pager {
            grid-template-columns: 1fr;
        }
    }
</style>
