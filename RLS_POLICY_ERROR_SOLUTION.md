# RLS Policy Error - Complete Solution Guide

## The Problem
When trying to register a new account, you get this error:
```
new row violates row-level security policy for table "user_profiles"
```

## Why This Happens
Supabase uses **Row Level Security (RLS)** to protect data. The RLS policy on the `user_profiles` table wasn't set up correctly or doesn't exist.

The registration flow is:
1. ✅ User submits Sign Up form (Christian Name, Email, Password)
2. ✅ Supabase Auth creates a new user account
3. ❌ Code tries to insert a profile record in PostgreSQL
4. ❌ RLS policy rejects the INSERT because:
   - The policy doesn't exist, OR
   - The policy isn't configured correctly

## The Root Cause
The **SUPABASE_SCHEMA.sql file hasn't been run** in your Supabase Console. This file contains:
- Table definitions (user_profiles, prayer_progress, favorites, etc.)
- **RLS policies** that allow users to create and access their own records

## Solution: Run the Database Schema

### Step-by-Step Instructions

#### 1. Open Your Supabase Project
- Go to https://supabase.com
- Sign in to your account
- Click your Kidane project

#### 2. Open the SQL Editor
- In the left sidebar, click **SQL Editor**
- Click the **"New Query"** button

#### 3. Copy the Schema SQL
- In your VS Code, open **SUPABASE_SCHEMA.sql** (in your project root folder)
- Select ALL the SQL code (Ctrl+A)
- Copy it (Ctrl+C)

#### 4. Paste and Run
- In Supabase SQL Editor, paste the code (Ctrl+V)
- Click the **Run** button (or press Ctrl+Enter)
- Wait for success messages ✅

#### 5. Verify the Policies Were Created
- Go to **SQL Editor** again
- Run this quick verification query:

```sql
SELECT policyname, permissive, roles
FROM pg_policies
WHERE tablename = 'user_profiles'
ORDER BY policyname;
```

You should see 3 policies:
- ✅ Users can insert own profile
- ✅ Users can update own profile
- ✅ Users can view own profile

#### 6. Test Registration Again
1. Go back to your Kidane app (http://localhost:3004)
2. Go to **Settings** tab
3. Click **"Create Account to Sync to Cloud"**
4. Fill in the Sign Up form:
   - **Christian Name**: "Abeba" (or your test name)
   - **Email**: "test@example.com"
   - **Password**: "TestPassword123" (min 6 chars)
5. Click **Create Account**

**Expected Result**: Account creates successfully! 🎉

## If You Still Get the Error

### Option A: Force Fresh Policies
If old policies conflict, drop them first:

```sql
-- Clear old policies
DROP POLICY IF EXISTS "Users can insert own profile" ON public.user_profiles;
DROP POLICY IF EXISTS "Users can update own profile" ON public.user_profiles;
DROP POLICY IF EXISTS "Users can view own profile" ON public.user_profiles;

-- Then run the schema again
```

### Option B: Use Quick Fix SQL
Copy the contents of **SQL_QUICK_FIX_RLS.sql** and run it in your SQL Editor. This file contains just the RLS policy setup.

### Option C: Verify Your Database Structure
Check that the table actually exists:

```sql
-- Check if user_profiles table exists
SELECT tablename
FROM pg_tables
WHERE schemaname = 'public' AND tablename = 'user_profiles';

-- Check if RLS is enabled
SELECT tablename, rowsecurity
FROM pg_tables
WHERE schemaname = 'public' AND tablename = 'user_profiles';
```

Results should be:
- Table `user_profiles` exists ✅
- Row security is `true` ✅

## How the RLS Policy Works

The RLS policy for user_profiles is:

```sql
CREATE POLICY "Users can insert own profile"
  ON public.user_profiles
  FOR INSERT
  WITH CHECK (auth.uid() = id);
```

Translation:
- **Users can insert** a new profile
- **WITH CHECK** means: only if the profile ID matches the authenticated user's ID
- When you sign up, Supabase creates a user with an ID (like `12ab34cd-5e6f-78g9...`)
- The code inserts a profile with that same ID
- The RLS policy sees: "Does auth.uid() = profile.id?" → YES ✅ ALLOW

## What This Configuration Protects

With RLS enabled:
- ✅ User A cannot read User B's profile
- ✅ User A cannot update User B's prayer progress
- ✅ User A cannot see User B's favorites
- ✅ User A can only access their own data

This is **zero-trust security** - even if someone hacks the API, they can't access other users' data.

## Additional Resources

- **SUPABASE_SCHEMA.sql** - Complete database schema with all RLS policies
- **SQL_QUICK_FIX_RLS.sql** - Just the RLS policies (if you already have tables)
- **SUPABASE_SETUP_GUIDE.md** - Full Supabase setup guide
- **ENV_CONFIGURATION_GUIDE.md** - Environment variable configuration

## Questions?

All these files are in your project root. Check them for detailed information.

---

**Status**: ✅ Supabase is now configured and authentication should work after running the schema!
