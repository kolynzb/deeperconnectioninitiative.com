<!-- Accordion after Cojeev UI (cojeev.com/ui, MIT), recoloured to DCI tokens. -->
<script lang="ts">
	import { Accordion as AccordionPrimitive } from 'bits-ui';
	import { cn } from '$lib/utils';

	let { class: className, ...restProps }: AccordionPrimitive.ItemProps = $props();
</script>

<!-- Cojeev's painted card: resting paper, an open question recesses to cream with a firmer edge. -->
<AccordionPrimitive.Item
	data-slot="accordion-item"
	class={cn(
		'overflow-hidden rounded-2xl border border-dci-teal/15 bg-dci-paper transition-colors duration-300 ease-[cubic-bezier(0.2,0.8,0.2,1)] data-[state=open]:border-dci-teal/25 data-[state=open]:bg-dci-cream motion-reduce:transition-none',
		className
	)}
	{...restProps}
/>
