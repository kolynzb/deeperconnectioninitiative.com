<!-- Accordion after Cojeev UI (cojeev.com/ui, MIT), recoloured to DCI tokens. -->
<script lang="ts">
	import { Accordion as AccordionPrimitive } from 'bits-ui';
	import type { Snippet } from 'svelte';
	import { cn, type WithoutChild } from '$lib/utils';

	let {
		class: className,
		level = 3,
		children,
		...restProps
	}: WithoutChild<AccordionPrimitive.TriggerProps> & {
		level?: 1 | 2 | 3 | 4 | 5 | 6;
		children: Snippet;
	} = $props();
</script>

<AccordionPrimitive.Header {level} class="contents">
	<AccordionPrimitive.Trigger
		data-slot="accordion-trigger"
		class={cn(
			'flex min-h-16 w-full cursor-pointer items-center justify-between gap-6 rounded-2xl px-5 py-4 text-left text-lg text-foreground transition-colors duration-100 outline-hidden hover:bg-dci-teal/5 focus-visible:outline-2 focus-visible:outline-solid focus-visible:-outline-offset-3 focus-visible:outline-dci-teal motion-reduce:transition-none',
			className
		)}
		{...restProps}
	>
		{@render children()}
		<span aria-hidden="true" class="indicator">
			<svg
				viewBox="0 0 24 24"
				fill="none"
				stroke="currentColor"
				stroke-width="2"
				stroke-linecap="round"
			>
				<path d="M6 12h12" />
				<path class="indicator-stem" d="M12 6v12" />
			</svg>
		</span>
	</AccordionPrimitive.Trigger>
</AccordionPrimitive.Header>

<style>
	/* Cojeev's FAQ indicator: the plus folds its stem into a minus while the ring
	   fills ink and loosens into a pebble. Radii stay in % so the shape interpolates. */
	.indicator {
		display: grid;
		flex: none;
		place-items: center;
		align-self: center;
		width: 2.75rem;
		height: 2.75rem;
		border: 1px solid color-mix(in oklab, var(--dci-teal) 20%, transparent);
		border-radius: 50%;
		color: var(--dci-teal);
		transition:
			background-color 0.32s var(--ease-house),
			border-radius 0.32s var(--ease-house),
			color 0.12s;
	}
	.indicator svg {
		width: 1.125rem;
		height: 1.125rem;
	}
	.indicator-stem {
		transform-origin: 12px 12px;
		transition: transform 0.32s var(--ease-house);
	}
	:global([data-state='open']) > .indicator {
		border-color: transparent;
		background-color: var(--dci-teal-deep);
		color: var(--dci-cream);
		/* .dci-pebble's shape */
		border-radius: 42% 58% 54% 46% / 48% 44% 56% 52%;
	}
	:global([data-state='open']) > .indicator .indicator-stem {
		transform: scaleY(0);
	}
	@media (prefers-reduced-motion: reduce) {
		.indicator,
		.indicator-stem {
			transition: none;
		}
	}
</style>
