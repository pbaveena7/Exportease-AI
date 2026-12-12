import React, { useState, useMemo } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Building2, Mail, Lock, FileCheck, ArrowRight, AlertCircle, Eye, EyeOff } from 'lucide-react';
import { Button, Input, Select, Card, Alert } from '@/components/ui';
import { useAuthStore } from '@/stores/authStore';

// Validation helpers
const validateIEC = (v: string) => /^\d{10}$/.test(v);
const validateGSTIN = (v: string) => /^\d{2}[A-Z]{5}\d{4}[A-Z]\d[A-Z\d][A-Z]\d$/.test(v.toUpperCase());
const validateEmail = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
const validatePassword = (v: string) => v.length >= 8 && /[A-Z]/.test(v) && /\d/.test(v) && /[!@#$%^&*]/.test(v);

export const RegisterPage: React.FC = () => {
  const navigate = useNavigate();
  const { register, isLoading, error, fieldErrors, clearError } = useAuthStore();

  const [fullName, setFullName] = useState('');
  const [companyName, setCompanyName] = useState('');
  const [iecNumber, setIecNumber] = useState('');
  const [gstin, setGstin] = useState('');
  const [email, setEmail] = useState('');
  const [rcmc, setRcmc] = useState('SPICES_BOARD');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [localErrors, setLocalErrors] = useState<Record<string, string>>({});

  // Client-side validation
  const validate = (): boolean => {
    const errors: Record<string, string> = {};

    if (!fullName.trim()) errors.full_name = 'Full name is required';
    if (!companyName.trim()) errors.company_name = 'Company name is required';

    if (!iecNumber.trim()) {
      errors.iec_number = 'IEC number is required';
    } else if (!validateIEC(iecNumber)) {
      errors.iec_number = 'IEC must be exactly 10 digits';
    }

    if (!gstin.trim()) {
      errors.gstin = 'GSTIN is required';
    } else if (!validateGSTIN(gstin)) {
      errors.gstin = 'Invalid GSTIN format (e.g., 27AABCV8941K1Z2)';
    }

    if (!email.trim()) {
      errors.email = 'Email is required';
    } else if (!validateEmail(email)) {
      errors.email = 'Enter a valid business email address';
    }

    if (!password) {
      errors.password = 'Password is required';
    } else if (!validatePassword(password)) {
      errors.password = 'Minimum 8 characters with uppercase, number, and special character';
    }

    if (password !== confirmPassword) {
      errors.confirm_password = 'Passwords do not match';
    }

    setLocalErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const getError = (field: string): string | undefined =>
    localErrors[field] || fieldErrors[field]?.[0];

  // Password strength indicator
  const passwordStrength = useMemo(() => {
    if (!password) return { label: '', color: '', width: '0%' };
    let score = 0;
    if (password.length >= 8) score++;
    if (password.length >= 12) score++;
    if (/[A-Z]/.test(password)) score++;
    if (/\d/.test(password)) score++;
    if (/[!@#$%^&*]/.test(password)) score++;
    if (score <= 2) return { label: 'Weak', color: 'bg-red-500', width: '33%' };
    if (score <= 3) return { label: 'Fair', color: 'bg-yellow-500', width: '66%' };
    return { label: 'Strong', color: 'bg-emerald-500', width: '100%' };
  }, [password]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    clearError();

    if (!validate()) return;

    try {
      await register({
        email,
        password,
        confirm_password: confirmPassword,
        full_name: fullName,
        company_name: companyName,
        iec_number: iecNumber,
        gstin: gstin.toUpperCase(),
        rcmc_council: rcmc,
      });
      navigate('/dashboard', { replace: true });
    } catch (_err) {
      // Error set in store
    }
  };

  return (
    <Card className="p-8 bg-surface-elevated/90 border border-medium shadow-2xl backdrop-blur-2xl">
      <div className="text-center space-y-2 mb-6">
        <h2 className="text-2xl font-black text-primary">Register MSME Exporter</h2>
        <p className="text-xs text-muted">
          Sync your Indian Customs IEC and DGFT credentials to begin cross-border intelligence.
        </p>
      </div>

      {error && (
        <Alert variant="danger" title="Registration Failed" className="mb-4" dismissible onDismiss={clearError}>
          {error}
        </Alert>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <Input
          label="Full Name"
          value={fullName}
          onChange={(e) => setFullName(e.target.value)}
          placeholder="e.g., Naveen Kumar"
          error={getError('full_name')}
          required
          autoComplete="name"
        />

        <Input
          label="Legal Entity / Company Name"
          value={companyName}
          onChange={(e) => setCompanyName(e.target.value)}
          leftIcon={<Building2 size={16} />}
          placeholder="e.g., Vedic Pure Botanicals Pvt Ltd"
          error={getError('company_name')}
          required
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Input
            label="IEC Number (10 Digits)"
            value={iecNumber}
            onChange={(e) => setIecNumber(e.target.value.replace(/\D/g, '').slice(0, 10))}
            leftIcon={<FileCheck size={16} />}
            placeholder="0519088421"
            error={getError('iec_number')}
            required
          />
          <Input
            label="GSTIN"
            value={gstin}
            onChange={(e) => setGstin(e.target.value.toUpperCase().slice(0, 15))}
            placeholder="27AABCV8941K1Z2"
            error={getError('gstin')}
            required
          />
        </div>

        <Select
          label="Export Promotion Council (RCMC)"
          value={rcmc}
          onChange={(e) => setRcmc(e.target.value)}
          options={[
            { value: 'SPICES_BOARD', label: 'Spices Board of India' },
            { value: 'APEDA', label: 'APEDA (Agricultural & Processed Food Products)' },
            { value: 'EEPC', label: 'EEPC India (Engineering Export Promotion Council)' },
            { value: 'FIEO', label: 'FIEO (Federation of Indian Export Organisations)' },
            { value: 'TEXPROCIL', label: 'TEXPROCIL (Cotton Textiles)' },
            { value: 'CHEMEXCIL', label: 'CHEMEXCIL (Basic Chemicals & Cosmetics)' },
          ]}
        />

        <Input
          label="Work Email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          leftIcon={<Mail size={16} />}
          placeholder="export@company.com"
          error={getError('email')}
          required
          autoComplete="email"
        />

        <div className="space-y-1">
          <div className="relative">
            <Input
              label="Password"
              type={showPassword ? 'text' : 'password'}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              leftIcon={<Lock size={16} />}
              placeholder="Min 8 chars, uppercase, number, symbol"
              error={getError('password')}
              required
              autoComplete="new-password"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-9 text-muted hover:text-primary transition-colors"
              tabIndex={-1}
            >
              {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
            </button>
          </div>
          {/* Password strength meter */}
          {password && (
            <div className="flex items-center gap-2">
              <div className="flex-1 h-1.5 bg-surface-hover rounded-full overflow-hidden">
                <div
                  className={`h-full rounded-full transition-all duration-300 ${passwordStrength.color}`}
                  style={{ width: passwordStrength.width }}
                />
              </div>
              <span className="text-[10px] font-semibold text-muted">
                {passwordStrength.label}
              </span>
            </div>
          )}
        </div>

        <Input
          label="Confirm Password"
          type="password"
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
          leftIcon={<Lock size={16} />}
          placeholder="Re-enter your password"
          error={getError('confirm_password')}
          required
          autoComplete="new-password"
        />

        <Button
          type="submit"
          variant="agent"
          size="lg"
          className="w-full mt-2"
          isLoading={isLoading}
          rightIcon={<ArrowRight size={18} />}
        >
          Create Exporter Account
        </Button>
      </form>

      <div className="mt-6 pt-6 border-t border-subtle text-center text-xs text-muted">
        Already registered?{' '}
        <Link to="/login" className="text-brand-400 hover:text-brand-300 font-bold">
          Sign In
        </Link>
      </div>
    </Card>
  );
};
