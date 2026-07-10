import React from 'react';
import { Link } from 'react-router-dom';
import { useForgotPassword } from '../hooks/useForgotPassword';
import { useTranslation } from '../../../hooks/useTranslation';

export default function ForgotPassword() {
  const { t, lang, setLang } = useTranslation();
  const { email, setEmail, handleSubmit } = useForgotPassword();

  return (
    <div className="min-h-screen bg-background text-on-surface font-body-md relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(98,130,255,0.18),_transparent_28%),radial-gradient(circle_at_bottom_right,_rgba(45,212,191,0.18),_transparent_38%)]" />
      <div className="relative flex min-h-screen flex-col items-center justify-center px-margin-mobile py-10 md:px-margin-desktop">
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

        <Link
          className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-surface-container/80 px-3 py-2 text-[11px] uppercase tracking-[0.28em] text-on-surface-variant backdrop-blur transition-colors hover:text-primary"
          to="/login"
        >
          <span className="material-symbols-outlined text-base">arrow_back</span>
          {t('auth.forgotBack')}
        </Link>

        <main className="w-full max-w-lg rounded-[32px] border border-white/10 bg-surface-container/70 p-8 shadow-[0_24px_80px_rgba(0,0,0,0.28)] backdrop-blur-xl md:p-12">
          <div className="text-center">
            <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl border border-primary/30 bg-primary/10 text-primary">
              <span className="material-symbols-outlined text-3xl">lock_reset</span>
            </div>
            <h1 className="font-display-lg text-3xl font-semibold text-on-surface">{t('auth.forgotTitle')}</h1>
            <p className="mx-auto mt-3 max-w-md text-sm leading-7 text-on-surface-variant">
              {t('auth.forgotWelcome')}
            </p>
          </div>

          <form onSubmit={handleSubmit} className="mt-8 space-y-6" id="forgotPasswordForm">
            <div className="space-y-2">
              <label className="font-label-md text-[11px] uppercase tracking-[0.28em] text-on-surface-variant" htmlFor="email">
                {t('auth.forgotEmailLabel')}
              </label>
              <input
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full rounded-2xl border border-white/10 bg-surface/90 px-4 py-3.5 text-sm text-on-surface outline-none transition focus:border-primary focus:bg-surface-container"
                id="email"
                name="email"
                placeholder={t('auth.forgotEmailPlaceholder')}
                required
                type="email"
              />
            </div>

            <button
              className="flex w-full items-center justify-center gap-3 rounded-2xl bg-gradient-to-r from-primary to-secondary px-4 py-3.5 font-label-md text-xs uppercase tracking-[0.3em] text-on-primary shadow-lg shadow-primary/20 transition hover:opacity-90 font-bold"
              type="submit"
            >
              <span>{t('auth.forgotSubmit')}</span>
              <span className="material-symbols-outlined text-base">arrow_forward</span>
            </button>
          </form>

          <div className="mt-8 text-center text-sm text-on-surface-variant">
            {t('auth.noAccount')}
            <Link className="ml-1 font-semibold text-primary hover:underline font-bold" to="/register">
              {t('auth.registerNow')}
            </Link>
          </div>
        </main>
      </div>
    </div>
  );
}
