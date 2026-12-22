<script lang="ts">
    type Row = readonly [depth: number, file: string, className: string, name: string]

    let { disk, studio, rows }: { disk: string; studio: string; rows: readonly Row[] } = $props()

    const INDENT = 18
</script>

<figure class="seam-map">
    <div class="head">{disk}</div>
    <div class="head seam-head" aria-hidden="true"></div>
    <div class="head">{studio}</div>
    {#each rows as [depth, file, className, name], index (index)}
        <div class="cell file" style:padding-left="{depth * INDENT + 16}px">
            <span class={["name", { folder: file.endsWith("/") }]}>{file}</span>
        </div>
        <div class="seam" aria-hidden="true">
            <svg width="12" height="12" viewBox="0 0 12 12">
                <path
                    d="M2 2l8 8M10 2L2 10"
                    stroke="currentColor"
                    stroke-width="2.2"
                    stroke-linecap="round"
                />
            </svg>
        </div>
        <div class="cell instance" style:padding-left="{depth * INDENT + 16}px">
            <span class="class">{className}</span>
            <span class="name">{name}</span>
        </div>
    {/each}
</figure>

<style>
    .seam-map {
        margin: 24px 0 0;
        display: grid;
        grid-template-columns: minmax(0, 1fr) 40px minmax(0, 1fr);
        border: 1.5px solid var(--line-strong);
        border-radius: 12px;
        overflow: hidden;
        font-family: var(--mono);
        font-size: 14px;
        letter-spacing: -0.015em;
    }

    .head {
        padding: 10px 16px;
        font-family: var(--sans);
        font-size: 14px;
        font-weight: 600;
        color: var(--muted);
        border-bottom: 1px solid var(--line);
    }

    .head:first-child {
        background: var(--paper);
        color: var(--paper-soft);
        border-bottom-color: var(--paper-rule);
    }

    .head:nth-child(3) {
        background: var(--raised);
    }

    .seam-head {
        padding: 0;
        background:
            linear-gradient(var(--thread), var(--thread)) center / 2px 100% no-repeat,
            var(--surface);
        opacity: 1;
    }

    .cell {
        display: flex;
        align-items: center;
        gap: 10px;
        min-height: 38px;
        padding-right: 12px;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
    }

    .file {
        background: var(--paper);
        color: var(--paper-ink);
        border-bottom: 1px solid var(--paper-rule);
    }

    .file .folder {
        font-weight: 500;
    }

    .instance {
        background: var(--raised);
        border-bottom: 1px solid var(--line);
    }

    .seam-map > :nth-last-child(-n + 3) {
        border-bottom: none;
    }

    .class {
        color: var(--muted);
        font-size: 12.5px;
    }

    .instance .name {
        color: var(--ink);
        font-weight: 500;
    }

    .seam {
        display: grid;
        place-items: center;
        color: var(--thread);
        background:
            repeating-linear-gradient(to bottom, var(--thread) 0 5px, transparent 5px 10px) center /
                2px 100% no-repeat,
            var(--surface);
    }

    .seam svg {
        background: var(--surface);
        padding: 2px;
        box-sizing: content-box;
    }

    @media (max-width: 560px) {
        .seam-map {
            grid-template-columns: minmax(0, 1fr) 28px minmax(0, 1fr);
            font-size: 12.5px;
        }

        .class {
            display: none;
        }
    }
</style>
