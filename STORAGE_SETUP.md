# Supabase Storage Setup for Media Uploads

To enable image uploads in the admin panel, you need to set up a storage bucket in Supabase.

## Steps to Set Up Storage:

1. **Create Storage Bucket**:
   - Go to your Supabase project dashboard at https://app.supabase.com/project/rnygvajqfwjvxnnuqjra
   - Navigate to Storage → Buckets
   - Click "New Bucket"
   - Name it "media"
   - Set it as public (check the "Public bucket" option)
   - Click "Create"

2. **Set Up Storage Policies**:
   Run these SQL queries in your Supabase SQL Editor:
   
   The updated script [scripts/005_setup_storage.sql](file://c:/Users/Zeeshan/Desktop/shahzaib%20website/news-portal/scripts/005_setup_storage.sql) will automatically handle dropping existing policies and creating new ones:
   
   ```sql
   -- Drop existing policies if they exist (to avoid conflicts)
   DROP POLICY IF EXISTS "Users can upload media" ON storage.objects;
   DROP POLICY IF EXISTS "Public can read media" ON storage.objects;
   DROP POLICY IF EXISTS "Users can update own media" ON storage.objects;
   DROP POLICY IF EXISTS "Users can delete own media" ON storage.objects;

   -- Create new policies for media uploads
   CREATE POLICY "Users can upload media" ON storage.objects
   FOR INSERT TO authenticated
   WITH CHECK (bucket_id = 'media' AND auth.uid() IS NOT NULL);

   CREATE POLICY "Public can read media" ON storage.objects
   FOR SELECT TO public
   USING (bucket_id = 'media');

   CREATE POLICY "Users can update own media" ON storage.objects
   FOR UPDATE TO authenticated
   USING (bucket_id = 'media' AND auth.uid() = owner);

   CREATE POLICY "Users can delete own media" ON storage.objects
   FOR DELETE TO authenticated
   USING (bucket_id = 'media' AND auth.uid() = owner);

   -- Make sure the bucket is public
   UPDATE storage.buckets SET public = true WHERE id = 'media';
   ```

3. **Configure Environment Variables**:
   This has already been added to your `.env.local` file:
   ```
   NEXT_PUBLIC_SUPABASE_STORAGE_URL=https://rnygvajqfwjvxnnuqjra.supabase.co/storage/v1
   ```

## Testing Image Uploads:

After setting up the storage:
1. Go to your admin panel at http://localhost:3006/admin
2. Navigate to Articles → New Article
3. You should now be able to:
   - Select a category from the dropdown
   - Upload a featured image
   - Create articles that will appear in their selected categories

## Troubleshooting:

If you encounter issues:
- Ensure the "media" bucket exists and is public
- Check that your Supabase service key has storage permissions
- Verify that the storage policies are correctly applied
- Make sure you've refreshed your browser after making changes

## Manual Bucket Creation (Alternative):

If you prefer to create the bucket manually:

1. In the Supabase dashboard, go to Storage → Buckets
2. Click "New Bucket"
3. Enter "media" as the bucket name
4. Check "Public bucket"
5. Click "Create"

The bucket should now be ready for use.