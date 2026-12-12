import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Mail, Lock, ArrowRight, AlertCircle, ScanFace } from 'lucide-react';
import { Button, Input, Alert } from '@/components/ui';
import { useAuthStore } from '@/stores/authStore';

export const LoginPage: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { login, isLoading, error, fieldErrors, clearError } = useAuthStore();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberDevice, setRememberDevice] = useState(true);

  // Where to redirect after login
  const from = (location.state as any)?.from?.pathname || '/dashboard';

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    clearError();

    try {
      await login({ email, password });
      navigate(from, { replace: true });
    } catch (_err) {
      // Error is already set in the store
    }
  };

  return (
    <div className="w-full">
      <div className="text-center space-y-3 mb-10 animate-fade-in-up">
        <h2 className="text-3xl font-black text-transparent bg-clip-text bg-gradient-to-b from-white to-slate-400">
          Welcome back
        </h2>
        <p className="text-sm text-slate-400">
          Enter your credentials to access your workspace.
        </p>
      </div>

      {/* Session expiry or redirect notice */}
      {(location.state as any)?.sessionExpired && (
        <Alert variant="warning" title="Session Expired" className="mb-6 animate-fade-in-up" style={{ animationDelay: '50ms' }}>
          Your session has expired. Please sign in again to continue.
        </Alert>
      )}

      {/* Server error alert */}
      {error && (
        <Alert variant="danger" title="Authentication Failed" className="mb-6 animate-fade-in-up" style={{ animationDelay: '50ms' }} dismissible onDismiss={clearError}>
          {error}
        </Alert>
      )}

      <form onSubmit={handleSubmit} className="space-y-5">
        <div className="animate-fade-in-up" style={{ animationDelay: '100ms' }}>
          <Input
            label="Business Email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            leftIcon={<Mail size={18} className="text-slate-400" />}
            placeholder="exporter@company.com"
            error={fieldErrors.email?.[0]}
            required
            autoComplete="email"
            autoFocus
            className="bg-slate-900/50 border-slate-700/50 focus:border-indigo-500/50 focus:bg-slate-900/80 transition-all h-12 text-base"
          />
        </div>

        <div className="animate-fade-in-up" style={{ animationDelay: '150ms' }}>
          <Input
            label="Password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            leftIcon={<Lock size={18} className="text-slate-400" />}
            placeholder="Enter your password"
            error={fieldErrors.password?.[0]}
            required
            autoComplete="current-password"
            className="bg-slate-900/50 border-slate-700/50 focus:border-indigo-500/50 focus:bg-slate-900/80 transition-all h-12 text-base"
          />
        </div>

        <div className="flex items-center justify-between text-sm pt-2 animate-fade-in-up" style={{ animationDelay: '200ms' }}>
          <label className="flex items-center gap-2.5 cursor-pointer text-slate-400 hover:text-slate-300 transition-colors">
            <input
              type="checkbox"
              checked={rememberDevice}
              onChange={(e) => setRememberDevice(e.target.checked)}
              className="w-4 h-4 rounded border-slate-700 bg-slate-900/50 text-indigo-600 focus:ring-indigo-500/30 focus:ring-offset-0 transition-colors"
            />
            <span>Remember device</span>
          </label>
          <Link
            to="/forgot-password"
            className="text-indigo-400 hover:text-indigo-300 font-semibold transition-colors"
          >
            Forgot password?
          </Link>
        </div>

        <div className="pt-4 animate-fade-in-up" style={{ animationDelay: '250ms' }}>
          <Button
            type="submit"
            variant="primary"
            size="lg"
            className="w-full h-12 text-base shadow-[0_0_40px_-10px_rgba(79,70,229,0.5)] hover:shadow-[0_0_60px_-10px_rgba(79,70,229,0.7)] transition-shadow duration-500"
            isLoading={isLoading}
            disabled={!email || !password}
            rightIcon={<ArrowRight size={18} />}
          >
            Sign In to Dashboard
          </Button>
        </div>
      </form>
      
      {/* SSO Divider */}
      <div className="my-8 flex items-center gap-4 animate-fade-in-up" style={{ animationDelay: '300ms' }}>
        <div className="h-px bg-slate-800 flex-1"></div>
        <span className="text-xs font-semibold text-slate-500 uppercase tracking-widest">Or continue with</span>
        <div className="h-px bg-slate-800 flex-1"></div>
      </div>

      <div className="animate-fade-in-up" style={{ animationDelay: '350ms' }}>
        <Button variant="outline" size="lg" className="w-full h-12 bg-slate-900/50 hover:bg-slate-800/80 border-slate-700/50 transition-all text-slate-300">
          <ScanFace size={18} className="mr-2 opacity-70" /> Sign in with Biometrics (Passkey)
        </Button>
      </div>

      <div className="mt-8 text-center text-sm text-slate-400 animate-fade-in-up" style={{ animationDelay: '400ms' }}>
        Don't have an account?{' '}
        <Link to="/register" className="text-indigo-400 hover:text-indigo-300 font-bold transition-colors">
          Create an account
        </Link>
      </div>
    </div>
  );
};
