<!-- Accordion after Cojeev UI (cojeev.com/ui, MIT), recoloured to DCI tokens. -->
<script lang="ts">
	import { Accordion as AccordionPrimitive } from 'bits-ui';
	import type { Snippet } from 'svelte';
	import { cn, type WithoutChild } from '$lib/utils';

	let {
		class: className,
		children,
		...restProps
	}: WithoutChild<AccordionPrimitive.ContentProps> & { children: Snippet } = $props();
</script>

<!-- hiddenUntilFound keeps closed answers in the HTML and reachable by find-in-page, as <details> was. -->
<AccordionPrimitive.Content
	data-slot="accordion-content"
	hiddenUntilFound
	class="accordion-content overflow-hidden"
	{...restProps}
>
	<div class={cn('px-5 pb-5', className)}>
		{@render children()}
	</div>
</AccordionPrimitive.Content>

<style>
	/* Cojeev's disclosure height: opens on its enter curve (320ms), closes on the
	   quicker exit curve (180ms). bits-ui holds the closed node until this ends. */
	:global(.accordion-content[data-state='open']) {
		animation: accordion-open 0.32s var(--ease-house);
	}
	:global(.accordion-content[data-state='closed']) {
		animation: accordion-close 0.18s cubic-bezier(0.4, 0, 1, 1);
	}
	@keyframes -global-accordion-open {
		from {
			height: 0;
		}
		to {
			height: var(--bits-accordion-content-height);
		}
	}
	@keyframes -global-accordion-close {
		from {
			height: var(--bits-accordion-content-height);
		}
		to {
			height: 0;
		}
	}
	@media (prefers-reduced-motion: reduce) {
		:global(.accordion-content[data-state]) {
			animation: none;
		}
	}
	:global([data-flow='off'] .accordion-content[data-state]) {
		animation: none;
	}
</style>
