import React from 'react';
import { Link } from 'react-router-dom';
import { useRegister } from '../hooks/useRegister';
import { useTranslation } from '../../../hooks/useTranslation';

export default function Register() {
  const { t, lang, setLang } = useTranslation();
  const {
    fullName,
    setFullName,
    email,
    setEmail,
    phone,
    setPhone,
    password,
    setPassword,
    confirmPassword,
    setConfirmPassword,
    termsAccepted,
    setTermsAccepted,
    showPassword,
    setShowPassword,
    showConfirmPassword,
    setShowConfirmPassword,
    handleSubmit
  } = useRegister();

  return (
    <div className="min-h-screen bg-background text-on-surface font-body-md relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(98,130,255,0.20),_transparent_32%),radial-gradient(circle_at_bottom_right,_rgba(45,212,191,0.22),_transparent_38%)]" />
      <div className="relative min-h-screen flex items-center justify-center px-margin-mobile py-10 md:px-margin-desktop">
        {/* Back to Home Link */}
        <Link
          className="absolute top-6 left-6 md:left-8 inline-flex items-center gap-2 rounded-full border border-white/10 bg-surface-container/80 px-3 py-2 text-[11px] uppercase tracking-[0.28em] text-on-surface-variant backdrop-blur hover:text-primary transition-colors"
          to="/"
        >
          <span className="material-symbols-outlined text-base">arrow_back</span>
          {t('auth.backToHome')}
        </Link>

        {/* Floating Language Selector */}
        <div className="absolute top-6 right-6 md:right-8 flex items-center gap-2">
          <button
            onClick={() => setLang('vi')}
            className={`px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider rounded-full border transition-all ${
              lang === 'vi'
                ? 'border-primary bg-primary/10 text-primary shadow-[0_0_10px_rgba(var(--primary-rgb),0.15)]'
                : 'border-white/10 bg-surface-container/85 text-on-surface-variant hover:text-primary'
            }`}
          >
            VI
          </button>
          <button
            onClick={() => setLang('en')}
            className={`px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider rounded-full border transition-all ${
              lang === 'en'
                ? 'border-primary bg-primary/10 text-primary shadow-[0_0_10px_rgba(var(--primary-rgb),0.15)]'
                : 'border-white/10 bg-surface-container/85 text-on-surface-variant hover:text-primary'
            }`}
          >
            EN
          </button>
          <button
            onClick={() => setLang('zh')}
            className={`px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider rounded-full border transition-all ${
              lang === 'zh'
                ? 'border-primary bg-primary/10 text-primary shadow-[0_0_10px_rgba(var(--primary-rgb),0.15)]'
                : 'border-white/10 bg-surface-container/85 text-on-surface-variant hover:text-primary'
            }`}
          >
            ZH
          </button>
        </div>

        <main className="w-full max-w-6xl overflow-hidden rounded-[32px] border border-white/10 bg-surface-container/70 shadow-[0_24px_80px_rgba(0,0,0,0.35)] backdrop-blur-xl">
          <div className="grid lg:grid-cols-[1.05fr_0.95fr]">
            <section className="relative hidden lg:flex min-h-[680px] flex-col justify-end overflow-hidden bg-gradient-to-br from-primary/85 via-primary/60 to-surface-container">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(255,255,255,0.24),_transparent_28%),radial-gradient(circle_at_bottom_right,_rgba(255,255,255,0.14),_transparent_36%)]" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#07111c] via-[#07111c]/55 to-transparent" />
              <div className="relative z-10 p-12 xl:p-14">
                <div className="inline-flex items-center rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-[10px] uppercase tracking-[0.35em] text-white font-bold">
                  {t('auth.heritagePreservation')}
                </div>
                <h1 className="mt-6 font-display-lg text-4xl font-semibold leading-tight text-white">
                  {t('auth.registerTitle')}
                </h1>
                <p className="mt-4 max-w-md text-sm leading-7 text-white/80">
                  {t('auth.registerDesc')}
                </p>
                <div className="mt-8 flex items-center gap-3 text-sm text-white/80">
                  <div className="flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-white/10">
                    <span className="material-symbols-outlined">diversity_3</span>
                  </div>
                  <div>
                    <p className="font-semibold text-white">{t('auth.secureLogin')}</p>
                    <p>{t('auth.registerWelcome')}</p>
                  </div>
                </div>
              </div>
            </section>

            <section className="flex items-center justify-center p-8 sm:p-10 lg:p-12">
              <div className="w-full max-w-[480px]">
                <div className="mb-8 text-center lg:text-left">
                  <div className="mb-4 inline-flex h-14 w-14 items-center justify-center rounded-2xl border border-primary/30 bg-primary/10 text-primary shadow-lg shadow-primary/10">
                    <span className="material-symbols-outlined text-3xl">person_add</span>
                  </div>
                  <h2 className="font-display-lg text-3xl font-semibold text-on-surface">{t('auth.registerTitle')}</h2>
                  <p className="mt-3 text-sm leading-6 text-on-surface-variant">
                    {t('auth.registerDesc')}
                  </p>
                </div>

                <form className="space-y-4" onSubmit={handleSubmit}>
                  <div className="space-y-2">
                    <label className="font-label-md text-[11px] uppercase tracking-[0.28em] text-on-surface-variant" htmlFor="fullName">
                      {t('profile.fullName')}
                    </label>
                    <input
                      required
                      id="fullName"
                      type="text"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder={t('auth.registerNamePlaceholder')}
                      className="w-full rounded-2xl border border-white/10 bg-surface/90 px-4 py-3.5 text-sm text-on-surface outline-none transition focus:border-primary focus:bg-surface-container"
                    />
                  </div>

                  <div className="grid gap-4 md:grid-cols-2">
                    <div className="space-y-2">
                      <label className="font-label-md text-[11px] uppercase tracking-[0.28em] text-on-surface-variant" htmlFor="email">
                        {t('profile.email')}
                      </label>
                      <input
                        required
                        id="email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="example@honviet.vn"
                        className="w-full rounded-2xl border border-white/10 bg-surface/90 px-4 py-3.5 text-sm text-on-surface outline-none transition focus:border-primary focus:bg-surface-container"
                      />
                    </div>

                    <div className="space-y-2">
                      <label className="font-label-md text-[11px] uppercase tracking-[0.28em] text-on-surface-variant" htmlFor="phone">
                        {t('profile.phone')}
                      </label>
                      <input
                        required
                        id="phone"
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder={t('auth.registerPhonePlaceholder')}
                        className="w-full rounded-2xl border border-white/10 bg-surface/90 px-4 py-3.5 text-sm text-on-surface outline-none transition focus:border-primary focus:bg-surface-container"
                      />
                    </div>
                  </div>

                  <div className="grid gap-4 md:grid-cols-2">
                    <div className="space-y-2">
                      <label className="font-label-md text-[11px] uppercase tracking-[0.28em] text-on-surface-variant" htmlFor="password">
                        {t('auth.passwordLabel')}
                      </label>
                      <div className="relative">
                        <input
                          required
                          id="password"
                          type={showPassword ? 'text' : 'password'}
                          value={password}
                          onChange={(e) => setPassword(e.target.value)}
                          placeholder={t('auth.passwordPlaceholder')}
                          className="w-full rounded-2xl border border-white/10 bg-surface/90 px-4 py-3.5 pr-12 text-sm text-on-surface outline-none transition focus:border-primary focus:bg-surface-container"
                        />
                        <button
                          type="button"
                          onClick={() => setShowPassword(!showPassword)}
                          className="absolute right-4 top-1/2 -translate-y-1/2 text-on-surface-variant/70 transition-colors hover:text-primary"
                        >
                          <span className="material-symbols-outlined text-lg">
                            {showPassword ? 'visibility' : 'visibility_off'}
                          </span>
                        </button>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label className="font-label-md text-[11px] uppercase tracking-[0.28em] text-on-surface-variant" htmlFor="confirmPassword">
                        {t('secConfirmPassword')}
                      </label>
                      <div className="relative">
                        <input
                          required
                          id="confirmPassword"
                          type={showConfirmPassword ? 'text' : 'password'}
                          value={confirmPassword}
                          onChange={(e) => setConfirmPassword(e.target.value)}
                          placeholder={t('auth.passwordPlaceholder')}
                          className="w-full rounded-2xl border border-white/10 bg-surface/90 px-4 py-3.5 pr-12 text-sm text-on-surface outline-none transition focus:border-primary focus:bg-surface-container"
                        />
                        <button
                          type="button"
                          onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                          className="absolute right-4 top-1/2 -translate-y-1/2 text-on-surface-variant/70 transition-colors hover:text-primary"
                        >
                          <span className="material-symbols-outlined text-lg">
                            {showConfirmPassword ? 'visibility' : 'visibility_off'}
                          </span>
                        </button>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 rounded-2xl border border-white/10 bg-surface/60 px-3 py-3">
                    <input
                      checked={termsAccepted}
                      onChange={(e) => setTermsAccepted(e.target.checked)}
                      className="mt-1 rounded border-on-surface-variant text-primary focus:ring-primary"
                      id="terms"
                      type="checkbox"
                    />
                    <label className="text-sm leading-6 text-on-surface-variant" htmlFor="terms">
                      {t('auth.registerAgree')}{' '}
                      <Link className="font-semibold text-primary hover:underline" to="/terms">
                        {t('legal.termsTitle')}
                      </Link>{' '}
                      {t('auth.registerAnd')}{' '}
                      <Link className="font-semibold text-primary hover:underline" to="/privacy">
                        {t('legal.privacyTitle')}
                      </Link>
                    </label>
                  </div>

                  <button
                    type="submit"
                    className="w-full rounded-2xl bg-gradient-to-r from-primary to-secondary px-4 py-3.5 font-label-md text-xs uppercase tracking-[0.3em] text-on-primary shadow-lg shadow-primary/20 transition hover:opacity-90 font-bold"
                  >
                    {t('auth.registerSubmit')}
                  </button>

                  <div className="relative flex items-center justify-center py-2">
                    <div className="absolute inset-0 flex items-center">
                      <div className="w-full border-t border-white/10"></div>
                    </div>
                    <span className="relative bg-surface-container/70 px-3 font-label-md text-[10px] uppercase tracking-[0.3em] text-on-surface-variant">
                      {t('auth.orSeparator')}
                    </span>
                  </div>

                  <div className="text-center">
                    <p className="font-body-md text-sm text-on-surface-variant">
                      {t('auth.registerHasAccount')}
                      <Link className="ml-1 font-semibold text-primary hover:underline font-bold" to="/login">
                        {t('auth.registerLoginNow')}
                      </Link>
                    </p>
                  </div>
                </form>
              </div>
            </section>
          </div>
        </main>
      </div>
    </div>
  );
}
