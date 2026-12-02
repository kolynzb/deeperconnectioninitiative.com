<script lang="ts">
	import type { HTMLAttributes } from 'svelte/elements';
	import { cn } from '$lib/utils.js';
	import { useCarousel } from './carousel-state.svelte';

	let { class: className, ...restProps }: HTMLAttributes<HTMLDivElement> = $props();

	const carousel = useCarousel();
</script>

<div
	data-slot="carousel-dots"
	role="group"
	aria-label="Choose slide"
	class={cn('flex items-center', className)}
	{...restProps}
>
	{#each { length: carousel.count }, index (index)}
		<!-- Pointer and screen-reader shortcuts only: Tab goes scroller, then prev/next,
		     instead of stopping on every dot. -->
		<button
			type="button"
			tabindex="-1"
			data-slot="carousel-dot"
			aria-label={`Slide ${index + 1} of ${carousel.count}`}
			aria-current={carousel.current === index ? 'true' : undefined}
			class="group/dot flex h-10 w-8 cursor-pointer items-center justify-center rounded-full outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50"
			onclick={() => carousel.scrollTo(index)}
		>
			<span
				aria-hidden="true"
				class="block h-2 w-2 rounded-full bg-dci-teal/30 transition-[width,background-color] duration-300 ease-(--enter) group-hover/dot:bg-dci-teal/55 group-aria-[current=true]/dot:w-5.5 group-aria-[current=true]/dot:bg-dci-teal-deep motion-reduce:transition-none"
			></span>
		</button>
	{/each}
</div>
