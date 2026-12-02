<script lang="ts">
	import { reveal } from '$lib/actions/reveal';
	import { PlayIcon } from 'phosphor-svelte';
	import { Button } from '$lib/components/ui/button';
	import * as Dialog from '$lib/components/ui/dialog';
	import { Eyebrow } from '$lib/components/sections';

	let showVideo = $state(false);

	// Label, title and length all come from the film itself, so the button promises what plays.
	const video = {
		id: 'wMUYQ6uZn0Q',
		title: 'The Airbnb of Mental Health: Uganda’s New Early Warning System',
		length: '11 min',
		spokenLength: '11 minutes'
	};

	const affiliations = [
		'UPFMH',
		'Butabika National Referral Hospital',
		'Ministry of Education Uganda'
	];
</script>

<section id="founder" class="relative px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
	<div class="mx-auto grid max-w-7xl items-center gap-12 md:grid-cols-[0.9fr_1.1fr] lg:gap-20">
		<figure class="mx-auto w-full max-w-md md:mx-0" use:reveal={{ delay: 0, y: 18 }}>
			<img
				src="/photos/ann-banya.webp"
				alt="Ann Banya, Early Child Development Specialist"
				loading="lazy"
				class="aspect-[4/5] w-full rounded-4xl object-cover object-top"
			/>
			<figcaption
				class="mt-4 flex items-baseline justify-between gap-4 border-t border-dci-teal/15 pt-4"
			>
				<span class="font-serif text-xl text-foreground">Ann Banya</span>
				<span class="text-sm text-muted-foreground">Early Child Development Specialist</span>
			</figcaption>
		</figure>

		<div class="space-y-6" use:reveal={{ delay: 120, y: 18 }}>
			<Eyebrow label="Co-founder" />
			<h2 class="type-headline text-foreground">
				<em class="text-dci-burgundy">40+ years</em> of experience started this journey
			</h2>
			<p class="type-lede text-muted-foreground">
				DCI is built on four decades of behavioural practice, not an emerging idea. Every toolkit,
				clinic, and training carries that experience behind it.
			</p>

			<Dialog.Root bind:open={showVideo}>
				<Dialog.Trigger>
					{#snippet child({ props })}
						<Button {...props} variant="outline">
							<PlayIcon weight="fill" />
							Watch the DCI film
							<span class="font-normal opacity-70">{video.length}</span>
						</Button>
					{/snippet}
				</Dialog.Trigger>
				<Dialog.Content variant="media" closeLabel="Close video">
					<Dialog.Title class="sr-only">{video.title}</Dialog.Title>
					<Dialog.Description class="sr-only">
						A film from DCI Wellness, {video.spokenLength}. It starts playing with captions on;
						press Tab to reach the player controls.
					</Dialog.Description>
					<div class="aspect-video w-full overflow-hidden rounded-2xl bg-dci-ink">
						<!-- Mounted only while open, so closing stops the film at once. -->
						{#if showVideo}
							<!-- svelte-ignore a11y_no_noninteractive_tabindex (the dialog's focus trap skips iframes without it, leaving the player unreachable by keyboard) -->
							<iframe
								src="https://www.youtube-nocookie.com/embed/{video.id}?autoplay=1&rel=0&cc_load_policy=1"
								title={video.title}
								tabindex="0"
								allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
								allowfullscreen
								class="h-full w-full"
							></iframe>
						{/if}
					</div>
				</Dialog.Content>
			</Dialog.Root>

			<div class="pt-4">
				<p class="type-eyebrow mb-3 text-muted-foreground">Trusted alongside</p>
				<!-- Plain names, not pills, so they don't read as buttons. Swap for logos once we have them. -->
				<ul class="divide-y divide-dci-teal/15 border-y border-dci-teal/15">
					{#each affiliations as name (name)}
						<li class="py-3 font-serif text-xl text-foreground">{name}</li>
					{/each}
				</ul>
			</div>
		</div>
	</div>
</section>
