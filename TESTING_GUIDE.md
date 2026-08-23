# Voice of Truth - Testing Guide

## Prerequisites
Before testing, ensure you have:
1. ✅ Supabase integration connected in the v0 sidebar (Connect section)
2. ✅ Environment variables configured in the Vars section
3. ✅ Database tables created by running the SQL scripts

## Step 1: Setup Database

### Run SQL Migration Scripts
The database needs to be initialized with tables and RLS policies. You have three SQL scripts:

1. **scripts/001_create_tables.sql** - Creates all 8 tables with indexes
2. **scripts/002_enable_rls.sql** - Enables Row Level Security policies
3. **scripts/003_create_profile_trigger.sql** - Creates auto-profile trigger

**To run these scripts:**
- Go to your Supabase dashboard
- Navigate to SQL Editor
- Copy and paste each script in order
- Execute them one by one

OR use the v0 script execution feature if available.

## Step 2: Verify Environment Variables

Check that these environment variables are set in the Vars section:
- `SUPABASE_SUPABASE_NEXT_PUBLIC_SUPABASE_URL` - Your Supabase project URL
- `SUPABASE_NEXT_PUBLIC_SUPABASE_ANON_KEY_ANON_KEY` - Your Supabase anon key

These should be automatically populated from your Supabase integration.

## Step 3: Test Frontend Pages

### Homepage (http://localhost:3000)
- [ ] Page loads without errors
- [ ] Hero section displays "Voice of Truth" title
- [ ] "Explore Categories" and "Search Articles" buttons are visible
- [ ] Featured Categories section appears (will be empty until data is added)
- [ ] Latest Articles section appears (will be empty until data is added)

### Authentication Pages
- [ ] Login page loads: http://localhost:3000/auth/login
- [ ] Signup page loads: http://localhost:3000/auth/signup
- [ ] Form validation works (try submitting empty form)

### Other Pages
- [ ] Categories page: http://localhost:3000/categories
- [ ] Archive page: http://localhost:3000/archive
- [ ] Search page: http://localhost:3000/search

## Step 4: Add Test Data

Once the database is set up, add some test data:

### Add a Category
\`\`\`sql
INSERT INTO categories (name, slug, description) VALUES
('Technology', 'technology', 'Latest tech news and analysis'),
('Politics', 'politics', 'Political news and commentary'),
('Business', 'business', 'Business and finance news');
\`\`\`

### Add a User Profile
First, create a user via the signup page, then add a profile:
\`\`\`sql
INSERT INTO profiles (id, email, full_name, role) VALUES
('user-uuid-here', 'author@example.com', 'John Doe', 'author');
\`\`\`

### Add an Article
\`\`\`sql
INSERT INTO articles (title, slug, content, excerpt, category_id, author_id, status, published_at) VALUES
('Breaking News', 'breaking-news', '<p>Article content here</p>', 'This is a test article', 'category-uuid', 'user-uuid', 'published', NOW());
\`\`\`

## Step 5: Test Admin Dashboard

- [ ] Try accessing http://localhost:3000/admin (should redirect to login if not authenticated)
- [ ] Login with your test account
- [ ] Admin dashboard should load at http://localhost:3000/admin
- [ ] Check all admin sections:
  - [ ] Dashboard (overview)
  - [ ] Articles (list and create)
  - [ ] Categories
  - [ ] Users
  - [ ] Media
  - [ ] Analytics
  - [ ] Settings

## Step 6: Test Key Features

### Article Creation
- [ ] Navigate to Admin > Articles > New
- [ ] Fill in article form
- [ ] Submit and verify article appears in list

### Search
- [ ] Go to http://localhost:3000/search
- [ ] Search for an article
- [ ] Results should display matching articles

### Category Browsing
- [ ] Go to http://localhost:3000/categories
- [ ] Click on a category
- [ ] Should see articles in that category

## Common Issues & Solutions

### Issue: "Import Error" on homepage
**Solution:** Ensure Supabase environment variables are set correctly in the Vars section.

### Issue: "Table does not exist" error
**Solution:** Run the SQL migration scripts in order (001, 002, 003).

### Issue: "Unauthorized" when accessing admin
**Solution:** Make sure you're logged in. The middleware redirects unauthenticated users to login.

### Issue: No articles showing
**Solution:** Add test data using the SQL commands above. Articles must have status='published' to appear.

## Performance Checklist

- [ ] Homepage loads in < 2 seconds
- [ ] Search results appear quickly
- [ ] Admin dashboard is responsive
- [ ] Images load properly (if any)
- [ ] No console errors in browser DevTools

## Security Checklist

- [ ] Admin routes require authentication
- [ ] Unauthenticated users cannot access /admin
- [ ] User can only edit their own content (once implemented)
- [ ] Database has RLS policies enabled
- [ ] Sensitive data is not exposed in API responses

## Next Steps After Testing

Once everything is working:
1. Add more test data
2. Test on different browsers/devices
3. Check mobile responsiveness
4. Review console for any warnings
5. Deploy to Vercel when ready
