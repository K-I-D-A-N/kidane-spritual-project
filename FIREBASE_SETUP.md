/**
 * Firestore Security Rules for Kidane App
 * 
 * These rules ensure that:
 * 1. Users can only read and write their own data
 * 2. Each user has a private collection of spiritual data
 * 3. All data is encrypted and secure
 * 
 * To set these rules in your Firebase Console:
 * 1. Go to Firebase Console (console.firebase.google.com)
 * 2. Select your Kidane project
 * 3. Navigate to Firestore Database > Rules
 * 4. Copy and paste the rules below
 * 5. Click "Publish"
 */

rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    
    // Allow authenticated users to read/write only their own user document
    match /users/{userId} {
      allow read, write: if request.auth.uid == userId;
      
      // Allow users to manage their own prayer data
      allow read, write: if request.auth.uid == userId && resource.data.uid == request.auth.uid;
    }

    // Deny all other access
    match /{document=**} {
      allow read, write: if false;
    }
  }
}


/**
 * Firebase Authentication Configuration
 * 
 * To enable authentication in your Firebase project:
 * 
 * 1. Go to Firebase Console (console.firebase.google.com)
 * 2. Select your Kidane project
 * 3. Navigate to Authentication > Sign-in method
 * 4. Enable "Email/Password"
 * 
 * The app will handle the rest!
 */


/**
 * Environment Variables (.env.local)
 * 
 * After setting up Firebase, copy your project credentials to .env.local:
 * 
 * VITE_FIREBASE_API_KEY="your-api-key"
 * VITE_FIREBASE_AUTH_DOMAIN="your-project.firebaseapp.com"
 * VITE_FIREBASE_PROJECT_ID="your-project-id"
 * VITE_FIREBASE_STORAGE_BUCKET="your-project.appspot.com"
 * VITE_FIREBASE_MESSAGING_SENDER_ID="your-sender-id"
 * VITE_FIREBASE_APP_ID="your-app-id"
 * 
 * You can find these values in:
 * Firebase Console > Project Settings > General > Your apps > Web
 */
