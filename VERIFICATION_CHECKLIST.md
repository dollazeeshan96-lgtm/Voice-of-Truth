# Voice of Truth - Verification Checklist

## Pre-Launch Verification

Use this checklist to verify everything is working before deploying to Vercel.

### ✅ Database Setup
- [ ] SQL script 001_create_tables.sql executed successfully
- [ ] SQL script 002_enable_rls.sql executed successfully
- [ ] SQL script 003_create_profile_trigger.sql executed successfully
- [ ] SQL script 004_seed_test_data.sql executed (optional but recommended)
- [ ] Can see tables in Supabase dashboard:
  - [ ] categories
  - [ ] tags
  - [ ] articles
  - [ ] article_tags
  - [ ] media
  - [ ] analytics
  - [ ] settings
  - [ ] profiles

### ✅ Environment Variables
- [ ] SUPABASE_SUPABASE_NEXT_PUBLIC_SUPABASE_URL is set
- [ ] SUPABASE_NEXT_PUBLIC_SUPABASE_ANON_KEY_ANON_KEY is set
- [ ] Both values are correct (not empty or placeholder)

### ✅ Frontend Pages Load
- [ ] http://localhost:3000 (Homepage) - No errors
- [ ] http://localhost:3000/categories - No errors
- [ ] http://localhost:3000/archive - No errors
- [ ] http://localhost:3000/search - No errors
- [ ] http://localhost:3000/auth/login - No errors
- [ ] http://localhost:3000/auth/signup - No errors

### ✅ Authentication Flow
- [ ] Can access signup page
- [ ] Can enter email and password
- [ ] Can submit signup form
- [ ] Receive confirmation email (check Supabase email settings)
- [ ] Can confirm email
- [ ] Can login with credentials
- [ ] Can logout
- [ ] Logout redirects to homepage

### ✅ Admin Dashboard Access
- [ ] Cannot access /admin without login (redirects to login)
- [ ] Can access /admin after login
- [ ] Admin sidebar displays all sections:
  - [ ] Dashboard
  - [ ] Articles
  - [ ] Categories
  - [ ] Users
  - [ ] Media
  - [ ] Analytics
  - [ ] Settings

### ✅ Article Management
- [ ] Can navigate to Admin > Articles
- [ ] Can see "New Article" button
- [ ] Can click "New Article"
- [ ] Article form displays all fields:
  - [ ] Title
  - [ ] Slug
  - [ ] Content (rich editor)
  - [ ] Excerpt
  - [ ] Category
  - [ ] Featured Image
  - [ ] Tags
  - [ ] Status (Draft/Published)
- [ ] Can fill in article form
- [ ] Can submit article
- [ ] Article appears in articles list
- [ ] Can edit article
- [ ] Can delete article

### ✅ Category Management
- [ ] Can navigate to Admin > Categories
- [ ] Can see list of categories (from seed data)
- [ ] Can create new category
- [ ] Can edit category
- [ ] Can delete category

### ✅ User Management
- [ ] Can navigate to Admin > Users
- [ ] Can see list of users
- [ ] Can view user details
- [ ] Can change user role

### ✅ Media Management
- [ ] Can navigate to Admin > Media
- [ ] Can upload media files
- [ ] Can see uploaded files in list
- [ ] Can delete media files

### ✅ Analytics
- [ ] Can navigate to Admin > Analytics
- [ ] Dashboard displays (even if no data yet)
- [ ] Can see analytics charts

### ✅ Settings
- [ ] Can navigate to Admin > Settings
- [ ] Can view site settings
- [ ] Can update settings
- [ ] Changes are saved

### ✅ Public Content Display
- [ ] Homepage shows featured categories
- [ ] Homepage shows latest articles
- [ ] Can click on article to view full content
- [ ] Article page displays:
  - [ ] Title
  - [ ] Author name
  - [ ] Publication date
  - [ ] Category
  - [ ] Tags
  - [ ] Full content
  - [ ] Featured image (if set)
- [ ] Can navigate back to homepage
- [ ] Categories page shows all categories
- [ ] Can click category to view articles in that category
- [ ] Archive page shows all articles with pagination
- [ ] Search works and returns results

### ✅ Design & Styling
- [ ] Homepage looks professional
- [ ] All pages have consistent styling
- [ ] Header and footer display on all pages
- [ ] Navigation works correctly
- [ ] Responsive design works on mobile (test with browser DevTools)
- [ ] Colors match design system
- [ ] Typography is consistent
- [ ] Buttons are clickable and have hover states
- [ ] Forms are properly styled

### ✅ Performance
- [ ] Homepage loads in < 3 seconds
- [ ] Admin pages load quickly
- [ ] Search results appear quickly
- [ ] No layout shifts (CLS issues)
- [ ] Images load properly
- [ ] No broken images

### ✅ Browser Console
- [ ] No JavaScript errors in console
- [ ] No warnings about missing dependencies
- [ ] No CORS errors
- [ ] No 404 errors for assets

### ✅ Security
- [ ] Admin routes require authentication
- [ ] Cannot access /admin without login
- [ ] Cannot access other users' data
- [ ] Form inputs are validated
- [ ] No sensitive data in console logs
- [ ] No API keys exposed in frontend code

### ✅ Mobile Responsiveness
- [ ] Homepage is readable on mobile
- [ ] Navigation works on mobile
- [ ] Forms are usable on mobile
- [ ] Images scale properly
- [ ] No horizontal scrolling
- [ ] Touch targets are large enough

### ✅ Accessibility
- [ ] Can navigate with keyboard only
- [ ] Links have visible focus states
- [ ] Images have alt text
- [ ] Form labels are associated with inputs
- [ ] Color contrast is sufficient
- [ ] No flashing content

### ✅ SEO
- [ ] Page titles are descriptive
- [ ] Meta descriptions are present
- [ ] Headings are properly structured (h1, h2, h3)
- [ ] Images have alt text
- [ ] URLs are clean and descriptive
- [ ] robots.txt exists
- [ ] sitemap.xml exists

## Issues Found

Document any issues found during verification:

| Issue | Severity | Status | Notes |
|-------|----------|--------|-------|
| | | | |
| | | | |
| | | | |

## Sign-Off

- [ ] All critical issues resolved
- [ ] All major issues resolved
- [ ] Minor issues documented
- [ ] Ready for Vercel deployment

**Verified by:** ________________  
**Date:** ________________  
**Notes:** ________________
