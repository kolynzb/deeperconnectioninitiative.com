<script lang="ts">
	import { PauseIcon, PlayIcon } from 'phosphor-svelte';
	import * as Carousel from '$lib/components/ui/carousel';
	import { Button } from '$lib/components/ui/button';

	let {
		images,
		alt,
		video = null,
		poster = undefined,
		imgClass = ''
	}: {
		images: string[];
		alt: string;
		/** Optional video shown as the final slide. */
		video?: string | null;
		/** Poster for the video slide. */
		poster?: string;
		imgClass?: string;
	} = $props();

	const slideCount = $derived(images.length + (video ? 1 : 0));
	let videoEl = $state<HTMLVideoElement | null>(null);
	let playing = $state(false);
	// A visitor's pause sticks: scrolling the slide back into view doesn't restart it.
	let pausedByVisitor = false;

	// The observer sees the carousel's clip as well as the page, so the clip plays only
	// while its slide is on screen. Reduced motion keeps the poster until Play is pressed.
	$effect(() => {
		const el = videoEl;
		if (!el || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
		const observer = new IntersectionObserver(
			([entry]) => {
				// play() rejects when a pause interrupts it; the poster stays, which is fine.
				if (entry.isIntersecting && !pausedByVisitor) el.play().catch(() => {});
				else if (!entry.isIntersecting) el.pause();
			},
			{ threshold: 0.6 }
		);
		observer.observe(el);
		return () => observer.disconnect();
	});

	function togglePlayback() {
		if (!videoEl) return;
		pausedByVisitor = !videoEl.paused;
		if (videoEl.paused) videoEl.play().catch(() => {});
		else videoEl.pause();
	}
</script>

<Carousel.Root aria-label={`${alt} photos`} class="group/gallery h-full w-full overflow-hidden">
	<Carousel.Content class="h-full">
		{#each images as src, index (index)}
			<Carousel.Item aria-label={`${index + 1} of ${slideCount}`} class="h-full overflow-hidden">
				<img {src} {alt} loading="lazy" class={`h-full w-full object-cover ${imgClass}`} />
			</Carousel.Item>
		{/each}
		{#if video}
			<Carousel.Item
				aria-label={`${slideCount} of ${slideCount}`}
				class="relative h-full overflow-hidden"
			>
				<video
					bind:this={videoEl}
					onplay={() => (playing = true)}
					onpause={() => (playing = false)}
					src={video}
					{poster}
					muted
					playsinline
					preload="none"
					aria-label={`${alt} video preview`}
					class="h-full w-full object-cover"
				></video>
				<Button
					variant="inverse"
					size="icon"
					aria-label={playing ? 'Pause video' : 'Play video'}
					class="absolute top-3 right-3"
					onclick={togglePlayback}
				>
					{#if playing}<PauseIcon weight="fill" />{:else}<PlayIcon weight="fill" />{/if}
				</Button>
			</Carousel.Item>
		{/if}
	</Carousel.Content>

	{#if slideCount > 1}
		<div
			class="pointer-events-none absolute inset-x-3 bottom-3 flex items-center justify-between gap-2"
		>
			<Carousel.Dots class="pointer-events-auto rounded-full bg-dci-cream/90 px-1" />
			<div
				class="pointer-events-auto flex gap-2 transition-opacity lg:opacity-0 lg:group-focus-within/gallery:opacity-100 lg:group-hover/gallery:opacity-100 [@media(hover:none)]:opacity-100"
			>
				<Carousel.Previous variant="inverse" size="icon" aria-label="Previous photo" />
				<Carousel.Next variant="inverse" size="icon" aria-label="Next photo" />
			</div>
		</div>
	{/if}
</Carousel.Root>
