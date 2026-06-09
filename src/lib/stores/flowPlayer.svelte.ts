// Flow playback state management.

export interface FlowStepData {
	id: string;
	type: string;
	order: number;
	label: string | null;
	description: string | null;
	sourceObjectId: string | null;
	targetObjectId: string | null;
	connectionId: string | null;
	pathName: string | null;
	sourceObject?: { id: string; name: string } | null;
	targetObject?: { id: string; name: string } | null;
}

export interface FlowData {
	id: string;
	name: string;
	steps: FlowStepData[];
}

function createFlowPlayer() {
	let activeFlow = $state<FlowData | null>(null);
	let playing = $state(false);
	let currentStepIndex = $state(0);
	let speed = $state(1); // 0.5, 1, 2
	let editMode = $state(false);

	let timer: ReturnType<typeof setTimeout> | undefined;

	const currentStep = $derived(activeFlow?.steps[currentStepIndex] ?? null);
	const totalSteps = $derived(activeFlow?.steps.length ?? 0);
	const hasFlow = $derived(activeFlow !== null);

	function loadFlow(flow: FlowData) {
		activeFlow = flow;
		currentStepIndex = 0;
		playing = false;
		editMode = false;
	}

	function unload() {
		stop();
		activeFlow = null;
		currentStepIndex = 0;
		editMode = false;
	}

	function play() {
		if (!activeFlow || activeFlow.steps.length === 0) return;
		playing = true;
		scheduleNext();
	}

	function pause() {
		playing = false;
		clearTimeout(timer);
	}

	function stop() {
		pause();
		currentStepIndex = 0;
	}

	function next() {
		if (!activeFlow) return;
		if (currentStepIndex < activeFlow.steps.length - 1) {
			currentStepIndex++;
		} else {
			pause();
		}
	}

	function prev() {
		if (currentStepIndex > 0) currentStepIndex--;
	}

	function goTo(index: number) {
		if (!activeFlow) return;
		currentStepIndex = Math.max(0, Math.min(index, activeFlow.steps.length - 1));
	}

	function setSpeed(s: number) {
		speed = s;
	}

	function toggleEditMode() {
		editMode = !editMode;
		if (editMode) pause();
	}

	function scheduleNext() {
		clearTimeout(timer);
		if (!playing || !activeFlow) return;
		const delay = 2000 / speed;
		timer = setTimeout(() => {
			if (currentStepIndex < (activeFlow?.steps.length ?? 1) - 1) {
				currentStepIndex++;
				scheduleNext();
			} else {
				playing = false;
			}
		}, delay);
	}

	return {
		get activeFlow() { return activeFlow; },
		get playing() { return playing; },
		get currentStepIndex() { return currentStepIndex; },
		get currentStep() { return currentStep; },
		get totalSteps() { return totalSteps; },
		get hasFlow() { return hasFlow; },
		get speed() { return speed; },
		get editMode() { return editMode; },
		loadFlow,
		unload,
		play,
		pause,
		stop,
		next,
		prev,
		goTo,
		setSpeed,
		toggleEditMode
	};
}

export const flowPlayer = createFlowPlayer();
