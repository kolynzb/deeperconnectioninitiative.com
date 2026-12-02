<script lang="ts">
	import type { HTMLAttributes } from 'svelte/elements';
	import { cn } from '$lib/utils.js';
	import { useCarousel } from './carousel-state.svelte';

	let { class: className, children, ...restProps }: HTMLAttributes<HTMLDivElement> = $props();

	const carousel = useCarousel();
	let viewport = $state<HTMLDivElement | null>(null);
	let settleTimer: ReturnType<typeof setTimeout> | undefined;

	$effect(() => {
		const el = viewport;
		if (!el) return;
		carousel.viewport = el;
		const resize = new ResizeObserver(carousel.refresh);
		const observe = () => {
			resize.disconnect();
			resize.observe(el);
			for (const slide of el.children) resize.observe(slide);
			carousel.refresh();
		};
		const slides = new MutationObserver(observe);
		slides.observe(el, { childList: true });
		observe();
		return () => {
			resize.disconnect();
			slides.disconnect();
			clearTimeout(settleTimer);
			carousel.viewport = null;
		};
	});

	function onscroll() {
		carousel.update();
		clearTimeout(settleTimer);
		settleTimer = setTimeout(carousel.settle, 140);
	}

	function onkeydown(event: KeyboardEvent) {
		if (event.target !== event.currentTarget) return;
		if (event.key === 'ArrowLeft') carousel.scroll(-1);
		else if (event.key === 'ArrowRight') carousel.scroll(1);
		else if (event.key === 'Home') carousel.scrollTo(0);
		else if (event.key === 'End') carousel.scrollTo(carousel.count - 1);
		else return;
		event.preventDefault();
	}
</script>

<!-- eslint-disable-next-line svelte/no-unused-svelte-ignore -->
<!-- svelte-ignore a11y_no_noninteractive_tabindex (a scroller must take focus to scroll by keyboard) -->
<div
	bind:this={viewport}
	data-slot="carousel-content"
	tabindex="0"
	class={cn(
		'flex min-w-0 snap-x snap-mandatory gap-3 overflow-x-auto overflow-y-hidden overscroll-x-contain [scrollbar-width:none] focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring [&::-webkit-scrollbar]:hidden',
		className
	)}
	{onscroll}
	onpointerdown={carousel.interrupt}
	onwheel={carousel.interrupt}
	{onkeydown}
	{...restProps}
>
	{@render children?.()}
</div>
