<script lang="ts">
    let { size = 14, visible = true }: { size?: number; visible?: boolean } = $props()
</script>

<svg
    class={["stitch", { hidden: !visible }]}
    width={size}
    height={size}
    viewBox="0 0 14 14"
    aria-hidden="true"
>
    <path
        d="M2 2l10 10M12 2L2 12"
        stroke="var(--thread)"
        stroke-width="2.4"
        stroke-linecap="round"
    />
</svg>

<style>
    .stitch {
        flex: 0 0 auto;
    }

    .hidden {
        opacity: 0;
    }
</style>
