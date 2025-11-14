# Create Admin User in Supabase (Simple Method)

The easiest way to create an admin user is to:

1. First, sign up normally through the website using the signup form
2. Then, manually update the user's role in the database

## Step 1: Sign Up Through the Website

- Go to http://localhost:3006/auth/signup
- Create a new account with your desired admin email and password

## Step 2: Update User Role in Supabase Dashboard

After signing up, run this query in your Supabase SQL Editor:

```sql
-- Update the user's role to admin
-- Replace 'your-admin-email@example.com' with the email you used to sign up
UPDATE profiles 
SET role = 'admin' 
WHERE email = 'your-admin-email@example.com';

-- Verify the update
SELECT id, email, full_name, role FROM profiles WHERE email = 'your-admin-email@example.com';
```

## Alternative: Direct SQL Creation

If you prefer to create the admin user entirely through SQL:

```sql
-- First, manually create a user in the auth system
-- Note: This is simplified and may require additional fields depending on your Supabase version

-- Create the profile directly with admin role
INSERT INTO profiles (
  id,
  email,
  full_name,
  role,
  created_at,
  updated_at
) VALUES (
  gen_random_uuid(),
  'admin@voiceoftruth.com',
  'Admin User',
  'admin',
  now(),
  now()
);

-- You'll still need to set up the auth user through the Supabase Auth interface
-- Go to Supabase Dashboard > Authentication > Users and manually add the user there
```

## Access Admin Dashboard

Once you've created and promoted a user to admin:
1. Log in at http://localhost:3006/auth/login
2. Access the admin dashboard at http://localhost:3006/admin