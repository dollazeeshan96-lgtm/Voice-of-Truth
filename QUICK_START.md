# Voice of Truth - Quick Start Guide

## 🚀 Getting Started

### 1. Database Setup (Required First)
\`\`\`bash
# Run these SQL scripts in order in your Supabase SQL Editor:
# 1. scripts/001_create_tables.sql
# 2. scripts/002_enable_rls.sql
# 3. scripts/003_create_profile_trigger.sql
# 4. scripts/004_seed_test_data.sql (optional - adds test data)
\`\`\`

### 2. Environment Variables
Verify these are set in the v0 Vars section:
- `SUPABASE_SUPABASE_NEXT_PUBLIC_SUPABASE_URL`
- `SUPABASE_NEXT_PUBLIC_SUPABASE_ANON_KEY_ANON_KEY`

### 3. Start Development Server
\`\`\`bash
npm run dev
# or
yarn dev
\`\`\`

Visit http://localhost:3000

### 4. Test the Application

#### Public Pages (No Login Required)
- Homepage: http://localhost:3000
- Categories: http://localhost:3000/categories
- Archive: http://localhost:3000/archive
- Search: http://localhost:3000/search

#### Authentication
- Login: http://localhost:3000/auth/login
- Signup: http://localhost:3000/auth/signup

#### Admin Dashboard (Login Required)
- Dashboard: http://localhost:3000/admin
- Articles: http://localhost:3000/admin/articles
- Categories: http://localhost:3000/admin/categories
- Users: http://localhost:3000/admin/users
- Media: http://localhost:3000/admin/media
- Analytics: http://localhost:3000/admin/analytics
- Settings: http://localhost:3000/admin/settings

## 📋 Project Structure

\`\`\`
news-portal/
├── app/
│   ├── page.tsx                 # Homepage
│   ├── layout.tsx               # Root layout
│   ├── globals.css              # Global styles
│   ├── auth/                    # Authentication pages
│   │   ├── login/page.tsx
│   │   ├── signup/page.tsx
│   │   └── callback/route.ts
│   ├── articles/                # Article pages
│   │   └── [slug]/page.tsx
│   ├── categories/              # Category pages
│   │   ├── page.tsx
│   │   └── [slug]/page.tsx
│   ├── archive/page.tsx         # Archive page
│   ├── search/page.tsx          # Search page
│   ├── admin/                   # Admin dashboard
│   │   ├── layout.tsx
│   │   ├── page.tsx
│   │   ├── articles/
│   │   ├── categories/
│   │   ├── users/
│   │   ├── media/
│   │   ├── analytics/
│   │   └── settings/
│   └── api/                     # API routes
├── components/
│   ├── header.tsx
│   ├── footer.tsx
│   ├── article-card.tsx
│   ├── admin/
│   │   └── sidebar.tsx
│   └── ui/                      # shadcn/ui components
├── lib/
│   ├── supabase/
│   │   ├── client.ts            # Browser client
│   │   ├── server.ts            # Server client
│   │   └── middleware.ts        # Auth middleware
│   └── api/
│       ├── articles.ts          # Article queries
│       ├── categories.ts        # Category queries
│       ├── analytics.ts         # Analytics tracking
│       ├── security.ts          # Security utilities
│       └── cache.ts             # Caching utilities
├── middleware.ts                # Next.js middleware
├── scripts/
│   ├── 001_create_tables.sql
│   ├── 002_enable_rls.sql
│   ├── 003_create_profile_trigger.sql
│   └── 004_seed_test_data.sql
└── package.json
\`\`\`

## 🔑 Key Features

✅ **Public Pages**
- Homepage with featured categories and latest articles
- Article detail pages with full content
- Category browsing
- Article archive with pagination
- Full-text search

✅ **Authentication**
- Email/password signup
- Email confirmation
- Login/logout
- Protected admin routes

✅ **Admin Dashboard**
- Article management (create, edit, delete)
- Category management
- User management
- Media library
- Analytics dashboard
- Site settings

✅ **Security**
- Row Level Security (RLS) on all tables
- Authentication middleware
- Input sanitization
- CSRF protection headers

✅ **Performance**
- Server-side rendering
- Image optimization
- Database indexing
- Caching strategies

## 🧪 Testing Checklist

- [ ] Homepage loads
- [ ] Can navigate to all public pages
- [ ] Can signup and login
- [ ] Can access admin dashboard when logged in
- [ ] Can create articles in admin
- [ ] Search works
- [ ] Categories display correctly
- [ ] No console errors

## 📝 Next Steps

1. **Add Content**: Create articles and categories in the admin dashboard
2. **Customize**: Update site settings and branding
3. **Test Thoroughly**: Use TESTING_GUIDE.md for comprehensive testing
4. **Deploy**: Push to GitHub and deploy to Vercel

## 🆘 Troubleshooting

See TESTING_GUIDE.md for detailed troubleshooting steps.

Common issues:
- Database tables not created → Run SQL scripts
- Environment variables missing → Check Vars section
- Admin access denied → Login first
- No articles showing → Add test data

## 📚 Documentation

- TESTING_GUIDE.md - Comprehensive testing guide
- QUICK_START.md - This file
- Specification document - Full requirements
