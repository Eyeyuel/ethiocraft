import {
  ArrowRight,
  CheckCircle2,
  Database,
  Eye,
  EyeOff,
  ShieldAlert,
  ShoppingBag,
  Store,
} from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { toast } from 'sonner';
import { AuthSplitShell } from '@/components/auth/AuthSplitShell';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { ETHIOPIAN_REGIONS } from '@/data/sellers';
import { useAuth } from '@/hooks/useAuth';
import { useSellerStore } from '@/hooks/useSellerStore';
import { useLanguage } from '@/i18n/LanguageContext';
import { signupSchema } from '@/lib/authSchema';
import { cn } from '@/lib/utils';
import type { DemoRole } from '@/types/demo';

export interface SignupPageProps {
  readonly className?: string;
}

type FieldErrorMap = Partial<
  Record<
    'fullName' | 'email' | 'password' | 'confirmPassword' | 'shopName',
    string
  >
>;

export function SignupPage({ className }: SignupPageProps) {
  const { t } = useLanguage();
  const { signup } = useAuth();
  const { refreshFromStorage: refreshSellerStore } = useSellerStore();
  const navigate = useNavigate();

  const [role, setRole] = useState<DemoRole>('seller');
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [shopName, setShopName] = useState('');
  const [region, setRegion] = useState<string>(ETHIOPIAN_REGIONS[0] ?? 'Addis Ababa');
  const [story, setStory] = useState('');
  const [fieldErrors, setFieldErrors] = useState<FieldErrorMap>({});
  const [authError, setAuthError] = useState<string | null>(null);

  const clearFieldError = (field: keyof FieldErrorMap) => {
    if (fieldErrors[field]) {
      setFieldErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (authError) setAuthError(null);
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setAuthError(null);

    const parsed = signupSchema.safeParse({
      role,
      fullName,
      email,
      password,
      confirmPassword,
      shopName: role === 'seller' ? shopName : undefined,
      region: role === 'seller' ? region : undefined,
      story: role === 'seller' ? story : undefined,
    });

    if (!parsed.success) {
      const nextErrors: FieldErrorMap = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0];
        if (key === 'fullName') nextErrors.fullName = t.auth.errorNameMin;
        if (key === 'email') nextErrors.email = t.auth.errorEmailInvalid;
        if (key === 'password') nextErrors.password = t.auth.errorPasswordMin;
        if (key === 'confirmPassword') {
          nextErrors.confirmPassword = t.auth.errorPasswordMismatch;
        }
        if (key === 'shopName') {
          nextErrors.shopName = t.auth.errorShopNameRequired;
        }
      }
      setFieldErrors(nextErrors);
      return;
    }

    setFieldErrors({});
    const result = signup({
      fullName: parsed.data.fullName,
      email: parsed.data.email,
      password: parsed.data.password,
      role: parsed.data.role,
      shopName: parsed.data.shopName,
      region: parsed.data.region,
      story: parsed.data.story,
    });

    if (!result.ok) {
      setAuthError(t.auth.errorEmailExists);
      return;
    }

    if (result.user.role === 'seller') {
      refreshSellerStore();
    }

    toast.success(`${t.auth.accountCreatedToast} — ${result.user.fullName}`);
    navigate(result.user.role === 'seller' ? '/seller' : '/catalog', {
      replace: true,
    });
  };

  const roleCards: Array<{
    value: DemoRole;
    title: string;
    description: string;
    icon: typeof Store;
  }> = [
    {
      value: 'seller',
      title: t.auth.roleSellerTitle,
      description: t.auth.roleSellerDesc,
      icon: Store,
    },
    {
      value: 'buyer',
      title: t.auth.roleBuyerTitle,
      description: t.auth.roleBuyerDesc,
      icon: ShoppingBag,
    },
  ];

  return (
    <AuthSplitShell mode="signup" className={className}>
      <div className="flex flex-col gap-2">
        <div className="inline-flex">
          <Badge variant="demo" role="status">
            <Database className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>{t.auth.demoBadge}</span>
          </Badge>
        </div>
        <h1 className="font-display text-[26px] font-semibold leading-[32px] tracking-[-0.25px] text-ink md:text-[36px] md:leading-[42px] md:tracking-[-0.5px]">
          {t.auth.signupTitle}
        </h1>
        <p className="text-sm leading-[22px] text-ink-muted">
          {t.auth.signupSubtitle}
        </p>
      </div>

      {/* Role Selection Cards */}
      <div
        role="radiogroup"
        aria-label={t.auth.roleGroupLabel}
        className="grid grid-cols-1 gap-3 sm:grid-cols-2"
      >
        {roleCards.map((card) => {
          const Icon = card.icon;
          const active = role === card.value;
          return (
            <button
              key={card.value}
              type="button"
              role="radio"
              aria-checked={active}
              onClick={() => {
                setRole(card.value);
                clearFieldError('shopName');
              }}
              className={cn(
                'flex cursor-pointer flex-col gap-1.5 rounded-[var(--radius-lg)] p-4 text-left transition-colors duration-[120ms] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary',
                active
                  ? 'border-2 border-primary bg-surface-muted'
                  : 'border border-border bg-bg hover:border-primary',
              )}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-2 text-base font-semibold leading-6 text-ink">
                  <Icon
                    className={cn(
                      'h-5 w-5 shrink-0',
                      active ? 'text-primary' : 'text-ink-muted',
                    )}
                    aria-hidden="true"
                  />
                  <span>{card.title}</span>
                </span>
                {active && (
                  <CheckCircle2
                    className="h-[18px] w-[18px] shrink-0 text-primary"
                    aria-hidden="true"
                  />
                )}
              </div>
              <p className="text-xs leading-[18px] text-ink-muted">
                {card.description}
              </p>
            </button>
          );
        })}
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
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Input
            id="signup-fullname"
            type="text"
            autoComplete="name"
            label={t.auth.fullNameLabel}
            placeholder={t.auth.fullNamePlaceholder}
            value={fullName}
            onChange={(e) => {
              setFullName(e.target.value);
              clearFieldError('fullName');
            }}
            error={fieldErrors.fullName}
            className="h-10 bg-surface"
          />
          <Input
            id="signup-email"
            type="email"
            autoComplete="email"
            label={t.auth.emailLabel}
            placeholder={t.auth.emailPlaceholder}
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              clearFieldError('email');
            }}
            error={fieldErrors.email}
            className="h-10 bg-surface"
          />
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Input
            id="signup-password"
            type={showPassword ? 'text' : 'password'}
            autoComplete="new-password"
            label={t.auth.passwordLabel}
            placeholder={t.auth.passwordPlaceholder}
            value={password}
            onChange={(e) => {
              setPassword(e.target.value);
              clearFieldError('password');
            }}
            error={fieldErrors.password}
            className="h-10 bg-surface"
            trailingSlot={
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={
                  showPassword
                    ? t.auth.hidePasswordAria
                    : t.auth.showPasswordAria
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
          <Input
            id="signup-confirm-password"
            type={showPassword ? 'text' : 'password'}
            autoComplete="new-password"
            label={t.auth.confirmPasswordLabel}
            placeholder={t.auth.confirmPasswordPlaceholder}
            value={confirmPassword}
            onChange={(e) => {
              setConfirmPassword(e.target.value);
              clearFieldError('confirmPassword');
            }}
            error={fieldErrors.confirmPassword}
            className="h-10 bg-surface"
          />
        </div>

        {/* Conditional Seller Fields separated cleanly by hairline */}
        {role === 'seller' && (
          <div className="flex flex-col gap-3 border-t border-border pt-4">
            <span className="text-xs font-semibold text-primary">
              {t.auth.sellerDetailsHeading}
            </span>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <Input
                id="signup-shop-name"
                type="text"
                label={t.auth.shopNameLabel}
                placeholder={t.auth.shopNamePlaceholder}
                value={shopName}
                onChange={(e) => {
                  setShopName(e.target.value);
                  clearFieldError('shopName');
                }}
                error={fieldErrors.shopName}
                className="bg-surface"
              />
              <div className="flex flex-col gap-1">
                <label
                  htmlFor="signup-region"
                  className="text-sm font-semibold leading-5 text-ink"
                >
                  {t.auth.regionLabel}
                </label>
                <select
                  id="signup-region"
                  value={region}
                  onChange={(e) => setRegion(e.target.value)}
                  className="w-full rounded-[var(--radius-sm)] border border-border bg-surface px-4 py-2 text-sm leading-[22px] text-ink transition-colors focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary"
                >
                  {ETHIOPIAN_REGIONS.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="flex flex-col gap-1">
              <label
                htmlFor="signup-story"
                className="text-sm font-semibold leading-5 text-ink"
              >
                {t.auth.storyLabel}
              </label>
              <textarea
                id="signup-story"
                rows={2}
                value={story}
                onChange={(e) => setStory(e.target.value)}
                placeholder={t.auth.storyPlaceholder}
                className="w-full resize-y rounded-[var(--radius-sm)] border border-border bg-surface px-4 py-2 text-sm leading-[22px] text-ink placeholder:text-ink-muted transition-colors focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>
          </div>
        )}

        <Button type="submit" size="full" className="mt-1 h-11 rounded-[var(--radius-sm)]">
          <span>{t.auth.createAccountButton}</span>
          <ArrowRight className="h-[18px] w-[18px]" aria-hidden="true" />
        </Button>
      </form>

      <p className="text-center text-sm text-ink-muted">
        {t.auth.haveAccountPrompt}{' '}
        <Link
          to="/login"
          className="font-semibold text-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
        >
          {t.auth.haveAccountLink}
        </Link>
      </p>
    </AuthSplitShell>
  );
}
