<script lang="ts">
    let { size = 30, wordmark = 26 }: { size?: number; wordmark?: number } = $props()
</script>

<span class="logo" style:--wordmark="{wordmark}px">
    <svg width={size} height={size} viewBox="0 0 30 30" aria-hidden="true">
        <rect x="2" y="5" width="11" height="20" rx="2" fill="var(--ink)" />
        <rect
            x="17"
            y="5"
            width="11"
            height="20"
            rx="3"
            fill="none"
            stroke="var(--ink)"
            stroke-width="2"
        />
        <path
            d="M11 9l8 6M19 9l-8 6M11 15l8 6M19 15l-8 6"
            stroke="var(--thread)"
            stroke-width="2.4"
            stroke-linecap="round"
        />
    </svg>
    <span class="name">Naht</span>
</span>

<style>
    .logo {
        display: inline-flex;
        align-items: center;
        gap: 10px;
    }

    .name {
        font-weight: 800;
        font-size: var(--wordmark);
        letter-spacing: -0.04em;
        line-height: 1;
    }
</style>
