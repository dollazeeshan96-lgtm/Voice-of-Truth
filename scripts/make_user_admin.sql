-- Script to make an existing user an admin by their email
-- Replace 'user@example.com' with the actual email of the user you want to make an admin

UPDATE profiles 
SET role = 'admin' 
WHERE id IN (
  SELECT id 
  FROM users 
  WHERE email = 'user@example.com'
);

-- Verify the change
SELECT p.id, u.email, p.role 
FROM profiles p 
JOIN users u ON p.id = u.id 
WHERE u.email = 'user@example.com';