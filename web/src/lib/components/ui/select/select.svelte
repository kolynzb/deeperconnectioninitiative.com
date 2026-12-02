<!-- Select after Cojeev UI (cojeev.com/ui, MIT), recoloured to DCI tokens. -->
<script lang="ts">
	import { Select as SelectPrimitive } from 'bits-ui';
	import { CaretDownIcon, CheckIcon } from 'phosphor-svelte';
	import { flowGroup, followPresence } from '$lib/actions/flow';
	import { cn } from '$lib/utils';

	/** Items sharing a `group` render under that heading, in the order they first appear. */
	type Item = { value: string; label: string; group?: string };

	let {
		items,
		value = $bindable(''),
		name,
		id,
		placeholder = 'Choose one',
		disabled = false,
		required = false,
		invalid = false,
		class: className
	}: {
		items: Item[];
		value?: string;
		name?: string;
		id?: string;
		placeholder?: string;
		disabled?: boolean;
		required?: boolean;
		invalid?: boolean;
		class?: string;
	} = $props();

	let trigger = $state<HTMLElement | null>(null);
	let content = $state<HTMLElement | null>(null);
	const selected = $derived(items.find((item) => item.value === value));
	const valueId = $derived(`${id ?? name ?? 'select'}-value`);
	const groups = $derived(
		items.reduce<{ heading?: string; items: Item[] }[]>((acc, item) => {
			const last = acc.at(-1);
			if (last && last.heading === item.group) last.items.push(item);
			else acc.push({ heading: item.group, items: [item] });
			return acc;
		}, [])
	);
	// Inside an inset Field the list lines up with the whole well, not just the text.
	const anchor = $derived(trigger?.closest<HTMLElement>('.v-igroup') ?? trigger);

	// Cojeev's useFlowAppearance "grow": the list rises 4px from 97.5% scale out of
	// the trigger and plays the same lane back on close.
	$effect(() => {
		const el = content;
		if (!el) return;
		el.style.transformOrigin = 'var(--bits-select-content-transform-origin)';
		return followPresence(el, true);
	});
</script>

<SelectPrimitive.Root type="single" bind:value {name} {disabled} {required} {items}>
	<!-- The label names the trigger, so the value is attached as its description.
	     ::after stretches the hit area over the whole inset well (Field makes it relative). -->
	<SelectPrimitive.Trigger
		bind:ref={trigger}
		{id}
		aria-describedby={valueId}
		aria-invalid={invalid ? 'true' : undefined}
		data-slot="select-trigger"
		class={cn(
			"group/select flex h-7 w-full cursor-pointer items-center justify-between gap-3 bg-transparent text-left text-base text-foreground outline-hidden after:absolute after:inset-0 after:rounded-2xl after:content-[''] disabled:cursor-not-allowed disabled:opacity-60",
			className
		)}
	>
		<span id={valueId} class={cn('truncate', !selected && 'text-muted-foreground')}>
			{selected?.label ?? placeholder}
		</span>
		<CaretDownIcon
			weight="bold"
			aria-hidden="true"
			class="size-3.5 shrink-0 text-muted-foreground transition-transform duration-300 ease-(--ease-house) group-data-[state=open]/select:rotate-180 group-data-[state=open]/select:text-foreground motion-reduce:transition-none"
		/>
	</SelectPrimitive.Trigger>
	<SelectPrimitive.Portal>
		<SelectPrimitive.Content
			bind:ref={content}
			customAnchor={anchor}
			align="start"
			sideOffset={6}
			collisionPadding={12}
			data-slot="select-content"
			class="z-50 w-max max-w-[calc(100vw-1.5rem)] min-w-(--bits-select-anchor-width) rounded-2xl border border-dci-teal/15 bg-dci-paper p-2 shadow-dci-overlay"
		>
			<SelectPrimitive.Viewport
				class="v-menu grid max-h-[min(28rem,calc(var(--bits-select-content-available-height)-1.5rem))] gap-0.5"
			>
				{#snippet child({ props })}
					<!-- The viewport owns the glide so the pill scrolls with the options. -->
					<div
						{...props}
						use:flowGroup={{ itemSelector: '.v-menu__item', activeSelector: '[data-highlighted]' }}
					>
						{#each groups as group, index (group.heading ?? `ungrouped-${index}`)}
							{#if group.heading}
								<SelectPrimitive.Group class="grid gap-0.5">
									<SelectPrimitive.GroupHeading
										class={cn('type-eyebrow px-4 pt-2 pb-1 text-dci-teal', index > 0 && 'pt-4')}
									>
										{group.heading}
									</SelectPrimitive.GroupHeading>
									{@render options(group.items)}
								</SelectPrimitive.Group>
							{:else}
								<div
									class={cn('grid gap-0.5', index > 0 && 'mt-2 border-t border-dci-teal/12 pt-2')}
								>
									{@render options(group.items)}
								</div>
							{/if}
						{/each}
					</div>
				{/snippet}
			</SelectPrimitive.Viewport>
		</SelectPrimitive.Content>
	</SelectPrimitive.Portal>
</SelectPrimitive.Root>

{#snippet options(list: Item[])}
	{#each list as item (item.value)}
		<SelectPrimitive.Item
			value={item.value}
			label={item.label}
			class="v-menu__item flex min-h-11 cursor-pointer items-center justify-between gap-3 rounded-full px-4 text-base text-foreground outline-none select-none data-disabled:cursor-not-allowed data-disabled:text-muted-foreground data-selected:font-medium data-selected:text-dci-teal"
		>
			{#snippet children({ selected })}
				<span class="min-w-0">{item.label}</span>
				{#if selected}
					<CheckIcon weight="bold" aria-hidden="true" class="size-4 shrink-0 text-dci-teal" />
				{/if}
			{/snippet}
		</SelectPrimitive.Item>
	{/each}
{/snippet}

<style>
	/* Cojeev rings the highlighted option only while the keyboard drives the list. */
	:global(body:has([data-slot='select-trigger'][aria-expanded='true']:focus-visible))
		:global([data-slot='select-content'] [data-highlighted]) {
		outline: 2px solid var(--dci-teal);
		outline-offset: -2px;
	}
</style>
