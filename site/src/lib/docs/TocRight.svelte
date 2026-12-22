<script lang="ts">
    import { t } from "../../i18n"
    import { doc } from "../links"
    import type { TocEntry } from "./toc"

    let { slug, toc }: { slug: string; toc: readonly TocEntry[] } = $props()

    let activeId = $state("")

    $effect(() => {
        const targets = toc.flatMap((entry) => document.getElementById(entry.id) ?? [])
        activeId = targets[0]?.id ?? ""
        if (targets.length === 0) return
        const observer = new IntersectionObserver(
            (entries) => {
                for (const entry of entries) if (entry.isIntersecting) activeId = entry.target.id
            },
            { rootMargin: "0px 0px -70% 0px" },
        )
        for (const target of targets) observer.observe(target)
        return () => observer.disconnect()
    })
</script>

<aside class="rail">
    {#if toc.length > 0}
        <nav aria-label={t.docs.onThisPage}>
            <div class="title">{t.docs.onThisPage}</div>
            {#each toc as entry (entry.id)}
                <a
                    href={doc(slug, entry.id)}
                    class={{ sub: entry.level === 3 }}
                    aria-current={entry.id === activeId ? "location" : undefined}
                >
                    <span class="mark"></span>{entry.text}
                </a>
            {/each}
        </nav>
    {/if}
</aside>

<style>
    .rail {
        flex: 0 0 200px;
        position: sticky;
        top: 64px;
        max-height: calc(100vh - 64px);
        overflow-y: auto;
        padding: 44px 0;
        font-size: 14px;
        line-height: 1.5;
    }

    .title {
        font-weight: 700;
        margin-bottom: 10px;
    }

    a {
        display: flex;
        align-items: center;
        gap: 8px;
        padding: 4px 0 4px 24px;
        color: var(--muted);
    }

    a.sub {
        padding-left: 36px;
    }

    a:hover {
        color: var(--ink);
    }

    .mark {
        display: none;
        flex: 0 0 auto;
        width: 16px;
        height: 2px;
        background: var(--thread);
    }

    a[aria-current="location"] {
        padding-left: 0;
        color: var(--ink);
        font-weight: 600;
    }

    a.sub[aria-current="location"] {
        padding-left: 12px;
    }

    a[aria-current="location"] .mark {
        display: block;
    }

    @media (max-width: 1180px) {
        .rail {
            display: none;
        }
    }
</style>
