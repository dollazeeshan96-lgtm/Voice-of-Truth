-- Setup Storage for Media Uploads

-- First, you need to create a bucket named "media" in the Supabase Dashboard:
-- 1. Go to Storage → Buckets
-- 2. Click "New Bucket"
-- 3. Name it "media"
-- 4. Set it as public

-- Drop existing policies if they exist (to avoid conflicts)
DROP POLICY IF EXISTS "Users can upload media" ON storage.objects;
DROP POLICY IF EXISTS "Public can read media" ON storage.objects;
DROP POLICY IF EXISTS "Users can update own media" ON storage.objects;
DROP POLICY IF EXISTS "Users can delete own media" ON storage.objects;

-- Create new policies for media uploads

-- Enable access to storage for authenticated users
CREATE POLICY "Users can upload media" ON storage.objects
FOR INSERT TO authenticated
WITH CHECK (bucket_id = 'media' AND auth.uid() IS NOT NULL);

-- Enable public read access to media (needed for displaying images)
CREATE POLICY "Public can read media" ON storage.objects
FOR SELECT TO public
USING (bucket_id = 'media');

-- Enable users to update their own media
CREATE POLICY "Users can update own media" ON storage.objects
FOR UPDATE TO authenticated
USING (bucket_id = 'media' AND auth.uid() = owner);

-- Enable users to delete their own media
CREATE POLICY "Users can delete own media" ON storage.objects
FOR DELETE TO authenticated
USING (bucket_id = 'media' AND auth.uid() = owner);

-- Make sure the bucket is public
UPDATE storage.buckets SET public = true WHERE id = 'media';

-- If the bucket doesn't exist, you'll need to create it manually through the Supabase dashboard
-- This SQL cannot create buckets, only set policies on existing ones