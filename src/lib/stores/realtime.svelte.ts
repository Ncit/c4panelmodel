/**
 * Supabase Realtime reactive store for Svelte 5.
 *
 * Wraps a Supabase Realtime channel with broadcast, presence,
 * and database change listening capabilities.
 */

import { createSupabaseBrowserClient } from '$lib/supabase';
import type { RealtimeChannel } from '@supabase/supabase-js';

export interface RealtimeEvent<T = unknown> {
	type: string;
	payload: T;
}

export interface PresenceUser {
	user_id: string;
	user_name?: string;
	online_at: string;
	[key: string]: unknown;
}

class RealtimeStore {
	private supabase = createSupabaseBrowserClient();
	private channel: RealtimeChannel | null = null;

	/** Current channel name */
	channelName = $state<string | null>(null);

	/** Whether the channel is connected */
	connected = $state(false);

	/** Presence state — map of user_id → presence data */
	presence = $state<Record<string, PresenceUser[]>>({});

	/**
	 * Subscribe to a realtime channel.
	 * @param name — unique channel name (e.g. `diagram:abc123`)
	 * @param events — map of event names → handler functions
	 * @param presenceKey — unique key for this user's presence (typically user ID)
	 * @param presenceData — data to broadcast with presence
	 */
	subscribe(
		name: string,
		events: Record<string, (payload: unknown) => void> = {},
		presenceKey?: string,
		presenceData?: Omit<PresenceUser, 'online_at'>
	) {
		this.unsubscribe();

		this.channelName = name;
		const ch = this.supabase.channel(name);

		// Register broadcast event listeners
		for (const [event, handler] of Object.entries(events)) {
			ch.on('broadcast', { event }, ({ payload }) => handler(payload));
		}

		// Register presence listeners
		ch.on('presence', { event: 'sync' }, () => {
			this.presence = ch.presenceState() as Record<string, PresenceUser[]>;
		});

		ch.on('presence', { event: 'join' }, ({ newPresences }) => {
			this.presence = ch.presenceState() as Record<string, PresenceUser[]>;
		});

		ch.on('presence', { event: 'leave' }, ({ leftPresences }) => {
			this.presence = ch.presenceState() as Record<string, PresenceUser[]>;
		});

		// Subscribe and track connection state
		ch.subscribe((status) => {
			if (status === 'SUBSCRIBED') {
				this.connected = true;
				// Track presence after subscription is established
				if (presenceKey && presenceData) {
					ch.track({ ...presenceData, online_at: new Date().toISOString() });
				}
			} else if (status === 'CHANNEL_ERROR' || status === 'CLOSED') {
				this.connected = false;
			}
		});

		this.channel = ch;
	}

	/**
	 * Broadcast an event to all subscribers on the current channel.
	 */
	broadcast(event: string, payload: unknown) {
		if (!this.channel || !this.connected) return;
		this.channel.send({ type: 'broadcast', event, payload });
	}

	/**
	 * Update presence data for the current user.
	 */
	trackPresence(data: Record<string, unknown>) {
		if (!this.channel || !this.connected) return;
		this.channel.track({ ...data, online_at: new Date().toISOString() });
	}

	/**
	 * Unsubscribe from the current channel and clean up.
	 */
	unsubscribe() {
		if (this.channel) {
			this.supabase.removeChannel(this.channel);
			this.channel = null;
		}
		this.channelName = null;
		this.connected = false;
		this.presence = {};
	}
}

/** Singleton realtime store — safe to import from any component. */
export const realtime = new RealtimeStore();
