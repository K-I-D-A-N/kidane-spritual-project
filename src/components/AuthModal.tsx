import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Mail, Lock, User, Eye, EyeOff, ArrowRight, AlertCircle, CheckCircle, ExternalLink } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { isSupabaseConfigured } from '../services/supabase';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess?: () => void;
}

type AuthMode = 'signin' | 'signup';

export const AuthModal: React.FC<AuthModalProps> = ({ isOpen, onClose, onSuccess }) => {
  const { signUp, logIn, authError, isLoading } = useAuth();
  const [mode, setMode] = useState<AuthMode>('signin');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  // Form states
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [christianName, setChristianName] = useState('');

  const resetForm = () => {
    setEmail('');
    setPassword('');
    setConfirmPassword('');
    setChristianName('');
    setError(null);
    setSuccess(false);
  };

  const handleSignIn = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!email || !password) {
      setError('Please fill in all fields');
      return;
    }

    try {
      await logIn(email, password);
      setSuccess(true);
      setTimeout(() => {
        resetForm();
        onClose();
        onSuccess?.();
      }, 1500);
    } catch (err: any) {
      setError(err.message || 'Sign in failed');
    }
  };

  const handleSignUp = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!email || !password || !confirmPassword || !christianName) {
      setError('Please fill in all fields');
      return;
    }

    if (password !== confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    if (password.length < 6) {
      setError('Password must be at least 6 characters');
      return;
    }

    if (!christianName.trim()) {
      setError('Please enter your Christian name');
      return;
    }

    try {
      await signUp(email, password, christianName);
      setSuccess(true);
      setTimeout(() => {
        resetForm();
        onClose();
        onSuccess?.();
      }, 1500);
    } catch (err: any) {
      const errorMsg = err.message || 'Sign up failed';
      
      // Detect RLS policy errors
      if (errorMsg.includes('row-level security') || errorMsg.includes('RLS') || errorMsg.includes('policy')) {
        setError(
          'Database configuration issue: The RLS policies haven\'t been set up yet. ' +
          'Please run the SUPABASE_SCHEMA.sql file in your Supabase Console. ' +
          'See RLS_POLICY_FIX.md for detailed instructions.'
        );
      } else {
        setError(errorMsg);
      }
    }
  };

  const handleModeChange = (newMode: AuthMode) => {
    resetForm();
    setMode(newMode);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <motion.div
            initial={{ scale: 0.95, opacity: 0, y: 10 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.95, opacity: 0, y: 10 }}
            transition={{ duration: 0.3 }}
            onClick={(e) => e.stopPropagation()}
            className="bg-soft-cream rounded-2xl shadow-2xl w-full max-w-md overflow-hidden"
          >
            {/* Header */}
            <div className="bg-gradient-to-r from-burgundy-700 to-burgundy-900 px-6 py-4">
              <h2 className="text-xl font-bold text-soft-cream flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-gold-500 flex items-center justify-center text-burgundy-900 font-bold">
                  ኪ
                </div>
                Kidane Spiritual Companion
              </h2>
            </div>

            {/* Content */}
            <div className="p-6">
              {/* Mode Toggle */}
              <div className="flex gap-2 mb-6 bg-warm-ivory p-1 rounded-lg">
                <button
                  onClick={() => handleModeChange('signin')}
                  className={`flex-1 py-2 rounded-md font-semibold text-sm transition-all ${
                    mode === 'signin'
                      ? 'bg-burgundy-700 text-soft-cream shadow'
                      : 'text-dark-brown/70 hover:text-dark-brown'
                  }`}
                >
                  Sign In
                </button>
                <button
                  onClick={() => handleModeChange('signup')}
                  className={`flex-1 py-2 rounded-md font-semibold text-sm transition-all ${
                    mode === 'signup'
                      ? 'bg-burgundy-700 text-soft-cream shadow'
                      : 'text-dark-brown/70 hover:text-dark-brown'
                  }`}
                >
                  Sign Up
                </button>
              </div>

              {/* Success Message */}
              {success && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mb-4 p-3 bg-emerald-50 border border-emerald-200 rounded-lg flex items-start gap-2"
                >
                  <CheckCircle className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5" />
                  <div className="text-sm text-emerald-700">
                    {mode === 'signin'
                      ? 'Sign in successful! Redirecting...'
                      : 'Account created! Your data will now be synced to the cloud.'}
                  </div>
                </motion.div>
              )}

              {/* Error Message */}
              {(error || authError) && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg flex items-start gap-2"
                >
                  <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                  <div className="text-sm text-red-700">{error || authError}</div>
                </motion.div>
              )}

              {/* Supabase Not Configured Message */}
              {!isSupabaseConfigured && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mb-4 p-4 bg-amber-50 border border-amber-200 rounded-lg"
                >
                  <div className="flex gap-2 mb-2">
                    <AlertCircle className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="text-sm font-semibold text-amber-900">Supabase Not Configured</p>
                      <p className="text-xs text-amber-800 mt-1">
                        To enable cloud sync and account creation, you need to set up Supabase.
                      </p>
                      <ol className="text-xs text-amber-800 mt-2 space-y-1 list-decimal list-inside">
                        <li>Create a project at
                          <a
                            href="https://supabase.com"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-amber-700 hover:text-amber-900 font-semibold inline-flex items-center gap-1 ml-1"
                          >
                            Supabase Console
                            <ExternalLink className="w-3 h-3" />
                          </a>
                        </li>
                        <li>Copy your credentials to <code className="bg-amber-100 px-1 rounded">.env.local</code></li>
                        <li>Restart the development server</li>
                      </ol>
                    </div>
                  </div>
                </motion.div>
              )}

              {!isSupabaseConfigured ? (
                <div className="text-center p-4 space-y-4">
                  <AlertCircle className="w-12 h-12 text-amber-500 mx-auto" />
                  <p className="text-sm text-dark-brown">
                    Supabase authentication is not configured. You can still use Kidane as a Guest with local storage, or follow the setup instructions to enable cloud sync.
                  </p>
                  <div className="space-y-2">
                    <button
                      onClick={onClose}
                      className="w-full py-2.5 bg-burgundy-700 text-soft-cream font-semibold rounded-lg hover:bg-burgundy-800 transition-all"
                    >
                      Continue as Guest
                    </button>
                    <a
                      href="./SUPABASE_SETUP_GUIDE.md"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full block py-2.5 bg-amber-100 text-amber-900 font-semibold rounded-lg hover:bg-amber-200 transition-all text-center text-sm"
                    >
                      View Setup Instructions
                    </a>
                  </div>
                </div>
              ) : (
                <AnimatePresence mode="wait">
                  {mode === 'signin' ? (
                  <motion.form
                    key="signin"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.3 }}
                    onSubmit={handleSignIn}
                    className="space-y-4"
                  >
                    {/* Email */}
                    <div>
                      <label className="block text-sm font-semibold text-dark-brown mb-2">
                        Email Address
                      </label>
                      <div className="relative">
                        <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gold-500" />
                        <input
                          type="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="you@example.com"
                          className="w-full pl-10 pr-4 py-2.5 border border-dark-brown/10 rounded-lg bg-warm-ivory focus:outline-none focus:border-gold-500 focus:ring-2 focus:ring-gold-500/20 transition-all"
                        />
                      </div>
                    </div>

                    {/* Password */}
                    <div>
                      <label className="block text-sm font-semibold text-dark-brown mb-2">
                        Password
                      </label>
                      <div className="relative">
                        <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gold-500" />
                        <input
                          type={showPassword ? 'text' : 'password'}
                          value={password}
                          onChange={(e) => setPassword(e.target.value)}
                          placeholder="••••••••"
                          className="w-full pl-10 pr-10 py-2.5 border border-dark-brown/10 rounded-lg bg-warm-ivory focus:outline-none focus:border-gold-500 focus:ring-2 focus:ring-gold-500/20 transition-all"
                        />
                        <button
                          type="button"
                          onClick={() => setShowPassword(!showPassword)}
                          className="absolute right-3 top-1/2 transform -translate-y-1/2 text-dark-brown/60 hover:text-dark-brown"
                        >
                          {showPassword ? (
                            <EyeOff className="w-5 h-5" />
                          ) : (
                            <Eye className="w-5 h-5" />
                          )}
                        </button>
                      </div>
                    </div>

                    {/* Sign In Button */}
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      disabled={isLoading || success}
                      type="submit"
                      className="w-full mt-6 py-3 bg-gradient-to-r from-burgundy-700 to-burgundy-900 text-soft-cream font-bold rounded-lg hover:shadow-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                    >
                      {isLoading ? (
                        <>
                          <div className="w-4 h-4 border-2 border-soft-cream/30 border-t-soft-cream rounded-full animate-spin"></div>
                          Signing in...
                        </>
                      ) : (
                        <>
                          Sign In <ArrowRight className="w-4 h-4" />
                        </>
                      )}
                    </motion.button>
                  </motion.form>
                ) : (
                  <motion.form
                    key="signup"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.3 }}
                    onSubmit={handleSignUp}
                    className="space-y-4"
                  >
                    {/* Christian Name */}
                    <div>
                      <label className="block text-sm font-semibold text-dark-brown mb-1">
                        የክርስትና ስም
                      </label>
                      <p className="text-xs text-dark-brown/60 mb-2">
                        Your spiritual/baptismal name
                      </p>
                      <div className="relative">
                        <User className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gold-500" />
                        <input
                          type="text"
                          value={christianName}
                          onChange={(e) => setChristianName(e.target.value)}
                          placeholder="e.g., Abeba, Tekle, Marta"
                          className="w-full pl-10 pr-4 py-2.5 border border-dark-brown/10 rounded-lg bg-warm-ivory focus:outline-none focus:border-gold-500 focus:ring-2 focus:ring-gold-500/20 transition-all"
                        />
                      </div>
                    </div>

                    {/* Email */}
                    <div>
                      <label className="block text-sm font-semibold text-dark-brown mb-2">
                        Email Address
                      </label>
                      <div className="relative">
                        <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gold-500" />
                        <input
                          type="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="you@example.com"
                          className="w-full pl-10 pr-4 py-2.5 border border-dark-brown/10 rounded-lg bg-warm-ivory focus:outline-none focus:border-gold-500 focus:ring-2 focus:ring-gold-500/20 transition-all"
                        />
                      </div>
                    </div>

                    {/* Password */}
                    <div>
                      <label className="block text-sm font-semibold text-dark-brown mb-2">
                        Password
                      </label>
                      <div className="relative">
                        <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gold-500" />
                        <input
                          type={showPassword ? 'text' : 'password'}
                          value={password}
                          onChange={(e) => setPassword(e.target.value)}
                          placeholder="••••••••"
                          className="w-full pl-10 pr-10 py-2.5 border border-dark-brown/10 rounded-lg bg-warm-ivory focus:outline-none focus:border-gold-500 focus:ring-2 focus:ring-gold-500/20 transition-all"
                        />
                        <button
                          type="button"
                          onClick={() => setShowPassword(!showPassword)}
                          className="absolute right-3 top-1/2 transform -translate-y-1/2 text-dark-brown/60 hover:text-dark-brown"
                        >
                          {showPassword ? (
                            <EyeOff className="w-5 h-5" />
                          ) : (
                            <Eye className="w-5 h-5" />
                          )}
                        </button>
                      </div>
                    </div>

                    {/* Confirm Password */}
                    <div>
                      <label className="block text-sm font-semibold text-dark-brown mb-2">
                        Confirm Password
                      </label>
                      <div className="relative">
                        <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gold-500" />
                        <input
                          type={showPassword ? 'text' : 'password'}
                          value={confirmPassword}
                          onChange={(e) => setConfirmPassword(e.target.value)}
                          placeholder="••••••••"
                          className="w-full pl-10 pr-10 py-2.5 border border-dark-brown/10 rounded-lg bg-warm-ivory focus:outline-none focus:border-gold-500 focus:ring-2 focus:ring-gold-500/20 transition-all"
                        />
                      </div>
                    </div>

                    {/* Sign Up Button */}
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      disabled={isLoading || success}
                      type="submit"
                      className="w-full mt-6 py-3 bg-gradient-to-r from-burgundy-700 to-burgundy-900 text-soft-cream font-bold rounded-lg hover:shadow-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                    >
                      {isLoading ? (
                        <>
                          <div className="w-4 h-4 border-2 border-soft-cream/30 border-t-soft-cream rounded-full animate-spin"></div>
                          Creating account...
                        </>
                      ) : (
                        <>
                          Create Account <ArrowRight className="w-4 h-4" />
                        </>
                      )}
                    </motion.button>
                  </motion.form>
                )}
                </AnimatePresence>
              )}

              {/* Privacy Note */}
              <p className="text-xs text-dark-brown/50 text-center mt-4">
                Your data is encrypted and securely stored. We never share your information.
              </p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
