import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import {
  ensureUniqueSlug,
  getStoredSellers,
  getStoredSession,
  getStoredUsers,
  writeJson,
} from '@/lib/demoStore';
import {
  DEMO_STORAGE_KEYS,
  type DemoRole,
  type DemoSession,
  type DemoUser,
  type SellerProfile,
} from '@/types/demo';

export interface SignupInput {
  readonly fullName: string;
  readonly email: string;
  readonly password: string;
  readonly role: DemoRole;
  readonly shopName?: string;
  readonly region?: string;
  readonly story?: string;
}

export type AuthResult =
  | { readonly ok: true; readonly user: DemoUser }
  | { readonly ok: false; readonly error: 'not_found' | 'wrong_password' | 'email_exists' };

interface AuthContextValue {
  users: readonly DemoUser[];
  currentUser: DemoUser | null;
  isSeller: boolean;
  isBuyer: boolean;
  login: (email: string, password: string) => AuthResult;
  signup: (input: SignupInput) => AuthResult;
  logout: () => void;
  refreshFromStorage: () => void;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export interface AuthProviderProps {
  readonly children: ReactNode;
}

export function AuthProvider({ children }: AuthProviderProps) {
  const [users, setUsers] = useState<DemoUser[]>(getStoredUsers);
  const [session, setSession] = useState<DemoSession | null>(getStoredSession);

  const currentUser = useMemo<DemoUser | null>(() => {
    if (!session) return null;
    return users.find((user) => user.id === session.userId) ?? null;
  }, [session, users]);

  const refreshFromStorage = useCallback(() => {
    setUsers(getStoredUsers());
    setSession(getStoredSession());
  }, []);

  const login = useCallback(
    (email: string, password: string): AuthResult => {
      const normalizedEmail = email.trim().toLowerCase();
      const found = users.find((u) => u.email.toLowerCase() === normalizedEmail);
      if (!found) return { ok: false, error: 'not_found' };
      if (found.demoPassword !== password) {
        return { ok: false, error: 'wrong_password' };
      }

      const nextSession: DemoSession = {
        userId: found.id,
        signedInAt: new Date().toISOString(),
      };
      setSession(nextSession);
      writeJson(DEMO_STORAGE_KEYS.session, nextSession);
      return { ok: true, user: found };
    },
    [users],
  );

  const signup = useCallback(
    (input: SignupInput): AuthResult => {
      const normalizedEmail = input.email.trim().toLowerCase();
      const exists = users.some((u) => u.email.toLowerCase() === normalizedEmail);
      if (exists) return { ok: false, error: 'email_exists' };

      const now = new Date().toISOString();
      const userId = `user-${Date.now()}`;
      let sellerSlug: string | undefined;

      if (input.role === 'seller') {
        const sellers = getStoredSellers();
        const shopName = input.shopName?.trim() || `${input.fullName.trim()} Studio`;
        sellerSlug = ensureUniqueSlug(
          shopName,
          sellers.map((s) => s.slug),
        );
        const newSeller: SellerProfile = {
          slug: sellerSlug,
          ownerUserId: userId,
          shopName,
          region: input.region?.trim() || 'Addis Ababa',
          story:
            input.story?.trim() ||
            'Independent Ethiopian artisan studio participating in the EthioCraft demo registry.',
          bannerImage: '/images/hero_artisan_loom.jpg',
          joinedAt: now.slice(0, 10),
          verifiedDemo: true,
        };
        writeJson(DEMO_STORAGE_KEYS.sellers, [...sellers, newSeller]);
      }

      const newUser: DemoUser = {
        id: userId,
        fullName: input.fullName.trim(),
        email: normalizedEmail,
        demoPassword: input.password,
        role: input.role,
        sellerSlug,
        createdAt: now,
      };

      const nextUsers = [...users, newUser];
      setUsers(nextUsers);
      writeJson(DEMO_STORAGE_KEYS.users, nextUsers);

      const nextSession: DemoSession = { userId, signedInAt: now };
      setSession(nextSession);
      writeJson(DEMO_STORAGE_KEYS.session, nextSession);

      return { ok: true, user: newUser };
    },
    [users],
  );

  const logout = useCallback(() => {
    setSession(null);
    try {
      localStorage.removeItem(DEMO_STORAGE_KEYS.session);
    } catch {
      // Ignore storage errors
    }
  }, []);

  const value = useMemo<AuthContextValue>(
    () => ({
      users,
      currentUser,
      isSeller: currentUser?.role === 'seller',
      isBuyer: currentUser?.role === 'buyer',
      login,
      signup,
      logout,
      refreshFromStorage,
    }),
    [users, currentUser, login, signup, logout, refreshFromStorage],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

// eslint-disable-next-line react-refresh/only-export-components
export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
