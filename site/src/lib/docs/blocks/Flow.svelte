<script lang="ts">
    type Tone = "paper" | "surface" | "studio"
    type Node = { readonly title: string; readonly items: readonly string[]; readonly tone: Tone }

    let { nodes, links }: { nodes: readonly Node[]; links: readonly string[] } = $props()
</script>

<figure class="flow">
    {#each nodes as node, index (node.title)}
        <div class={["node", node.tone]}>
            <div class="title">{node.title}</div>
            <ul>
                {#each node.items as item (item)}
                    <li>{item}</li>
                {/each}
            </ul>
        </div>
        {#if links[index]}
            <div class="link">
                <svg viewBox="0 0 48 14" aria-hidden="true">
                    <path
                        d="M2 7h44"
                        stroke="currentColor"
                        stroke-width="2"
                        stroke-dasharray="4 4"
                    />
                    <path
                        d="M8 2L2 7l6 5M40 2l6 5-6 5"
                        fill="none"
                        stroke="currentColor"
                        stroke-width="2"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                    />
                </svg>
                <span>{links[index]}</span>
            </div>
        {/if}
    {/each}
</figure>

<style>
    .flow {
        margin: 24px 0 0;
        display: flex;
        align-items: stretch;
    }

    .node {
        flex: 1 1 0;
        min-width: 0;
        padding: 14px;
        border: 1.5px solid var(--line-strong);
        border-radius: 12px;
        background: var(--surface);
    }

    .node.paper {
        background: var(--paper);
        color: var(--paper-ink);
        border-color: var(--paper);
    }

    .node.studio {
        background: var(--raised);
    }

    .title {
        font-weight: 700;
        letter-spacing: -0.02em;
    }

    .flow .node ul {
        margin: 8px 0 0;
        padding: 0;
        list-style: none;
        overflow-wrap: anywhere;
        font-family: var(--mono);
        font-size: 12px;
        line-height: 1.6;
        letter-spacing: -0.015em;
        color: var(--muted);
    }

    .flow .node li {
        margin: 0;
        padding: 0;
    }

    .flow .node li::before {
        content: none;
    }

    .paper ul {
        color: var(--paper-soft);
    }

    .link {
        flex: 0 0 84px;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        gap: 6px;
        padding: 0 6px;
        color: var(--thread);
        text-align: center;
    }

    .link svg {
        width: 48px;
        height: 14px;
    }

    .link span {
        font-family: var(--mono);
        font-size: 12px;
        line-height: 1.35;
        color: var(--muted);
    }

    @media (max-width: 720px) {
        .flow {
            flex-direction: column;
        }

        .link {
            flex: none;
            flex-direction: row;
            padding: 10px 0;
        }

        .link svg {
            transform: rotate(90deg);
        }
    }
</style>
