<script lang="ts">
    import { t } from "../i18n"
    import { REPOSITORY, doc } from "./links"
</script>

<footer class="site-footer">
    <div class="wrap bar">
        <div class="meaning">
            <svg width="96" height="14" viewBox="0 0 96 14" aria-hidden="true">
                <path
                    d="M2 7h70"
                    stroke="var(--thread)"
                    stroke-width="2"
                    stroke-dasharray="8 6"
                    stroke-linecap="round"
                />
                <path
                    d="M80 2l10 10M90 2L80 12"
                    stroke="var(--thread)"
                    stroke-width="2.4"
                    stroke-linecap="round"
                />
            </svg>
            <span><span class="serif-turn name">Naht</span> {t.footer.meaning}</span>
        </div>
        <nav aria-label={t.footer.legal}>
            <a href={doc("introduction")}>{t.footer.docs}</a>
            <a href={REPOSITORY} rel="noreferrer">{t.footer.github}</a>
            <a href="#/legal">{t.footer.legal}</a>
            <span class="license">{t.footer.license}</span>
        </nav>
    </div>
</footer>

<style>
    .site-footer {
        padding: 44px 0 60px;
        border-top: 1px solid var(--raised);
    }

    .bar {
        display: flex;
        justify-content: space-between;
        align-items: center;
        gap: 24px;
        flex-wrap: wrap;
        font-size: 15px;
        color: var(--ink-soft);
    }

    .meaning {
        display: flex;
        align-items: center;
        gap: 16px;
    }

    .name {
        font-size: 18px;
        color: var(--ink);
    }

    nav {
        display: flex;
        gap: 22px;
        flex-wrap: wrap;
    }

    .license {
        color: var(--muted);
    }
</style>
