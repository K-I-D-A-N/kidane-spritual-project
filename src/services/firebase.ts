import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

// Firebase Configuration
// NOTE: These are public keys intended for client-side use
// Sensitive credentials are managed by Firebase security rules
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY || '',
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN || '',
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID || '',
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET || '',
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID || '',
  appId: import.meta.env.VITE_FIREBASE_APP_ID || '',
};

// Check if Firebase is properly configured
const isFirebaseConfigured = !!(
  firebaseConfig.apiKey &&
  firebaseConfig.authDomain &&
  firebaseConfig.projectId
);

let app: any = null;
let auth: any = null;
let db: any = null;

if (isFirebaseConfigured) {
  try {
    // Initialize Firebase only if configured
    app = initializeApp(firebaseConfig);

    // Get Auth instance
    auth = getAuth(app);

    // Get Firestore instance
    db = getFirestore(app);

    console.log('✅ Firebase initialized successfully');
  } catch (error) {
    console.warn('⚠️ Firebase initialization failed:', error);
    console.log('📱 App will work in Guest mode only. To enable cloud sync, configure Firebase in .env.local');
  }
} else {
  console.warn(
    '⚠️ Firebase is not configured. App will work in Guest mode only.\n' +
    'To enable cloud sync and account creation:\n' +
    '1. Create a Firebase project at https://console.firebase.google.com\n' +
    '2. Copy your credentials to .env.local (see FIREBASE_SETUP.md)'
  );
}

export { auth, db, isFirebaseConfigured };
export default app;

