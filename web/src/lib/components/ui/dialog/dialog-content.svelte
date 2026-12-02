<!-- Dialog after Cojeev UI (cojeev.com/ui, MIT), recoloured to DCI tokens. -->
<script lang="ts" module>
	import { tv, type VariantProps } from 'tailwind-variants';

	export const dialogVariants = tv({
		slots: {
			overlay: 'fixed inset-0 z-50',
			content: 'fixed inset-0 z-50 m-auto grid h-fit gap-4 outline-none',
			close: 'absolute'
		},
		variants: {
			variant: {
				default: {
					overlay: 'bg-dci-teal-deep/60',
					content:
						'max-h-[calc(100dvh-2rem)] w-[min(32.5rem,calc(100%-3rem))] overflow-y-auto overscroll-contain rounded-4xl border border-dci-teal/15 bg-dci-paper p-8 shadow-dci-overlay max-sm:w-[calc(100%-1.5rem)] max-sm:p-6',
					close: 'top-3 right-3'
				},
				// A film or photo on the scrim: no card, close button above the frame, and the
				// frame never grows taller than the screen.
				media: {
					// Heavier on phones, where the small frame competes with the page behind it.
					overlay: 'bg-dci-teal-deep/90 max-sm:bg-dci-teal-deep/97',
					content: 'w-[min(56rem,calc(100%-2rem),calc((100dvh-9rem)*16/9))]',
					close: 'right-0 bottom-full mb-3'
				}
			}
		},
		defaultVariants: { variant: 'default' }
	});

	export type DialogVariant = VariantProps<typeof dialogVariants>['variant'];
</script>

<script lang="ts">
	import { Dialog as DialogPrimitive } from 'bits-ui';
	import { XIcon } from 'phosphor-svelte';
	import type { Snippet } from 'svelte';
	import { Button } from '$lib/components/ui/button';
	import { cn, type WithoutChildrenOrChild } from '$lib/utils.js';
	import { followPresence } from '$lib/actions/flow';

	let {
		ref = $bindable(null),
		class: className,
		variant = 'default',
		closeLabel = 'Close',
		children,
		...restProps
	}: WithoutChildrenOrChild<DialogPrimitive.ContentProps> & {
		variant?: DialogVariant;
		closeLabel?: string;
		children: Snippet;
	} = $props();

	let overlay = $state<HTMLElement | null>(null);
	const styles = $derived(dialogVariants({ variant }));

	// Cojeev's useFlowAppearance: the scrim fades, the panel rises 10px and settles
	// from 97.5% scale. bits-ui keeps the closed node mounted while the CSS presence
	// sentinel in cojeev-motion.css runs, so the same lane plays the exit.
	$effect(() => (overlay ? followPresence(overlay, 'fade') : undefined));
	$effect(() => (ref ? followPresence(ref, false) : undefined));
</script>

<DialogPrimitive.Portal>
	<DialogPrimitive.Overlay bind:ref={overlay} data-slot="dialog-overlay" class={styles.overlay()} />
	<DialogPrimitive.Content
		bind:ref
		data-slot="dialog-content"
		class={cn(styles.content(), className)}
		{...restProps}
	>
		<!-- First in the DOM so it takes initial focus, ahead of embedded frames. -->
		<DialogPrimitive.Close>
			{#snippet child({ props })}
				<Button
					{...props}
					variant={variant === 'media' ? 'inverse-outline' : 'ghost'}
					size="icon-lg"
					aria-label={closeLabel}
					class={styles.close()}
				>
					<XIcon class="size-5" weight="bold" />
				</Button>
			{/snippet}
		</DialogPrimitive.Close>
		{@render children()}
	</DialogPrimitive.Content>
</DialogPrimitive.Portal>
