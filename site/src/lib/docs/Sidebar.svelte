<script lang="ts">
    import { t } from "../../i18n"
    import { doc } from "../links"
    import { SECTIONS } from "./nav"
    import { titleOf } from "./registry"

    let { slug, open, onClose }: { slug: string; open: boolean; onClose: () => void } = $props()
</script>

{#if open}
    <button type="button" class="backdrop" aria-label={t.docs.closeMenu} onclick={onClose}></button>
{/if}
<aside id="docs-sidebar" class={["sidebar", { open }]}>
    <nav aria-label={t.nav.docs}>
        {#each SECTIONS as section (section.id)}
            <div class="group">
                <div class="group-title">{t.docs.sections[section.id]}</div>
                {#each section.slugs as item (item)}
                    <a
                        href={doc(item)}
                        aria-current={item === slug ? "page" : undefined}
                        onclick={onClose}
                    >
                        <svg width="10" height="10" viewBox="0 0 10 10" aria-hidden="true">
                            <path
                                d="M1 1l8 8M9 1L1 9"
                                stroke="var(--thread)"
                                stroke-width="2"
                                stroke-linecap="round"
                            />
                        </svg>
                        {titleOf(item)}
                    </a>
                {/each}
            </div>
        {/each}
    </nav>
</aside>

<style>
    .sidebar {
        flex: 0 0 248px;
        position: sticky;
        top: 64px;
        height: calc(100vh - 64px);
        overflow-y: auto;
        padding: 32px 0 40px;
        border-right: 1px solid var(--line);
    }

    nav {
        padding-right: 16px;
    }

    .group {
        margin-bottom: 22px;
    }

    .group-title {
        font-size: 16px;
        font-weight: 650;
        margin-bottom: 4px;
    }

    a {
        position: relative;
        display: flex;
        align-items: center;
        min-height: 38px;
        padding: 0 12px 0 22px;
        border-radius: 8px;
        font-size: 15px;
        line-height: 1.3;
        color: var(--ink-soft);
        transition: background 0.15s;
    }

    a:hover {
        text-decoration: none;
        background: var(--surface);
        color: var(--ink);
    }

    a svg {
        position: absolute;
        left: 7px;
        opacity: 0;
    }

    a[aria-current="page"] {
        background: rgba(224, 72, 43, 0.16);
        font-weight: 650;
        color: var(--ink);
    }

    a[aria-current="page"] svg {
        opacity: 1;
    }

    .backdrop {
        display: none;
    }

    @media (max-width: 960px) {
        .sidebar {
            position: fixed;
            top: 64px;
            left: 0;
            bottom: 0;
            height: auto;
            width: min(300px, 85vw);
            z-index: 30;
            padding: 24px 0 40px 20px;
            background: var(--bg);
            transform: translateX(-100%);
            visibility: hidden;
            transition:
                transform 0.22s ease,
                visibility 0.22s;
        }

        .sidebar.open {
            transform: none;
            visibility: visible;
        }

        .backdrop {
            display: block;
            position: fixed;
            inset: 64px 0 0;
            z-index: 29;
            border: none;
            background: rgba(10, 8, 10, 0.6);
        }
    }
</style>
