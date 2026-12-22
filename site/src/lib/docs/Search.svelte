<script lang="ts">
    import { t } from "../../i18n"
    import { doc } from "../links"
    import { searchIndex } from "./registry"
    import { navigate } from "./router"
    import { searchEntries, type SearchEntry } from "./search-index"

    let { open = $bindable(false) }: { open?: boolean } = $props()

    let query = $state("")
    let selected = $state(0)
    let dialog = $state<HTMLDialogElement>()

    const results = $derived(searchEntries(searchIndex, query))

    $effect(() => {
        void results
        selected = 0
    })

    $effect(() => {
        if (!dialog) return
        if (open && !dialog.open) dialog.showModal()
        if (!open && dialog.open) dialog.close()
    })

    function go(entry: SearchEntry | undefined) {
        if (!entry) return
        navigate(doc(entry.slug, entry.id ?? undefined))
        open = false
        query = ""
    }

    function onKeydown(event: KeyboardEvent) {
        if (event.key === "ArrowDown") {
            event.preventDefault()
            selected = Math.min(selected + 1, results.length - 1)
        } else if (event.key === "ArrowUp") {
            event.preventDefault()
            selected = Math.max(selected - 1, 0)
        } else if (event.key === "Enter") {
            event.preventDefault()
            go(results[selected])
        }
    }

    function onBackdrop(event: MouseEvent) {
        if (event.target === dialog) open = false
    }
</script>

<dialog
    bind:this={dialog}
    aria-label={t.docs.search}
    onclose={() => (open = false)}
    onclick={onBackdrop}
>
    <div class="panel">
        <input
            type="search"
            placeholder={t.docs.searchPlaceholder}
            aria-label={t.docs.search}
            bind:value={query}
            onkeydown={onKeydown}
        />
        <ul>
            {#each results as entry, index (`${entry.slug}#${entry.id}`)}
                <li>
                    <button
                        type="button"
                        class={{ selected: index === selected }}
                        onmouseenter={() => (selected = index)}
                        onclick={() => go(entry)}
                    >
                        <span class="page">{entry.title}</span>
                        {#if entry.heading}
                            <span class="heading">{entry.heading}</span>
                        {/if}
                    </button>
                </li>
            {:else}
                <li class="empty">{t.docs.noMatch}</li>
            {/each}
        </ul>
    </div>
</dialog>

<style>
    dialog {
        width: min(560px, calc(100vw - 32px));
        margin: 12vh auto auto;
        padding: 0;
        border: 1.5px solid var(--line-strong);
        border-radius: 14px;
        background: var(--surface);
        color: var(--ink);
    }

    dialog::backdrop {
        background: rgba(10, 8, 10, 0.65);
    }

    input {
        width: 100%;
        height: 56px;
        padding: 0 18px;
        border: none;
        border-bottom: 1px solid var(--line);
        background: transparent;
        color: var(--ink);
        font: inherit;
        font-size: 17px;
    }

    input:focus-visible {
        outline: none;
    }

    ul {
        list-style: none;
        margin: 0;
        padding: 6px;
        max-height: 50vh;
        overflow-y: auto;
    }

    button {
        display: flex;
        align-items: baseline;
        gap: 10px;
        width: 100%;
        padding: 9px 12px;
        border: none;
        border-radius: 8px;
        background: transparent;
        color: var(--ink);
        font: inherit;
        font-size: 15px;
        text-align: left;
        cursor: pointer;
    }

    button.selected {
        background: rgba(224, 72, 43, 0.16);
    }

    .page {
        font-weight: 600;
    }

    .heading {
        color: var(--muted);
    }

    .empty {
        padding: 9px 12px;
        color: var(--muted);
        font-size: 15px;
    }
</style>
