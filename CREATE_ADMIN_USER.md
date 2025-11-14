# Create Admin User in Supabase

To create an admin user directly in Supabase, you'll need to run these queries in your Supabase SQL Editor.

## Step 1: Create the User Account

First, create a user account in the `auth.users` table:

```sql
-- Create a new user in auth.users
INSERT INTO auth.users (
  id,
  email,
  encrypted_password,
  email_confirmed_at,
  raw_app_meta_data,
  raw_user_meta_data,
  created_at,
  updated_at
) VALUES (
  gen_random_uuid(),
  'admin@voiceoftruth.com',
  crypt('AdminPassword123!', gen_salt('bf')),
  now(),
  '{"provider":"email","providers":["email"]}'::jsonb,
  '{"full_name":"Admin User"}'::jsonb,
  now(),
  now()
);
```

## Step 2: Get the User ID

After creating the user, you need to get their ID to create the profile:

```sql
-- Get the user ID (replace email with the one you used above)
SELECT id FROM auth.users WHERE email = 'admin@voiceoftruth.com';
```

## Step 3: Create the Profile

Create the user profile with admin role:

```sql
-- Create profile with admin role (replace 'USER_ID_HERE' with the actual user ID from the previous query)
INSERT INTO profiles (
  id,
  email,
  full_name,
  role,
  created_at,
  updated_at
) VALUES (
  'USER_ID_HERE',
  'admin@voiceoftruth.com',
  'Admin User',
  'admin',
  now(),
  now()
);
```

## Alternative Method: Using Supabase Auth Admin

If you have access to Supabase Auth Admin, you can also create a user programmatically:

```javascript
// This would be run in a Supabase function or with service role key
const { data, error } = await supabase.auth.admin.createUser({
  email: 'admin@voiceoftruth.com',
  password: 'AdminPassword123!',
  email_confirm: true,
  user_metadata: { full_name: 'Admin User' }
});

// Then update the profile to set admin role
if (data.user) {
  const { error: profileError } = await supabase
    .from('profiles')
    .update({ role: 'admin' })
    .eq('id', data.user.id);
}
```

## Login Credentials

Once created, you can log in with:
- Email: admin@voiceoftruth.com
- Password: AdminPassword123!

Remember to change the password after first login for security.