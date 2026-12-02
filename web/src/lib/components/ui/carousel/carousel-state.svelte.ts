// Carousel after Cojeev UI (cojeev.com/ui, MIT): native scroll owns position, this only reads it.
import { getContext, setContext } from 'svelte';
import { isFlowQuiet } from '$lib/cojeev-motion/flow';

const KEY = Symbol('carousel');

function slidePosition(viewport: HTMLElement, slide: HTMLElement) {
	const view = viewport.getBoundingClientRect();
	const padding = parseFloat(getComputedStyle(viewport).scrollPaddingLeft) || 0;
	const room = Math.max(0, viewport.scrollWidth - viewport.clientWidth);
	const left =
		viewport.scrollLeft +
		slide.getBoundingClientRect().left -
		view.left -
		viewport.clientLeft -
		padding;
	return Math.max(0, Math.min(room, left));
}

export class CarouselState {
	viewport: HTMLElement | null = null;
	count = $state(0);
	current = $state(0);
	#scrollable = $state(false);
	canPrevious = $derived(this.#scrollable && this.current > 0);
	canNext = $derived(this.#scrollable && this.current < this.count - 1);

	// A requested slide wins over scroll-position guesses until the smooth scroll lands,
	// so the indicator doesn't flicker through every slide it passes.
	#intent: { index: number; position: number } | null = null;
	#lastPosition = NaN;

	#slides() {
		return this.viewport ? (Array.from(this.viewport.children) as HTMLElement[]) : [];
	}

	update = () => {
		const el = this.viewport;
		if (!el) return;
		const slides = this.#slides();
		const room = Math.max(0, el.scrollWidth - el.clientWidth);
		let current = this.current;
		if (this.#intent) {
			current = this.#intent.index;
			if (Math.abs(el.scrollLeft - this.#intent.position) < 2) this.#intent = null;
		} else if (
			room > 1 &&
			(!Number.isFinite(this.#lastPosition) || Math.abs(this.#lastPosition - el.scrollLeft) > 0.5)
		) {
			let distance = Infinity;
			slides.forEach((slide, index) => {
				const next = Math.abs(slidePosition(el, slide) - el.scrollLeft);
				if (next <= distance) {
					distance = next;
					current = index;
				}
			});
		}
		this.#lastPosition = el.scrollLeft;
		this.count = slides.length;
		this.current = Math.max(0, Math.min(slides.length - 1, current));
		this.#scrollable = room > 1;
	};

	#seek(index: number, behavior: ScrollBehavior) {
		const el = this.viewport;
		if (!el) return;
		const slides = this.#slides();
		const next = Math.max(0, Math.min(slides.length - 1, Math.floor(index)));
		const slide = slides[next];
		if (!slide) return this.update();
		const position = slidePosition(el, slide);
		this.#intent = { index: next, position };
		this.current = next;
		el.scrollTo({ left: position, behavior });
		this.update();
	}

	scrollTo = (index: number) => {
		if (this.viewport) this.#seek(index, isFlowQuiet(this.viewport) ? 'instant' : 'smooth');
	};

	scroll = (direction: number) => this.scrollTo(this.current + Math.sign(direction));

	/** Re-align the current slide after a resize. */
	refresh = () => this.#seek(this.current, 'instant');

	interrupt = () => {
		this.#intent = null;
	};

	settle = () => {
		if (!this.#intent) return;
		this.#intent = null;
		this.#lastPosition = NaN;
		this.update();
	};
}

export function setCarousel(state: CarouselState) {
	return setContext(KEY, state);
}

export function useCarousel() {
	const state = getContext<CarouselState | undefined>(KEY);
	if (!state) throw new Error('Carousel parts must be inside Carousel');
	return state;
}
