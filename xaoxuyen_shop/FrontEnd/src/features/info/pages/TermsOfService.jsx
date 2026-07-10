import React from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from '../../../hooks/useTranslation';

export default function TermsOfService() {
  const { t } = useTranslation();

  return (
    <div className="shop-page-container">
      <nav className="w-full top-0 bg-surface border-b border-on-background sticky z-50">
        <div className="flex justify-between items-center w-full px-margin-mobile md:px-margin-desktop py-4 max-w-container-max mx-auto">
          <Link className="font-headline-md text-headline-md text-primary uppercase tracking-widest cursor-pointer active:opacity-70" to="/">
            {t('navBrand') || 'Hồn Việt Phục Trang'}
          </Link>

          <div className="hidden md:flex items-center gap-8">
            <Link className="font-label-md text-label-md text-on-surface hover:text-secondary transition-colors duration-300 cursor-pointer" to="/costumes">{t('terms.navTuong')}</Link>
            <Link className="font-label-md text-label-md text-on-surface hover:text-secondary transition-colors duration-300 cursor-pointer" to="/costumes">{t('terms.navCheo')}</Link>
            <Link className="font-label-md text-label-md text-on-surface hover:text-secondary transition-colors duration-300 cursor-pointer" to="/costumes">{t('terms.navCaiLuong')}</Link>
            <Link className="font-label-md text-label-md text-on-surface hover:text-secondary transition-colors duration-300 cursor-pointer" to="/tailoring">{t('navBespoke') || 'Atelier'}</Link>
            <Link className="font-label-md text-label-md text-on-surface hover:text-secondary transition-colors duration-300 cursor-pointer" to="/costumes">{t('catalog.breadcrumbCollection')}</Link>
          </div>

          <div className="flex items-center gap-6">
            <Link to="/cart">
              <span className="material-symbols-outlined text-primary cursor-pointer hover:text-secondary transition-colors duration-300" data-icon="shopping_bag">shopping_bag</span>
            </Link>
            <Link to="/profile">
              <span className="material-symbols-outlined text-primary cursor-pointer hover:text-secondary transition-colors duration-300" data-icon="person">person</span>
            </Link>
          </div>
        </div>
      </nav>

      <main className="flex-grow w-full max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop py-16">
        <article className="max-w-3xl mx-auto legal-content">
          <section className="mb-12" id="introduction">
            <h2 className="font-headline-lg text-headline-lg text-on-background">{t('terms.sec1Title')}</h2>
            <div className="font-body-lg text-body-lg text-on-surface-variant">
              <p>{t('terms.sec1Desc')}</p>
              <p>{t('terms.sec1Desc2')}</p>
            </div>
          </section>

          <div className="flex items-center justify-center my-12 opacity-30">
            <div className="flex-grow h-px bg-outline"></div>
            <span className="mx-4 material-symbols-outlined text-primary" data-icon="auto_awesome">auto_awesome</span>
            <div className="flex-grow h-px bg-outline"></div>
          </div>

          <section className="mb-12" id="intellectual-property">
            <h2 className="font-headline-lg text-headline-lg text-on-background">{t('terms.sec2Title')}</h2>
            <div className="font-body-lg text-body-lg text-on-surface-variant">
              <p>{t('terms.sec2Desc')}</p>
            </div>
          </section>

          <section className="mb-12" id="ordering-payments">
            <h2 className="font-headline-lg text-headline-lg text-on-background">{t('terms.sec3Title')}</h2>
            <div className="font-body-lg text-body-lg text-on-surface-variant">
              <p>{t('terms.sec3Desc')}</p>
              <ul className="list-disc pl-6 space-y-2 mb-4">
                <li>{t('terms.sec3Item1')}</li>
                <li>{t('terms.sec3Item2')}</li>
              </ul>
            </div>
          </section>

          <section className="mb-12 p-8 border border-outline bg-surface-container-low" id="custom-tailoring">
            <div className="flex items-start gap-4 mb-4">
              <span className="material-symbols-outlined text-primary text-3xl" data-icon="architecture">architecture</span>
              <h2 className="font-headline-lg text-headline-lg text-on-background !mt-0 !border-0 !p-0">{t('terms.sec4Title')}</h2>
            </div>
            <div className="font-body-lg text-body-lg text-on-surface-variant italic">
              <p>{t('terms.sec4Desc')}</p>
              <p>{t('terms.sec4Desc2')}</p>
            </div>
          </section>

          <section className="mb-12" id="shipping-returns">
            <h2 className="font-headline-lg text-headline-lg text-on-background">{t('terms.sec5Title')}</h2>
            <div className="font-body-lg text-body-lg text-on-surface-variant">
              <p>{t('terms.sec5Desc')}</p>
              <ul className="space-y-4">
                <li className="flex gap-4">
                  <span className="material-symbols-outlined text-secondary" data-icon="local_shipping">local_shipping</span>
                  <span>{t('terms.sec5Item1')}</span>
                </li>
                <li className="flex gap-4">
                  <span className="material-symbols-outlined text-secondary" data-icon="assignment_return">assignment_return</span>
                  <span>{t('terms.sec5Item2')}</span>
                </li>
              </ul>
            </div>
          </section>

          <section className="mb-12" id="limitation-liability">
            <h2 className="font-headline-lg text-headline-lg text-on-background">{t('terms.sec6Title')}</h2>
            <div className="font-body-lg text-body-lg text-on-surface-variant">
              <p>{t('terms.sec6Desc')}</p>
            </div>
          </section>

          <div className="traditional-border-top mt-20 pt-8 text-center opacity-60">
            <p className="font-label-md text-label-md uppercase tracking-widest">{t('legal.traditionalMotto')}</p>
          </div>
        </article>
      </main>

      <button title={t('legal.backToTop')} className="fixed bottom-8 right-8 w-12 h-12 bg-primary text-white flex items-center justify-center shadow-lg transition-all transform translate-y-24 opacity-0 hover:bg-secondary" id="backToTop">
        <span className="material-symbols-outlined" data-icon="arrow_upward">arrow_upward</span>
      </button>
    </div>
  );
}
