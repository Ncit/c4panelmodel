// Tag visibility filter state — used by TagBar and DiagramCanvas.
// Each tag id can be: undefined (no filter), true (visible), false (hidden).

type TagVisibility = Map<string, boolean>;

function createTagFilter() {
	let visibility = $state<TagVisibility>(new Map());

	function toggle(tagId: string) {
		const next = new Map(visibility);
		const current = next.get(tagId);
		// Cycle: undefined -> hidden (false) -> visible (true) -> undefined
		if (current === undefined) next.set(tagId, false);
		else if (current === false) next.set(tagId, true);
		else next.delete(tagId);
		visibility = next;
	}

	function isVisible(tagId: string): boolean {
		const v = visibility.get(tagId);
		// undefined = no filter applied (visible by default)
		return v !== false;
	}

	function isFiltered(): boolean {
		return visibility.size > 0;
	}

	function isTagActive(tagId: string): boolean | undefined {
		return visibility.get(tagId);
	}

	function reset() {
		visibility = new Map();
	}

	function getHiddenTagIds(): string[] {
		return [...visibility.entries()].filter(([, v]) => v === false).map(([id]) => id);
	}

	return {
		get visibility() { return visibility; },
		toggle,
		isVisible,
		isFiltered,
		isTagActive,
		reset,
		getHiddenTagIds
	};
}

export const tagFilter = createTagFilter();
