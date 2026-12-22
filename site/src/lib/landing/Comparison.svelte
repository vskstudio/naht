<script lang="ts">
    import { t } from "../../i18n"
    import { doc } from "../links"
</script>

<section id="comparison" class="comparison">
    <div class="wrap">
        <h2 class="section-title">{t.comparison.title}</h2>
        <p class="section-lead">{t.comparison.lead}</p>
        <div class="scroller" role="region" aria-label={t.comparison.title}>
            <table>
                <thead>
                    <tr>
                        <th class="criterion" scope="col">{t.comparison.criterion}</th>
                        <th class="naht" scope="col">
                            <svg width="64" height="10" viewBox="0 0 64 10" aria-hidden="true">
                                <path
                                    d="M2 8l8-6M10 8L2 2M18 8l8-6M26 8l-8-6M34 8l8-6M42 8l-8-6M50 8l8-6M58 8l-8-6"
                                    stroke="var(--thread)"
                                    stroke-width="2"
                                    stroke-linecap="round"
                                />
                            </svg>
                            Naht
                        </th>
                        <th class="muted" scope="col">{t.comparison.others}</th>
                    </tr>
                </thead>
                <tbody>
                    {#each t.comparison.rows as row (row.label)}
                        <tr>
                            <th scope="row">{row.label}</th>
                            <td class="naht">{row.naht}</td>
                            <td class="muted">{row.others}</td>
                        </tr>
                    {/each}
                </tbody>
            </table>
        </div>
        <p class="migrate">
            {t.comparison.migrate}
            <a class="text-link" href={doc("migrating")}>{t.comparison.migrateLink}</a>
        </p>
    </div>
</section>

<style>
    .comparison {
        padding: 0 0 120px;
    }

    .scroller {
        margin-top: 44px;
        overflow-x: auto;
    }

    table {
        width: 100%;
        min-width: 640px;
        border-collapse: collapse;
        font-size: 17px;
        font-variant-numeric: tabular-nums;
    }

    th,
    td {
        text-align: left;
        padding: 18px;
        border-bottom: 1px solid var(--line);
        vertical-align: top;
    }

    thead tr {
        font-size: 15px;
    }

    tbody th {
        font-weight: 600;
    }

    .criterion {
        width: 34%;
    }

    thead .criterion,
    thead .muted {
        font-weight: 600;
    }

    .muted {
        color: var(--muted);
    }

    .naht {
        background: var(--surface);
        font-weight: 650;
    }

    thead .naht {
        font-weight: 750;
        font-size: 18px;
        border-radius: 12px 12px 0 0;
    }

    thead .naht svg {
        display: block;
        margin-bottom: 6px;
    }

    .migrate {
        margin: 26px 0 0;
        font-size: 16px;
        color: var(--ink-soft);
    }
</style>
