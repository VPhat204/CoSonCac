import React from 'react';
import { Link } from 'react-router-dom';
import { useAppearance } from '../features/info/hooks/useAppearance';
import { translations } from '../utils/translations';

export default function Footer() {
  const { lang } = useAppearance();
  const t = translations[lang] || translations.vi;
  return (
    <footer className="bg-surface-container-highest border-t border-outline">
      <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop py-12 grid grid-cols-1 md:grid-cols-4 gap-gutter">
        <div className="md:col-span-1">
          <h3 className="font-headline-md text-headline-md text-primary mb-6">Cổ Phong Các</h3>
          <p className="text-on-surface-variant font-body-md mb-6">
            {t.footDesc}
          </p>
          <div className="flex gap-4">
            <a className="w-10 h-10 border border-outline flex items-center justify-center hover:bg-secondary-fixed transition-colors" href="https://stitch.withgoogle.com" target="_blank" rel="noopener noreferrer">
              <span className="material-symbols-outlined text-primary">public</span>
            </a>
            <button type="button" aria-label="Open chat" className="w-10 h-10 border border-outline flex items-center justify-center hover:bg-secondary-fixed transition-colors">
              <span className="material-symbols-outlined text-primary">chat</span>
            </button>
          </div>
        </div>
        <div className="md:col-span-1">
          <h4 className="font-label-md text-label-md text-on-surface font-bold uppercase mb-6 tracking-wider">{t.footColls}</h4>
          <ul className="space-y-3">
            <li><Link className="text-on-surface-variant hover:text-secondary-fixed-variant transition-all font-label-md text-label-md" to="/costumes">{t.footTuong}</Link></li>
            <li><Link className="text-on-surface-variant hover:text-secondary-fixed-variant transition-all font-label-md text-label-md" to="/costumes">{t.footCheo}</Link></li>
            <li><Link className="text-on-surface-variant hover:text-secondary-fixed-variant transition-all font-label-md text-label-md" to="/costumes">{t.footCaiLuong}</Link></li>
            <li><Link className="text-on-surface-variant hover:text-secondary-fixed-variant transition-all font-label-md text-label-md" to="/costumes">{t.footAccs}</Link></li>
          </ul>
        </div>
        <div className="md:col-span-1">
          <h4 className="font-label-md text-label-md text-on-surface font-bold uppercase mb-6 tracking-wider">{t.footInfo}</h4>
          <ul className="space-y-3">
            <li><Link className="text-on-surface-variant hover:text-secondary-fixed-variant transition-all font-label-md text-label-md" to="/about">{t.footAbout}</Link></li>
            <li><Link className="text-on-surface-variant hover:text-secondary-fixed-variant transition-all font-label-md text-label-md" to="/tailoring">{t.footProcess}</Link></li>
            <li><Link className="text-on-surface-variant hover:text-secondary-fixed-variant transition-all font-label-md text-label-md" to="/privacy">{t.footPrivacy}</Link></li>
            <li><Link className="text-on-surface-variant hover:text-secondary-fixed-variant transition-all font-label-md text-label-md" to="/terms">{t.footTerms}</Link></li>
          </ul>
        </div>
        <div className="md:col-span-1">
          <h4 className="font-label-md text-label-md text-on-surface font-bold uppercase mb-6 tracking-wider">{t.footNewsletter}</h4>
          <p className="text-on-surface-variant text-label-md mb-4">{t.footNewsletterDesc}</p>
          <form className="flex" onSubmit={e => e.preventDefault()}>
            <input className="bg-surface border-outline focus:ring-secondary focus:border-secondary flex-grow px-4 py-2 text-label-md" placeholder={t.footEmailPlaceholder} type="email" />
            <button className="bg-primary text-white px-4 py-2 hover:bg-on-primary-fixed-variant transition-colors" type="submit">
              <span className="material-symbols-outlined">send</span>
            </button>
          </form>
        </div>
      </div>
      <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop py-6 border-t border-outline/30 flex flex-col md:flex-row justify-between items-center gap-4">
        <p className="text-on-surface-variant font-label-md text-label-md">© 2026 Cổ Phong Các. Preservation of Vietnamese Heritage.</p>
        <div className="flex gap-8 text-label-md text-on-surface-variant">
          <Link className="hover:underline" to="/terms">{t.footTermsLink}</Link>
          <Link className="hover:underline" to="/privacy">{t.footPrivacyLink}</Link>
        </div>
      </div>
    </footer>
  );
}
