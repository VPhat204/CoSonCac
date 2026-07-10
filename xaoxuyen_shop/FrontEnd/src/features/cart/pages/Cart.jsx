import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../hooks/useCart';
import { useTranslation } from '../../../hooks/useTranslation';

export default function Cart() {
  const { t, lang } = useTranslation();
  const navigate = useNavigate();
  const [showAddressSelector, setShowAddressSelector] = React.useState(false);
  const {
    cartItems,
    isCheckoutOpen,
    setIsCheckoutOpen,
    showSuccessModal,
    setShowSuccessModal,
    orderId,
    name,
    setName,
    phone,
    setPhone,
    address,
    setAddress,
    notes,
    setNotes,
    paymentMethod,
    setPaymentMethod,
    updateQuantity,
    deleteItem,
    subtotal,
    shipping,
    total,
    handlePlaceOrder,
    addresses,
    selectedAddressId,
    handleAddressChange
  } = useCart();

  const getImageUrl = (url) => {
    if (!url) return '';
    if (url.startsWith('http') || url.startsWith('data:')) return url;
    return `http://localhost:5000/uploads/${url}`;
  };

  return (
    <div className="min-h-screen bg-surface text-on-surface font-body-md">
      {isCheckoutOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-[#07080a]/90 p-4 backdrop-blur-sm sm:p-6">
          <div className="relative w-full max-w-5xl rounded-[28px] border border-primary/20 bg-surface-container p-6 shadow-[0_24px_80px_rgba(0,0,0,0.35)] md:p-8">
            <button
              type="button"
              onClick={() => setIsCheckoutOpen(false)}
              className="absolute right-4 top-4 rounded-full border border-white/10 bg-surface/70 p-2 text-on-surface-variant transition hover:text-primary"
            >
              <span className="material-symbols-outlined">close</span>
            </button>

            <div className="mb-6">
              <p className="text-[11px] uppercase tracking-[0.3em] text-secondary">{t('quickCheckout')}</p>
              <h2 className="mt-2 font-display-lg text-3xl font-semibold text-primary">{t('billingInfo')}</h2>
              <p className="mt-2 text-sm text-on-surface-variant">{t('completeDetails')}</p>
            </div>

            <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
              <form onSubmit={handlePlaceOrder} className="space-y-5">
                {/* Address Selection Section */}
                {addresses && addresses.length > 0 ? (
                  <div className="space-y-3 pb-4 border-b border-white/10">
                    <div className="flex justify-between items-center">
                      <label className="font-label-md text-[11px] uppercase tracking-[0.28em] text-on-surface-variant">
                        {t('shippingAddress')}
                      </label>
                      <button
                        type="button"
                        onClick={() => setShowAddressSelector(!showAddressSelector)}
                        className="text-primary hover:underline text-xs font-semibold flex items-center gap-1 transition-colors"
                      >
                        <span className="material-symbols-outlined text-[14px]">
                          {showAddressSelector ? 'close' : 'edit_location_alt'}
                        </span>
                        {showAddressSelector ? t('close') : t('change')}
                      </button>
                    </div>

                    {/* Display Current Selected Address Summary */}
                    {selectedAddressId !== 'new' ? (
                      (() => {
                        const activeAddr = addresses.find(a => a.id === selectedAddressId) || addresses.find(a => a.isDefault) || addresses[0];
                        return (
                          <div className="p-4 border border-white/10 bg-surface/50 rounded-2xl space-y-1.5 text-left">
                            <div className="flex items-center gap-2 flex-wrap">
                              <span className="font-bold text-sm text-on-surface">{activeAddr.name}</span>
                              <span className="text-xs text-on-surface-variant font-body-md">| {activeAddr.phone}</span>
                              {activeAddr.isDefault && (
                                <span className="bg-[#840f16]/30 text-primary border border-primary/40 px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-wider rounded">
                                  {t('default')}
                                </span>
                              )}
                              {activeAddr.label && (
                                <span className={`px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-wider rounded ${activeAddr.label === 'home' ? 'bg-[#735c00]/20 text-[#ffe088] border border-[#735c00]/30' :
                                    activeAddr.label === 'office' ? 'bg-blue-500/20 text-blue-300 border border-blue-500/30' :
                                      'bg-gray-500/20 text-gray-300 border border-gray-500/30'
                                  }`}>
                                  {activeAddr.label === 'home' ? t('homeAddress') : activeAddr.label === 'office' ? t('officeAddress') : t('otherAddress')}
                                </span>
                              )}
                            </div>
                            <p className="text-xs text-on-surface-variant flex items-start gap-1 font-body-md leading-relaxed">
                              <span className="material-symbols-outlined text-[14px] mt-0.5">location_on</span>
                              {activeAddr.address}
                            </p>
                          </div>
                        );
                      })()
                    ) : (
                      <div className="p-4 border border-secondary/20 bg-secondary/5 rounded-2xl text-xs text-secondary italic font-body-md text-left">
                        {t('manualInputDesc')}
                      </div>
                    )}

                    {/* Selector Dropdown / Selection List */}
                    {showAddressSelector && (
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-3 pt-3 border-t border-white/5 animate-slide-in">
                        {addresses.map((addr) => (
                          <div
                            key={addr.id}
                            type="button"
                            onClick={() => {
                              handleAddressChange(addr.id);
                              setShowAddressSelector(false);
                            }}
                            className={`cursor-pointer border p-4 rounded-2xl transition-all duration-300 text-left relative ${selectedAddressId === addr.id
                                ? 'border-primary bg-surface/90 shadow-[0_0_15px_rgba(34,211,238,0.15)]'
                                : 'border-white/10 bg-surface/40 hover:border-primary/50'
                              }`}
                          >
                            <div className="flex items-center gap-2 flex-wrap mb-2">
                              <span className="font-bold text-sm text-on-surface">{addr.name}</span>
                              {addr.isDefault && (
                                <span className="bg-[#840f16]/30 text-primary border border-primary/40 px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-wider rounded">
                                  {t('default')}
                                </span>
                              )}
                              {addr.label && (
                                <span className={`px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-wider rounded ${addr.label === 'home' ? 'bg-[#735c00]/20 text-[#ffe088] border border-[#735c00]/30' :
                                    addr.label === 'office' ? 'bg-blue-500/20 text-blue-300 border border-blue-500/30' :
                                      'bg-gray-500/20 text-gray-300 border border-gray-500/30'
                                  }`}>
                                  {addr.label === 'home' ? t('homeAddress') : addr.label === 'office' ? t('officeAddress') : t('otherAddress')}
                                </span>
                              )}
                            </div>
                            <p className="text-xs text-on-surface-variant mb-1 flex items-center gap-1 font-body-md">
                              <span className="material-symbols-outlined text-[14px]">phone</span>
                              {addr.phone}
                            </p>
                            <p className="text-xs text-on-surface-variant flex items-start gap-1 font-body-md line-clamp-2 leading-relaxed">
                              <span className="material-symbols-outlined text-[14px] mt-0.5">location_on</span>
                              {addr.address}
                            </p>
                          </div>
                        ))}
                        <div
                          onClick={() => {
                            handleAddressChange('new');
                            setShowAddressSelector(false);
                          }}
                          className={`cursor-pointer border p-4 rounded-2xl flex flex-col justify-center items-center gap-2 transition-all duration-300 min-h-[110px] ${selectedAddressId === 'new'
                              ? 'border-primary bg-surface/90 shadow-[0_0_15px_rgba(34,211,238,0.15)]'
                              : 'border-white/10 bg-surface/40 hover:border-primary/50'
                            }`}
                        >
                          <span className="material-symbols-outlined text-2xl text-on-surface-variant">add_location</span>
                          <span className="font-bold text-xs text-on-surface uppercase tracking-wider">{t('addNewAddress')}</span>
                        </div>
                      </div>
                    )}
                  </div>
                ) : null}

                {/* Manual inputs only if guest OR 'new' */}
                {(!addresses || addresses.length === 0 || selectedAddressId === 'new') && (
                  <div className="space-y-4 animate-slide-in">
                    <div className="grid gap-4 sm:grid-cols-2">
                      <div className="space-y-2 text-left">
                        <label className="font-label-md text-[11px] uppercase tracking-[0.28em] text-on-surface-variant" htmlFor="checkout-name">
                          {t('fullName')}
                        </label>
                        <input
                          required
                          id="checkout-name"
                          type="text"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder={t('fullNamePlaceholder')}
                          className="w-full rounded-2xl border border-white/10 bg-surface/90 px-4 py-3.5 text-sm text-on-surface outline-none transition focus:border-primary focus:bg-surface-container"
                        />
                      </div>

                      <div className="space-y-2 text-left">
                        <label className="font-label-md text-[11px] uppercase tracking-[0.28em] text-on-surface-variant" htmlFor="checkout-phone">
                          {t('phone')}
                        </label>
                        <input
                          required
                          id="checkout-phone"
                          type="tel"
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder={t('phonePlaceholder')}
                          className="w-full rounded-2xl border border-white/10 bg-surface/90 px-4 py-3.5 text-sm text-on-surface outline-none transition focus:border-primary focus:bg-surface-container"
                        />
                      </div>
                    </div>

                    <div className="space-y-2 text-left">
                      <label className="font-label-md text-[11px] uppercase tracking-[0.28em] text-on-surface-variant" htmlFor="checkout-address">
                        {t('address')}
                      </label>
                      <input
                        required
                        id="checkout-address"
                        type="text"
                        value={address}
                        onChange={(e) => setAddress(e.target.value)}
                        placeholder={t('addressPlaceholder')}
                        className="w-full rounded-2xl border border-white/10 bg-surface/90 px-4 py-3.5 text-sm text-on-surface outline-none transition focus:border-primary focus:bg-surface-container"
                      />
                    </div>
                  </div>
                )}

                <div className="space-y-2">
                  <label className="font-label-md text-[11px] uppercase tracking-[0.28em] text-on-surface-variant" htmlFor="checkout-notes">
                    {t('notes')}
                  </label>
                  <textarea
                    id="checkout-notes"
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder={t('notesPlaceholder')}
                    rows="3"
                    className="w-full rounded-2xl border border-white/10 bg-surface/90 px-4 py-3.5 text-sm text-on-surface outline-none transition focus:border-primary focus:bg-surface-container"
                  />
                </div>

                <div className="space-y-3">
                  <h3 className="font-label-md text-[11px] uppercase tracking-[0.28em] text-on-surface-variant">{t('paymentMethod')}</h3>
                  <label className="flex cursor-pointer items-start gap-3 rounded-2xl border border-white/10 bg-surface/70 p-3">
                    <input
                      type="radio"
                      name="paymentMethod"
                      value="bank"
                      checked={paymentMethod === 'bank'}
                      onChange={() => setPaymentMethod('bank')}
                      className="mt-1"
                    />
                    <div>
                      <p className="font-semibold text-on-surface">{t('bankTransfer')}</p>
                      <p className="text-sm text-on-surface-variant">{t('bankTransferDesc')}</p>
                    </div>
                  </label>
                  <label className="flex cursor-pointer items-start gap-3 rounded-2xl border border-white/10 bg-surface/70 p-3">
                    <input
                      type="radio"
                      name="paymentMethod"
                      value="cod"
                      checked={paymentMethod === 'cod'}
                      onChange={() => setPaymentMethod('cod')}
                      className="mt-1"
                    />
                    <div>
                      <p className="font-semibold text-on-surface">{t('cod')}</p>
                      <p className="text-sm text-on-surface-variant">{t('codDesc')}</p>
                    </div>
                  </label>
                </div>

                <button
                  type="submit"
                  className="w-full rounded-2xl bg-gradient-to-r from-primary to-secondary px-4 py-3.5 font-label-md text-xs uppercase tracking-[0.3em] text-on-primary shadow-lg shadow-primary/20 transition hover:opacity-90"
                >
                  {t('confirmOrder')}
                </button>
              </form>

              <div className="rounded-[24px] border border-white/10 bg-surface/70 p-5">
                <h3 className="font-label-md text-[11px] uppercase tracking-[0.28em] text-secondary">{t('orderSummary')}</h3>
                <div className="mt-4 space-y-3">
                  {cartItems.map((item, idx) => (
                    <div key={`${item.id}-${item.size}-${idx}`} className="flex items-center justify-between gap-3 border-b border-white/10 pb-3 text-sm">
                      <div>
                        <p className="font-semibold text-on-surface">{item.name}</p>
                        <p className="text-on-surface-variant">{t('size')} {item.size} × {item.quantity}</p>
                      </div>
                      <span className="font-semibold text-primary">{(item.price * item.quantity).toLocaleString(lang === 'zh' ? 'zh-CN' : lang === 'en' ? 'en-US' : 'vi-VN')}₫</span>
                    </div>
                  ))}
                </div>
                <div className="mt-5 space-y-2 text-sm">
                  <div className="flex justify-between text-on-surface-variant">
                    <span>{t('subtotal')}</span>
                    <span>{subtotal.toLocaleString(lang === 'zh' ? 'zh-CN' : lang === 'en' ? 'en-US' : 'vi-VN')}₫</span>
                  </div>
                  <div className="flex justify-between text-on-surface-variant">
                    <span>{t('shipping')}</span>
                    <span>{shipping === 0 ? t('freeShipping') : shipping.toLocaleString(lang === 'zh' ? 'zh-CN' : lang === 'en' ? 'en-US' : 'vi-VN') + '₫'}</span>
                  </div>
                  <div className="mt-3 flex justify-between border-t border-white/10 pt-3 font-semibold text-on-surface">
                    <span>{t('total')}</span>
                    <span className="text-primary">{total.toLocaleString(lang === 'zh' ? 'zh-CN' : lang === 'en' ? 'en-US' : 'vi-VN')}₫</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {showSuccessModal && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-[#07080a]/90 p-4 backdrop-blur-md">
          <div className="w-full max-w-[480px] rounded-[28px] border border-primary/20 bg-surface-container p-8 text-center shadow-[0_24px_80px_rgba(0,0,0,0.3)]">
            <span className="material-symbols-outlined mb-4 text-6xl text-primary">check_circle</span>
            <h2 className="font-display-lg text-2xl font-semibold text-primary">{t('orderSuccess')}</h2>
            <p className="mt-3 text-sm leading-7 text-on-surface-variant">
              {t('orderSuccessDesc')} <span className="font-semibold text-on-surface">{orderId}</span>
            </p>
            <button
              type="button"
              onClick={() => {
                setShowSuccessModal(false);
                navigate('/orders');
              }}
              className="mt-6 w-full rounded-2xl bg-gradient-to-r from-primary to-secondary px-4 py-3.5 font-label-md text-xs uppercase tracking-[0.3em] text-on-primary transition hover:opacity-90"
            >
              {t('closeModal')}
            </button>
          </div>
        </div>
      )}

      <main className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop py-12 min-h-[716px]">
        {/* Header Section */}
        <div className="mb-12">
          <h1 className="font-display-lg text-display-lg mb-2 text-primary">{t('cartTitle')}</h1>
          <div className="w-24 h-px bg-secondary mb-6"></div>
          <Link
            className="flex items-center gap-2 text-on-surface-variant hover:text-primary transition-all font-label-md text-label-md"
            to="/costumes"
          >
            <span className="material-symbols-outlined text-[18px]">keyboard_backspace</span>
            {t('continueShopping')}
          </Link>
        </div>

        {cartItems.length === 0 ? (
          <div className="text-center py-20 border border-outline/30 p-12 bg-surface-container-low">
            <span className="material-symbols-outlined text-6xl text-outline/40 mb-4 block">shopping_bag</span>
            <p className="font-headline-md text-headline-md text-on-surface-variant">{t('cartEmpty')}</p>
            <p className="text-on-surface-variant/60 mt-1 mb-6 text-body-md">{t('cartEmptyDesc')}</p>
            <Link
              to="/costumes"
              className="btn-primary px-8 py-3.5 font-label-md text-label-md uppercase tracking-widest inline-block"
            >
              {t('backToStore')}
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter">
            {/* Items List */}
            <div className="lg:col-span-8">
              <div className="flex flex-col gap-8">
                {cartItems.map((item, idx) => (
                  <div
                    key={`${item.id}-${item.size}-${idx}`}
                    className="relative p-6 bg-surface-container-low border border-outline/30 flex flex-col md:flex-row gap-6 items-start md:items-center"
                  >
                    <div className="w-full md:w-32 aspect-[3/4] overflow-hidden border border-outline bg-surface-container">
                      <img
                        className="w-full h-full object-cover text-matte"
                        src={getImageUrl(item.image)}
                        alt={item.name}
                      />
                    </div>
                    <div className="flex-1">
                      <div className="flex justify-between items-start">
                        <div>
                          <span className="font-label-md text-label-md text-secondary uppercase tracking-widest mb-1 block">
                            {item.category || t('heritageCostume')}
                          </span>
                          <h3 className="font-headline-md text-headline-md mb-2">{item.name}</h3>
                          <p className="text-on-surface-variant font-body-md text-sm italic">
                            {item.material || t('handcraftedDetail')} {item.size && `| ${t('size')}: ${item.size}`}
                          </p>
                        </div>
                        <button
                          onClick={() => deleteItem(item.id, item.size)}
                          className="text-on-surface-variant hover:text-error transition-colors p-1"
                        >
                          <span className="material-symbols-outlined">close</span>
                        </button>
                      </div>
                      <div className="mt-6 flex justify-between items-end">
                        <div className="flex items-center border border-outline">
                          <button
                            onClick={() => updateQuantity(item.id, item.size, -1)}
                            className="px-3 py-1 hover:bg-surface-container-high transition-colors"
                          >
                            <span className="material-symbols-outlined text-[18px]">remove</span>
                          </button>
                          <span className="px-4 py-1 font-label-md border-x border-outline">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => updateQuantity(item.id, item.size, 1)}
                            className="px-3 py-1 hover:bg-surface-container-high transition-colors"
                          >
                            <span className="material-symbols-outlined text-[18px]">add</span>
                          </button>
                        </div>
                        <span className="font-headline-md text-headline-md">
                          {(item.price * item.quantity).toLocaleString(lang === 'zh' ? 'zh-CN' : lang === 'en' ? 'en-US' : 'vi-VN')}₫
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Summary Section */}
            <div className="lg:col-span-4">
              <div className="sticky top-28 p-8 bg-surface-container border border-primary/20 flex flex-col gap-6 motif-corner">
                <h2 className="font-headline-md text-headline-md text-primary pb-4 border-b border-outline/20">
                  {t('orderSummaryTitle')}
                </h2>

                <div className="space-y-4">
                  <div className="flex justify-between font-body-md">
                    <span className="text-on-surface-variant">{t('subtotal')}</span>
                    <span>{subtotal.toLocaleString(lang === 'zh' ? 'zh-CN' : lang === 'en' ? 'en-US' : 'vi-VN')}₫</span>
                  </div>
                  <div className="flex justify-between font-body-md">
                    <span className="text-on-surface-variant">{t('shipping')}</span>
                    <span>{shipping === 0 ? t('freeShipping') : shipping.toLocaleString(lang === 'zh' ? 'zh-CN' : lang === 'en' ? 'en-US' : 'vi-VN') + '₫'}</span>
                  </div>
                  <div className="flex justify-between font-body-md">
                    <span className="text-on-surface-variant">{t('taxVat')}</span>
                    <span>{t('taxIncluded')}</span>
                  </div>
                </div>

                <div className="pt-6 border-t border-outline/20 flex justify-between items-center mb-4">
                  <span className="font-headline-md text-headline-md">{t('total')}</span>
                  <span className="font-headline-md text-headline-md text-primary">
                    {total.toLocaleString(lang === 'zh' ? 'zh-CN' : lang === 'en' ? 'en-US' : 'vi-VN')}₫
                  </span>
                </div>

                <div className="space-y-3">
                  <button
                    onClick={() => setIsCheckoutOpen(true)}
                    className="w-full py-4 bg-primary text-surface font-label-md text-label-md hover:bg-primary/90 transition-all shadow-lg shadow-primary/10 animate-pulse"
                  >
                    {t('proceedCheckout')}
                  </button>
                  <p className="text-center text-xs text-on-surface-variant italic">
                    {t('checkoutSecureDesc')}
                  </p>
                </div>

                <div className="mt-4 pt-6 border-t border-outline/20">
                  <div className="flex items-start gap-3">
                    <span className="material-symbols-outlined text-secondary">verified_user</span>
                    <div>
                      <h4 className="font-label-md text-[13px]">{t('heritageGuarantee')}</h4>
                      <p className="text-[12px] text-on-surface-variant">
                        {t('heritageGuaranteeDesc')}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Section Divider - chỉ hiển thị khi có sản phẩm */}
        {cartItems.length > 0 && (
          <div className="my-24 flex items-center justify-center gap-8">
            <div className="h-px bg-outline/30 flex-1 max-w-[200px]"></div>
            <span className="material-symbols-outlined text-secondary scale-150">camera_roll</span>
            <div className="h-px bg-outline/30 flex-1 max-w-[200px]"></div>
          </div>
        )}

        {/* Recommendations - chỉ hiển thị khi có sản phẩm */}
        {cartItems.length > 0 && (
          <section className="mb-12">
            <h2 className="font-headline-md text-headline-md mb-8">{t('mayInterest')}</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-gutter">
              {/* Simple mini card 1 */}
              <div className="group cursor-pointer">
                <div className="aspect-square bg-surface-container overflow-hidden border border-outline/20 mb-3 relative">
                  <img
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuD_B9QMZBpjBBGnMegA0D0xz_4qr-7c8veYc61U0F_Gw7F1mmu0VSSKT-8FcmFH5OvU01KE4XJiGJsTOedHrST72TlDuS6sOVk7JQ0B2thBwYjcDtNOTSIbAo0blNLh6Urv2XUSZo3fCK2focnu4vYAfvEuQ25YGSvq_5yDYte3eEWal_hp1S7PSKHZukRtgvS67ztBaZYgvGbIo91KpluFUTJ3BxAG23kUR4FFSyMwXK-2dMQMkM_QIVDJ0vYsbUFgYyqzZYTnlP20"
                    alt="Quạt lụa vẽ tay"
                  />
                </div>
                <h4 className="font-label-md text-label-md">{t('fanTitle')}</h4>
                <span className="text-sm text-secondary">850.000₫</span>
              </div>

              {/* Simple mini card 2 */}
              <div className="group cursor-pointer">
                <div className="aspect-square bg-surface-container overflow-hidden border border-outline/20 mb-3 relative">
                  <img
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuDSEzWc6Jwh7uQwwaVXQsuntNEiX6PND7efk__rRJ9nnr2XcFO4AQGDb9agnqMVO4wA27PBHubpJljQai9hiqwzXm-oTs4pZqmTxK5KE7pzfr3Mt3SyYBb46WqSYlF_KsF6zngWKfnxVCnb79KNxG60tE1GCekuefdBNR3r2s52oQBCl5Mkl53x16j-Dqwl9C9g6--Bza_Temr7166pqybO4oNLIWHbgjFYLQJ2k2tkc4CCTdf8tsfqr_MME3fLY_oO5rfy8PeiJKTe"
                    alt="Guốc mộc sơn son"
                  />
                </div>
                <h4 className="font-label-md text-label-md">{t('shoeTitle')}</h4>
                <span className="text-sm text-secondary">1.200.000₫</span>
              </div>

              {/* Simple mini card 3 */}
              <div className="group cursor-pointer hidden md:block">
                <div className="aspect-square bg-surface-container overflow-hidden border border-outline/20 mb-3 relative">
                  <img
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuCOEsEyQKdmWk3AzlBGCcF_t1A_sN2TAfOZ8r7sowkXQKFyuBIv9Xo16vWdeQUrnrjzLrR7wm_dLeCUDhs3-7hn5g75WSPrZxrXzIw-oOXqmokCCO23fyppQ2AXgNFBjRn-66F2zLzhyVa5ethTF818lcyuIyvmIyY-HMELBCbv3wg75u3XXJxdjRszZEm6_LRdtIABxEDwcnIvcHtK_kCBGHAnFd49hS98p5JEHajmFL3uiammI7s4sYok0qo38eOg62kNQgUfFiDt"
                    alt="Khăn đóng thêu"
                  />
                </div>
                <h4 className="font-label-md text-label-md">{t('turbanTitle')}</h4>
                <span className="text-sm text-secondary">1.500.000₫</span>
              </div>

              {/* Simple mini card 4 */}
              <div className="group cursor-pointer hidden md:block">
                <div className="aspect-square bg-surface-container overflow-hidden border border-outline/20 mb-3 relative">
                  <img
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuDhCdrw1X0tczwB2n12N40eqp-lllDMVCbzXa_CiXicsii-7yv9QRAsXC7wEGZLQp1WG3mqoXIlRtHebEs9ng6kxMw4zJxW7rl9W_l_6kFY4I_R1CpDy6dAMpMRDe9NrsIetzEtZ8Qn8H_n-yTNhEpj27JbBNxxGvIt9Yg0DDvEGv5-nOsM7CkyUMmjA-naCnkqqxjqaXJgFVdzfmyCfiy0sADsR6_2w_jS0L4xlFgYAToLdo6XnvzFUHpUPlXpBsJMIX5U4d8AXPP_"
                    alt="Đai lưng cẩn xà cừ"
                  />
                </div>
                <h4 className="font-label-md text-label-md">{t('beltTitle')}</h4>
                <span className="text-sm text-secondary">2.200.000₫</span>
              </div>
            </div>
          </section>
        )}
      </main>
    </div>
  );
}