/**
 * Supabase Storage helpers for file uploads.
 *
 * Buckets:
 * - `avatars` — user profile avatars (public)
 * - `project-assets` — project logos and other assets (public)
 */

import { createSupabaseBrowserClient } from '$lib/supabase';

const supabase = createSupabaseBrowserClient();

/**
 * Upload a user avatar image.
 * Returns the public URL of the uploaded file.
 */
export async function uploadAvatar(userId: string, file: File): Promise<string> {
	const ext = file.name.split('.').pop() ?? 'png';
	const path = `${userId}/avatar.${ext}`;

	const { error } = await supabase.storage
		.from('avatars')
		.upload(path, file, { upsert: true, cacheControl: '3600' });

	if (error) throw new Error(`Avatar upload failed: ${error.message}`);

	return getPublicUrl('avatars', path);
}

/**
 * Upload a project asset (logo, image, etc.).
 * Returns the public URL of the uploaded file.
 */
export async function uploadProjectAsset(projectId: string, file: File): Promise<string> {
	const ext = file.name.split('.').pop() ?? 'png';
	const path = `${projectId}/${Date.now()}.${ext}`;

	const { error } = await supabase.storage
		.from('project-assets')
		.upload(path, file, { upsert: false, cacheControl: '3600' });

	if (error) throw new Error(`Asset upload failed: ${error.message}`);

	return getPublicUrl('project-assets', path);
}

/**
 * Get the public URL for a file in a storage bucket.
 */
export function getPublicUrl(bucket: string, path: string): string {
	const { data } = supabase.storage.from(bucket).getPublicUrl(path);
	return data.publicUrl;
}

/**
 * Delete a file from a storage bucket.
 */
export async function deleteFile(bucket: string, paths: string[]): Promise<void> {
	const { error } = await supabase.storage.from(bucket).remove(paths);
	if (error) throw new Error(`File deletion failed: ${error.message}`);
}
