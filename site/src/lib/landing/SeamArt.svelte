<script lang="ts">
    import { t } from "../../i18n"

    let { art = $bindable() }: { art?: SVGSVGElement } = $props()

    const studs = [
        [400, 178],
        [483, 178],
        [400, 260],
        [483, 260],
        [400, 342],
        [483, 342],
    ] as const
    const eyelets = [161, 227, 293, 359] as const
    const strands = [
        "M348 161 L292 227",
        "M292 161 L348 227",
        "M292 227 L348 293",
        "M348 227 L292 293",
        "M348 293 L292 359",
        "M292 293 L348 359",
    ] as const
    const crossings = ["M312 185 L328 203", "M328 251 L312 269", "M312 317 L328 335"] as const
</script>

<svg bind:this={art} class="seam-art" viewBox="0 0 640 520" role="img" aria-label={t.hero.artLabel}>
    <defs>
        <pattern
            id="seam-hatch"
            width="7"
            height="7"
            patternUnits="userSpaceOnUse"
            patternTransform="rotate(45)"
        >
            <rect width="7" height="7" fill="var(--bg)" />
            <line x1="0" y1="0" x2="0" y2="7" stroke="var(--ink)" stroke-width="1.4" />
        </pattern>
    </defs>
    <g transform="rotate(-7 320 260)" stroke-linejoin="round" stroke-linecap="round">
        <path
            d="M106 173 L154 125 H306 V395 H106 Z"
            fill="var(--paper)"
            stroke="var(--paper)"
            stroke-width="3"
        />
        <path d="M106 173 H154 V125" fill="none" stroke="var(--paper-ink)" stroke-width="3" />
        <text x="130" y="213" class="code" font-size="17" font-weight="500" fill="var(--paper-ink)"
            >Jump.luau</text
        >
        <line x1="130" y1="228" x2="250" y2="228" stroke="#cfc6b8" stroke-width="2" />
        <text class="code" font-size="16" fill="var(--paper-ink)" style="white-space: pre"
            ><tspan x="130" y="262">return {"{"}</tspan><tspan x="130" y="290">
                power = <tspan fill="var(--thread-deep)" font-weight="500">52</tspan>,</tspan
            ><tspan x="130" y="318">
                cooldown = <tspan fill="var(--thread-deep)" font-weight="500">0.8</tspan>,</tspan
            ><tspan x="130" y="346">{"}"}</tspan></text
        >
        <rect
            x="348"
            y="139"
            width="200"
            height="270"
            rx="12"
            fill="url(#seam-hatch)"
            stroke="var(--ink)"
            stroke-width="3"
        />
        <rect
            x="334"
            y="125"
            width="200"
            height="270"
            rx="12"
            fill="var(--raised)"
            stroke="var(--ink)"
            stroke-width="3"
        />
        <g fill="#0c0a0c">
            {#each studs as [cx, cy] (`${cx}-${cy}`)}
                <circle {cx} cy={cy + 5} r="25" />
            {/each}
        </g>
        <g fill="var(--raised)" stroke="var(--ink)" stroke-width="3">
            {#each studs as [cx, cy] (`${cx}-${cy}`)}
                <circle {cx} {cy} r="25" />
            {/each}
        </g>
        <g fill="var(--bg)">
            {#each eyelets as cy (cy)}
                <circle cx="292" {cy} r="7" />
            {/each}
        </g>
        <g fill="var(--ink)">
            {#each eyelets as cy (cy)}
                <circle cx="348" {cy} r="7" />
            {/each}
        </g>
        <g fill="none" stroke-width="9">
            {#each strands as d, index (d)}
                <path {d} stroke="var(--thread)" />
                {#if index % 2 === 0}
                    <path d={crossings[index / 2]} stroke="var(--bg)" stroke-width="17" />
                {/if}
            {/each}
        </g>
        <text x="206" y="432" text-anchor="middle" class="code" font-size="14" fill="var(--muted)"
            >{t.hero.artFiles}</text
        >
        <text x="434" y="440" text-anchor="middle" class="code" font-size="14" fill="var(--muted)"
            >{t.hero.artStudio}</text
        >
    </g>
</svg>

<style>
    .seam-art {
        width: 100%;
        max-width: 620px;
        height: auto;
        display: block;
    }

    .code {
        font-family: var(--mono);
    }
</style>
