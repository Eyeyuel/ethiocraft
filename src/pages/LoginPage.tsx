import { ArrowRight, Database, Eye, EyeOff, ShieldAlert } from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { toast } from 'sonner';
import { AuthSplitShell } from '@/components/auth/AuthSplitShell';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { SEEDED_USERS } from '@/data/sellers';
import { useAuth } from '@/hooks/useAuth';
import { useLanguage } from '@/i18n/LanguageContext';
import { loginSchema, sanitizeNextPath } from '@/lib/authSchema';

export interface LoginPageProps {
  readonly className?: string;
}

const DEMO_SELLER = SEEDED_USERS.find((u) => u.role === 'seller');
const DEMO_BUYER = SEEDED_USERS.find((u) => u.role === 'buyer');

export function LoginPage({ className }: LoginPageProps) {
  const { t } = useLanguage();
  const { login } = useAuth();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [fieldErrors, setFieldErrors] = useState<{
    email?: string;
    password?: string;
  }>({});
  const [authError, setAuthError] = useState<string | null>(null);

  const handleQuickFill = (role: 'seller' | 'buyer') => {
    const preset = role === 'seller' ? DEMO_SELLER : DEMO_BUYER;
    if (!preset) return;
    setEmail(preset.email);
    setPassword(preset.demoPassword);
    setFieldErrors({});
    setAuthError(null);
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setAuthError(null);

    const parsed = loginSchema.safeParse({ email, password });
    if (!parsed.success) {
      const nextErrors: { email?: string; password?: string } = {};
      for (const issue of parsed.error.issues) {
        if (issue.path[0] === 'email') {
          nextErrors.email = t.auth.errorEmailInvalid;
        }
        if (issue.path[0] === 'password') {
          nextErrors.password = t.auth.errorPasswordRequired;
        }
      }
      setFieldErrors(nextErrors);
      return;
    }

    setFieldErrors({});
    const result = login(parsed.data.email, parsed.data.password);
    if (!result.ok) {
      setAuthError(
        result.error === 'not_found'
          ? t.auth.errorNotFound
          : t.auth.errorWrongPassword,
      );
      return;
    }

    const fallback = result.user.role === 'seller' ? '/seller' : '/catalog';
    const nextUrl = sanitizeNextPath(searchParams.get('next'), fallback);
    toast.success(`${t.auth.signedInToast} ${result.user.fullName}`);
    navigate(nextUrl, { replace: true });
  };

  return (
    <AuthSplitShell mode="login" className={className}>
      <div className="flex flex-col gap-2.5">
        <div className="inline-flex">
          <Badge variant="demo" role="status">
            <Database className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>{t.auth.demoBadge}</span>
          </Badge>
        </div>
        <h1 className="font-display text-[26px] font-semibold leading-[32px] tracking-[-0.25px] text-ink md:text-[36px] md:leading-[42px] md:tracking-[-0.5px]">
          {t.auth.loginTitle}
        </h1>
        <p className="text-sm leading-[22px] text-ink-muted">
          {t.auth.loginSubtitle}
        </p>
      </div>

      {authError && (
        <div
          role="alert"
          className="flex items-start gap-2.5 rounded-[var(--radius-md)] border border-border bg-danger-soft px-4 py-3 text-on-danger-soft"
        >
          <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          <p className="text-xs font-semibold leading-5">{authError}</p>
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
        <Input
          id="login-email"
          type="email"
          autoComplete="email"
          label={t.auth.emailLabel}
          placeholder={t.auth.emailPlaceholder}
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            if (fieldErrors.email) {
              setFieldErrors((prev) => ({ ...prev, email: undefined }));
            }
            if (authError) setAuthError(null);
          }}
          error={fieldErrors.email}
          className="h-11 bg-surface"
        />

        <Input
          id="login-password"
          type={showPassword ? 'text' : 'password'}
          autoComplete="current-password"
          label={t.auth.passwordLabel}
          placeholder={t.auth.passwordPlaceholder}
          value={password}
          onChange={(e) => {
            setPassword(e.target.value);
            if (fieldErrors.password) {
              setFieldErrors((prev) => ({ ...prev, password: undefined }));
            }
            if (authError) setAuthError(null);
          }}
          error={fieldErrors.password}
          className="h-11 bg-surface"
          trailingSlot={
            <button
              type="button"
              onClick={() => setShowPassword((prev) => !prev)}
              aria-label={
                showPassword ? t.auth.hidePasswordAria : t.auth.showPasswordAria
              }
              className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-[var(--radius-sm)] text-ink-muted transition-colors hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              {showPassword ? (
                <EyeOff className="h-[18px] w-[18px]" aria-hidden="true" />
              ) : (
                <Eye className="h-[18px] w-[18px]" aria-hidden="true" />
              )}
            </button>
          }
        />

        <Button type="submit" size="full" className="mt-1 h-11 rounded-[var(--radius-sm)]">
          <span>{t.auth.signInButton}</span>
          <ArrowRight className="h-[18px] w-[18px]" aria-hidden="true" />
        </Button>
      </form>

      {/* Quick fill helper row */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border pt-4">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-semibold text-ink-muted">
            {t.auth.quickFillLabel}
          </span>
          <button
            type="button"
            onClick={() => handleQuickFill('seller')}
            className="cursor-pointer rounded-full border border-border bg-surface-muted px-3 py-1 text-xs font-semibold text-ink transition-colors hover:border-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            {t.auth.quickFillSeller}
          </button>
          <button
            type="button"
            onClick={() => handleQuickFill('buyer')}
            className="cursor-pointer rounded-full border border-border bg-surface-muted px-3 py-1 text-xs font-semibold text-ink transition-colors hover:border-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            {t.auth.quickFillBuyer}
          </button>
        </div>

        <Link
          to="/signup"
          className="text-xs font-semibold text-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
        >
          {t.auth.noAccountPrompt} {t.auth.noAccountLink}
        </Link>
      </div>
    </AuthSplitShell>
  );
}
