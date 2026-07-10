import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCostumeDetail } from '../hooks/useCostumeDetail';
import { useTranslation } from '../../../hooks/useTranslation';
import message from '../../../utils/message';

export default function CostumeDetail() {
  const { t, lang } = useTranslation();
  const navigate = useNavigate();
  const {
    product,
    loading,
    selectedSize,
    setSelectedSize,
    quantity,
    setQuantity,
    showToast,
    isFavorite,
    reviews,
    newRating,
    setNewRating,
    newComment,
    setNewComment,
    submittingReview,
    handleAddToCart,
    handleToggleWishlist,
    handleSubmitReview
  } = useCostumeDetail();

  const DEFAULT_SIZES = ['S', 'M', 'L', 'XL'];

  const renderStars = (num) => {
    const stars = [];
    for (let i = 1; i <= 5; i++) {
      stars.push(
        <span
          key={i}
          className={`material-symbols-outlined text-sm ${i <= num ? 'text-secondary' : 'text-outline/45'
            }`}
          style={{ fontVariationSettings: i <= num ? "'FILL' 1" : "'FILL' 0" }}
        >
          star
        </span>
      );
    }
    return <span className="flex items-center gap-0.5">{stars}</span>;
  };

  const getImageUrl = (url) => {
    if (!url) return '';
    if (url.startsWith('http') || url.startsWith('data:')) return url;
    return `http://localhost:5000/uploads/${url}`;
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <span className="material-symbols-outlined text-5xl text-primary animate-spin mb-4 block">sync</span>
          <p className="font-headline-md text-headline-md text-primary">{t('catalog.loadingDetail')}</p>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center p-12 text-center">
        <div>
          <span className="material-symbols-outlined text-6xl text-outline mb-4 block">explore_off</span>
          <h2 className="font-headline-lg text-primary mb-4">{t('catalog.detailNotFound')}</h2>
          <p className="text-on-surface-variant mb-6">{t('catalog.detailNotFoundDesc')}</p>
          <Link to="/costumes" className="bg-primary text-white font-label-md uppercase tracking-wider px-6 py-3 hover:bg-primary-container transition-colors">{t('catalog.backToCatalog')}</Link>
        </div>
      </div>
    );
  }

  const imgs = product.images || [];
  const mainImg = imgs.find(img => img.is_main === 1) || imgs[0] || {};
  const childImgs = imgs.filter(img => img.is_main !== 1);

  return (
    <div className="min-h-screen bg-background text-on-surface font-body-md">
      <main className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop py-12">
        {/* Toast Alert */}
        {showToast && (
          <div className="fixed bottom-10 right-10 z-50 bg-surface border border-primary/30 shadow-2xl px-6 py-4 flex items-center gap-3 transition-all duration-300">
            <span className="material-symbols-outlined text-secondary">check_circle</span>
            <div className="font-label-md">
              <p className="font-bold text-sm">{t('catalog.toastAdded')}</p>
              <Link to="/cart" className="underline text-primary hover:text-secondary transition-colors text-xs">
                {t('catalog.toastViewCart')}
              </Link>
            </div>
          </div>
        )}

        {/* Breadcrumbs */}
        <nav className="mb-8 flex items-center gap-2 font-label-md text-on-surface-variant">
          <Link className="hover:text-primary transition-colors" to="/">{t('navHome')}</Link>
          <span className="material-symbols-outlined text-[14px]">chevron_right</span>
          <Link className="hover:text-primary transition-colors" to="/costumes">{t('catalog.breadcrumbCollection')}</Link>
          <span className="material-symbols-outlined text-[14px]">chevron_right</span>
          <span className="text-on-surface">{product.name}</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter items-start">
          {/* Left Column: Image Gallery */}
          <div className="lg:col-span-7 grid grid-cols-1 gap-4">
            <div className="relative aspect-[3/4] overflow-hidden border border-on-surface-variant/20 bg-surface-container-low group">
              {mainImg.image_url ? (
                <img
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  src={getImageUrl(mainImg.image_url)}
                  alt={product.name}
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center bg-surface-container-low">
                  <span className="material-symbols-outlined text-7xl text-outline/30">style</span>
                </div>
              )}
              <div className="absolute top-4 left-4">
                <span className="bg-primary text-white px-3 py-1 font-label-md uppercase tracking-widest text-[10px]">
                  Cổ Phong Artisanal
                </span>
              </div>
            </div>

            {/* Thumbnails */}
            {childImgs.length > 0 && (
              <div className="grid grid-cols-3 gap-4">
                {childImgs.map((img, index) => (
                  <div key={img.id || index} className="aspect-square border border-on-surface-variant/20 overflow-hidden bg-surface-container-low">
                    <img
                      className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
                      src={getImageUrl(img.image_url)}
                      alt={`Chi tiết ${index + 1}`}
                    />
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Right Column: Product Info */}
          <div className="lg:col-span-5 lg:sticky lg:top-24 space-y-8">
            <div>
              <h1 className="font-display-lg text-display-lg text-on-surface leading-tight mb-2">{product.name}</h1>
              <p className="font-label-md text-secondary tracking-widest uppercase mb-2">{t('catalog.heritageCollection')} {product.category_name || 'Cổ Phong'}</p>
              <div className="flex items-center gap-2 mb-4">
                {renderStars(Math.round(parseFloat(product.rating) || 5))}
                <span className="text-xs font-label-md text-on-surface-variant">
                  {product.rating || '5.0'} / 5.0 ({product.reviewCount || 0} {t('catalog.reviewsCount')})
                </span>
              </div>
              <div className="h-[1px] w-12 bg-primary mb-6"></div>
              <p className="font-headline-md text-headline-md text-primary-container">
                {product.price ? `${parseFloat(product.price).toLocaleString(lang === 'zh' ? 'zh-CN' : lang === 'en' ? 'en-US' : 'vi-VN')}₫` : 'Liên hệ'}
              </p>
            </div>

            <div className="space-y-4">
              <p className="font-body-lg text-body-lg text-on-surface-variant italic break-words whitespace-pre-wrap">
                {product.description || "Tác phẩm phục dựng nguyên bản hào khí văn hóa nghệ thuật truyền thống Việt Nam."}
              </p>
              {product.full_description && (
                <p className="font-body-md text-body-md text-on-surface break-words whitespace-pre-wrap">
                  {product.full_description}
                </p>
              )}
            </div>

            {/* Product Attributes Chips */}
            <div className="flex flex-wrap gap-2">
              <span className="px-3 py-1 border border-secondary bg-surface text-secondary font-label-md">{product.material || 'Gấm thêu'}</span>
              {product.estimated_time && (
                <span className="px-3 py-1 border border-secondary bg-surface text-secondary font-label-md">{product.estimated_time}</span>
              )}
              <span className="px-3 py-1 border border-secondary bg-surface text-secondary font-label-md">Professional Stage-Ready</span>
            </div>

            {/* Actions */}
            <div className="space-y-4 pt-4">
              {/* Size Selector */}
              <div className="flex flex-wrap gap-3 items-center">
                <span className="font-label-md text-on-surface-variant text-sm">{t('catalog.sizeLabel')}</span>
                {DEFAULT_SIZES.map(size => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`px-4 py-1.5 font-label-md border transition-all ${selectedSize === size
                        ? 'border-primary bg-primary text-white'
                        : 'border-outline hover:border-secondary'
                      }`}
                  >
                    {size}
                  </button>
                ))}
              </div>

              {/* Quantity */}
              <div className="flex items-center gap-4">
                <span className="font-label-md text-on-surface-variant text-sm">{t('catalog.quantityLabel')}</span>
                <div className="flex items-center border border-outline">
                  <button
                    onClick={() => setQuantity(q => Math.max(1, q - 1))}
                    className="px-3 py-1 hover:bg-surface-container-high transition-colors"
                  >
                    <span className="material-symbols-outlined text-[18px]">remove</span>
                  </button>
                  <span className="px-4 py-1 font-label-md border-x border-outline">{quantity}</span>
                  <button
                    onClick={() => setQuantity(q => q + 1)}
                    className="px-3 py-1 hover:bg-surface-container-high transition-colors"
                  >
                    <span className="material-symbols-outlined text-[18px]">add</span>
                  </button>
                </div>
              </div>

              <div className="flex gap-4">
                <button
                  onClick={handleAddToCart}
                  className="flex-1 py-4 bg-inverse-surface text-secondary-fixed font-label-md flex items-center justify-center gap-2 hover:opacity-90 transition-opacity"
                >
                  <span className="material-symbols-outlined">shopping_bag</span>
                  {t('catalog.btnAddToCart')}
                </button>
                <button
                  type="button"
                  onClick={handleToggleWishlist}
                  className={`px-6 border font-label-md flex items-center justify-center transition-colors active:scale-95 ${isFavorite
                      ? 'border-error text-error bg-error/10'
                      : 'border-outline hover:border-error hover:text-error'
                    }`}
                  title={isFavorite ? t('catalog.btnRemoveWishlist') : t('catalog.btnAddToWishlist')}
                >
                  <span className="material-symbols-outlined" style={{ fontVariationSettings: isFavorite ? "'FILL' 1" : "'FILL' 0" }}>favorite</span>
                </button>
              </div>

              <button
                onClick={() => {
                  const currentUser = JSON.parse(localStorage.getItem('user') || '{}');
                  if (currentUser.role === 'admin') {
                    message.warning("Tài khoản Quản trị viên chỉ có quyền xem sản phẩm, không thể đăng ký dịch vụ đo may.");
                    return;
                  }
                  navigate('/tailoring');
                }}
                className="w-full py-4 border border-inverse-surface text-primary font-label-md flex items-center justify-center gap-2 hover:bg-surface-container-low transition-colors"
              >
                <span className="material-symbols-outlined">straighten</span>
                {t('catalog.btnBespokeTailoring')}
              </button>

              {product.estimated_time && (
                <p className="text-center font-label-md text-on-surface-variant/60">{t('catalog.estimatedTimeLabel')} {product.estimated_time}</p>
              )}
            </div>

            {/* Details Accordion */}
            <div className="border-t border-on-surface-variant/20 pt-6 space-y-6">
              <details className="group" open>
                <summary className="flex justify-between items-center cursor-pointer list-none font-label-md text-on-surface">
                  {t('catalog.craftsmanshipTitle')}
                  <span className="material-symbols-outlined transition-transform group-open:rotate-180">expand_more</span>
                </summary>
                <div className="pt-4 font-body-md text-on-surface-variant space-y-2 break-words whitespace-pre-wrap">
                  <p>{product.craftsmanship || "Các nghệ nhân lành nghề dành nhiều trăm giờ thêu tay tỉ mỉ từng chi tiết hoa văn cổ phong, sử dụng sợi chỉ vàng mạ đồng quý giá."}</p>
                </div>
              </details>

              <details className="group">
                <summary className="flex justify-between items-center cursor-pointer list-none font-label-md text-on-surface">
                  {t('catalog.materialsCareTitle')}
                  <span className="material-symbols-outlined transition-transform group-open:rotate-180">expand_more</span>
                </summary>
                <div className="pt-4 font-body-md text-on-surface-variant space-y-2 break-words whitespace-pre-wrap">
                  <p><strong>{t('catalog.mainMaterialLabel')}</strong> {product.material || "Vải gấm cao cấp kết hợp lụa tơ tằm cổ."}</p>
                  <p><strong>{t('catalog.careLabel')}</strong> {product.care || "Chỉ giặt khô chuyên nghiệp. Bảo quản trong điều kiện độ ẩm ổn định, tránh ánh sáng trực tiếp để giữ màu thêu sắc sảo."}</p>
                </div>
              </details>

              <details className="group">
                <summary className="flex justify-between items-center cursor-pointer list-none font-label-md text-on-surface">
                  {t('catalog.rolesSuitabilityTitle')}
                  <span className="material-symbols-outlined transition-transform group-open:rotate-180">expand_more</span>
                </summary>
                <div className="pt-4 font-body-md text-on-surface-variant space-y-2 break-words whitespace-pre-wrap">
                  <p>{product.role_info || "Thích hợp cho các vai đào kép chính diện, võ tướng oai nghiêm hoặc thần tiên cổ trang trên sân khấu truyền thống Tuồng, Chèo, Cải Lương."}</p>
                </div>
              </details>

              <details className="group">
                <summary className="flex justify-between items-center cursor-pointer list-none font-label-md text-on-surface">
                  {t('catalog.reviewsTitle').replace('{count}', reviews.length)}
                  <span className="material-symbols-outlined transition-transform group-open:rotate-180">expand_more</span>
                </summary>
                <div className="pt-4 space-y-6">
                  {/* Reviews List */}
                  <div className="space-y-4 max-h-60 overflow-y-auto">
                    {reviews.map((rev) => (
                      <div key={rev.id} className="border-b border-outline-variant/30 pb-3 last:border-0 text-left">
                        <div className="flex justify-between items-center mb-1">
                          <span className="font-bold text-xs">{rev.user_name || t('catalog.anonymousUser')}</span>
                          {renderStars(rev.rating)}
                        </div>
                        {rev.comment && <p className="text-xs text-on-surface-variant italic break-words whitespace-pre-wrap">"{rev.comment}"</p>}
                        <span className="text-[9px] text-on-surface-variant/50 block mt-1">
                          {new Date(rev.created_at).toLocaleDateString(lang === 'zh' ? 'zh-CN' : lang === 'en' ? 'en-US' : 'vi-VN')}
                        </span>
                      </div>
                    ))}
                    {reviews.length === 0 && (
                      <p className="text-xs text-on-surface-variant italic text-center py-4">{t('catalog.noReviews')}</p>
                    )}
                  </div>

                  {/* Add Review Form */}
                  <form onSubmit={handleSubmitReview} className="border-t border-outline/20 pt-4 space-y-3 text-left">
                    <h4 className="font-bold text-xs text-primary">{t('catalog.submitReviewHeader')}</h4>

                    <div className="flex items-center gap-2">
                      <span className="text-xs font-label-md text-on-surface-variant">{t('catalog.selectStarsLabel')}</span>
                      <div className="flex gap-1">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <button
                            key={star}
                            type="button"
                            onClick={() => setNewRating(star)}
                            className="focus:outline-none"
                          >
                            <span
                              className="material-symbols-outlined text-base text-secondary"
                              style={{ fontVariationSettings: star <= newRating ? "'FILL' 1" : "'FILL' 0" }}
                            >
                              star
                            </span>
                          </button>
                        ))}
                      </div>
                    </div>

                    <textarea
                      required
                      value={newComment}
                      onChange={(e) => setNewComment(e.target.value)}
                      rows={2}
                      placeholder={t('catalog.reviewPlaceholder')}
                      className="w-full bg-transparent border border-outline-variant/50 focus:ring-1 focus:ring-primary p-2 text-xs"
                    />

                    <button
                      type="submit"
                      disabled={submittingReview}
                      className="bg-primary text-secondary-fixed text-xs font-label-md uppercase tracking-wider py-2 px-4 hover:bg-primary-container disabled:opacity-50 transition-colors"
                    >
                      {submittingReview ? t('catalog.btnReviewSubmitting') : t('catalog.btnSubmitReview')}
                    </button>
                  </form>
                </div>
              </details>
            </div>
          </div>
        </div>

        {/* Section Divider */}
        <div className="motif-divider">
          <span className="icon material-symbols-outlined text-[32px]">flare</span>
        </div>

        {/* Heritage Section */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center py-12">
          <div className="order-2 md:order-1">
            <h2 className="font-headline-lg text-headline-lg mb-6">{t('catalog.heritageHistoryTitle')}</h2>
            <p className="font-body-lg text-body-lg mb-6 leading-relaxed">
              {t('catalog.heritageHistoryDesc')}
            </p>
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 border border-secondary flex items-center justify-center">
                <span className="material-symbols-outlined text-secondary">verified</span>
              </div>
              <p className="font-label-md uppercase tracking-tighter">{t('catalog.artisanCertifiedLabel')}</p>
            </div>
          </div>
          <div className="order-1 md:order-2 aspect-video bg-surface-container overflow-hidden border border-on-surface-variant/20 relative">
            <img
              className="w-full h-full object-cover"
              src="https://images.unsplash.com/photo-1606744824163-985d376605aa?q=80&w=600&auto=format&fit=crop"
              alt="Xưởng chế tác truyền thống"
            />
          </div>
        </section>
      </main>
    </div>
  );
}