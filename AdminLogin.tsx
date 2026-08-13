import React, { useState } from 'react';
import {
  auth,
  isFirebaseConfigured
} from '../../services/firebase';
import {
  GoogleAuthProvider,
  signInWithPopup,
  signInWithEmailAndPassword,
  signOut
} from 'firebase/auth';
import { ShieldCheck, Lock, AlertTriangle, ArrowLeft, Mail, Key, ShieldAlert, Loader2 } from 'lucide-react';
import { normalizeEmail } from '../../config/authConfig';
import { verifyAdminAuthorization } from '../../services/authService';

interface AdminLoginProps {
  onSuccessLogin: (email: string) => void;
  onBackToPortfolio: () => void;
}

type LoginState = 'idle' | 'authenticating' | 'verifying' | 'unauthorized' | 'auth_error';

export const AdminLogin: React.FC<AdminLoginProps> = ({ onSuccessLogin, onBackToPortfolio }) => {
  const [loginState, setLoginState] = useState<LoginState>('idle');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [deniedEmail, setDeniedEmail] = useState<string | null>(null);

  // Clear session and return to idle state
  const handleResetToIdle = async () => {
    if (isFirebaseConfigured() && auth) {
      try {
        await signOut(auth);
      } catch (err) {
        console.error('Sign out error:', err);
      }
    }
    setErrorMsg(null);
    setDeniedEmail(null);
    setLoginState('idle');
  };

  // Google Login Handler
  const handleGoogleSignIn = async () => {
    setErrorMsg(null);
    setDeniedEmail(null);
    setLoginState('authenticating');

    try {
      if (!isFirebaseConfigured() || !auth) {
        throw new Error('Firebase Authentication is not configured or unavailable.');
      }

      // Clear any prior local session to ensure Google Account selector is shown
      if (auth.currentUser) {
        await signOut(auth);
      }

      const provider = new GoogleAuthProvider();
      provider.setCustomParameters({ prompt: 'select_account' });

      const res = await signInWithPopup(auth, provider);
      const user = res.user;

      // Transition to Verification State
      setLoginState('verifying');

      // Execute Multi-stage Authorization Check
      const authResult = await verifyAdminAuthorization(user);

      if (authResult.authorized && authResult.userEmail) {
        onSuccessLogin(authResult.userEmail);
      } else {
        // Authorization Failed: Immediately sign out user & show Access Denied
        await signOut(auth);
        setDeniedEmail(authResult.userEmail || user.email || 'Authenticated Account');
        setLoginState('unauthorized');
      }
    } catch (err: any) {
      console.error('Google Sign In error:', err);
      if (err.code === 'auth/popup-closed-by-user') {
        setErrorMsg('Sign-in cancelled. Please select your authorized Google account.');
        setLoginState('auth_error');
      } else {
        setErrorMsg(err.message || 'Authentication failed. Please try again.');
        setLoginState('auth_error');
      }
    }
  };

  // Email & Password Login Handler
  const handleEmailPasswordSignIn = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setDeniedEmail(null);
    setLoginState('authenticating');

    const enteredNormalized = normalizeEmail(email);

    try {
      if (!isFirebaseConfigured() || !auth) {
        throw new Error('Firebase Authentication is not configured or unavailable.');
      }

      if (auth.currentUser) {
        await signOut(auth);
      }

      const res = await signInWithEmailAndPassword(auth, enteredNormalized, password);
      const user = res.user;

      // Transition to Verification State
      setLoginState('verifying');

      // Execute Multi-stage Authorization Check
      const authResult = await verifyAdminAuthorization(user);

      if (authResult.authorized && authResult.userEmail) {
        onSuccessLogin(authResult.userEmail);
      } else {
        await signOut(auth);
        setDeniedEmail(authResult.userEmail || user.email || enteredNormalized);
        setLoginState('unauthorized');
      }
    } catch (err: any) {
      console.error('Email password sign in error:', err);
      if (
        err.code === 'auth/invalid-credential' ||
        err.code === 'auth/wrong-password' ||
        err.code === 'auth/user-not-found'
      ) {
        setErrorMsg('Invalid email or password credentials. Please verify and try again.');
        setLoginState('auth_error');
      } else {
        setErrorMsg(err.message || 'Failed to sign in. Please check your credentials.');
        setLoginState('auth_error');
      }
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center p-4 relative overflow-hidden">
      {/* Radial background ambient glow */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 w-full max-w-md bg-slate-900 border border-slate-800 rounded-3xl p-8 shadow-2xl space-y-6">
        
        {/* Header navigation bar */}
        <div className="flex items-center justify-between border-b border-slate-800 pb-4">
          <button
            onClick={onBackToPortfolio}
            className="flex items-center gap-1.5 text-xs text-slate-400 hover:text-white transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Portfolio</span>
          </button>

          <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-semibold">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>Private Area</span>
          </div>
        </div>

        {/* STATE: UNAUTHORIZED (ACCESS DENIED) */}
        {loginState === 'unauthorized' && (
          <div className="space-y-6 text-center py-2">
            <div className="w-16 h-16 mx-auto rounded-2xl bg-red-500/10 border border-red-500/30 flex items-center justify-center text-red-400 shadow-xl">
              <ShieldAlert className="w-8 h-8" />
            </div>

            <div className="space-y-2">
              <h2 className="text-2xl font-extrabold text-white">Access Denied</h2>
              <p className="text-slate-300 text-xs leading-relaxed max-w-sm mx-auto">
                Your account (<span className="text-red-400 font-semibold">{deniedEmail}</span>) is authenticated, but you are not authorized to access the Admin Workspace.
              </p>
              <div className="p-3 rounded-xl bg-slate-950/80 border border-slate-800 text-[11px] text-slate-400 font-mono mt-3">
                Authorized Owner: <span className="text-emerald-400 font-semibold">pallavirpallavir154@gmail.com</span>
              </div>
            </div>

            <div className="pt-2">
              <button
                onClick={handleResetToIdle}
                className="w-full py-3 rounded-2xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-white font-semibold text-xs transition-all shadow-lg flex items-center justify-center gap-2"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Back to Login</span>
              </button>
            </div>
          </div>
        )}

        {/* STATE: AUTHENTICATING */}
        {loginState === 'authenticating' && (
          <div className="space-y-6 text-center py-8">
            <div className="w-16 h-16 mx-auto rounded-2xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400 shadow-xl">
              <Loader2 className="w-8 h-8 animate-spin" />
            </div>
            <div className="space-y-1">
              <h3 className="text-lg font-bold text-white">Signing you in...</h3>
              <p className="text-slate-400 text-xs">Communicating with Firebase Authentication</p>
            </div>
          </div>
        )}

        {/* STATE: VERIFYING AUTHORIZATION */}
        {loginState === 'verifying' && (
          <div className="space-y-6 text-center py-8">
            <div className="w-16 h-16 mx-auto rounded-2xl bg-teal-500/10 border border-teal-500/30 flex items-center justify-center text-teal-400 shadow-xl">
              <ShieldCheck className="w-8 h-8 animate-pulse" />
            </div>
            <div className="space-y-1">
              <h3 className="text-lg font-bold text-white">Verifying administrator access...</h3>
              <p className="text-slate-400 text-xs">Enforcing Firebase UID & Firestore security rules</p>
            </div>
          </div>
        )}

        {/* STATE: IDLE OR AUTH_ERROR -> SHOW LOGIN OPTIONS */}
        {(loginState === 'idle' || loginState === 'auth_error') && (
          <div className="space-y-6">
            {/* Title */}
            <div className="text-center space-y-2">
              <div className="w-16 h-16 mx-auto rounded-2xl bg-gradient-to-tr from-emerald-500 to-teal-400 p-[1px] shadow-xl">
                <div className="w-full h-full bg-slate-950 rounded-[15px] flex items-center justify-center text-emerald-400">
                  <Lock className="w-7 h-7" />
                </div>
              </div>
              <h2 className="text-2xl font-extrabold text-white">Admin Access</h2>
              <p className="text-slate-400 text-xs leading-relaxed max-w-xs mx-auto">
                Authorized access for <span className="text-emerald-400 font-semibold">pallavirpallavir154@gmail.com</span> only.
              </p>
            </div>

            {/* Error Alert */}
            {errorMsg && (
              <div className="p-4 rounded-2xl bg-red-950/80 border border-red-500/50 space-y-2 text-red-200 text-xs">
                <div className="flex items-start gap-2.5">
                  <AlertTriangle className="w-5 h-5 text-red-400 shrink-0 mt-0.5" />
                  <span className="font-medium leading-relaxed">{errorMsg}</span>
                </div>
              </div>
            )}

            {/* Login Options Container */}
            <div className="space-y-5">
              
              {/* Option 1: Continue with Google */}
              <div>
                <button
                  type="button"
                  onClick={handleGoogleSignIn}
                  className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-slate-950 font-extrabold text-sm shadow-xl shadow-emerald-500/20 transition-all flex items-center justify-center gap-3 hover:scale-[1.01] active:scale-[0.99]"
                >
                  <svg className="w-5 h-5" viewBox="0 0 24 24">
                    <path
                      fill="#020617"
                      d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17z"
                    />
                    <path
                      fill="#020617"
                      d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.15C3.26 21.3 7.37 24 12 24z"
                    />
                    <path
                      fill="#020617"
                      d="M5.28 14.24c-.25-.72-.38-1.49-.38-2.24s.13-1.52.38-2.24V6.61H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.39l3.99-3.15z"
                    />
                    <path
                      fill="#020617"
                      d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.37 0 3.26 2.7 1.29 6.61l3.99 3.15c.95-2.85 3.6-4.96 6.72-4.96z"
                    />
                  </svg>
                  <span>Continue with Google</span>
                </button>
              </div>

              {/* Visual Divider */}
              <div className="relative flex items-center justify-center py-1">
                <div className="border-t border-slate-800 w-full" />
                <span className="bg-slate-900 px-3 text-[10px] font-mono uppercase tracking-wider text-slate-500 absolute">
                  or login with email & password
                </span>
              </div>

              {/* Option 2: Email & Password Form */}
              <form onSubmit={handleEmailPasswordSignIn} className="space-y-3">
                <div>
                  <label className="block text-xs text-slate-400 mb-1 font-medium">Email</label>
                  <div className="relative">
                    <Mail className="w-4 h-4 text-slate-500 absolute left-3.5 top-3" />
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="pallavirpallavir154@gmail.com"
                      className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white placeholder-slate-600 text-xs focus:outline-none focus:border-emerald-500 transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs text-slate-400 mb-1 font-medium">Password</label>
                  <div className="relative">
                    <Key className="w-4 h-4 text-slate-500 absolute left-3.5 top-3" />
                    <input
                      type="password"
                      required
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="••••••••"
                      className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white placeholder-slate-600 text-xs focus:outline-none focus:border-emerald-500 transition-colors"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-semibold text-xs border border-slate-700 transition-colors shadow-md mt-1"
                >
                  Login with Email & Password
                </button>
              </form>

              <p className="text-center text-slate-500 text-[11px] font-mono pt-1">
                Authorized owner access only: <span className="text-slate-400">pallavirpallavir154@gmail.com</span>
              </p>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};
