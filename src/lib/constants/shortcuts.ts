export interface Shortcut {
	keys: string;
	action: string;
}

export const SHORTCUT_GROUPS: { group: string; shortcuts: Shortcut[] }[] = [
	{
		group: 'Global',
		shortcuts: [
			{ keys: '⌘K', action: 'Open command palette' },
			{ keys: '⌘/', action: 'Keyboard shortcuts help' },
			{ keys: 'Esc', action: 'Close modal / deselect' },
			{ keys: '⌘Z', action: 'Undo' },
			{ keys: '⌘⇧Z', action: 'Redo' }
		]
	},
	{
		group: 'Canvas',
		shortcuts: [
			{ keys: 'Space+Drag', action: 'Pan canvas' },
			{ keys: 'Scroll', action: 'Zoom in/out' },
			{ keys: '⌘0', action: 'Fit to view' },
			{ keys: '⌘1', action: 'Zoom to 100%' },
			{ keys: 'Delete', action: 'Delete selected' },
			{ keys: '⌘A', action: 'Select all' },
			{ keys: '⌘D', action: 'Duplicate' },
			{ keys: '⌘C / ⌘V / ⌘X', action: 'Copy / paste / cut' },
			{ keys: 'Enter', action: 'Drill down into selected' },
			{ keys: 'Backspace', action: 'Drill up to parent' },
			{ keys: 'Arrows', action: 'Nudge selected' }
		]
	},
	{
		group: 'Create objects',
		shortcuts: [
			{ keys: 'A', action: 'Add Actor' },
			{ keys: 'S', action: 'Add System' },
			{ keys: 'C', action: 'Add Container' },
			{ keys: 'P', action: 'Add Component' },
			{ keys: 'G', action: 'Add Group' },
			{ keys: 'D', action: 'Add Store' }
		]
	},
	{
		group: 'Flow playback',
		shortcuts: [
			{ keys: 'Space', action: 'Play / pause' },
			{ keys: '→ / ←', action: 'Next / previous step' },
			{ keys: 'Home / End', action: 'First / last step' },
			{ keys: '1–9', action: 'Jump to step' }
		]
	}
];
