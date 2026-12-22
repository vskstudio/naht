<script lang="ts">
    import { t } from "../../i18n"
    import Stitch from "../brand/Stitch.svelte"
    import CodeLines from "./CodeLines.svelte"
    import { BASE, SCENARIOS, mergeScenario, type ScenarioId } from "./merge"

    let current = $state<ScenarioId>("both")

    const markers = { file: t.merge.markerFile, studio: t.merge.markerStudio }
    const merge = $derived(mergeScenario(current, markers))
    const conflict = $derived(merge.outcome === "conflict")
    const inputs = $derived([
        { title: t.merge.file, where: "src/Jump.luau", lines: merge.file },
        { title: t.merge.studio, where: "ReplicatedStorage", lines: merge.studio },
    ])
</script>

<section id="merge" class="merge">
    <div class="wrap">
        <h2 class="section-title">{t.merge.title}</h2>
        <p class="section-lead">{t.merge.lead}</p>
        <div class="layout">
            <div class="picker">
                <div class="choices" role="group" aria-label={t.merge.pickLabel}>
                    {#each SCENARIOS as id (id)}
                        <button
                            type="button"
                            class="pick"
                            aria-pressed={current === id}
                            onclick={() => (current = id)}
                        >
                            <Stitch visible={current === id} />
                            <span class="label">{t.merge.scenarios[id].label}</span>
                            <span class="mono hint">{t.merge.scenarios[id].hint}</span>
                        </button>
                    {/each}
                </div>
                <div class={["sentence", { conflict }]} aria-live="polite">
                    {t.merge.scenarios[current].sentence}
                </div>
            </div>
            <div class="sheet">
                <div class="tab mono"><span class="dot"></span>Jump.luau</div>
                <div class="base">
                    <span class="base-label">{t.merge.base}</span>
                    <span class="mono">power = {BASE.power} · cooldown = {BASE.cooldown}</span>
                </div>
                <div class="inputs">
                    {#each inputs as input (input.where)}
                        <div>
                            <div class="side">
                                <span>{input.title}</span>
                                <span class="mono where">{input.where}</span>
                            </div>
                            <div class="side-code">
                                <CodeLines lines={input.lines} />
                            </div>
                        </div>
                    {/each}
                </div>
                <div class="result">
                    <div class="side">
                        <span>{t.merge.result}</span>
                        <span class={["mono", "tag", { conflict }]}
                            >{t.merge.tags[merge.outcome]}</span
                        >
                    </div>
                    <CodeLines lines={merge.result} />
                </div>
            </div>
        </div>
    </div>
</section>

<style>
    .merge {
        padding: 120px 0;
    }

    .layout {
        margin-top: 60px;
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(min(100%, 300px), 1fr));
        gap: 48px;
        align-items: start;
    }

    .picker {
        max-width: 360px;
    }

    .choices {
        display: flex;
        flex-direction: column;
        gap: 10px;
    }

    .pick {
        display: flex;
        align-items: center;
        gap: 12px;
        width: 100%;
        text-align: left;
        font: inherit;
        font-size: 17px;
        font-weight: 500;
        padding: 14px 16px;
        border-radius: 12px;
        border: 1.5px solid var(--line);
        background: transparent;
        color: var(--ink);
        cursor: pointer;
        transition:
            border-color 0.15s,
            background 0.15s;
    }

    .pick:hover {
        border-color: var(--faint);
    }

    .pick[aria-pressed="true"] {
        border-color: var(--ink);
        background: var(--surface);
        font-weight: 700;
    }

    .label {
        flex: 1;
    }

    .hint {
        font-size: 12px;
        color: var(--muted);
    }

    .sentence {
        margin-top: 30px;
        padding: 16px 18px;
        border-left: 3px solid var(--ink);
        background: var(--surface);
        border-radius: 0 10px 10px 0;
        font-size: 17px;
        font-weight: 600;
    }

    .sentence.conflict {
        border-left-color: var(--thread);
    }

    .sheet {
        position: relative;
        margin-top: 36px;
        padding: 26px;
        background: var(--surface);
        border: 1.5px solid var(--line-strong);
        border-radius: 0 14px 14px 14px;
    }

    .tab {
        position: absolute;
        left: -1.5px;
        top: -35px;
        height: 34px;
        padding: 0 16px;
        display: flex;
        align-items: center;
        gap: 10px;
        background: var(--surface);
        border: 1.5px solid var(--line-strong);
        border-bottom: none;
        border-radius: 10px 10px 0 0;
        font-size: 14px;
    }

    .dot {
        width: 8px;
        height: 8px;
        border-radius: 2px;
        background: var(--thread);
    }

    .base {
        display: flex;
        align-items: baseline;
        gap: 12px;
        flex-wrap: wrap;
        font-size: 14px;
        color: var(--muted);
    }

    .base-label {
        font-weight: 600;
        color: var(--ink);
    }

    .inputs {
        margin-top: 20px;
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(min(100%, 220px), 1fr));
        gap: 18px;
    }

    .side {
        display: flex;
        justify-content: space-between;
        gap: 12px;
        flex-wrap: wrap;
        font-size: 14px;
        font-weight: 600;
        margin-bottom: 6px;
    }

    .where {
        font-weight: 400;
        color: var(--faint);
    }

    .side-code {
        border-top: 1px solid var(--line);
        padding-top: 8px;
    }

    .result {
        margin-top: 24px;
        border-top: 3px double var(--faint);
        padding-top: 16px;
    }

    .tag {
        color: var(--muted);
    }

    .tag.conflict {
        color: var(--thread);
    }
</style>
