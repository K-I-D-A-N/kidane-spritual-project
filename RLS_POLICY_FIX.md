# Fixing RLS Policy Error: "new row violates row-level security policy"

## Problem
When you try to register a new account, you get this error:
```
new row violates row-level security policy for table "user_profiles"
```

## Root Cause
The database schema SQL hasn't been run in your Supabase Console yet. This means:
- ❌ RLS is enabled but no policies exist, OR
- ❌ The policies are misconfigured

## Solution: Run the Database Schema

### Step 1: Go to Supabase Console
1. Open https://supabase.com
2. Sign in with your account
3. Select your Kidane project

### Step 2: Open SQL Editor
1. Click **SQL Editor** in the left sidebar
2. Click **New Query**

### Step 3: Copy the Schema SQL
Copy all content from this file: `SUPABASE_SCHEMA.sql` (in your project root)

### Step 4: Run the SQL
1. Paste the entire SQL into the query editor
2. Click the **Run** button (or press `Ctrl+Enter`)
3. Wait for it to complete (should show "Success" messages)

### Step 5: Verify Policies Were Created
1. Go to **Authentication** > **Policies** in the sidebar
2. You should see these policies for `user_profiles`:
   - ✅ Users can view own profile
   - ✅ Users can update own profile
   - ✅ Users can insert own profile

### Step 6: Test Registration Again
Go back to your Kidane app and try signing up again. It should now work!

## Expected Result After Running Schema

When you sign up with test data:
- Christian Name: "Abeba Tekle"
- Email: "test.kidane@example.dev"
- Password: "TestPassword123"

The new user profile should be created successfully in PostgreSQL with:
- User ID matching the authenticated user
- Christian name, email, language, theme, font_size all stored
- Auto-created and updated timestamps

## If Still Getting the Error

Try these troubleshooting steps:

### Option A: Clear Old Policies
If you already ran the schema but it's still failing, the old policies might conflict:
1. Go to **SQL Editor**
2. Run this command:
```sql
-- Drop existing policies
DROP POLICY IF EXISTS "Users can insert own profile" ON public.user_profiles;
DROP POLICY IF EXISTS "Users can view own profile" ON public.user_profiles;
DROP POLICY IF EXISTS "Users can update own profile" ON public.user_profiles;
```
3. Then run the schema again

### Option B: Check Table Exists
1. Go to **Database** > **Tables** in the sidebar
2. Verify `user_profiles` table exists
3. Click it to see columns: id, email, christian_name, language, theme, font_size, created_at, updated_at

### Option C: Check RLS is Enabled
```sql
-- Check if RLS is enabled
SELECT tablename, rowsecurity
FROM pg_tables
WHERE schemaname = 'public' AND tablename = 'user_profiles';
```
Result should show: `user_profiles | true`

## Additional Notes

- The RLS policy `Users can insert own profile` uses `WITH CHECK (auth.uid() = id)`
- This means only authenticated users can insert a profile, and the profile ID must match their auth user ID
- The code in `AuthContext.tsx` correctly sets `id: authData.user.id` when inserting
- Once the policy is applied, the INSERT will succeed

## Questions?

See [SUPABASE_SETUP_GUIDE.md](./SUPABASE_SETUP_GUIDE.md) for more detailed setup instructions.
