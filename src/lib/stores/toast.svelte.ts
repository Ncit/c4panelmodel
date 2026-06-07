export type ToastType = 'info' | 'success' | 'error';

export interface Toast {
	id: number;
	type: ToastType;
	message: string;
}

let nextId = 1;

class ToastStore {
	items = $state<Toast[]>([]);

	push(message: string, type: ToastType = 'info', ttl = 4000) {
		const id = nextId++;
		this.items.push({ id, message, type });
		if (ttl > 0) setTimeout(() => this.dismiss(id), ttl);
		return id;
	}

	success(message: string) {
		return this.push(message, 'success');
	}
	error(message: string) {
		return this.push(message, 'error', 6000);
	}
	info(message: string) {
		return this.push(message, 'info');
	}

	dismiss(id: number) {
		this.items = this.items.filter((t) => t.id !== id);
	}
}

export const toasts = new ToastStore();
