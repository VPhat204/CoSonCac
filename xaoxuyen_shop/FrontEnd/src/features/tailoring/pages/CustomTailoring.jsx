import React from 'react';
import { Link } from 'react-router-dom';
import MotifDivider from '../../../components/MotifDivider';
import { useCustomTailoring } from '../hooks/useCustomTailoring';
import { useTranslation } from '../../../hooks/useTranslation';

export default function CustomTailoring() {
  const { t, lang } = useTranslation();
  const {
    fullName,
    setFullName,
    role,
    setRole,
    phone,
    setPhone,
    artType,
    setArtType,
    character,
    setCharacter,
    specialRequest,
    setSpecialRequest,
    height,
    setHeight,
    weight,
    setWeight,
    chest,
    setChest,
    shoulder,
    setShoulder,
    submitted,
    orderId,
    imageFile,
    setImageFile,
    imagePreview,
    setImagePreview,
    handleSubmit,
    handleFileChange,
    resetForm
  } = useCustomTailoring();

  return (
    <div className="min-h-screen bg-background font-body-md text-body-md text-on-background">
      <main className="flex-grow">
        {/* Success Modal */}
        {submitted && (
          <div className="fixed inset-0 z-50 bg-[#1b1d0e]/95 backdrop-blur-sm flex items-center justify-center p-6">
            <div className="bg-surface p-8 md:p-12 border border-on-background max-w-[500px] w-full text-center relative shadow-2xl">
              <span className="material-symbols-outlined text-6xl text-secondary mb-4 block animate-bounce">stars</span>
              <h2 className="font-headline-lg text-headline-lg text-primary mb-2">{t('tailoring.successTitle')}</h2>
              <p className="font-label-md text-label-md text-secondary mb-4">{t('tailoring.successCode')} <span className="font-bold text-on-background">{orderId}</span></p>
              <p className="text-on-surface-variant text-body-md mb-8 leading-relaxed">
                {t('tailoring.successDesc')
                  .replace('{character}', character)
                  .replace('{fullName}', fullName)}
              </p>
              <button
                onClick={resetForm}
                className="btn-primary w-full py-4 font-label-md text-label-md uppercase tracking-widest"
              >
                {t('tailoring.successBtn')}
              </button>
            </div>
          </div>
        )}

        {/* Hero Section */}
        <section className="relative w-full overflow-hidden bg-surface py-16 md:py-24 px-margin-mobile md:px-margin-desktop">
          <div className="max-w-container-max mx-auto grid grid-cols-1 md:grid-cols-12 gap-gutter items-center">
            <div className="md:col-span-6 z-10 space-y-6">
              <span className="text-secondary font-label-md text-label-md uppercase tracking-widest block font-bold">
                {t('tailoring.heroSubtitle')}
              </span>
              <h1 className="font-display-lg text-display-lg leading-tight">
                {lang === 'vi' ? (
                  <>Nghệ Thuật <span className="italic text-primary">May Đo Riêng</span> Cho Nghệ Sĩ</>
                ) : lang === 'zh' ? (
                  <>专为艺术家 <span className="italic text-primary">量体定制</span> 的古典服饰艺术</>
                ) : (
                  <>Bespoke Costume <span className="italic text-primary">Artistry</span> for Artists</>
                )}
              </h1>
              <p className="text-body-lg font-body-lg max-w-lg opacity-80 border-l-2 border-secondary pl-6">
                {t('tailoring.heroDesc')}
              </p>
              <div className="pt-4">
                <a className="btn-primary inline-block px-10 py-4 font-label-md text-label-md tracking-wider uppercase" href="#registration">
                  {t('tailoring.heroBtn')}
                </a>
              </div>
            </div>
            <div className="md:col-span-6 relative h-[500px] md:h-[600px]">
              <div className="absolute inset-0 border border-on-background -m-4 z-0"></div>
              <img
                className="w-full h-full object-cover relative z-10 matte-img shadow-2xl"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCOEsEyQKdmWk3AzlBGCcF_t1A_sN2TAfOZ8r7sowkXQKFyuBIv9Xo16vWdeQUrnrjzLrR7wm_dLeCUDhs3-7hn5g75WSPrZxrXzIw-oOXqmokCCO23fyppQ2AXgNFBjRn-66F2zLzhyVa5ethTF818lcyuIyvmIyY-HMELBCbv3wg75u3XXJxdjRszZEm6_LRdtIABxEDwcnIvcHtK_kCBGHAnFd49hS98p5JEHajmFL3uiammI7s4sYok0qo38eOg62kNQgUfFiDt"
                alt="Nghệ nhân thêu trang phục Tuồng"
              />
            </div>
          </div>
        </section>

        <MotifDivider icon="stars" />

        {/* Process Section */}
        <section className="py-16 bg-surface px-margin-mobile md:px-margin-desktop">
          <div className="max-w-container-max mx-auto">
            <div className="text-center mb-16 space-y-3">
              <h2 className="font-headline-lg text-headline-lg uppercase tracking-widest">{t('tailoring.processTitle')}</h2>
              <p className="font-body-md text-body-md max-w-2xl mx-auto opacity-70 italic">{t('tailoring.processSubtitle')}</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
              {/* Step 1 */}
              <div className="flex flex-col items-center text-center p-8 border border-outline hover:border-secondary transition-all group">
                <div className="w-16 h-16 border border-on-background flex items-center justify-center mb-6 group-hover:bg-on-background group-hover:text-secondary-fixed transition-colors">
                  <span className="font-headline-md text-headline-md">01</span>
                </div>
                <h3 className="font-headline-md text-headline-md mb-4">{t('tailoring.step1Title')}</h3>
                <p className="opacity-80">{t('tailoring.step1Desc')}</p>
              </div>
              {/* Step 2 */}
              <div className="flex flex-col items-center text-center p-8 border border-outline hover:border-secondary transition-all group">
                <div className="w-16 h-16 border border-on-background flex items-center justify-center mb-6 group-hover:bg-on-background group-hover:text-secondary-fixed transition-colors">
                  <span className="font-headline-md text-headline-md">02</span>
                </div>
                <h3 className="font-headline-md text-headline-md mb-4">{t('tailoring.step2Title')}</h3>
                <p className="opacity-80">{t('tailoring.step2Desc')}</p>
              </div>
              {/* Step 3 */}
              <div className="flex flex-col items-center text-center p-8 border border-outline hover:border-secondary transition-all group">
                <div className="w-16 h-16 border border-on-background flex items-center justify-center mb-6 group-hover:bg-on-background group-hover:text-secondary-fixed transition-colors">
                  <span className="font-headline-md text-headline-md">03</span>
                </div>
                <h3 className="font-headline-md text-headline-md mb-4">{t('tailoring.step3Title')}</h3>
                <p className="opacity-80">{t('tailoring.step3Desc')}</p>
              </div>
            </div>
          </div>
        </section>

        {/* Premium Redesigned Registration Form Section */}
        <section className="py-24 bg-surface-container-low px-margin-mobile md:px-margin-desktop border-y border-outline" id="registration">
          <div className="max-w-4xl mx-auto bg-surface p-8 md:p-16 border-2 border-on-background relative shadow-2xl overflow-hidden">
            {/* Elegant Corner Ornaments */}
            <div className="absolute top-4 left-4 w-16 h-16 border-t-2 border-l-2 border-primary/30 pointer-events-none"></div>
            <div className="absolute bottom-4 right-4 w-16 h-16 border-b-2 border-r-2 border-primary/30 pointer-events-none"></div>

            <div className="text-center mb-16 space-y-3 relative">
              <span className="text-secondary font-label-md text-xs uppercase tracking-widest font-bold">{t('tailoring.formAtelier')}</span>
              <h2 className="font-display-lg text-primary text-3xl font-bold uppercase tracking-widest">{t('tailoring.formTitle')}</h2>
              <p className="font-body-md italic text-xs text-on-surface-variant max-w-md mx-auto">
                {t('tailoring.formSubtitle')}
              </p>
              <div className="flex items-center justify-center pt-2">
                <span className="w-24 h-px bg-outline-variant/60"></span>
                <span className="material-symbols-outlined text-secondary scale-75 px-3">architecture</span>
                <span className="w-24 h-px bg-outline-variant/60"></span>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-12 relative">
              {/* Section 1: Personal Info */}
              <div className="space-y-6">
                <h3 className="font-label-md text-sm text-secondary uppercase border-b border-outline-variant pb-2 tracking-widest font-bold flex items-center gap-2">
                  <span className="w-5 h-5 bg-secondary text-white text-[10px] rounded-full flex items-center justify-center font-bold">1</span>
                  {t('tailoring.secArtistInfo')}
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="flex flex-col group relative">
                    <label className="text-[10px] uppercase font-bold mb-1 text-on-surface-variant group-focus-within:text-primary transition-colors">
                      {t('tailoring.labelName')}
                    </label>
                    <input
                      required
                      type="text"
                      value={fullName}
                      onChange={e => setFullName(e.target.value)}
                      placeholder="Nguyễn Văn A"
                      className="input-scroll font-body-md w-full bg-transparent border-0 border-b border-on-background py-2 px-0 text-sm focus:ring-0 focus:border-primary transition-all"
                    />
                  </div>

                  <div className="flex flex-col group relative">
                    <label className="text-[10px] uppercase font-bold mb-1 text-on-surface-variant group-focus-within:text-primary transition-colors">
                      {t('tailoring.labelRole')}
                    </label>
                    <select
                      value={role}
                      onChange={e => setRole(e.target.value)}
                      className="input-scroll font-body-md w-full bg-transparent border-0 border-b border-on-background py-2 px-0 text-sm focus:ring-0 focus:border-primary transition-all appearance-none cursor-pointer"
                    >
                      <option value="Nghệ Sĩ Tự Do">{lang === 'zh' ? '自由艺术家' : lang === 'en' ? 'Freelance Artist' : 'Nghệ Sĩ Tự Do'}</option>
                      <option value="Trưởng Đoàn Hát">{lang === 'zh' ? '戏团团长' : lang === 'en' ? 'Opera Troupe Leader' : 'Trưởng Đoàn Hát'}</option>
                      <option value="Nhà Sưu Tầm Cổ Phục">{lang === 'zh' ? '古装收藏家' : lang === 'en' ? 'Heritage Costume Collector' : 'Nhà Sưu Tầm Cổ Phục'}</option>
                      <option value="Khác">{lang === 'zh' ? '其他' : lang === 'en' ? 'Other' : 'Khác'}</option>
                    </select>
                  </div>

                  <div className="flex flex-col md:col-span-2 group relative">
                    <label className="text-[10px] uppercase font-bold mb-1 text-on-surface-variant group-focus-within:text-primary transition-colors">
                      {t('tailoring.labelPhone')}
                    </label>
                    <input
                      required
                      type="tel"
                      value={phone}
                      onChange={e => setPhone(e.target.value)}
                      placeholder="+84 9xx xxx xxx"
                      className="input-scroll font-body-md w-full bg-transparent border-0 border-b border-on-background py-2 px-0 text-sm focus:ring-0 focus:border-primary transition-all"
                    />
                  </div>
                </div>
              </div>

              {/* Section 2: Project Info */}
              <div className="space-y-6">
                <h3 className="font-label-md text-sm text-secondary uppercase border-b border-outline-variant pb-2 tracking-widest font-bold flex items-center gap-2">
                  <span className="w-5 h-5 bg-secondary text-white text-[10px] rounded-full flex items-center justify-center font-bold">2</span>
                  {lang === 'zh' ? '戏剧类别与角色信息' : lang === 'en' ? 'Art Category & Character Details' : 'Thông Tin Loại Hình & Vai Diễn'}
                </h3>
                <div className="space-y-6">
                  <div>
                    <label className="text-[10px] uppercase font-bold text-on-surface-variant tracking-wider block mb-3">
                      {t('tailoring.labelArtType')}
                    </label>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                      {['Tuồng', 'Chèo', 'Cải Lương', 'Múa Cổ Điển'].map(art => {
                        let displayName = art;
                        if (art === 'Tuồng') displayName = t('tailoring.optTuong');
                        if (art === 'Chèo') displayName = t('tailoring.optCheo');
                        if (art === 'Cải Lương') displayName = t('tailoring.optCaiLuong');
                        if (art === 'Múa Cổ Điển') displayName = t('tailoring.optOther');

                        return (
                          <button
                            key={art}
                            type="button"
                            onClick={() => setArtType(art)}
                            className={`p-4 border text-center transition-all duration-300 rounded-sm flex flex-col items-center justify-center gap-2 ${artType === art
                              ? 'border-primary bg-primary/5 text-primary shadow-sm font-bold'
                              : 'border-outline-variant/60 hover:border-secondary text-on-surface-variant hover:text-on-surface'
                              }`}
                          >
                            <span className="material-symbols-outlined text-2xl">
                              {art === 'Tuồng' ? 'theater_comedy' :
                                art === 'Chèo' ? 'grass' :
                                  art === 'Cải Lương' ? 'temple_buddhist' : 'emoji_nature'}
                            </span>
                            <span className="text-xs font-label-md uppercase tracking-wider">{displayName}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="flex flex-col group relative">
                    <label className="text-[10px] uppercase font-bold mb-1 text-on-surface-variant group-focus-within:text-primary transition-colors">
                      {t('tailoring.labelCharacter')}
                    </label>
                    <input
                      required
                      type="text"
                      value={character}
                      onChange={e => setCharacter(e.target.value)}
                      placeholder={lang === 'zh' ? '例如：关公、神女、赵云...' : lang === 'en' ? 'E.g., Guan Gong, Goddess, General...' : 'Ví dụ: Tạ Ôn Đình, Quan Công, Thần Nữ...'}
                      className="input-scroll font-body-md w-full bg-transparent border-0 border-b border-on-background py-2 px-0 text-sm focus:ring-0 focus:border-primary transition-all"
                    />
                  </div>

                  <div className="flex flex-col group relative">
                    <label className="text-[10px] uppercase font-bold mb-1 text-on-surface-variant group-focus-within:text-primary transition-colors">
                      {t('tailoring.labelSpecialRequest')}
                    </label>
                    <textarea
                      value={specialRequest}
                      onChange={e => setSpecialRequest(e.target.value)}
                      placeholder={t('tailoring.specialPlaceholder')}
                      rows="3"
                      className="input-scroll font-body-md w-full bg-transparent border border-on-surface-variant/30 p-3 text-sm focus:outline-none focus:border-primary transition-all resize-none rounded-sm"
                    />
                  </div>
                </div>
              </div>

              {/* Section 3: Measurements */}
              <div className="space-y-6">
                <h3 className="font-label-md text-sm text-secondary uppercase border-b border-outline-variant pb-2 tracking-widest font-bold flex items-center gap-2">
                  <span className="w-5 h-5 bg-secondary text-white text-[10px] rounded-full flex items-center justify-center font-bold">3</span>
                  {t('tailoring.secBodyInfo')}
                </h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                  <div className="flex flex-col bg-surface-container-low p-4 border border-outline-variant/40 rounded-sm hover:border-secondary transition-all">
                    <span className="material-symbols-outlined text-secondary text-xl mb-1">height</span>
                    <label className="text-[9px] uppercase font-bold text-on-surface-variant">{t('tailoring.labelHeight')}</label>
                    <input
                      type="number"
                      value={height}
                      onChange={e => setHeight(e.target.value)}
                      placeholder="170"
                      className="w-full bg-transparent border-0 border-b border-outline-variant py-1 px-0 text-sm font-bold text-on-surface focus:ring-0 focus:border-primary transition-all"
                    />
                  </div>

                  <div className="flex flex-col bg-surface-container-low p-4 border border-outline-variant/40 rounded-sm hover:border-secondary transition-all">
                    <span className="material-symbols-outlined text-secondary text-xl mb-1">monitor_weight</span>
                    <label className="text-[9px] uppercase font-bold text-on-surface-variant">{t('tailoring.labelWeight')}</label>
                    <input
                      type="number"
                      value={weight}
                      onChange={e => setWeight(e.target.value)}
                      placeholder="65"
                      className="w-full bg-transparent border-0 border-b border-outline-variant py-1 px-0 text-sm font-bold text-on-surface focus:ring-0 focus:border-primary transition-all"
                    />
                  </div>

                  <div className="flex flex-col bg-surface-container-low p-4 border border-outline-variant/40 rounded-sm hover:border-secondary transition-all">
                    <span className="material-symbols-outlined text-secondary text-xl mb-1">straighten</span>
                    <label className="text-[9px] uppercase font-bold text-on-surface-variant">{t('tailoring.labelChest')}</label>
                    <input
                      type="number"
                      value={chest}
                      onChange={e => setChest(e.target.value)}
                      placeholder="90"
                      className="w-full bg-transparent border-0 border-b border-outline-variant py-1 px-0 text-sm font-bold text-on-surface focus:ring-0 focus:border-primary transition-all"
                    />
                  </div>

                  <div className="flex flex-col bg-surface-container-low p-4 border border-outline-variant/40 rounded-sm hover:border-secondary transition-all">
                    <span className="material-symbols-outlined text-secondary text-xl mb-1">square_foot</span>
                    <label className="text-[9px] uppercase font-bold text-on-surface-variant">{t('tailoring.labelShoulder')}</label>
                    <input
                      type="number"
                      value={shoulder}
                      onChange={e => setShoulder(e.target.value)}
                      placeholder="42"
                      className="w-full bg-transparent border-0 border-b border-outline-variant py-1 px-0 text-sm font-bold text-on-surface focus:ring-0 focus:border-primary transition-all"
                    />
                  </div>
                </div>
              </div>

              {/* Section 4: File Upload */}
              <div className="space-y-6">
                <h3 className="font-label-md text-sm text-secondary uppercase border-b border-outline-variant pb-2 tracking-widest font-bold flex items-center gap-2">
                  <span className="w-5 h-5 bg-secondary text-white text-[10px] rounded-full flex items-center justify-center font-bold">4</span>
                  {t('tailoring.secSpecial')}
                </h3>
                <div className="mt-2 flex flex-col items-center justify-center px-6 pt-8 pb-8 border-2 border-dashed border-outline-variant/60 hover:border-primary transition-all duration-300 rounded-sm bg-surface-container-low group cursor-pointer relative">
                  <div className="space-y-2 text-center">
                    <span className="material-symbols-outlined text-primary text-4xl mb-1 group-hover:scale-110 transition-transform">upload_file</span>
                    <div className="flex text-sm text-on-surface justify-center">
                      <label className="relative cursor-pointer font-bold text-primary hover:underline" htmlFor="file-upload">
                        <span>{t('tailoring.uploadText')}</span>
                        <input
                          className="sr-only"
                          id="file-upload"
                          name="file-upload"
                          type="file"
                          accept="image/*"
                          onChange={handleFileChange}
                        />
                      </label>
                    </div>
                    <p className="text-[10px] text-on-surface-variant/60 uppercase tracking-wide">{t('tailoring.uploadNote')}</p>
                  </div>

                  {imagePreview ? (
                    <div className="mt-4 flex flex-col items-center z-10 bg-surface p-2 border border-outline rounded-sm relative">
                      <img src={imagePreview} alt="Xem trước bản thiết kế" className="max-w-[200px] max-h-[150px] object-cover" />
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setImageFile(null);
                          setImagePreview('');
                        }}
                        className="absolute -top-2 -right-2 bg-error text-white rounded-full w-5 h-5 flex items-center justify-center text-xs hover:bg-error/90 transition-colors"
                        title="Xóa ảnh"
                      >
                        <span className="material-symbols-outlined text-xs">close</span>
                      </button>
                      <span className="text-[10px] text-on-surface-variant mt-1.5 truncate max-w-[180px]">{imageFile?.name}</span>
                    </div>
                  ) : imageFile ? (
                    <div className="mt-4 flex items-center gap-2 bg-surface p-2 border border-outline rounded-sm z-10">
                      <span className="text-[10px] text-on-surface truncate max-w-[150px] font-bold">{imageFile.name}</span>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setImageFile(null);
                          setImagePreview('');
                        }}
                        className="text-error hover:text-error/80"
                      >
                        <span className="material-symbols-outlined text-xs">delete</span>
                      </button>
                    </div>
                  ) : null}
                </div>
              </div>

              <div className="flex justify-center pt-8">
                <button
                  type="submit"
                  className="btn-primary w-full md:w-auto px-20 py-5 font-headline-md tracking-widest hover:shadow-lg active:scale-95 transition-all text-sm font-bold"
                >
                  {t('tailoring.btnSubmit')}
                </button>
              </div>
            </form>
          </div>
        </section>

        {/* Featured Works Section */}
        <section className="py-24 bg-surface px-margin-mobile md:px-margin-desktop">
          <div className="max-w-container-max mx-auto">
            <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-4">
              <div>
                <h2 className="font-headline-lg text-headline-lg mb-2">{t('tailoring.featuredTitle')}</h2>
                <p className="opacity-70 italic">{t('tailoring.featuredSubtitle')}</p>
              </div>
              <Link
                className="font-label-md text-label-md text-secondary border-b border-secondary hover:opacity-70 transition-all uppercase tracking-widest"
                to="/costumes"
              >
                {t('tailoring.viewAllCatalog')}
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter">
              {/* Work 1 */}
              <div className="group cursor-pointer">
                <div className="aspect-[3/4] overflow-hidden border border-on-background mb-4">
                  <img
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 matte-img"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuDhCdrw1X0tczwB2n12N40eqp-lllDMVCbzXa_CiXicsii-7yv9QRAsXC7wEGZLQp1WG3mqoXIlRtHebEs9ng6kxMw4zJxW7rl9W_l_6kFY4I_R1CpDy6dAMpMRDe9NrsIetzEtZ8Qn8H_n-yTNhEpj27JbBNxxGvIt9Yg0DDvEGv5-nOsM7CkyUMmjA-naCnkqqxjqaXJgFVdzfmyCfiy0sADsR6_2w_jS0L4xlFgYAToLdo6XnvzFUHpUPlXpBsJMIX5U4d8AXPP_"
                    alt="Thiên Phụng Triều Dương"
                  />
                </div>
                <h4 className="font-headline-md text-headline-md mb-1">{t('tailoring.work1Title')}</h4>
                <p className="text-xs uppercase tracking-widest opacity-50">{t('tailoring.work1Desc')}</p>
              </div>

              {/* Work 2 */}
              <div className="group cursor-pointer translate-y-12">
                <div className="aspect-[3/4] overflow-hidden border border-on-background mb-4">
                  <img
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 matte-img"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuB6MGJ1Ep-TVQriYue6G-IfnC-B-ZCJa7Nm1IMFlPeU2nZEHpy4iFDz3N5u5MJSfPYr-mBl7YTEeQpEuSPePkYpKJpT3EEykYmk1g4IY2k91moTT2jJNHvqU3OX2oMeCAacjoPRJ3pdLhwEBi35nC_TiUJdtdbIyZbw71qlRXiIBghxLve-6UoNG_-dkCRwTxCnGgONudyMfxMTi2WVRNW99yRBiuLwlq96JOLB0ht2AsW3ejiDnmH6RrLjpHuhibSGM4NjIHzOww7_"
                    alt="Chiến Bào Long Vân"
                  />
                </div>
                <h4 className="font-headline-md text-headline-md mb-1">{t('tailoring.work2Title')}</h4>
                <p className="text-xs uppercase tracking-widest opacity-50">{t('tailoring.work2Desc')}</p>
              </div>

              {/* Work 3 */}
              <div className="group cursor-pointer">
                <div className="aspect-[3/4] overflow-hidden border border-on-background mb-4">
                  <img
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 matte-img"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuCpdRpuCZV_YFUQgubni88tfvBM6y7gE6IUXD9Y_9hYdMrPAH17yPiHxOPj_dOC4x1oUcCi91y5z0q3NNidaica69WS_pKqPeWqNeWUStMyE3XAXTaf0Ca6EoCs4RWaXLvA1aKSJ7IhOZcX4ihzrTeUNY6gNgS4HhTAbFknoBq7pglfJQdLZVqBPKVXfgaKWx3EBDlj3qDHdjIVkB1bxtxbA7B5NzXA57s5qmBLvSSROs0tpA1HqGmE6VaeXAu7ceOLA1NnLHL74vEy"
                    alt="Hương Sen Đồng Nội"
                  />
                </div>
                <h4 className="font-headline-md text-headline-md mb-1">{t('tailoring.work3Title')}</h4>
                <p className="text-xs uppercase tracking-widest opacity-50">{t('tailoring.work3Desc')}</p>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}