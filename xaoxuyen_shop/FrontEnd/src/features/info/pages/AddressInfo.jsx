import React from 'react';
import Sidebar from '../../../components/Sidebar';
import { useAddress } from '../hooks/useAddress';
import { useTranslation } from '../../../hooks/useTranslation';

export default function AddressInfo() {
  const { t } = useTranslation();
  const {
    addresses,
    showModal,
    setShowModal,
    editingAddress,
    formName,
    setFormName,
    formPhone,
    setFormPhone,
    formProvince,
    setFormProvince,
    formAddress,
    setFormAddress,
    formLabel,
    setFormLabel,
    formIsDefault,
    setFormIsDefault,
    openAddModal,
    openEditModal,
    handleSubmit,
    deleteAddress,
    setDefaultAddress
  } = useAddress();

  return (
    <div className="min-h-screen bg-background text-on-surface font-body-md">
      <main className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter">
          {/* Sidebar */}
          <Sidebar />

          {/* Address List Content */}
          <div className="lg:col-span-9">
            <header className="mb-8">
              <h1 className="font-headline-lg text-headline-lg text-primary mb-2">{t('addressInfo.title')}</h1>
              <p className="font-body-lg text-body-lg text-on-surface-variant">{t('addressInfo.subtitle')}</p>
            </header>

            <div className="flex justify-between items-center mb-6">
              <span className="font-label-md text-label-md text-on-surface-variant">
                {addresses.length} {t('addressInfo.count')}
              </span>
              <button
                onClick={openAddModal}
                className="bg-primary text-on-primary px-6 py-2 flex items-center gap-2 font-label-md text-label-md hover:opacity-90 transition-opacity active:opacity-70"
              >
                <span className="material-symbols-outlined text-[18px]">add</span>
                {t('addressInfo.addNew')}
              </button>
            </div>

            {addresses.length === 0 ? (
              <div className="border border-outline bg-surface-container-lowest p-12 text-center">
                <span className="material-symbols-outlined text-5xl text-outline/50 mb-4 block">contact_page</span>
                <p className="font-headline-md text-headline-md text-primary">{t('addressInfo.emptyTitle')}</p>
                <p className="text-on-surface-variant mt-2 mb-8">{t('addressInfo.emptyDesc')}</p>
                <button
                  onClick={openAddModal}
                  className="btn-primary inline-block px-8 py-4 font-label-md text-label-md uppercase tracking-widest"
                >
                  {t('addressInfo.addFirst')}
                </button>
              </div>
            ) : (
              <div className="space-y-6">
                {addresses.map((address) => (
                  <div
                    key={address.id}
                    className={`border p-6 flex flex-col md:flex-row justify-between items-start gap-4 ${address.isDefault
                        ? 'border-secondary bg-surface-container-lowest'
                        : 'border-outline bg-surface hover:border-secondary transition-colors'
                      }`}
                  >
                    <div className="space-y-3">
                      <div className="flex items-center gap-3 flex-wrap">
                        <span className="font-headline-md text-headline-md text-on-surface">{address.name}</span>
                        {address.isDefault && (
                          <span className="bg-[#840f16]/10 text-[#840f16] border border-[#840f16]/30 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider">
                            {t('addressInfo.default')}
                          </span>
                        )}
                        {address.label && (
                          <span className={`px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider ${address.label === 'home' ? 'bg-[#735c00]/10 text-[#735c00] border border-[#735c00]/30' :
                              address.label === 'office' ? 'bg-blue-700/10 text-blue-800 border border-blue-700/30' :
                                'bg-gray-700/10 text-gray-800 border border-gray-700/30'
                            }`}>
                            {t('addressInfo.' + address.label)}
                          </span>
                        )}
                      </div>
                      <div className="space-y-1 font-body-md text-body-md text-on-surface-variant">
                        <p className="flex items-center gap-2">
                          <span className="material-symbols-outlined text-[18px]">phone</span>
                          {address.phone}
                        </p>
                        <p className="flex items-start gap-2 max-w-md">
                          <span className="material-symbols-outlined text-[18px] mt-1">location_pin</span>
                          {address.address}
                        </p>
                      </div>
                    </div>
                    <div className="flex flex-col gap-2 w-full md:w-auto">
                      {!address.isDefault && (
                        <button
                          onClick={() => setDefaultAddress(address.id)}
                          className="text-on-surface-variant hover:text-on-background border border-outline px-3 py-1 font-label-md text-[12px] transition-colors text-center"
                        >
                          {t('addressInfo.setDefault')}
                        </button>
                      )}
                      <div className="flex gap-4 justify-end md:justify-start">
                        <button
                          onClick={() => openEditModal(address)}
                          className="text-secondary hover:underline font-label-md text-label-md flex items-center gap-1"
                        >
                          <span className="material-symbols-outlined text-[16px]">edit</span>
                          {t('addressInfo.edit')}
                        </button>
                        <button
                          onClick={() => deleteAddress(address.id)}
                          className="text-error hover:underline font-label-md text-label-md flex items-center gap-1"
                        >
                          <span className="material-symbols-outlined text-[16px]">delete</span>
                          {t('addressInfo.delete')}
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </main>

      {/* Add/Edit Address Modal */}
      {showModal && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 backdrop-blur-sm p-4"
          onClick={(e) => {
            if (e.target === e.currentTarget) setShowModal(false);
          }}
        >
          <div className="bg-background border border-on-background w-full max-w-2xl shadow-2xl relative">
            <div className="p-8">
              <div className="flex justify-between items-center mb-8">
                <h2 className="font-headline-lg text-headline-lg text-primary uppercase tracking-wide">
                  {editingAddress ? t('addressInfo.modalEdit') : t('addressInfo.modalAdd')}
                </h2>
                <button
                  className="text-on-surface-variant hover:text-on-background"
                  onClick={() => setShowModal(false)}
                >
                  <span className="material-symbols-outlined">close</span>
                </button>
              </div>

              <form onSubmit={handleSubmit} className="space-y-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-2">
                    <label className="font-label-md text-[12px] text-on-surface-variant uppercase tracking-widest">{t('addressInfo.fullName')}</label>
                    <input
                      className="w-full bg-transparent border-0 border-b border-on-background py-2 font-body-md text-on-background placeholder:text-outline focus:ring-0"
                      placeholder={t('addressInfo.namePlaceholder')}
                      type="text"
                      value={formName}
                      onChange={(e) => setFormName(e.target.value)}
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="font-label-md text-[12px] text-on-surface-variant uppercase tracking-widest">{t('addressInfo.phone')}</label>
                    <input
                      className="w-full bg-transparent border-0 border-b border-on-background py-2 font-body-md text-on-background placeholder:text-outline focus:ring-0"
                      placeholder={t('addressInfo.phonePlaceholder')}
                      type="tel"
                      value={formPhone}
                      onChange={(e) => setFormPhone(e.target.value)}
                      required
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="font-label-md text-[12px] text-on-surface-variant uppercase tracking-widest">{t('addressInfo.province')}</label>
                  <select
                    className="w-full bg-transparent border-0 border-b border-on-background py-2 font-body-md text-on-background focus:ring-0 appearance-none"
                    value={formProvince}
                    onChange={(e) => setFormProvince(e.target.value)}
                    required
                  >
                    <option value="">{t('addressInfo.selectProvince')}</option>
                    <option value="Hà Nội">Hà Nội</option>
                    <option value="TP. Hồ Chí Minh">TP. Hồ Chí Minh</option>
                    <option value="Đà Nẵng">Đà Nẵng</option>
                    <option value="Hải Phòng">Hải Phòng</option>
                    <option value="Cần Thơ">Cần Thơ</option>
                    <option value="Khác">Khác</option>
                  </select>
                </div>

                <div className="space-y-2">
                  <label className="font-label-md text-[12px] text-on-surface-variant uppercase tracking-widest">{t('addressInfo.details')}</label>
                  <textarea
                    className="w-full bg-transparent border-0 border-b border-on-background py-2 font-body-md text-on-background placeholder:text-outline focus:ring-0 resize-none"
                    placeholder={t('addressInfo.detailsPlaceholder')}
                    rows="3"
                    value={formAddress}
                    onChange={(e) => setFormAddress(e.target.value)}
                    required
                  />
                </div>

                <div className="space-y-2">
                  <label className="font-label-md text-[12px] text-on-surface-variant uppercase tracking-widest block mb-1">{t('addressInfo.type')}</label>
                  <div className="flex gap-6">
                    {[
                      { value: 'home', icon: 'home' },
                      { value: 'office', icon: 'corporate_fare' },
                      { value: 'other', icon: 'more_horiz' }
                    ].map((option) => (
                      <label key={option.value} className="flex items-center gap-2 cursor-pointer font-body-md text-on-background group">
                        <input
                          type="radio"
                          name="label"
                          value={option.value}
                          checked={formLabel === option.value}
                          onChange={() => setFormLabel(option.value)}
                          className="form-radio text-primary border-on-background focus:ring-0 bg-transparent"
                        />
                        <span className="material-symbols-outlined text-[18px] text-on-surface-variant group-hover:text-primary transition-colors">{option.icon}</span>
                        <span className="text-sm font-label-md">{t('addressInfo.' + option.value)}</span>
                      </label>
                    ))}
                  </div>
                </div>

                <div className="flex items-center gap-3 py-2">
                  <input
                    className="w-4 h-4 text-primary border-on-background focus:ring-0 rounded-none bg-transparent"
                    id="set-default"
                    type="checkbox"
                    checked={formIsDefault}
                    onChange={(e) => setFormIsDefault(e.target.checked)}
                    disabled={editingAddress?.isDefault}
                  />
                  <label className="font-body-md text-body-md text-on-background cursor-pointer" htmlFor="set-default">
                    {t('addressInfo.setDefaultLabel')}
                  </label>
                </div>

                <div className="flex justify-end gap-6 pt-6 border-t border-outline-variant">
                  <button
                    className="px-8 py-3 font-label-md text-label-md border border-on-background text-primary hover:bg-surface-container transition-colors"
                    type="button"
                    onClick={() => setShowModal(false)}
                  >
                    {t('addressInfo.cancel')}
                  </button>
                  <button
                    className="px-12 py-3 font-label-md text-label-md bg-on-background text-secondary-container hover:opacity-90 transition-opacity"
                    type="submit"
                  >
                    {editingAddress ? t('addressInfo.submitEdit') : t('addressInfo.submitAdd')}
                  </button>
                </div>
              </form>
            </div>

            {/* Decorative Motif Accent */}
            <div className="absolute -bottom-4 -right-4 w-16 h-16 opacity-10 rotate-45">
              <span className="material-symbols-outlined text-[64px]">filter_vintage</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}