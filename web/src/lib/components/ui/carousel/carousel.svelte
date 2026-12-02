<!-- Carousel after Cojeev UI (cojeev.com/ui, MIT), recoloured to DCI tokens. -->
<script lang="ts">
	import type { HTMLAttributes } from 'svelte/elements';
	import { cn } from '$lib/utils.js';
	import { CarouselState, setCarousel } from './carousel-state.svelte';

	let { class: className, children, ...restProps }: HTMLAttributes<HTMLDivElement> = $props();

	setCarousel(new CarouselState());
</script>

<div
	data-slot="carousel"
	role="region"
	aria-roledescription="carousel"
	class={cn('relative min-w-0', className)}
	{...restProps}
>
	{@render children?.()}
</div>
