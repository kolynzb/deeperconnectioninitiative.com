<script lang="ts">
	import type { HTMLAttributes } from 'svelte/elements';
	import { cn } from '$lib/utils.js';

	let { class: className, children, ...restProps }: HTMLAttributes<HTMLDivElement> = $props();
</script>

<div
	data-slot="carousel-item"
	role="group"
	aria-roledescription="slide"
	class={cn('min-w-0 shrink-0 grow-0 basis-full snap-start', className)}
	{...restProps}
>
	{@render children?.()}
</div>
