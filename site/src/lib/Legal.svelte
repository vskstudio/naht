<script lang="ts">
    import { t } from "../i18n"
    import SiteFooter from "./SiteFooter.svelte"
    import SiteHeader from "./SiteHeader.svelte"
</script>

<SiteHeader sections={false} />
<main class="wrap legal">
    <a class="quiet-link back" href="#/">← {t.legal.back}</a>
    <h1 class="section-title">{t.legal.title}</h1>
    <p class="section-lead">{t.legal.intro}</p>
    <dl>
        {#each t.legal.rows as row (row.k)}
            <div class="row">
                <dt>{row.k}</dt>
                <dd>{row.v}</dd>
            </div>
        {/each}
    </dl>
</main>
<SiteFooter />

<style>
    .legal {
        padding-top: 56px;
        padding-bottom: 120px;
    }

    .back {
        display: inline-block;
        margin-bottom: 28px;
        font-size: 15px;
        font-weight: 600;
        color: var(--ink-soft);
    }

    dl {
        margin: 52px 0 0;
        border-top: 1.5px solid var(--ink);
    }

    .row {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(min(100%, 280px), 1fr));
        gap: 4px 48px;
        padding: 18px 0;
        border-bottom: 1px solid var(--line);
    }

    dt {
        font-weight: 600;
    }

    dd {
        margin: 0;
        color: var(--ink-soft);
    }
</style>
