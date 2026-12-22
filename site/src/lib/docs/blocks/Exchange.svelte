<script lang="ts">
    type Message = readonly [from: "left" | "right", call: string, note: string]

    let { left, right, messages }: { left: string; right: string; messages: readonly Message[] } =
        $props()
</script>

<figure class="exchange">
    <div class="lanes">
        <span class="lane">{left}</span>
        <span class="lane">{right}</span>
    </div>
    <ol>
        {#each messages as [from, call, note], index (index)}
            <li class={["message", from]}>
                <code>{call}</code>
                <span class="arrow" aria-hidden="true">
                    <svg viewBox="0 0 12 12">
                        <path
                            d="M2 2l6 4-6 4"
                            fill="none"
                            stroke="currentColor"
                            stroke-width="2"
                            stroke-linecap="round"
                            stroke-linejoin="round"
                        />
                    </svg>
                </span>
                <span class="note">{note}</span>
            </li>
        {/each}
    </ol>
</figure>

<style>
    .exchange {
        margin: 24px 0 0;
        border: 1.5px solid var(--line-strong);
        border-radius: 12px;
        background: var(--surface);
        overflow: hidden;
    }

    .lanes {
        display: flex;
        justify-content: space-between;
        padding: 10px 16px;
        border-bottom: 1px solid var(--line);
        font-size: 14px;
        font-weight: 600;
    }

    .lane:first-child {
        color: var(--ink);
    }

    .lane:last-child {
        color: var(--ink);
    }

    ol {
        margin: 0;
        padding: 8px 16px 14px;
        list-style: none;
        position: relative;
    }

    .message {
        position: relative;
        display: grid;
        grid-template-columns: 1fr;
        justify-items: center;
        padding: 10px 0 6px;
    }

    .message::before {
        content: "";
        position: absolute;
        left: 0;
        right: 0;
        top: 47px;
        border-top: 2px dashed var(--line-strong);
    }

    .message.left::before {
        border-top-color: var(--thread);
        opacity: 0.7;
    }

    code {
        font-family: var(--mono);
        font-size: 13.5px;
        letter-spacing: -0.015em;
        padding: 2px 8px;
        border: 1px solid var(--line);
        border-radius: 6px;
        background: var(--bg);
        position: relative;
        z-index: 1;
    }

    .arrow {
        position: absolute;
        top: 41px;
        right: -4px;
        width: 14px;
        height: 14px;
        color: var(--line-strong);
    }

    .left .arrow {
        color: var(--thread);
    }

    .right .arrow {
        right: auto;
        left: -4px;
        transform: scaleX(-1);
    }

    .arrow svg {
        display: block;
        width: 14px;
        height: 14px;
    }

    .note {
        margin-top: 16px;
        font-size: 14px;
        line-height: 1.45;
        color: var(--muted);
        text-align: center;
        max-width: 46ch;
    }
</style>
