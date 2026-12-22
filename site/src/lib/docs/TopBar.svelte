<script lang="ts">
    import { t } from "../../i18n"
    import Logo from "../brand/Logo.svelte"
    import { REPOSITORY } from "../links"

    let {
        menuOpen,
        onSearch,
        onMenu,
    }: { menuOpen: boolean; onSearch: () => void; onMenu: () => void } = $props()
</script>

<header class="topbar">
    <div class="bar">
        <button
            type="button"
            class="menu"
            aria-label={menuOpen ? t.docs.closeMenu : t.docs.openMenu}
            aria-expanded={menuOpen}
            aria-controls="docs-sidebar"
            onclick={onMenu}
        >
            <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true">
                {#if menuOpen}
                    <path
                        d="M5 5l10 10M15 5L5 15"
                        stroke="currentColor"
                        stroke-width="2"
                        stroke-linecap="round"
                    />
                {:else}
                    <path
                        d="M3 6h14M3 10h14M3 14h14"
                        stroke="currentColor"
                        stroke-width="2"
                        stroke-linecap="round"
                    />
                {/if}
            </svg>
        </button>
        <a class="home" href="#/" aria-label={t.nav.home}>
            <Logo size={28} wordmark={23} />
            <span class="label">{t.docs.label}</span>
        </a>
        <button type="button" class="search" onclick={onSearch}>
            <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2.2"
                stroke-linecap="round"
                aria-hidden="true"
            >
                <circle cx="11" cy="11" r="7" />
                <path d="m20 20-3.5-3.5" />
            </svg>
            <span class="search-text">{t.docs.search}</span>
            <kbd class="mono">Ctrl K</kbd>
        </button>
        <a class="github" href={REPOSITORY} rel="noreferrer">{t.nav.github}</a>
    </div>
</header>

<style>
    .topbar {
        position: sticky;
        top: 0;
        z-index: 40;
        border-bottom: 1px solid var(--line);
        background: var(--bg);
    }

    .bar {
        padding: 0 32px;
        height: 64px;
        display: flex;
        align-items: center;
        gap: 32px;
    }

    .home {
        display: flex;
        align-items: center;
        gap: 10px;
        flex: 0 0 216px;
    }

    .home:hover {
        text-decoration: none;
    }

    .label {
        font-size: 15px;
        color: var(--muted);
        font-weight: 600;
    }

    .search {
        flex: 0 1 420px;
        margin: 0 auto;
        display: flex;
        align-items: center;
        gap: 10px;
        height: 40px;
        padding: 0 14px;
        border: 1.5px solid var(--line);
        border-radius: 10px;
        background: var(--surface);
        color: var(--muted);
        font: inherit;
        font-size: 15px;
        cursor: pointer;
        transition: border-color 0.15s;
    }

    .search:hover {
        border-color: var(--faint);
    }

    kbd {
        margin-left: auto;
        font-size: 12px;
        border: 1px solid var(--line);
        border-radius: 5px;
        padding: 0 6px;
    }

    .github {
        font-size: 15px;
        font-weight: 600;
    }

    .menu {
        display: none;
        align-items: center;
        justify-content: center;
        width: 40px;
        height: 40px;
        margin-left: -10px;
        border: none;
        border-radius: 8px;
        background: transparent;
        color: var(--ink);
        cursor: pointer;
    }

    @media (max-width: 960px) {
        .bar {
            gap: 16px;
            padding: 0 20px;
        }

        .home {
            flex: 0 0 auto;
        }

        .menu {
            display: inline-flex;
        }

        .search {
            flex: 0 0 auto;
            margin: 0 0 0 auto;
            width: 40px;
            padding: 0;
            justify-content: center;
        }

        .search-text,
        kbd {
            display: none;
        }
    }

    @media (max-width: 480px) {
        .label,
        .github {
            display: none;
        }
    }
</style>
