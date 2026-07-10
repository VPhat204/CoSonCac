import React from 'react';
import { Link } from 'react-router-dom';
import MotifDivider from '../../../components/MotifDivider';
import { useTranslation } from '../../../hooks/useTranslation';

export default function HomePage() {
  const { t } = useTranslation();
  return (
    <div className="shop-page-container">
      <section className="relative h-[921px] overflow-hidden bg-surface-dim">
        <div className="absolute inset-0">
          <img className="w-full h-full object-cover object-top opacity-90" alt="Tuồng performer in elaborate traditional costume" data-alt="A cinematic, high-detail portrait of a Vietnamese Tuồng opera performer in elaborate traditional costume. The attire features vibrant vermilion silk, intricate gold embroidery with dragon motifs, and a striking black and white face painting style. The lighting is dramatic, high-contrast chiaroscuro, highlighting the metallic gold threads against a soft-focus background of an ancient wooden theatre. The overall aesthetic is artisanal and heritage-focused, with a warm, museum-like quality." src="https://lh3.googleusercontent.com/aida-public/AB6AXuDRJepScfoqVEc814ExNF4qp8yMxhtDKKbhMnnZEJYjf0XwO9bC4ZHYeUkBZbOchQJJAodW7EWockwchx-zRiAXXnY4grgJu62A6R6MorSqNcPszC0iJnEwFN7OAh_5dIsBeAGDRgMQduHcHUWHlJAQ7hjbjNB8R0WDLAJhJpCFJCs05ohGzuhlVzzSUnjNzSyHlbOtS69Y6BaLZ5Uj0EbtfodlCczLXS8v66ckX1atrVZPAxdF8o8x7EfJM1ecoDdZa440sK2gXAGA" />
          <div className="absolute inset-0 bg-gradient-to-r from-surface/80 via-surface/20 to-transparent"></div>
        </div>
        <div className="relative z-10 h-full max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop flex flex-col justify-center items-start">
          <div className="max-w-2xl">
            <span className="inline-block text-secondary font-label-md text-label-md tracking-widest uppercase mb-4">
              {t('home.subtitle')}
            </span>
            <h1 className="font-display-lg text-display-lg text-primary mb-6 leading-tight">
              {t('home.title')}
            </h1>
            <p className="font-body-lg text-body-lg text-on-surface-variant mb-10 leading-relaxed border-l-2 border-primary pl-6">
              {t('home.desc')}
            </p>
            <div className="flex gap-4">
              <button className="btn-primary px-8 py-4 font-label-md text-label-md uppercase tracking-widest">
                {t('home.explore')}
              </button>
              <button className="border border-primary text-primary px-8 py-4 font-label-md text-label-md uppercase tracking-widest hover:bg-primary/5 transition-all">
                {t('home.story')}
              </button>
            </div>
          </div>
        </div>

        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex items-center gap-4">
          <div className="w-12 h-px bg-secondary/50"></div>
          <span className="text-label-md font-label-md text-secondary uppercase tracking-widest whitespace-nowrap">
            {t('home.scroll')}
          </span>
          <div className="w-12 h-px bg-secondary/50"></div>
        </div>
      </section>

      <section className="py-24 max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter items-stretch">
          <div className="md:col-span-7 flex flex-col justify-center">
            <h2 className="font-headline-lg text-headline-lg text-primary mb-8">
              {t('home.artTitle')}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              <div>
                <h4 className="font-label-md text-label-md text-secondary mb-3 uppercase tracking-wider">
                  {t('home.embroidery')}
                </h4>
                <p className="text-on-surface-variant leading-relaxed">
                  {t('home.embroideryDesc')}
                </p>
              </div>
              <div>
                <h4 className="font-label-md text-label-md text-secondary mb-3 uppercase tracking-wider">
                  {t('home.preservation')}
                </h4>
                <p className="text-on-surface-variant leading-relaxed">
                  {t('home.preservationDesc')}
                </p>
              </div>
            </div>
          </div>
          <div className="md:col-span-5 relative aspect-[4/5] border border-primary/20 p-4">
            <div className="w-full h-full overflow-hidden bg-surface-container">
              <img className="w-full h-full object-cover" alt="Traditional embroidery on silk fabric" data-alt="A close-up, macro shot of a needle and gold silk thread working through a deep red satin fabric. The embroidery shows a partially finished dragon's eye with intricate layers of gold and orange threads. The lighting is soft and natural, emphasizing the texture of the silk fibers and the metallic sheen of the gold. The style is minimalist and high-end, focusing on the tactile nature of traditional Vietnamese craftsmanship." src="https://lh3.googleusercontent.com/aida-public/AB6AXuCeCGX7wfW9PqyMaT7nmSFvoJjZR1HHgzC5xqxMP0WjRAipmCFD4-V-TjUuKUkdSPWynHaMBpNvsvcmhAVeQxNbM1d9VxWtJl7YKSEgB2VRO5eDZTir1Uu5J--a_sPGagT-JwwQjcQJ_yE3x6dXkfYlHFLnzLNso-EoaM0zh3572QVdSWEb0t4SngDJ8U5SL3sSKWy3els5lxlT72GR2gmoAwFFYOz7YcdQLRYIkYBPbEJc6AEBC8IGpHCb_-YVpGyprtz6C-xLUGh6" />
            </div>
            <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-primary flex items-center justify-center text-secondary-fixed">
              <span className="material-symbols-outlined text-5xl" style={{ fontVariationSettings: "'FILL' 1" }}>stars</span>
            </div>
          </div>
        </div>
      </section>
      <MotifDivider icon="center_focus_strong" />

      <section className="py-12 max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop">
        <div className="flex justify-between items-end mb-12">
          <div>
            <span className="text-secondary font-label-md text-label-md uppercase tracking-widest mb-2 block">
              {t('home.curatedCat')}
            </span>
            <h2 className="font-headline-lg text-headline-lg text-primary">
              {t('home.artColls')}
            </h2>
          </div>
          <Link className="text-on-surface-variant font-label-md text-label-md border-b border-on-surface-variant hover:text-primary transition-colors" to="/costumes">
            {t('home.viewAll')}
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter">
          {[
            {
              id: 1,
              title: t('home.tuongTitle'),
              image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAHABfXBD2K0vyBBaN3XysNcH1LLeQ1mTwu-Pm4LwNy7-kZZNhIslRlqcRCOX3R_1IPOfUk1iVKtqS8tbHITLXOoBgXNgQu5dUoDmF1YOPKtG4ojhWiI7rkI3wf5RW-pW0xkdG6nHXpmQkvqkVHpOgxNjnv-6dZaX8MreWFTfxprhxg1jD6HeoYFmrfR-f2JQD-M6J4pCsIfL2IUYfDIi9_X3cZ5Y_GggvYv4jcaawDen00vS1TjbLPsq92IEUk09gqG2mpmifHs6wR",
              description: t('home.tuongDesc')
            },
            {
              id: 2,
              title: t('home.cheoTitle'),
              image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAGGNQ6jiO9x95-vgyMiy5oXHdPD0XgsfGiWb9zqUMKv1-wNqnlsTCbIRyGl9oXH-ZBVF5Wf0DhUq4g2OEg7wCraI3J6Fk42MhgljjuThDRmVKjZwEbqHONdcZqP1n30RDvEtlvekRWipR492h7ji0VRSHD5h7TXfHitCfsNg1SAX6x7lqy9KeZjn8-z-UwW0liflYMR3wZbKlY2clHml-HQp2tbKAajITs92oepphqcuyqjAdQnhOlLsJX0A_Xm8aptdcs34b6B_52",
              description: t('home.cheoDesc')
            },
            {
              id: 3,
              title: t('home.caiLuongTitle'),
              image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCoCJsPHTe7BG1xrJ31W2y_rR8t6NZ88yML8zo8r1okWB58bGZ-J6AKoUqMzBSuIIPo57fNvaZoYQUXy4v_dwKOHxJzoOYApU2GOqn1SXFRIa0F4Ox8I1S7Tm8aMittbDzRwAi49LTX3eYO22CSeD7KXpuVQMSF3CIP4HxFvZ581zJL5MWiQlUl--j3sIamYh7KhHm3_MaQfdusT9f2-eSyKqCvdIoCG1dYC9pEkxSOpnLHE0M2msgFpLwvouR6GtbKilV5_1kVxXge",
              description: t('home.caiLuongDesc')
            }
          ].map(collection => (
            <Link 
              key={collection.id} 
              to={`/costumes?categoryId=${collection.id}`}
              className="group border border-outline hover:border-primary transition-all duration-300 flex flex-col h-full bg-surface"
            >
              <div className="w-full aspect-[4/3] overflow-hidden border-b border-outline">
                <img 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 matte-img" 
                  src={collection.image} 
                  alt={collection.title} 
                />
              </div>
              <div className="p-6 flex-grow flex flex-col justify-between">
                <div>
                  <h3 className="font-headline-md text-headline-md text-primary mb-2 group-hover:text-secondary transition-colors uppercase tracking-wide">
                    {collection.title}
                  </h3>
                  <p className="text-on-surface-variant font-body-md text-sm leading-relaxed mb-6">
                    {collection.description}
                  </p>
                </div>
                <span className="font-label-md text-primary group-hover:text-secondary transition-colors uppercase tracking-widest text-xs font-bold inline-flex items-center gap-1.5 mt-auto">
                  {t('home.exploreTreasures')}
                  <span className="material-symbols-outlined text-sm">trending_flat</span>
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="py-24 bg-surface-container-high overflow-hidden">
        <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
          <div className="relative">
            <div className="border border-primary p-6 relative z-10">
              <img className="w-full aspect-square object-cover" alt="Artisan workbench with silk threads and tools" data-alt="An overhead shot of an artisan's workbench at Cổ Phong Các. Scattered across the aged wood are spools of vibrant silk thread in shades of vermilion, gold, and turquoise, alongside antique scissors, various needles, and a hand-drawn sketch of a traditional costume motif on yellowed paper. The atmosphere is quiet, focused, and deeply rooted in tradition, with warm afternoon sunlight filtering through a window." src="https://lh3.googleusercontent.com/aida-public/AB6AXuBepMXPg35N5poLLtVgq1bPSEuUJxVydAQBlZfrva-mDVNa-WuBffW1q7ihmDaGSN2vh4x7b_S1E-PKO0QOG4U8ZyPiJmP_KoOFfoFhTAFcsj6pVOEQa4rBdlFxkVjzvCVNwXMIv8XM59Vd_5JWVD3SjT0bWpxHs4TjNfGQUIzTYkDbsOX6QHmx5hetZI0SmcQCWeplqV-vGI65hTMDIJO_12sy3-Qzl5NWFSZ7QcsEwWBPmDs4aaVPXiUQhENtdtp4JFbRhNAf-NLO" />
            </div>
            <div className="absolute -top-12 -left-12 text-primary/10 select-none hidden lg:block">
              <span className="material-symbols-outlined text-[200px]">edit_note</span>
            </div>
          </div>
          <div>
            <h2 className="font-headline-lg text-headline-lg text-primary mb-6">
              {t('home.meticulousTitle')}
            </h2>
            <p className="font-body-lg text-body-lg text-on-surface-variant mb-8">
              {t('home.meticulousDesc')}
            </p>
            <ul className="space-y-6">
              <li className="flex items-start gap-4">
                <span className="material-symbols-outlined text-secondary mt-1">verified_user</span>
                <div>
                  <strong className="block text-on-surface font-semibold">
                    {t('home.premiumMaterials')}
                  </strong>
                  <p className="text-on-surface-variant">
                    {t('home.premiumMaterialsDesc')}
                  </p>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <span className="material-symbols-outlined text-secondary mt-1">brush</span>
                <div>
                  <strong className="block text-on-surface font-semibold">
                    {t('home.heritageArtisans')}
                  </strong>
                  <p className="text-on-surface-variant">
                    {t('home.heritageArtisansDesc')}
                  </p>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <span className="material-symbols-outlined text-secondary mt-1">history_edu</span>
                <div>
                  <strong className="block text-on-surface font-semibold">
                    {t('home.historicallyAccurate')}
                  </strong>
                  <p className="text-on-surface-variant">
                    {t('home.historicallyAccurateDesc')}
                  </p>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
}
