<script lang="ts">
    import { t } from "../i18n"
    import GitHubMark from "./brand/GitHubMark.svelte"
    import Logo from "./brand/Logo.svelte"
    import { REPOSITORY, doc } from "./links"

    let { sections = true }: { sections?: boolean } = $props()
</script>

<header class="site-header">
    <div class="wrap bar">
        <a class="home" href="#/" aria-label={t.nav.home}><Logo /></a>
        <nav aria-label="Naht">
            {#if sections}
                <a href="#merge">{t.nav.how}</a>
                <a href="#comparison">{t.nav.comparison}</a>
            {/if}
            <a href={doc("introduction")}>{t.nav.docs}</a>
        </nav>
        <a class="github" href={REPOSITORY} rel="noreferrer">
            <GitHubMark />
            {t.nav.github}
        </a>
    </div>
</header>

<style>
    .site-header {
        position: relative;
        z-index: 3;
    }

    .bar {
        height: 76px;
        display: flex;
        align-items: center;
        gap: 40px;
    }

    .home:hover {
        text-decoration: none;
    }

    nav {
        display: flex;
        gap: 28px;
        font-size: 15px;
        font-weight: 600;
        color: var(--ink-soft);
    }

    .github {
        margin-left: auto;
        display: inline-flex;
        align-items: center;
        gap: 8px;
        height: 40px;
        padding: 0 14px;
        border: 1.5px solid var(--line);
        border-radius: 10px;
        font-size: 15px;
        font-weight: 600;
        transition: border-color 0.15s;
    }

    .github:hover {
        border-color: var(--faint);
        text-decoration: none;
    }

    @media (max-width: 760px) {
        .bar {
            gap: 20px;
        }

        nav a:not(:last-child) {
            display: none;
        }
    }
</style>
