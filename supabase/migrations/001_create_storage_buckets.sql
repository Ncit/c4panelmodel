-- Create Supabase Storage buckets for file uploads.
-- Run this against the Supabase PostgreSQL database.

-- Avatars bucket (public, for user profile images)
INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES (
  'avatars',
  'avatars',
  true,
  5242880,  -- 5MB
  ARRAY['image/jpeg', 'image/png', 'image/webp', 'image/gif']
)
ON CONFLICT (id) DO NOTHING;

-- Project assets bucket (public, for project logos and images)
INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES (
  'project-assets',
  'project-assets',
  true,
  10485760,  -- 10MB
  ARRAY['image/jpeg', 'image/png', 'image/webp', 'image/gif', 'image/svg+xml']
)
ON CONFLICT (id) DO NOTHING;

-- Allow authenticated users to upload to avatars bucket (own folder only)
CREATE POLICY "Users can upload their own avatar"
  ON storage.objects FOR INSERT TO authenticated
  WITH CHECK (bucket_id = 'avatars' AND (storage.foldername(name))[1] = auth.uid()::text);

-- Allow public read access to avatars
CREATE POLICY "Avatar images are publicly accessible"
  ON storage.objects FOR SELECT TO public
  USING (bucket_id = 'avatars');

-- Allow users to update/delete their own avatar
CREATE POLICY "Users can update their own avatar"
  ON storage.objects FOR UPDATE TO authenticated
  USING (bucket_id = 'avatars' AND (storage.foldername(name))[1] = auth.uid()::text);

CREATE POLICY "Users can delete their own avatar"
  ON storage.objects FOR DELETE TO authenticated
  USING (bucket_id = 'avatars' AND (storage.foldername(name))[1] = auth.uid()::text);

-- Allow authenticated users to upload to project-assets
CREATE POLICY "Authenticated users can upload project assets"
  ON storage.objects FOR INSERT TO authenticated
  WITH CHECK (bucket_id = 'project-assets');

-- Allow public read access to project assets
CREATE POLICY "Project assets are publicly accessible"
  ON storage.objects FOR SELECT TO public
  USING (bucket_id = 'project-assets');

-- Allow authenticated users to manage project assets
CREATE POLICY "Authenticated users can update project assets"
  ON storage.objects FOR UPDATE TO authenticated
  USING (bucket_id = 'project-assets');

CREATE POLICY "Authenticated users can delete project assets"
  ON storage.objects FOR DELETE TO authenticated
  USING (bucket_id = 'project-assets');
