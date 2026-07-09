# ✨ Secure User Authentication & Cloud Sync System for Kidane

Your **Kidane** app now has a complete **dual-mode authentication system** with secure cloud synchronization!

## 🎯 System Features

### 1. **Guest Mode (Default)**
- ✅ Users can access the entire app immediately with **zero sign-up friction**
- ✅ All prayer progress, settings, favorites, and bookmarks saved **locally on device** using `localStorage`
- ✅ Non-intrusive authentication prompt in Settings tab
- ✅ Perfect for users who want to pray first, authenticate later

### 2. **Signed-In Mode**
- ✅ Secure Firebase Authentication (Email/Password)
- ✅ Automatic cloud backup of all spiritual data to Firestore
- ✅ Real-time sync of prayer progress across devices
- ✅ Cloud-encrypted storage with role-based security
- ✅ Customized registration with **የክርስትና ስም** (Christian Name) field

### 3. **Seamless Migration**
- ✅ Guest users who create an account automatically migrate their **entire local history** to cloud
- ✅ Zero data loss - prayers, favorites, streaks, settings all preserved
- ✅ One-click account creation from Settings tab

---

## 🔧 Setup Instructions

### Step 1: Create a Firebase Project

1. Go to [Firebase Console](https://console.firebase.google.com)
2. Click **"Create a new project"** or use existing one
3. Give it a name (e.g., "Kidane App")
4. Accept defaults and create

### Step 2: Enable Authentication

1. In Firebase Console, go to **Authentication** → **Sign-in method**
2. Click **Email/Password** provider
3. Toggle "Email/Password" to **enabled**
4. Click **Save**

### Step 3: Create Firestore Database

1. Go to **Firestore Database**
2. Click **Create Database**
3. Start in **production mode**
4. Choose your region (closest to your users)
5. Click **Create**

### Step 4: Set Firestore Security Rules

1. In Firestore, go to **Rules** tab
2. Replace ALL content with the rules below:

```firestore
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Users can only read/write their own documents
    match /users/{userId} {
      allow read, write: if request.auth.uid == userId;
    }
    
    // Deny all other access
    match /{document=**} {
      allow read, write: if false;
    }
  }
}
```

3. Click **Publish**

### Step 5: Get Your Credentials

1. Go to **Project Settings** (⚙️ icon, top-left)
2. Go to **General** tab
3. Scroll to **"Your apps"** section
4. Find your web app (if not there, click **"Add app"** → **Web**)
5. Click the **config icon** to view credentials
6. Copy these values

### Step 6: Add to Your Project

Create/update `.env.local` file in your project root with:

```
GEMINI_API_KEY="YOUR_GEMINI_API_KEY_HERE"
APP_URL="http://localhost:3000"

# Firebase Configuration (from Step 5)
VITE_FIREBASE_API_KEY="paste_apiKey_here"
VITE_FIREBASE_AUTH_DOMAIN="paste_authDomain_here"
VITE_FIREBASE_PROJECT_ID="paste_projectId_here"
VITE_FIREBASE_STORAGE_BUCKET="paste_storageBucket_here"
VITE_FIREBASE_MESSAGING_SENDER_ID="paste_messagingSenderId_here"
VITE_FIREBASE_APP_ID="paste_appId_here"
```

### Step 7: Restart Development Server

```bash
npm run dev
```

The app will now have full authentication and cloud sync enabled!

---

## 📁 Architecture & Files

### New Components

- **`src/context/AuthContext.tsx`** - Firebase authentication context + cloud sync logic
- **`src/services/firebase.ts`** - Firebase initialization with graceful fallback
- **`src/components/AuthModal.tsx`** - Beautiful sign-in/sign-up modal with የክርስትና ስም field
- **`src/hooks/useSync.ts`** - Custom hooks for data sync and migration
- **`FIREBASE_SETUP.md`** - This file!

### Modified Components

- **`src/components/ProfileTab.tsx`** - Now includes Account & Cloud Sync section
- **`src/App.tsx`** - Wraps app with `AuthProvider`
- **`tsconfig.json`** - Added Vite types for environment variables

### Data Flow

```
Guest Mode: localStorage
    ↓
User clicks "Create Account"
    ↓
AuthModal opens (no Firebase blocking)
    ↓
User signs up with Christian Name
    ↓
Account created + Local data MIGRATED to cloud
    ↓
Real-time cloud sync enabled
    ↓
Signed-in Mode: Firestore (cloud)
```

---

## 🔐 Security

✅ **Firebase Security Rules** ensure users can ONLY access their own data  
✅ **HTTPS encryption** on all data in transit  
✅ **Firestore encryption** for data at rest  
✅ **No API keys** exposed (only public keys)  
✅ **Session tokens** managed by Firebase Authentication  
✅ **Christian Names** (usernames) never used - only Firebase UIDs for privacy  

---

## 📱 User Experience

### For Guest Users
- Splash screen → Dashboard (no auth interruption)
- Settings tab shows "Guest mode" with soft prompt
- All features fully functional
- Progress automatically saved locally

### For Authenticated Users
- Cloud sync status shown in Settings
- Last sync time displayed
- Sign out button to switch accounts
- All local data preserved after login

### Registration Form
- ✅ **No "Username"** field
- ✅ **"የክርስትና ስም"** (Christian Name) - Amharic label with helper text
- ✅ Clean, spiritual design matching Kidane aesthetic
- ✅ Password strength validation
- ✅ Success feedback with animations

---

## 🧪 Testing

### Test Guest Mode
1. Open app
2. Go to Settings
3. Verify "You are currently using Kidane as a Guest"
4. Add prayer, favorite, adjust settings
5. Refresh page - data persists!

### Test Account Creation
1. Click "Create Account to Sync to Cloud"
2. Switch to "Sign Up" tab
3. Fill in:
   - Christian Name: "Abeba" (or any name)
   - Email: "test@example.com"
   - Password: "TestPass123"
4. Click "Create Account"
5. In Settings, verify "Cloud Synced" status

### Test Data Migration
1. As Guest: Add prayer to favorites + update username
2. Create account with same email
3. After sync: All guest data should appear in cloud account
4. Sign out, sign in again - data persists!

---

## 🚀 Deployment Notes

- Firebase automatically scales to millions of users
- Firestore pricing: ~$0.06 per 100,000 reads (very cheap!)
- Consider setting Firestore backups (automatic in Blaze plan)
- Set up email verification in Authentication → Templates (optional)

---

## 🆘 Troubleshooting

### "Firebase Not Configured"
- Verify `.env.local` has all 6 Firebase keys
- Restart dev server (`npm run dev`)
- Check browser console for specific errors

### Auth Modal Won't Close
- Firebase might still be initializing
- Wait 3-5 seconds
- Check browser console for errors

### Data Not Syncing
- Verify Firestore Rules are published
- Check user is authenticated (Settings should show email)
- Firestore console → Database → Check collection "users"

### Lost Local Data After Sign-In
- Don't worry! Check Firestore console
- Data was migrated to `users/{uid}` document
- Sign in again with same email to recover

---

## 📚 Helpful Resources

- [Firebase Docs](https://firebase.google.com/docs)
- [Firestore Security Rules](https://firebase.google.com/docs/firestore/security/start)
- [Firebase Authentication](https://firebase.google.com/docs/auth)

---

## ✨ What's Next?

Once Firebase is set up, you can add:
- 📧 Email verification
- 🔐 Password reset emails
- 🎯 User profile customization
- 📊 Prayer analytics dashboard
- 👥 Community features

Enjoy your fully functional, secure, and beautiful Kidane app! 🙏✨
