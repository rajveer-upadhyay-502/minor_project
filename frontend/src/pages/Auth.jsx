import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Lock, User, Mail, Eye, EyeOff, AlertCircle, ArrowRight, Database } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

function GoogleMark() {
  return (
    <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="currentColor"
        d="M21.35 11.1h-9.17v2.73h6.51c-.33 3.81-3.5 5.44-6.5 5.44C8.36 19.27 5 16.25 5 12c0-4.1 3.2-7.27 7.2-7.27c3.09 0 4.9 1.97 4.9 1.97L19 4.72S16.56 2 12.1 2C6.42 2 2.03 6.8 2.03 12c0 5.05 4.13 10 10.22 10c5.35 0 9.25-3.67 9.25-9.09c0-1.15-.15-1.81-.15-1.81Z"
      />
    </svg>
  );
}

export default function Auth() {
  const navigate = useNavigate();
  const location = useLocation();
  const {
    user,
    isFirebaseConfigured,
    signInWithGoogle,
    signUpWithUsername,
    signInWithUsernameOrEmail,
  } = useAuth();

  const [mode, setMode] = useState('login'); // 'login' | 'signup'
  const [identifier, setIdentifier] = useState('');
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState(null);

  const redirectTo = location.state?.from || '/dataset';

  useEffect(() => {
    if (user) {
      navigate(redirectTo, { replace: true });
    }
  }, [user, navigate, redirectTo]);

  const handleGoogle = async () => {
    setError(null);
    setSubmitting(true);
    try {
      await signInWithGoogle();
      navigate(redirectTo, { replace: true });
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setSubmitting(true);
    try {
      if (mode === 'login') {
        await signInWithUsernameOrEmail({ identifier, password });
      } else {
        await signUpWithUsername({ username, password, email });
      }
      navigate(redirectTo, { replace: true });
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  if (!isFirebaseConfigured) {
    return (
      <div className="max-w-2xl mx-auto space-y-6">
        <div className="rounded-2xl border border-white bg-neutral-950 p-6 md:p-8 space-y-4">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-white text-black text-xs font-bold">
            <Database className="w-3.5 h-3.5" />
            <span>Firebase Configuration Needed</span>
          </div>
          <h2 className="text-2xl font-bold text-white">Connect Your Firebase Project</h2>
          <p className="text-xs sm:text-sm text-neutral-300 leading-relaxed">
            Firebase Auth &amp; Firestore are integrated and ready, but your Firebase Web App keys are not added to <code className="text-white font-mono">frontend/.env</code> yet.
          </p>

          <ol className="text-xs text-neutral-300 space-y-2 list-decimal list-inside leading-relaxed">
            <li>Open the <strong>Firebase Console</strong>, create or select your project, and enable <strong>Authentication</strong> (<strong>Google</strong> + <strong>Email/Password</strong>) and <strong>Cloud Firestore</strong>.</li>
            <li>Register a Web App in Firebase Project Settings and copy your config values into <code className="text-white font-mono">frontend/.env</code> (see <code className="text-white font-mono">frontend/.env.example</code>).</li>
            <li>Apply the security rules from <code className="text-white font-mono">firestore.rules</code> in the repo root so every user only accesses their own database records.</li>
          </ol>

          <pre className="p-4 rounded-xl bg-black border border-neutral-800 text-[11px] font-mono text-neutral-200 overflow-x-auto">
{`VITE_FIREBASE_API_KEY=...
VITE_FIREBASE_AUTH_DOMAIN=...
VITE_FIREBASE_PROJECT_ID=...
VITE_FIREBASE_STORAGE_BUCKET=...
VITE_FIREBASE_MESSAGING_SENDER_ID=...
VITE_FIREBASE_APP_ID=...`}
          </pre>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-md mx-auto py-4 space-y-6">
      <div className="rounded-3xl border border-neutral-800 bg-neutral-950 p-6 md:p-8 space-y-6">
        <div className="space-y-1.5 text-center">
          <div className="w-11 h-11 rounded-xl bg-white text-black flex items-center justify-center mx-auto mb-3">
            <Lock className="w-5 h-5" />
          </div>
          <h1 className="text-2xl font-extrabold text-white">
            {mode === 'login' ? 'Sign In to ModelForge' : 'Create Your Account'}
          </h1>
          <p className="text-xs text-neutral-400">
            {mode === 'login'
              ? 'Access your personal dataset history and trained AI models.'
              : 'Get your own private workspace and dataset history.'}
          </p>
        </div>

        {/* Mode Switch Tabs */}
        <div className="grid grid-cols-2 gap-1.5 p-1 rounded-xl bg-black border border-neutral-800">
          <button
            type="button"
            onClick={() => {
              setMode('login');
              setError(null);
            }}
            className={`py-2 rounded-lg text-xs font-bold transition ${
              mode === 'login'
                ? 'bg-white text-black'
                : 'text-neutral-400 hover:text-white'
            }`}
          >
            Login
          </button>
          <button
            type="button"
            onClick={() => {
              setMode('signup');
              setError(null);
            }}
            className={`py-2 rounded-lg text-xs font-bold transition ${
              mode === 'signup'
                ? 'bg-white text-black'
                : 'text-neutral-400 hover:text-white'
            }`}
          >
            Sign Up
          </button>
        </div>

        {/* Google Sign-In */}
        <button
          type="button"
          onClick={handleGoogle}
          disabled={submitting}
          className="w-full flex items-center justify-center space-x-2.5 py-2.5 px-4 rounded-xl border border-neutral-700 bg-black hover:border-white text-white text-xs font-bold transition disabled:opacity-50"
        >
          <GoogleMark />
          <span>Continue with Google</span>
        </button>

        <div className="relative flex items-center">
          <div className="flex-grow border-t border-neutral-800" />
          <span className="shrink mx-3 text-[10px] uppercase tracking-widest text-neutral-500 font-semibold">
            Or with Username &amp; Password
          </span>
          <div className="flex-grow border-t border-neutral-800" />
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {mode === 'login' ? (
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-neutral-200 block">
                Username or Email
              </label>
              <div className="relative">
                <User className="w-4 h-4 text-neutral-500 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  required
                  value={identifier}
                  onChange={(e) => setIdentifier(e.target.value)}
                  placeholder="Enter your username or email"
                  className="w-full bg-black border border-neutral-800 rounded-xl pl-10 pr-3 py-2.5 text-xs text-white placeholder-neutral-600 focus:outline-none focus:border-white"
                />
              </div>
            </div>
          ) : (
            <>
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-neutral-200 block">
                  Username
                </label>
                <div className="relative">
                  <User className="w-4 h-4 text-neutral-500 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    required
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    placeholder="e.g. alex_ml (3–30 chars)"
                    className="w-full bg-black border border-neutral-800 rounded-xl pl-10 pr-3 py-2.5 text-xs text-white placeholder-neutral-600 focus:outline-none focus:border-white"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-neutral-200 block">
                  Email <span className="text-neutral-500 font-normal">(Optional)</span>
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-neutral-500 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com (optional)"
                    className="w-full bg-black border border-neutral-800 rounded-xl pl-10 pr-3 py-2.5 text-xs text-white placeholder-neutral-600 focus:outline-none focus:border-white"
                  />
                </div>
              </div>
            </>
          )}

          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-neutral-200 block">
              Password
            </label>
            <div className="relative">
              <Lock className="w-4 h-4 text-neutral-500 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type={showPassword ? 'text' : 'password'}
                required
                minLength={6}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="At least 6 characters"
                className="w-full bg-black border border-neutral-800 rounded-xl pl-10 pr-10 py-2.5 text-xs text-white placeholder-neutral-600 focus:outline-none focus:border-white"
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-neutral-500 hover:text-white"
                aria-label={showPassword ? 'Hide password' : 'Show password'}
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          {error && (
            <div className="p-3 rounded-xl bg-black border border-white text-white text-xs flex items-start space-x-2">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{error}</span>
            </div>
          )}

          <button
            type="submit"
            disabled={submitting}
            className="w-full flex items-center justify-center space-x-2 py-2.5 px-4 rounded-xl bg-white hover:bg-neutral-200 text-black text-xs font-bold transition disabled:opacity-50"
          >
            <span>
              {submitting
                ? 'Please wait...'
                : mode === 'login'
                ? 'Sign In'
                : 'Create Account'}
            </span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>
      </div>
    </div>
  );
}
