// ============================================================================
// AUTH TEST SUITE — Unit tests for authentication flows
// ============================================================================
// Test framework: Vitest (compatible with Vite)
// Run: npx vitest run src/__tests__/auth.test.ts
// ============================================================================

import { describe, it, expect, beforeEach, vi, afterEach } from 'vitest';

// ── Mock localStorage ──────────────────────────────────────────────────────
const mockStorage: Record<string, string> = {};
const localStorageMock = {
  getItem: vi.fn((key: string) => mockStorage[key] || null),
  setItem: vi.fn((key: string, value: string) => {
    mockStorage[key] = value;
  }),
  removeItem: vi.fn((key: string) => {
    delete mockStorage[key];
  }),
  clear: vi.fn(() => {
    Object.keys(mockStorage).forEach((key) => delete mockStorage[key]);
  }),
};
Object.defineProperty(global, 'localStorage', { value: localStorageMock });

// ── Mock auth service ──────────────────────────────────────────────────────
vi.mock('@/services/api/authService', () => ({
  authService: {
    login: vi.fn(),
    register: vi.fn(),
    refresh: vi.fn(),
    getMe: vi.fn(),
    forgotPassword: vi.fn(),
    resetPassword: vi.fn(),
  },
}));

import { authService } from '@/services/api/authService';
const mockAuthService = authService as any;

// ── Import store after mocks are set up ────────────────────────────────────
import { useAuthStore } from '@/stores/authStore';

// ── Test Data ──────────────────────────────────────────────────────────────
const MOCK_TOKENS = {
  access_token: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.test-access',
  refresh_token: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.test-refresh',
  token_type: 'bearer' as const,
  expires_in: 3600,
};

const MOCK_USER = {
  id: 'user-001',
  email: 'exporter@vedicpure.com',
  full_name: 'Naveen Kumar',
  role: 'MSME_USER' as const,
  msme_id: 'msme-001',
  is_active: true,
  email_verified: true,
  created_at: '2026-01-15T10:00:00Z',
  last_login_at: '2026-08-24T18:30:00Z',
};

const MOCK_ADMIN = {
  ...MOCK_USER,
  id: 'user-admin',
  email: 'admin@exportease.ai',
  role: 'ADMIN' as const,
};

const MOCK_REVIEWER = {
  ...MOCK_USER,
  id: 'user-reviewer',
  email: 'reviewer@exportease.ai',
  role: 'REVIEWER' as const,
};

// ── Reset store between tests ──────────────────────────────────────────────
function resetStore() {
  useAuthStore.setState({
    user: null,
    profile: null,
    isAuthenticated: false,
    accessToken: null,
    isLoading: false,
    isInitializing: false,
    error: null,
    fieldErrors: {},
    sessionExpiresAt: null,
    refreshTimerId: null,
  });
}

// ============================================================================
// TEST SUITE
// ============================================================================

