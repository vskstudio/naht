<script lang="ts">
    import { t } from "../../i18n"

    const ICONS = [
        { ink: "M8 10h18v24H8zM13 5h19v24", thread: "M12 18h10M12 24h7" },
        {
            ink: "M6 20a5 5 0 1 0 10 0a5 5 0 1 0 -10 0M24 20a5 5 0 1 0 10 0a5 5 0 1 0 -10 0",
            thread: "M16 20h8M20 8v6M20 26v6",
        },
        { ink: "M6 14h28v20H6zM13 14v-5h14v5", thread: "M16 22l8 6M24 22l-8 6" },
    ] as const

    const items = t.guarantees.items.map((item, index) => ({ ...item, icon: ICONS[index] }))
</script>

<section class="guarantees">
    <div class="wrap">
        <h2 class="section-title">{t.guarantees.title}</h2>
        <div class="register">
            {#each items as item (item.title)}
                <div class="row">
                    <div class="head">
                        {#if item.icon}
                            <svg width="44" height="44" viewBox="0 0 40 40" aria-hidden="true">
                                <path
                                    d={item.icon.ink}
                                    fill="none"
                                    stroke="var(--ink)"
                                    stroke-width="2.2"
                                    stroke-linejoin="round"
                                    stroke-linecap="round"
                                />
                                <path
                                    d={item.icon.thread}
                                    fill="none"
                                    stroke="var(--thread)"
                                    stroke-width="2.6"
                                    stroke-linecap="round"
                                />
                            </svg>
                        {/if}
                        <h3>{item.title}</h3>
                    </div>
                    <p>{item.text}</p>
                </div>
            {/each}
        </div>
    </div>
</section>

<style>
    .guarantees {
        padding: 0 0 120px;
    }

    .register {
        margin-top: 52px;
        border-top: 1.5px solid var(--ink);
    }

    .row {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(min(100%, 320px), 1fr));
        gap: 16px 48px;
        padding: 34px 0;
        border-bottom: 1px solid var(--line);
        align-items: start;
    }

    .head {
        display: flex;
        gap: 18px;
        align-items: center;
    }

    svg {
        flex: 0 0 auto;
    }

    h3 {
        margin: 0;
        font-size: 23px;
        line-height: 1.25;
        letter-spacing: -0.02em;
        font-weight: 700;
    }

    p {
        margin: 0;
        color: var(--ink-soft);
        max-width: 52ch;
    }
</style>
