import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { supabase, isSupabaseConfigured, UserData } from '../services/supabase';

interface AuthContextType {
  // Auth state
  user: any | null;
  userData: UserData | null;
  isGuest: boolean;
  isLoading: boolean;
  authError: string | null;

  // Auth methods
  signUp: (
    email: string,
    password: string,
    christianName: string
  ) => Promise<void>;
  logIn: (email: string, password: string) => Promise<void>;
  logOut: () => Promise<void>;

  // Sync methods
  syncToCloud: (localData: Partial<UserData>) => Promise<void>;
  migrateLocalDataToCloud: (localData: Partial<UserData>) => Promise<void>;

  // Data sync status
  isSyncing: boolean;
  lastSyncTime: Date | null;
  syncError: string | null;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<any | null>(null);
  const [userData, setUserData] = useState<UserData | null>(null);
  const [isGuest, setIsGuest] = useState(true);
  const [isLoading, setIsLoading] = useState(true);
  const [authError, setAuthError] = useState<string | null>(null);
  const [isSyncing, setIsSyncing] = useState(false);
  const [lastSyncTime, setLastSyncTime] = useState<Date | null>(null);
  const [syncError, setSyncError] = useState<string | null>(null);

  // Listen for authentication state changes
  useEffect(() => {
    // If Supabase is not configured, stay in guest mode
    if (!isSupabaseConfigured || !supabase) {
      setIsLoading(false);
      return;
    }

    // Check current session and listen for auth changes
    const checkSession = async () => {
      try {
        const { data: { session } } = await supabase!.auth.getSession();
        
        if (session?.user) {
          setUser(session.user);
          setIsGuest(false);

          // Fetch user profile from PostgreSQL
          const { data: profile, error } = await supabase!
            .from('user_profiles')
            .select('*')
            .eq('id', session.user.id)
            .single();

          if (error && error.code !== 'PGRST116') {
            console.error('Error fetching user profile:', error);
          }

          if (profile) {
            setUserData({
              uid: profile.id,
              id: profile.id,
              email: session.user.email || '',
              christianName: profile.christian_name || 'Believer',
              christian_name: profile.christian_name,
              language: profile.language || 'en',
              theme: profile.theme || 'system',
              fontSize: profile.font_size || 16,
              font_size: profile.font_size || 16,
            });
            setLastSyncTime(new Date(profile.updated_at));
          }
        } else {
          setUser(null);
          setUserData(null);
          setIsGuest(true);
        }
        setAuthError(null);
      } catch (error) {
        console.error('Error checking session:', error);
        setAuthError('Failed to load user data');
      } finally {
        setIsLoading(false);
      }
    };

    checkSession();

    // Subscribe to auth state changes
    const { data: { subscription } } = supabase!.auth.onAuthStateChange(
      async (event, session) => {
        if (event === 'SIGNED_IN' && session?.user) {
          setUser(session.user);
          setIsGuest(false);
        } else if (event === 'SIGNED_OUT') {
          setUser(null);
          setUserData(null);
          setIsGuest(true);
          setLastSyncTime(null);
        }
      }
    );

    return () => {
      subscription?.unsubscribe();
    };
  }, []);

  /**
   * Sign up with email, password, and Christian Name
   */
  const signUp = async (
    email: string,
    password: string,
    christianName: string
  ): Promise<void> => {
    if (!isSupabaseConfigured) {
      throw new Error(
        'Supabase is not configured. Please add your Supabase credentials to .env.local (see SUPABASE_SETUP_GUIDE.md for details).'
      );
    }

    try {
      setAuthError(null);

      // Create user with Supabase Auth
      const { data: authData, error: authError } = await supabase.auth.signUp({
        email,
        password,
      });

      if (authError) throw authError;
      if (!authData.user) throw new Error('Failed to create user');

      // Create user profile in PostgreSQL
      const now = new Date().toISOString();
      const { error: profileError } = await supabase
        .from('user_profiles')
        .insert([
          {
            id: authData.user.id,
            email,
            christian_name: christianName,
            language: 'en',
            theme: 'system',
            font_size: 16,
            created_at: now,
            updated_at: now,
          },
        ]);

      if (profileError) throw profileError;

      const newUserData: UserData = {
        uid: authData.user.id,
        id: authData.user.id,
        email,
        christianName,
        christian_name: christianName,
        language: 'en',
        theme: 'system',
        fontSize: 16,
        font_size: 16,
      };

      setUser(authData.user);
      setUserData(newUserData);
      setIsGuest(false);
    } catch (error: any) {
      const errorMessage = error.message || 'Sign up failed';
      setAuthError(errorMessage);
      throw new Error(errorMessage);
    }
  };