describe('Auth Store — Login', () => {
  beforeEach(() => {
    resetStore();
    localStorageMock.clear();
    vi.clearAllMocks();
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  // ── 1. Successful Login ────────────────────────────────────────────────
  it('should login successfully and store tokens + user', async () => {
    mockAuthService.login.mockResolvedValueOnce(MOCK_TOKENS);
    mockAuthService.getMe.mockResolvedValueOnce(MOCK_USER);

    const store = useAuthStore.getState();
    await store.login({ email: 'exporter@vedicpure.com', password: 'SecurePass@2026' });

    const state = useAuthStore.getState();

    expect(state.isAuthenticated).toBe(true);
    expect(state.user).toEqual(MOCK_USER);
    expect(state.accessToken).toBe(MOCK_TOKENS.access_token);
    expect(state.error).toBeNull();
    expect(state.isLoading).toBe(false);

    // Tokens stored in localStorage
    expect(localStorageMock.setItem).toHaveBeenCalledWith(
      'exportease_access_token',
      MOCK_TOKENS.access_token
    );
    expect(localStorageMock.setItem).toHaveBeenCalledWith(
      'exportease_refresh_token',
      MOCK_TOKENS.refresh_token
    );
  });

  // ── 2. Invalid Login (wrong credentials) ───────────────────────────────
  it('should set error on invalid credentials', async () => {
    const error401 = {
      response: {
        status: 401,
        data: {
          status: 'error',
          message: 'Invalid email or password',
          errors: { email: ['No account found with this email'] },
        },
      },
    };
    mockAuthService.login.mockRejectedValueOnce(error401);

    const store = useAuthStore.getState();

    await expect(
      store.login({ email: 'wrong@email.com', password: 'bad' })
    ).rejects.toBeTruthy();

    const state = useAuthStore.getState();

    expect(state.isAuthenticated).toBe(false);
    expect(state.user).toBeNull();
    expect(state.error).toBe('Invalid email or password');
    expect(state.fieldErrors.email).toEqual(['No account found with this email']);
    expect(state.isLoading).toBe(false);

    // No tokens stored
    expect(localStorageMock.removeItem).toHaveBeenCalledWith('exportease_access_token');
  });

  // ── 3. Network error during login ─────────────────────────────────────
  it('should handle network error gracefully', async () => {
    mockAuthService.login.mockRejectedValueOnce(new Error('Network Error'));

    const store = useAuthStore.getState();
    await expect(
      store.login({ email: 'test@test.com', password: 'pass' })
    ).rejects.toBeTruthy();

    const state = useAuthStore.getState();
    expect(state.error).toBe('Unable to reach the server. Please check your connection.');
    expect(state.isAuthenticated).toBe(false);
  });
});

describe('Auth Store — Logout', () => {
  beforeEach(() => {
    resetStore();
    localStorageMock.clear();
    vi.clearAllMocks();
  });

  // ── 4. Logout clears all state and tokens ──────────────────────────────
  it('should clear all auth state and localStorage tokens on logout', () => {
    // Set up authenticated state
    useAuthStore.setState({
      user: MOCK_USER,
      isAuthenticated: true,
      accessToken: MOCK_TOKENS.access_token,
    });
    mockStorage['exportease_access_token'] = MOCK_TOKENS.access_token;
    mockStorage['exportease_refresh_token'] = MOCK_TOKENS.refresh_token;

    const store = useAuthStore.getState();
    store.logout();

    const state = useAuthStore.getState();

    expect(state.isAuthenticated).toBe(false);
    expect(state.user).toBeNull();
    expect(state.profile).toBeNull();
    expect(state.accessToken).toBeNull();
    expect(state.error).toBeNull();

    expect(localStorageMock.removeItem).toHaveBeenCalledWith('exportease_access_token');
    expect(localStorageMock.removeItem).toHaveBeenCalledWith('exportease_refresh_token');
  });
});

describe('Auth Store — Session Expiration & Refresh', () => {
  beforeEach(() => {
    resetStore();
    localStorageMock.clear();
    vi.clearAllMocks();
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  // ── 5. Session refresh with valid refresh token ────────────────────────
  it('should refresh session with valid refresh token', async () => {
    mockStorage['exportease_refresh_token'] = MOCK_TOKENS.refresh_token;

    const newTokens = {
      ...MOCK_TOKENS,
      access_token: 'new-access-token-refreshed',
      refresh_token: 'new-refresh-token-rotated',
    };
    mockAuthService.refresh.mockResolvedValueOnce(newTokens);

    const store = useAuthStore.getState();
    await store.refreshSession();

    const state = useAuthStore.getState();
    expect(state.accessToken).toBe('new-access-token-refreshed');
    expect(localStorageMock.setItem).toHaveBeenCalledWith(
      'exportease_access_token',
      'new-access-token-refreshed'
    );
  });

  // ── 6. Session expiry forces logout when refresh fails ─────────────────
  it('should logout when refresh token is invalid/expired', async () => {
    mockStorage['exportease_refresh_token'] = 'expired-refresh-token';

    useAuthStore.setState({
      isAuthenticated: true,
      user: MOCK_USER,
      accessToken: 'old-token',
    });

    mockAuthService.refresh.mockRejectedValueOnce(new Error('Token expired'));

    const store = useAuthStore.getState();
    await store.refreshSession();

    const state = useAuthStore.getState();
    expect(state.isAuthenticated).toBe(false);
    expect(state.user).toBeNull();
    expect(state.accessToken).toBeNull();
  });

  // ── 7. Logout when no refresh token exists ─────────────────────────────
  it('should logout immediately if no refresh token in storage', async () => {
    useAuthStore.setState({
      isAuthenticated: true,
      user: MOCK_USER,
    });

    const store = useAuthStore.getState();
    await store.refreshSession();

    const state = useAuthStore.getState();
    expect(state.isAuthenticated).toBe(false);
  });
});

describe('Auth Store — Registration Validation', () => {
  beforeEach(() => {
    resetStore();
    localStorageMock.clear();
    vi.clearAllMocks();
  });

  // ── 8. Successful registration ─────────────────────────────────────────
  it('should register successfully and authenticate user', async () => {
    mockAuthService.register.mockResolvedValueOnce(MOCK_TOKENS);
    mockAuthService.getMe.mockResolvedValueOnce(MOCK_USER);

    const store = useAuthStore.getState();
    await store.register({
      email: 'new@company.com',
      password: 'StrongPass@2026',
      confirm_password: 'StrongPass@2026',
      full_name: 'Test Exporter',
      company_name: 'Test Trading Co',
      iec_number: '0519088421',
      gstin: '27AABCV8941K1Z2',
      rcmc_council: 'SPICES_BOARD',
    });

    const state = useAuthStore.getState();
    expect(state.isAuthenticated).toBe(true);
    expect(state.user).toEqual(MOCK_USER);
  });

  // ── 9. Registration with duplicate email ───────────────────────────────
  it('should show field errors on duplicate email registration', async () => {
    const error409 = {
      response: {
        status: 409,
        data: {
          status: 'error',
          message: 'Email already registered',
          errors: { email: ['An account with this email already exists'] },
        },
      },
    };
    mockAuthService.register.mockRejectedValueOnce(error409);

    const store = useAuthStore.getState();
    await expect(
      store.register({
        email: 'existing@company.com',
        password: 'Pass@2026',
        confirm_password: 'Pass@2026',
        full_name: 'Duplicate',
        company_name: 'Dup Co',
        iec_number: '1234567890',
        gstin: '27AAACZ1298K1Z5',
        rcmc_council: 'EEPC',
      })
    ).rejects.toBeTruthy();

    const state = useAuthStore.getState();
    expect(state.error).toBe('Email already registered');
    expect(state.fieldErrors.email).toEqual(['An account with this email already exists']);
  });
});

describe('Auth Store — Role-Based Access', () => {
  beforeEach(() => {
    resetStore();
    vi.clearAllMocks();
  });

  // ── 10. MSME_USER role checks ──────────────────────────────────────────
  it('should correctly identify MSME_USER permissions', () => {
    useAuthStore.setState({ user: MOCK_USER });

    const store = useAuthStore.getState();
    expect(store.hasRole('MSME_USER')).toBe(true);
    expect(store.hasRole('REVIEWER')).toBe(false);
    expect(store.hasRole('ADMIN')).toBe(false);
    expect(store.isAdmin()).toBe(false);
    expect(store.isReviewer()).toBe(false);
  });

  // ── 11. REVIEWER role checks ──────────────────────────────────────────
  it('should correctly identify REVIEWER permissions (includes MSME_USER)', () => {
    useAuthStore.setState({ user: MOCK_REVIEWER });

    const store = useAuthStore.getState();
    expect(store.hasRole('MSME_USER')).toBe(true);
    expect(store.hasRole('REVIEWER')).toBe(true);
    expect(store.hasRole('ADMIN')).toBe(false);
    expect(store.isReviewer()).toBe(true);
  });

  // ── 12. ADMIN role checks ─────────────────────────────────────────────
  it('should correctly identify ADMIN permissions (includes all)', () => {
    useAuthStore.setState({ user: MOCK_ADMIN });

    const store = useAuthStore.getState();
    expect(store.hasRole('MSME_USER')).toBe(true);
    expect(store.hasRole('REVIEWER')).toBe(true);
    expect(store.hasRole('ADMIN')).toBe(true);
    expect(store.isAdmin()).toBe(true);
    expect(store.isReviewer()).toBe(true);
  });

  // ── 13. No user — all role checks false ───────────────────────────────
  it('should return false for all role checks when no user', () => {
    const store = useAuthStore.getState();
    expect(store.hasRole('MSME_USER')).toBe(false);
    expect(store.isAdmin()).toBe(false);
    expect(store.isReviewer()).toBe(false);
  });
});

describe('Auth Store — Protected Route Logic', () => {
  beforeEach(() => {
    resetStore();
    vi.clearAllMocks();
  });

  // ── 14. Unauthenticated access should be blocked ──────────────────────
  it('should report unauthenticated when no token', () => {
    const state = useAuthStore.getState();
    expect(state.isAuthenticated).toBe(false);
    expect(state.user).toBeNull();
  });

  // ── 15. Authenticated user can access protected state ─────────────────
  it('should report authenticated when user and token present', () => {
    useAuthStore.setState({
      user: MOCK_USER,
      isAuthenticated: true,
      accessToken: MOCK_TOKENS.access_token,
    });

    const state = useAuthStore.getState();
    expect(state.isAuthenticated).toBe(true);
    expect(state.user?.email).toBe('exporter@vedicpure.com');
  });
});

describe('Auth Store — Error Clearing', () => {
  // ── 16. clearError resets error state ──────────────────────────────────
  it('should clear error and fieldErrors', () => {
    useAuthStore.setState({
      error: 'Some error message',
      fieldErrors: { email: ['Invalid email'] },
    });

    const store = useAuthStore.getState();
    store.clearError();

    const state = useAuthStore.getState();
    expect(state.error).toBeNull();
    expect(state.fieldErrors).toEqual({});
  });
});
