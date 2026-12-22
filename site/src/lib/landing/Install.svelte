<script lang="ts">
    import { t } from "../../i18n"
    import { doc } from "../links"

    const COMMANDS = [
        "naht init --from-rojo",
        "naht package-plugin -o naht-plugin.rbxmx",
        "naht serve",
    ] as const

    const steps = COMMANDS.map((command, index) => ({ command, ...t.install.steps[index] }))

    let copied = $state<number | null>(null)

    async function copy(index: number, command: string) {
        try {
            await navigator.clipboard.writeText(command)
            copied = index
        } catch {
            copied = null
        }
    }
</script>

<section id="start" class="install">
    <div class="wrap layout">
        <div class="intro">
            <h2 class="section-title">{t.install.title}</h2>
            <p class="lead">
                {t.install.lead}
                <a class="text-link" href={doc("installation")}>{t.install.guide}</a>
            </p>
            <p class="fresh">
                <a class="quiet-link" href={doc("quickstart")}>{t.install.fresh}</a>
            </p>
        </div>
        <ol class="band">
            {#each steps as step, index (step.command)}
                <li class="step">
                    <span class="serif-turn number">{index + 1}</span>
                    <div class="body">
                        <div class="where">{step.where}</div>
                        <div class="command">
                            <code class="mono">{step.command}</code>
                            <button
                                type="button"
                                class="copy"
                                onclick={() => copy(index, step.command)}
                            >
                                {copied === index ? t.install.copied : t.install.copy}
                            </button>
                        </div>
                        <div class="note">{step.note}</div>
                    </div>
                </li>
            {/each}
        </ol>
    </div>
</section>

<style>
    .install {
        padding: 0 0 120px;
    }

    .layout {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(min(100%, 300px), 1fr));
        gap: 48px;
        align-items: start;
    }

    .intro {
        max-width: 380px;
    }

    .lead {
        margin: 20px 0 0;
        color: var(--ink-soft);
    }

    .fresh {
        margin: 14px 0 0;
        font-size: 16px;
    }

    .band {
        grid-column: span 2;
        min-width: 0;
        margin: 0;
        list-style: none;
        background: var(--ink);
        color: var(--bg);
        border-radius: 0 16px 16px 16px;
        padding: 12px 30px;
    }

    .step {
        display: flex;
        gap: 16px;
        align-items: baseline;
        padding: 24px 0;
        border-bottom: 1px solid var(--paper-rule);
    }

    .step:last-child {
        border-bottom: none;
    }

    .number {
        font-size: 26px;
        color: var(--thread-deep);
        width: 18px;
    }

    .body {
        flex: 1;
        min-width: 0;
    }

    .where {
        font-weight: 650;
        font-size: 16px;
    }

    .command {
        margin-top: 10px;
        display: flex;
        align-items: center;
        gap: 14px;
        flex-wrap: wrap;
    }

    code {
        font-size: 16px;
        font-weight: 500;
        flex: 1;
        min-width: 0;
        overflow-wrap: anywhere;
    }

    .copy {
        font: inherit;
        font-size: 13px;
        font-weight: 650;
        color: var(--bg);
        background: transparent;
        border: 1.5px solid var(--paper-control);
        border-radius: 8px;
        height: 34px;
        padding: 0 12px;
        cursor: pointer;
    }

    .copy:hover {
        border-color: var(--bg);
    }

    .note {
        margin-top: 8px;
        font-size: 15px;
        color: var(--paper-soft);
    }

    @media (max-width: 700px) {
        .band {
            grid-column: auto;
            padding: 4px 20px;
        }
    }
</style>
