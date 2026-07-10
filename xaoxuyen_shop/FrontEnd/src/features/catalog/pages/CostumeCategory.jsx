import React from 'react';
import ProductCard from '../../../components/ProductCard';
import { useCostumeCategory } from '../hooks/useCostumeCategory';
import { useTranslation } from '../../../hooks/useTranslation';

export default function CostumeCategory() {
  const { t } = useTranslation();
  const {
    costumes,
    categories,
    selectedCategory,
    selectedRoles,
    selectedMaterials,
    setSelectedMaterials,
    sortBy,
    setSortBy,
    loading,
    visibleRolesCount,
    setVisibleRolesCount,
    visibleMaterialsCount,
    setVisibleMaterialsCount,
    selectedRating,
    setSelectedRating,
    currentPage,
    setCurrentPage,
    PRODUCTS_PER_PAGE,
    handleCategoryChange,
    handleRoleChange
  } = useCostumeCategory();

  const handleMaterialChange = (material) => {
    setSelectedMaterials(prev =>
      prev.includes(material) ? prev.filter(m => m !== material) : [...prev, material]
    );
  };

  // Extract unique roles and materials dynamically from loaded products
  const uniqueRoles = [...new Set(costumes.map(item => item.role_info).filter(Boolean))].sort();
  const uniqueMaterials = [...new Set(costumes.map(item => item.material).filter(Boolean))].sort();

  // Local filter for extra details if necessary
  const filteredCostumes = costumes.filter(item => {
    const roleMatch = selectedRoles.length === 0 || selectedRoles.includes(item.role_info);
    const materialMatch = selectedMaterials.length === 0 || selectedMaterials.includes(item.material);

    const ratingVal = item.rating ? parseFloat(item.rating) : 0;
    const ratingMatch = selectedRating === 0 || ratingVal >= selectedRating;

    return roleMatch && materialMatch && ratingMatch;
  });

  const totalPages = Math.ceil(filteredCostumes.length / PRODUCTS_PER_PAGE);
  const startIndex = (currentPage - 1) * PRODUCTS_PER_PAGE;
  const paginatedCostumes = filteredCostumes.slice(startIndex, startIndex + PRODUCTS_PER_PAGE);

  return (
    <div className="min-h-screen bg-background text-on-surface font-body-md silk-texture">
      <main className="flex-grow max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop py-12 relative w-full">
        {/* Motif Corner Decorations */}
        <div className="motif-corner absolute top-0 left-0 w-32 h-32 opacity-40"></div>
        <div className="motif-corner absolute bottom-0 right-0 w-32 h-32 opacity-40 rotate-180"></div>

        {/* Header Section */}
        <section className="mb-12">
          <div className="flex items-center gap-4 mb-4">
            <span className="h-px w-12 bg-primary"></span>
            <span className="font-label-md text-primary tracking-widest">{t('catalog.categorySub')}</span>
          </div>
          <h2 className="font-display-lg text-display-lg text-primary mb-6">{t('catalog.categoryTitle')}</h2>
          <p className="max-w-2xl text-on-surface-variant font-body-lg text-body-lg">
            {t('catalog.categorySubtitle')}
          </p>
        </section>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter">
          {/* Sidebar Filters */}
          <aside className="lg:col-span-3 space-y-8">
            <div>
              <h3 className="font-headline-md text-headline-md text-primary mb-4 border-b border-outline pb-2">{t('catalog.categoryHeader')}</h3>
              <div className="space-y-3">
                <label className="flex items-center gap-3 cursor-pointer group">
                  <input
                    type="radio"
                    name="category"
                    checked={selectedCategory === ''}
                    onChange={() => handleCategoryChange('')}
                    className="text-primary focus:ring-primary border-on-background"
                  />
                  <span className="font-label-md text-on-surface group-hover:text-primary transition-colors">{t('catalog.filterAll')}</span>
                </label>
                {categories.map(cat => (
                  <label key={cat.id} className="flex items-center gap-3 cursor-pointer group">
                    <input
                      type="radio"
                      name="category"
                      checked={selectedCategory === String(cat.id)}
                      onChange={() => handleCategoryChange(String(cat.id))}
                      className="text-primary focus:ring-primary border-on-background"
                    />
                    <span className="font-label-md text-on-surface group-hover:text-primary transition-colors">{cat.name}</span>
                  </label>
                ))}
              </div>
            </div>

            <div>
              <h3 className="font-headline-md text-headline-md text-primary mb-4 border-b border-outline pb-2">{t('catalog.roleHeader')}</h3>
              <div className="space-y-3">
                {uniqueRoles.slice(0, visibleRolesCount).map(role => (
                  <label key={role} className="flex items-center gap-3 cursor-pointer group">
                    <input
                      type="checkbox"
                      checked={selectedRoles.includes(role)}
                      onChange={() => handleRoleChange(role)}
                      className="form-checkbox text-primary border-outline focus:ring-primary rounded-none"
                    />
                    <span className="font-label-md text-on-surface group-hover:text-primary transition-colors">{role}</span>
                  </label>
                ))}
                {uniqueRoles.length > visibleRolesCount && (
                  <button
                    onClick={() => setVisibleRolesCount(prev => prev + 5)}
                    className="text-xs text-primary hover:text-secondary font-bold transition-colors mt-1 block"
                  >
                    {t('catalog.seeMore')} (+{uniqueRoles.length - visibleRolesCount > 5 ? 5 : uniqueRoles.length - visibleRolesCount})
                  </button>
                )}
              </div>
            </div>

            <div>
              <h3 className="font-headline-md text-headline-md text-primary mb-4 border-b border-outline pb-2">{t('catalog.materialHeader')}</h3>
              <div className="space-y-3">
                {uniqueMaterials.slice(0, visibleMaterialsCount).map(material => (
                  <label key={material} className="flex items-center gap-3 cursor-pointer group">
                    <input
                      type="checkbox"
                      checked={selectedMaterials.includes(material)}
                      onChange={() => handleMaterialChange(material)}
                      className="form-checkbox text-primary border-outline focus:ring-primary rounded-none"
                    />
                    <span className="font-label-md text-on-surface group-hover:text-primary transition-colors">{material}</span>
                  </label>
                ))}
                {uniqueMaterials.length > visibleMaterialsCount && (
                  <button
                    onClick={() => setVisibleMaterialsCount(prev => prev + 5)}
                    className="text-xs text-primary hover:text-secondary font-bold transition-colors mt-1 block"
                  >
                    {t('catalog.seeMore')} (+{uniqueMaterials.length - visibleMaterialsCount > 5 ? 5 : uniqueMaterials.length - visibleMaterialsCount})
                  </button>
                )}
              </div>
            </div>

            <div>
              <h3 className="font-headline-md text-headline-md text-primary mb-4 border-b border-outline pb-2">{t('catalog.ratingHeader')}</h3>
              <div className="space-y-3">
                {[
                  { value: 0, label: t('catalog.ratingAll') },
                  { value: 5, label: t('catalog.rating5') },
                  { value: 4, label: t('catalog.rating4') },
                  { value: 3, label: t('catalog.rating3') },
                  { value: 2, label: t('catalog.rating2') },
                  { value: 1, label: t('catalog.rating1') },
                ].map(rateOpt => (
                  <label key={rateOpt.value} className="flex items-center gap-3 cursor-pointer group">
                    <input
                      type="radio"
                      name="ratingFilter"
                      checked={selectedRating === rateOpt.value}
                      onChange={() => setSelectedRating(rateOpt.value)}
                      className="text-primary focus:ring-primary border-on-background"
                    />
                    <span className="font-label-md text-on-surface group-hover:text-primary transition-colors flex items-center gap-1">
                      {rateOpt.label}
                      {rateOpt.value > 0 && (
                        <span className="material-symbols-outlined text-secondary text-sm" style={{ fontVariationSettings: "'FILL' 1" }}></span>
                      )}
                    </span>
                  </label>
                ))}
              </div>
            </div>

            <div className="bg-surface-container p-6 border border-outline/20">
              <h4 className="font-headline-md text-headline-md text-secondary mb-2 italic text-sm">{t('catalog.artisanNoteTitle')}</h4>
              <p className="text-on-surface-variant font-label-md leading-relaxed italic">
                {t('catalog.artisanNoteQuote')}
              </p>
            </div>
          </aside>

          {/* Product Grid */}
          <div className="lg:col-span-9">
            <div className="flex justify-between items-center mb-8 border-b border-outline-variant pb-4">
              <span className="font-label-md text-on-surface-variant">{t('catalog.displayCount').replace('{count}', filteredCostumes.length)}</span>
              <div className="flex items-center gap-2">
                <span className="font-label-md text-on-surface">{t('catalog.sortBy')}</span>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="bg-transparent border-none focus:ring-0 font-label-md text-primary cursor-pointer"
                >
                  <option value="popular">{t('catalog.sortPopular')}</option>
                  <option value="price-asc">{t('catalog.sortPriceAsc')}</option>
                  <option value="price-desc">{t('catalog.sortPriceDesc')}</option>
                </select>
              </div>
            </div>

            {loading ? (
              <div className="text-center py-24">
                <span className="material-symbols-outlined text-5xl text-primary animate-spin mb-4 block">sync</span>
                <p className="font-headline-md text-headline-md text-primary">{t('catalog.loading')}</p>
              </div>
            ) : filteredCostumes.length === 0 ? (
              <div className="text-center py-24 border border-outline/30 p-12 bg-surface-container-low">
                <span className="material-symbols-outlined text-5xl text-outline/50 mb-4 block">search_off</span>
                <p className="font-headline-md text-headline-md text-primary">{t('catalog.notFound')}</p>
                <p className="text-on-surface-variant mt-2 text-body-md">{t('catalog.notFoundDesc')}</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-gutter">
                {paginatedCostumes.map(costume => (
                  <ProductCard
                    key={costume.id}
                    id={costume.id}
                    name={costume.name}
                    tag={costume.category_name}
                    image={costume.main_image}
                    price={costume.price ? parseFloat(costume.price) : 0}
                    rating={costume.rating}
                    material={costume.material}
                  />
                ))}
              </div>
            )}

            {/* Pagination */}
            {totalPages >= 1 && (
              <div className="mt-16 flex justify-center items-center gap-2">
                <button
                  disabled={currentPage === 1}
                  onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
                  className="w-10 h-10 flex items-center justify-center border border-outline hover:bg-primary hover:text-white transition-colors disabled:opacity-40 disabled:hover:bg-transparent disabled:hover:text-on-surface"
                >
                  <span className="material-symbols-outlined scale-75">chevron_left</span>
                </button>

                {Array.from({ length: totalPages }, (_, idx) => idx + 1).map((pageNum) => (
                  <button
                    key={pageNum}
                    onClick={() => setCurrentPage(pageNum)}
                    className={`w-10 h-10 flex items-center justify-center border transition-all font-bold ${currentPage === pageNum
                        ? 'border-primary bg-primary text-white'
                        : 'border-outline hover:bg-primary hover:text-white'
                      }`}
                  >
                    {pageNum}
                  </button>
                ))}

                <button
                  disabled={currentPage === totalPages}
                  onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
                  className="w-10 h-10 flex items-center justify-center border border-outline hover:bg-primary hover:text-white transition-colors disabled:opacity-40 disabled:hover:bg-transparent disabled:hover:text-on-surface"
                >
                  <span className="material-symbols-outlined scale-75">chevron_right</span>
                </button>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}