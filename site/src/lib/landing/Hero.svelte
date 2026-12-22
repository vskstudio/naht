<script lang="ts">
    import { t } from "../../i18n"
    import SiteHeader from "../SiteHeader.svelte"
    import SeamArt from "./SeamArt.svelte"
    import { startSeamField } from "./seam-field"

    let hero = $state<HTMLElement>()
    let canvas = $state<HTMLCanvasElement>()
    let art = $state<SVGSVGElement>()

    $effect(() => {
        if (!hero || !canvas || !art) return
        return startSeamField({ hero, canvas, art })
    })
</script>

<section class="hero" bind:this={hero}>
    <canvas class="field" bind:this={canvas} aria-hidden="true"></canvas>
    <div class="scrim" aria-hidden="true"></div>
    <SiteHeader />
    <div class="wrap layout">
        <div>
            <h1>
                {t.hero.line1}<br />{t.hero.line2}<br /><span class="serif-turn turn"
                    >{t.hero.turn}</span
                >
            </h1>
            <p class="lead">{t.hero.lead}</p>
            <div class="actions">
                <a class="install" href="#start">
                    {t.hero.install}
                    <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
                        <path
                            d="M3 8h10M9 4l4 4-4 4"
                            fill="none"
                            stroke="currentColor"
                            stroke-width="2"
                            stroke-linecap="round"
                            stroke-linejoin="round"
                        />
                    </svg>
                </a>
                <a class="quiet-link see" href="#merge">{t.hero.seeMerge} ↓</a>
            </div>
            <p class="facts">{t.hero.facts.join(" · ")}</p>
        </div>
        <div class="art">
            <SeamArt bind:art />
        </div>
    </div>
</section>

<style>
    .hero {
        position: relative;
        isolation: isolate;
        overflow: hidden;
        border-bottom: 1px solid var(--raised);
    }

    .field {
        position: absolute;
        inset: 0;
        width: 100%;
        height: 100%;
        display: block;
        pointer-events: none;
        z-index: -1;
    }

    .scrim {
        position: absolute;
        inset: 0;
        z-index: -1;
        pointer-events: none;
        background: linear-gradient(
            90deg,
            var(--bg) 0%,
            rgba(20, 17, 20, 0.82) 30%,
            rgba(20, 17, 20, 0) 52%
        );
    }

    .layout {
        position: relative;
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(min(100%, 460px), 1fr));
        gap: 24px;
        align-items: center;
        padding-top: 72px;
        padding-bottom: 96px;
    }

    h1 {
        margin: 0;
        font-size: clamp(44px, 5.6vw, 82px);
        line-height: 1;
        letter-spacing: -0.052em;
        font-weight: 750;
    }

    .turn {
        display: inline-block;
        margin-top: 10px;
        font-size: 1.04em;
        line-height: 1.06;
        letter-spacing: -0.035em;
        color: var(--thread);
    }

    .lead {
        margin: 26px 0 0;
        max-width: 44ch;
        color: var(--ink-soft);
        font-size: 19px;
    }

    .actions {
        margin-top: 32px;
        display: flex;
        align-items: center;
        gap: 24px;
        flex-wrap: wrap;
    }

    .install {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        gap: 10px;
        height: 52px;
        padding: 0 24px;
        border-radius: 12px;
        background: var(--thread);
        color: var(--bg);
        font-weight: 650;
        font-size: 16px;
        transition: background 0.15s;
    }

    .install:hover {
        background: #ea5a3e;
        text-decoration: none;
    }

    .see {
        font-weight: 600;
        font-size: 16px;
        text-underline-offset: 5px;
    }

    .facts {
        margin: 28px 0 0;
        font-size: 14px;
        color: var(--muted);
    }

    .art {
        display: flex;
        justify-content: center;
    }

    @media (max-width: 760px) {
        .scrim {
            background: linear-gradient(
                180deg,
                var(--bg) 0%,
                rgba(20, 17, 20, 0.7) 55%,
                rgba(20, 17, 20, 0.2) 100%
            );
        }

        .layout {
            padding-top: 40px;
            padding-bottom: 64px;
        }
    }
</style>
