<!-- Accordion after Cojeev UI (cojeev.com/ui, MIT), recoloured to DCI tokens. -->
<script lang="ts">
	import { Accordion as AccordionPrimitive } from 'bits-ui';
	import { cn } from '$lib/utils';

	let { class: className, ...restProps }: AccordionPrimitive.RootProps = $props();
</script>

<AccordionPrimitive.Root data-slot="accordion" class={cn('grid gap-3', className)} {...restProps} />
