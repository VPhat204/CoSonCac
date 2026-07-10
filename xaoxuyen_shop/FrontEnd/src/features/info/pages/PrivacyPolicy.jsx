import React from 'react';
import { useTranslation } from '../../../hooks/useTranslation';
import { useNavigate } from 'react-router-dom';

export default function PrivacyPolicy() {
  const { t } = useTranslation();
  const navigate = useNavigate();

  return (
    <div className="shop-page-container">
      <main className="min-h-screen">
        <section className="relative w-full py-24 px-margin-mobile md:px-margin-desktop bg-surface overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-full opacity-5 pointer-events-none">
            <div className="w-full h-full" style={{ backgroundImage: "radial-gradient(#840f16 0.5px, transparent 0.5px)", backgroundSize: "24px 24px" }}></div>
          </div>
          <div className="max-w-4xl mx-auto text-center relative z-10">
            <span className="font-label-md text-label-md text-primary tracking-[0.2em] uppercase mb-4 block">{t('privacy.tag')}</span>
            <h1 className="font-display-lg text-display-lg md:text-display-lg text-on-background mb-6">{t('privacy.title')}</h1>
            <p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl mx-auto">
              {t('privacy.intro')}
            </p>
          </div>
        </section>

        <section className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop pb-24">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter">
            <aside className="hidden md:block md:col-span-3 sticky top-32 h-fit">
              <nav className="space-y-4 border-l border-outline pl-6">
                <a className="block font-label-md text-label-md text-primary hover:text-secondary-fixed-dim transition-colors" href="#collection">{t('privacy.sec1Title').substring(3)}</a>
                <a className="block font-label-md text-label-md text-on-surface-variant hover:text-primary transition-colors" href="#usage">{t('privacy.sec2Title').substring(3)}</a>
                <a className="block font-label-md text-label-md text-on-surface-variant hover:text-primary transition-colors" href="#security">{t('privacy.sec3Title').substring(3)}</a>
                <a className="block font-label-md text-label-md text-on-surface-variant hover:text-primary transition-colors" href="#cookies">{t('privacy.sec4Title').substring(3)}</a>
                <a className="block font-label-md text-label-md text-on-surface-variant hover:text-primary transition-colors" href="#sharing">{t('privacy.sec5Title').substring(3)}</a>
                <a className="block font-label-md text-label-md text-on-surface-variant hover:text-primary transition-colors" href="#rights">{t('privacy.sec6Title').substring(3)}</a>
              </nav>
            </aside>

            <article className="md:col-span-9 space-y-16">
              <section className="scroll-reveal" id="collection">
                <div className="flex items-center space-x-4 mb-6">
                  <span className="material-symbols-outlined text-primary text-3xl" style={{ fontVariationSettings: "'FILL' 1" }}>inventory_2</span>
                  <h2 className="font-headline-lg text-headline-lg text-on-background">{t('privacy.sec1Title')}</h2>
                </div>
                <div className="space-y-4 text-on-surface-variant leading-relaxed">
                  <p>{t('privacy.sec1Desc')}</p>
                  <ul className="list-none space-y-3 pl-2">
                    <li className="flex items-start">
                      <span className="text-primary mr-3 mt-1 text-xs">◆</span>
                      <span dangerouslySetInnerHTML={{ __html: t('privacy.sec1Item1') }} />
                    </li>
                    <li className="flex items-start">
                      <span className="text-primary mr-3 mt-1 text-xs">◆</span>
                      <span dangerouslySetInnerHTML={{ __html: t('privacy.sec1Item2') }} />
                    </li>
                    <li className="flex items-start">
                      <span className="text-primary mr-3 mt-1 text-xs">◆</span>
                      <span dangerouslySetInnerHTML={{ __html: t('privacy.sec1Item3') }} />
                    </li>
                  </ul>
                </div>
              </section>
              <div className="motif-divider"><div className="motif-icon"></div></div>

              <section className="scroll-reveal" id="usage">
                <div className="flex items-center space-x-4 mb-6">
                  <span className="material-symbols-outlined text-primary text-3xl" style={{ fontVariationSettings: "'FILL' 1" }}>query_stats</span>
                  <h2 className="font-headline-lg text-headline-lg text-on-background">{t('privacy.sec2Title')}</h2>
                </div>
                <div className="glass-card p-8 space-y-4 text-on-surface-variant">
                  <p>{t('privacy.sec2Desc')}</p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-4">
                    <div className="border-b border-outline pb-4">
                      <h4 className="font-label-md text-primary mb-2 uppercase">{t('privacy.sec2Card1Title')}</h4>
                      <p className="text-sm">{t('privacy.sec2Card1Desc')}</p>
                    </div>
                    <div className="border-b border-outline pb-4">
                      <h4 className="font-label-md text-primary mb-2 uppercase">{t('privacy.sec2Card2Title')}</h4>
                      <p className="text-sm">{t('privacy.sec2Card2Desc')}</p>
                    </div>
                    <div className="border-b border-outline pb-4">
                      <h4 className="font-label-md text-primary mb-2 uppercase">{t('privacy.sec2Card3Title')}</h4>
                      <p className="text-sm">{t('privacy.sec2Card3Desc')}</p>
                    </div>
                    <div className="border-b border-outline pb-4">
                      <h4 className="font-label-md text-primary mb-2 uppercase">{t('privacy.sec2Card4Title')}</h4>
                      <p className="text-sm">{t('privacy.sec2Card4Desc')}</p>
                    </div>
                  </div>
                </div>
              </section>

              <section className="scroll-reveal" id="security">
                <div className="flex items-center space-x-4 mb-6">
                  <span className="material-symbols-outlined text-primary text-3xl" style={{ fontVariationSettings: "'FILL' 1" }}>encrypted</span>
                  <h2 className="font-headline-lg text-headline-lg text-on-background">{t('privacy.sec3Title')}</h2>
                </div>
                <div className="space-y-4 text-on-surface-variant">
                  <p>{t('privacy.sec3Desc')}</p>
                  <div className="bg-surface-container-low border border-primary p-6 relative">
                    <div className="absolute top-0 right-0 w-12 h-12 border-t-2 border-r-2 border-primary translate-x-2 -translate-y-2 pointer-events-none"></div>
                    <p className="font-body-md italic leading-relaxed">
                      {t('privacy.sec3Quote')}
                    </p>
                  </div>
                </div>
              </section>

              <section className="scroll-reveal" id="cookies">
                <div className="flex items-center space-x-4 mb-6">
                  <span className="material-symbols-outlined text-primary text-3xl" style={{ fontVariationSettings: "'FILL' 1" }}>cookie</span>
                  <h2 className="font-headline-lg text-headline-lg text-on-background">{t('privacy.sec4Title')}</h2>
                </div>
                <p className="text-on-surface-variant mb-4">{t('privacy.sec4Desc')}</p>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="p-4 border border-outline bg-white/50">
                    <h5 className="font-label-md text-on-background mb-1">{t('privacy.sec4Card1Title')}</h5>
                    <p className="text-xs text-on-surface-variant">{t('privacy.sec4Card1Desc')}</p>
                  </div>
                  <div className="p-4 border border-outline bg-white/50">
                    <h5 className="font-label-md text-on-background mb-1">{t('privacy.sec4Card2Title')}</h5>
                    <p className="text-xs text-on-surface-variant">{t('privacy.sec4Card2Desc')}</p>
                  </div>
                  <div className="p-4 border border-outline bg-white/50">
                    <h5 className="font-label-md text-on-background mb-1">{t('privacy.sec4Card3Title')}</h5>
                    <p className="text-xs text-on-surface-variant">{t('privacy.sec4Card3Desc')}</p>
                  </div>
                </div>
              </section>

              <section className="scroll-reveal" id="sharing">
                <div className="flex items-center space-x-4 mb-6">
                  <span className="material-symbols-outlined text-primary text-3xl" style={{ fontVariationSettings: "'FILL' 1" }}>share_reviews</span>
                  <h2 className="font-headline-lg text-headline-lg text-on-background">{t('privacy.sec5Title')}</h2>
                </div>
                <p className="text-on-surface-variant leading-relaxed">
                  <span dangerouslySetInnerHTML={{ __html: t('privacy.sec5Desc') }} />
                </p>
                <ul className="mt-4 space-y-3">
                  <li className="flex items-center space-x-3 text-on-surface-variant">
                    <span className="material-symbols-outlined text-secondary text-sm">check_circle</span>
                    <span>{t('privacy.sec5Item1')}</span>
                  </li>
                  <li className="flex items-center space-x-3 text-on-surface-variant">
                    <span className="material-symbols-outlined text-secondary text-sm">check_circle</span>
                    <span>{t('privacy.sec5Item2')}</span>
                  </li>
                  <li className="flex items-center space-x-3 text-on-surface-variant">
                    <span className="material-symbols-outlined text-secondary text-sm">check_circle</span>
                    <span>{t('privacy.sec5Item3')}</span>
                  </li>
                </ul>
              </section>

              <section className="scroll-reveal pb-12" id="rights">
                <div className="flex items-center space-x-4 mb-6">
                  <span className="material-symbols-outlined text-primary text-3xl" style={{ fontVariationSettings: "'FILL' 1" }}>person_check</span>
                  <h2 className="font-headline-lg text-headline-lg text-on-background">{t('privacy.sec6Title')}</h2>
                </div>
                <div className="bg-primary text-white p-8">
                  <p className="mb-6 opacity-90">{t('privacy.sec6Desc')}</p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                    <div className="flex space-x-4">
                      <div className="w-10 h-10 bg-white/20 flex items-center justify-center shrink-0">
                        <span className="material-symbols-outlined">edit</span>
                      </div>
                      <div>
                        <h5 className="font-label-md text-secondary-fixed mb-1">{t('privacy.sec6Card1Title')}</h5>
                        <p className="text-sm opacity-80">{t('privacy.sec6Card1Desc')}</p>
                      </div>
                    </div>
                    <div className="flex space-x-4">
                      <div className="w-10 h-10 bg-white/20 flex items-center justify-center shrink-0">
                        <span className="material-symbols-outlined">delete_forever</span>
                      </div>
                      <div>
                        <h5 className="font-label-md text-secondary-fixed mb-1">{t('privacy.sec6Card2Title')}</h5>
                        <p className="text-sm opacity-80">{t('privacy.sec6Card2Desc')}</p>
                      </div>
                    </div>
                    <div className="flex space-x-4">
                      <div className="w-10 h-10 bg-white/20 flex items-center justify-center shrink-0">
                        <span className="material-symbols-outlined">mail</span>
                      </div>
                      <div>
                        <h5 className="font-label-md text-secondary-fixed mb-1">{t('privacy.sec6Card3Title')}</h5>
                        <p className="text-sm opacity-80">{t('privacy.sec6Card3Desc')}</p>
                      </div>
                    </div>
                    <div className="flex space-x-4">
                      <div className="w-10 h-10 bg-white/20 flex items-center justify-center shrink-0">
                        <span className="material-symbols-outlined">contact_support</span>
                      </div>
                      <div>
                        <h5 className="font-label-md text-secondary-fixed mb-1">{t('privacy.sec6Card4Title')}</h5>
                        <p className="text-sm opacity-80">{t('privacy.sec6Card4Desc')}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </section>
            </article>
          </div>
        </section>

        <section className="bg-on-background py-16 px-margin-mobile md:px-margin-desktop text-center">
          <div className="max-w-2xl mx-auto space-y-6">
            <h3 className="font-headline-lg text-headline-lg text-secondary-fixed">{t('privacy.bottomTitle')}</h3>
            <p className="text-surface-container-lowest opacity-80">{t('privacy.bottomDesc')}</p>
            <div className="flex flex-col sm:flex-row justify-center gap-4 pt-4">
              <button className="bg-primary text-secondary-fixed px-8 py-3 font-label-md text-label-md uppercase tracking-wider hover:bg-surface-tint transition-colors">{t('privacy.bottomBtnEmail')}</button>
              <button onClick={() => navigate('/terms')} className="border border-secondary-fixed text-secondary-fixed px-8 py-3 font-label-md text-label-md uppercase tracking-wider hover:bg-secondary-fixed hover:text-on-background transition-colors">{t('privacy.bottomBtnTerms')}</button>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
