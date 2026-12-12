import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Mail, ArrowLeft, CheckCircle2, Send } from 'lucide-react';
import { Button, Input, Card, Alert } from '@/components/ui';
import { authService } from '@/services/api/authService';

export const ForgotPasswordPage: React.FC = () => {
  const [email, setEmail] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isSent, setIsSent] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setIsLoading(true);

    try {
      await authService.forgotPassword({ email });
      setIsSent(true);
    } catch (err: any) {
      const msg =
        err?.response?.data?.message ||
        err?.message ||
        'Unable to send reset link. Please try again.';
      setError(msg);
    } finally {
      setIsLoading(false);
    }
  };

  if (isSent) {
    return (
      <Card className="p-8 bg-surface-elevated/90 border border-medium shadow-2xl backdrop-blur-2xl text-center">
        <div className="w-16 h-16 rounded-2xl bg-emerald-500/20 border border-emerald-500/30 flex items-center justify-center mx-auto mb-4">
          <CheckCircle2 size={32} className="text-emerald-400" />
        </div>
        <h2 className="text-xl font-black text-primary mb-2">Reset Link Sent</h2>
        <p className="text-xs text-muted mb-6 max-w-sm mx-auto">
          We've sent a password reset link to <strong className="text-primary">{email}</strong>.
          Please check your inbox and spam folder.
        </p>
        <p className="text-[11px] text-muted mb-6">
          The link will expire in 30 minutes. If you don't receive the email, verify your email address and try again.
        </p>
        <div className="flex flex-col gap-3">
          <Button
            variant="outline"
            size="md"
            className="w-full"
            onClick={() => {
              setIsSent(false);
              setEmail('');
            }}
          >
            Send to a Different Email
          </Button>
          <Link to="/login">
            <Button variant="ghost" size="md" className="w-full" leftIcon={<ArrowLeft size={16} />}>
              Back to Sign In
            </Button>
          </Link>
        </div>
      </Card>
    );
  }

  return (
    <Card className="p-8 bg-surface-elevated/90 border border-medium shadow-2xl backdrop-blur-2xl">
      <div className="text-center space-y-2 mb-6">
        <h2 className="text-2xl font-black text-primary">Reset Your Password</h2>
        <p className="text-xs text-muted">
          Enter the email address associated with your MSME exporter account.
          We'll send you a secure password reset link.
        </p>
      </div>

      {error && (
        <Alert variant="danger" title="Request Failed" className="mb-4" dismissible onDismiss={() => setError(null)}>
          {error}
        </Alert>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <Input
          label="Registered Business Email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          leftIcon={<Mail size={16} />}
          placeholder="exporter@company.com"
          required
          autoComplete="email"
          autoFocus
        />

        <Button
          type="submit"
          variant="agent"
          size="lg"
          className="w-full"
          isLoading={isLoading}
          disabled={!email}
          rightIcon={<Send size={16} />}
        >
          Send Password Reset Link
        </Button>
      </form>

      <div className="mt-6 pt-6 border-t border-subtle text-center">
        <Link to="/login" className="text-xs text-brand-400 hover:text-brand-300 font-semibold flex items-center justify-center gap-1">
          <ArrowLeft size={14} />
          <span>Back to Sign In</span>
        </Link>
      </div>
    </Card>
  );
};
