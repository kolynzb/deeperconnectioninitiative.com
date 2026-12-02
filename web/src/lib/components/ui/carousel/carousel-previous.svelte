<script lang="ts">
	import { CaretLeftIcon } from 'phosphor-svelte';
	import { Button, type ButtonProps } from '$lib/components/ui/button';
	import { useCarousel } from './carousel-state.svelte';

	let {
		variant = 'outline',
		size = 'icon-lg',
		disabled,
		children,
		...restProps
	}: ButtonProps = $props();

	const carousel = useCarousel();
</script>

<Button
	data-slot="carousel-previous"
	aria-label="Previous slide"
	{variant}
	{size}
	disabled={disabled || !carousel.canPrevious}
	onclick={() => carousel.scroll(-1)}
	{...restProps}
>
	{#if children}
		{@render children()}
	{:else}
		<CaretLeftIcon class="size-4" weight="bold" />
	{/if}
</Button>
