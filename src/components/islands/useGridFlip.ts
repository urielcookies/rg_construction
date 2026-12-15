import { useLayoutEffect, useRef, type RefObject } from 'react';
import { useReducedMotion } from '@mantine/hooks';

/**
 * Grid version of EversInvoice's FLIP hook: tiles that stay glide to their new cell, new ones fade up.
 * Tiles need a `data-flip-id`; `order` should change only when the visible set does (e.g. the ids joined).
 */
export const useGridFlip = (containerRef: RefObject<HTMLElement | null>, order: string) => {
	const reduceMotion = useReducedMotion();
	const positions = useRef(new Map<string, DOMRect>());
	const previousOrder = useRef(order);

	useLayoutEffect(() => {
		const container = containerRef.current;
		if (!container) return;

		const orderChanged = previousOrder.current !== order;
		previousOrder.current = order;
		// Relative to the container, so scrolling between clicks doesn't count as movement
		const origin = container.getBoundingClientRect();
		const next = new Map<string, DOMRect>();

		container.querySelectorAll<HTMLElement>('[data-flip-id]').forEach((element) => {
			const id = element.dataset.flipId ?? '';
			const rect = element.getBoundingClientRect();
			const position = new DOMRect(rect.left - origin.left, rect.top - origin.top, rect.width, rect.height);
			const previous = positions.current.get(id);
			next.set(id, position);

			if (!orderChanged || reduceMotion) return;
			const easing = 'cubic-bezier(0.2, 0.8, 0.2, 1)';
			if (!previous) {
				element.animate([{ opacity: 0, transform: 'translateY(8px) scale(0.98)' }, { opacity: 1, transform: 'none' }], { duration: 260, easing });
			} else if (previous.x !== position.x || previous.y !== position.y) {
				element.animate([{ transform: `translate(${previous.x - position.x}px, ${previous.y - position.y}px)` }, { transform: 'none' }], { duration: 280, easing });
			}
		});

		positions.current = next;
	});
};