  /**
   * Log in with email and password
   */
  const logIn = async (email: string, password: string): Promise<void> => {
    if (!isSupabaseConfigured) {
      throw new Error(
        'Supabase is not configured. Please add your Supabase credentials to .env.local (see SUPABASE_SETUP_GUIDE.md for details).'
      );
    }

    try {
      setAuthError(null);

      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (error) throw error;
      if (!data.user) throw new Error('Failed to log in');

      setUser(data.user);
      setIsGuest(false);

      // Fetch user profile
      const { data: profile } = await supabase
        .from('user_profiles')
        .select('*')
        .eq('id', data.user.id)
        .single();

      if (profile) {
        setUserData({
          uid: profile.id,
          id: profile.id,
          email: data.user.email || '',
          christianName: profile.christian_name || 'Believer',
          christian_name: profile.christian_name,
          language: profile.language || 'en',
          theme: profile.theme || 'system',
          fontSize: profile.font_size || 16,
          font_size: profile.font_size || 16,
        });
        setLastSyncTime(new Date(profile.updated_at));
      }
    } catch (error: any) {
      const errorMessage = error.message || 'Log in failed';
      setAuthError(errorMessage);
      throw new Error(errorMessage);
    }
  };

  /**
   * Log out the current user
   */
  const logOut = async (): Promise<void> => {
    try {
      setAuthError(null);
      const { error } = await supabase.auth.signOut();
      if (error) throw error;
      
      setUser(null);
      setUserData(null);
      setIsGuest(true);
      setLastSyncTime(null);
    } catch (error: any) {
      const errorMessage = error.message || 'Log out failed';
      setAuthError(errorMessage);
      throw new Error(errorMessage);
    }
  };

  /**
   * Sync local data to cloud
   */
  const syncToCloud = async (localData: Partial<UserData>): Promise<void> => {
    if (!user) {
      setSyncError('User not authenticated');
      return;
    }

    try {
      setIsSyncing(true);
      setSyncError(null);
      const now = new Date().toISOString();

      // Update user profile
      const { error } = await supabase
        .from('user_profiles')
        .update({
          language: localData.language || localData.language,
          theme: localData.theme || localData.theme,
          font_size: localData.fontSize || localData.font_size,
          updated_at: now,
        })
        .eq('id', user.id);

      if (error) throw error;

      // Handle prayer progress
      if (localData.completedPrayers) {
        for (const [prayerId, date] of Object.entries(localData.completedPrayers || {})) {
          await supabase
            .from('prayer_progress')
            .upsert(
              {
                user_id: user.id,
                prayer_id: prayerId,
                completed_at: date as string,
                updated_at: now,
              },
              { onConflict: 'user_id,prayer_id' }
            );
        }
      }

      // Handle favorites
      if (localData.favoritePrayers) {
        for (const prayerId of localData.favoritePrayers) {
          await supabase
            .from('favorites')
            .upsert(
              {
                user_id: user.id,
                item_id: prayerId,
                item_type: 'prayer',
              },
              { onConflict: 'user_id,item_id,item_type' }
            );
        }
      }

      if (localData.favoriteSaints) {
        for (const saintId of localData.favoriteSaints) {
          await supabase
            .from('favorites')
            .upsert(
              {
                user_id: user.id,
                item_id: saintId,
                item_type: 'saint',
              },
              { onConflict: 'user_id,item_id,item_type' }
            );
        }
      }

      if (localData.favoriteMezmurs) {
        for (const mezmurId of localData.favoriteMezmurs) {
          await supabase
            .from('favorites')
            .upsert(
              {
                user_id: user.id,
                item_id: mezmurId,
                item_type: 'mezmur',
              },
              { onConflict: 'user_id,item_id,item_type' }
            );
        }
      }

      setLastSyncTime(new Date());
      setIsSyncing(false);
    } catch (error: any) {
      const errorMessage = error.message || 'Sync failed';
      setSyncError(errorMessage);
      setIsSyncing(false);
      throw new Error(errorMessage);
    }
  };

  /**
   * Migrate local (guest) data to cloud during account creation
   */
  const migrateLocalDataToCloud = async (
    localData: Partial<UserData>
  ): Promise<void> => {
    if (!user) {
      setSyncError('User not authenticated');
      return;
    }

    try {
      setIsSyncing(true);
      setSyncError(null);

      // Perform full sync to migrate all data
      await syncToCloud(localData);

      setLastSyncTime(new Date());
      setIsSyncing(false);
    } catch (error: any) {
      const errorMessage = error.message || 'Migration failed';
      setSyncError(errorMessage);
      setIsSyncing(false);
      throw new Error(errorMessage);
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        userData,
        isGuest,
        isLoading,
        authError,
        signUp,
        logIn,
        logOut,
        syncToCloud,
        migrateLocalDataToCloud,
        isSyncing,
        lastSyncTime,
        syncError,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

/**
 * Hook to use AuthContext
 */
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
