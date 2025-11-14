# Supabase Setup Instructions

Since you've provided your actual Supabase credentials, you'll need to set up the database tables and security policies for the news portal to function properly.

## Setup Steps

1. Go to your Supabase project dashboard:
   https://app.supabase.com/project/rnygvajqfwjvxnnuqjra

2. Navigate to the SQL Editor section

3. Run the following SQL scripts in order:

### Script 1: Create Tables
- File: [scripts/001_create_tables.sql](file://c:/Users/Zeeshan/Desktop/shahzaib%20website/news-portal/scripts/001_create_tables.sql)
- Creates all necessary tables for articles, categories, tags, media, etc.

### Script 2: Enable Row Level Security
- File: [scripts/002_enable_rls.sql](file://c:/Users/Zeeshan/Desktop/shahzaib%20website/news-portal/scripts/002_enable_rls.sql)
- Sets up security policies for all tables

### Script 3: Create Profile Trigger
- File: [scripts/003_create_profile_trigger.sql](file://c:/Users/Zeeshan/Desktop/shahzaib%20website/news-portal/scripts/003_create_profile_trigger.sql)
- Sets up automatic profile creation for new users

### Script 4: Seed Test Data (Optional)
- File: [scripts/004_seed_test_data.sql](file://c:/Users/Zeeshan/Desktop/shahzaib%20website/news-portal/scripts/004_seed_test_data.sql)
- Adds sample categories, tags, and settings for testing

## After Setup

Once you've run these scripts, your news portal should have full functionality including:
- User authentication
- Article creation and management
- Category and tag organization
- Analytics tracking
- Admin dashboard features

The website is currently running at http://localhost:3001 with your Supabase credentials.