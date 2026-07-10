import React from 'react';
import MotifDivider from '../../../components/MotifDivider';
import Sidebar from '../../../components/Sidebar';
import { useUserProfile } from '../hooks/useUserProfile';
import { useTranslation } from '../../../hooks/useTranslation';

export default function UserProfile() {
  const { t } = useTranslation();
  const {
    name,
    setName,
    email,
    setEmail,
    phone,
    setPhone,
    birthdate,
    setBirthdate,
    address,
    setAddress,
    gender,
    setGender,
    avatar,
    fileInputRef,
    profileLoading,
    handleCameraClick,
    handleFileChange,
    handleSaveProfile
  } = useUserProfile();

  if (profileLoading) {
    return (
      <div className="min-h-screen bg-background text-on-surface font-body-md flex items-center justify-center">
        <p className="font-headline-md text-primary">
          {t('profile.loading')}
        </p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background text-on-surface font-body-md">
      <main className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter">
          {/* Sidebar */}
          <Sidebar />

          {/* Profile Content */}
          <div className="lg:col-span-9 border-2 border-on-background bg-surface p-8 md:p-12 relative shadow-xl overflow-hidden">
            {/* Elegant Corner Ornaments */}
            <div className="absolute top-4 left-4 w-12 h-12 border-t-2 border-l-2 border-primary/20 pointer-events-none"></div>
            <div className="absolute bottom-4 right-4 w-12 h-12 border-b-2 border-r-2 border-primary/20 pointer-events-none"></div>

            <header className="mb-12 text-center relative">
              <h1 className="font-display-lg text-display-lg text-primary mb-2 font-bold">
                {t('profile.title')}
              </h1>
              <p className="font-body-md text-on-surface-variant italic">
                {t('profile.subtitle')}
              </p>
              <MotifDivider icon="star" />
            </header>

            <form onSubmit={handleSaveProfile} className="space-y-12 relative">
              {/* Profile Picture Section */}
              <div className="flex flex-col items-center gap-6 mb-12">
                <div className="relative group">
                  <div className="w-32 h-32 md:w-36 md:h-36 border-2 border-secondary p-1 rounded-full overflow-hidden bg-surface-container shadow-md">
                    <div className="w-full h-full rounded-full overflow-hidden">
                      <img 
                        className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-500 scale-102" 
                        src={avatar || "https://lh3.googleusercontent.com/aida-public/AB6AXuDxBsp4S4HXTGvcg-Y1ORDsCmViJv3FzIaNlyBTpF1QzAHcJY43Ypm5OAAUMruazjx_pmU5drPmKrOQuR8r4GA03NOOlt1htpdEDNQngh5epPC4sRNZ14Fwh3qjqbFZWKMjJ6GqEh_XmUe2cakWSMm8V1J-BqFiQXcKycrp2zQDaUwIyhxeXpCTq9ORMIDmYIkuOQTS_Oiv0L-oBzohFTBaSnQV83UzkYFCXrt1rSjFS7BObwTv5FHMWc5vQAJ4bZXyaAItMQhNX5Yu"} 
                        alt="Avatar"
                      />
                    </div>
                  </div>
                  <button 
                    onClick={handleCameraClick}
                    className="absolute bottom-1 right-1 bg-primary text-on-primary p-2 flex items-center justify-center hover:bg-secondary transition-colors duration-300 shadow-md rounded-full" 
                    type="button"
                  >
                    <span className="material-symbols-outlined text-[18px]">photo_camera</span>
                  </button>
                  <input 
                    type="file" 
                    ref={fileInputRef} 
                    onChange={handleFileChange} 
                    accept="image/*" 
                    className="hidden" 
                  />
                </div>
                <p className="font-label-md text-xs text-on-surface-variant uppercase tracking-widest font-bold">
                  {t('profile.avatar')}
                </p>
              </div>

              {/* Personal Information Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-10">
                <div className="flex flex-col group">
                  <label className="text-[10px] uppercase font-bold text-on-surface-variant group-focus-within:text-primary transition-colors tracking-wide">
                    {t('profile.fullName')}
                  </label>
                  <input 
                    className="input-scroll font-body-md w-full bg-transparent border-0 border-b border-on-background py-2 px-0 text-sm focus:ring-0 focus:border-primary transition-all" 
                    type="text" 
                    value={name}
                    onChange={e => setName(e.target.value)}
                  />
                </div>

                <div className="flex flex-col group">
                  <label className="text-[10px] uppercase font-bold text-on-surface-variant group-focus-within:text-primary transition-colors tracking-wide">
                    {t('profile.email')}
                  </label>
                  <input 
                    className="input-scroll font-body-md w-full bg-transparent border-0 border-b border-on-background py-2 px-0 text-sm focus:ring-0 focus:border-primary transition-all" 
                    type="email" 
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                  />
                </div>

                <div className="flex flex-col group">
                  <label className="text-[10px] uppercase font-bold text-on-surface-variant group-focus-within:text-primary transition-colors tracking-wide">
                    {t('profile.phone')}
                  </label>
                  <input 
                    className="input-scroll font-body-md w-full bg-transparent border-0 border-b border-on-background py-2 px-0 text-sm focus:ring-0 focus:border-primary transition-all" 
                    type="tel" 
                    value={phone}
                    onChange={e => setPhone(e.target.value)}
                  />
                </div>

                <div className="flex flex-col group">
                  <label className="text-[10px] uppercase font-bold text-on-surface-variant group-focus-within:text-primary transition-colors tracking-wide">
                    {t('profile.birthdate')}
                  </label>
                  <input 
                    className="input-scroll font-body-md w-full bg-transparent border-0 border-b border-on-background py-2 px-0 text-sm focus:ring-0 focus:border-primary transition-all cursor-pointer" 
                    type="date" 
                    value={birthdate}
                    onChange={e => setBirthdate(e.target.value)}
                  />
                </div>

                <div className="flex flex-col md:col-span-2 group">
                  <label className="text-[10px] uppercase font-bold text-on-surface-variant group-focus-within:text-primary transition-colors tracking-wide">
                    {t('profile.address')}
                  </label>
                  <input 
                    className="input-scroll font-body-md w-full bg-transparent border-0 border-b border-on-background py-2 px-0 text-sm focus:ring-0 focus:border-primary transition-all" 
                    type="text" 
                    value={address}
                    onChange={e => setAddress(e.target.value)}
                  />
                </div>

                {/* Gender (Interactive select cards) */}
                <div className="flex flex-col md:col-span-2">
                  <label className="text-[10px] uppercase font-bold text-on-surface-variant tracking-wider mb-3">
                    {t('profile.gender')}
                  </label>
                  <div className="grid grid-cols-3 gap-4">
                    {[
                      { value: 'male', label: t('profile.male'), icon: 'male' },
                      { value: 'female', label: t('profile.female'), icon: 'female' },
                      { value: 'other', label: t('profile.other'), icon: 'transgender' }
                    ].map(g => (
                      <button
                        key={g.value}
                        type="button"
                        onClick={() => setGender(g.value)}
                        className={`p-3 border text-center transition-all duration-300 rounded-sm flex items-center justify-center gap-2 ${
                          gender === g.value
                            ? 'border-primary bg-primary/5 text-primary shadow-sm font-bold'
                            : 'border-outline-variant/60 hover:border-secondary text-on-surface-variant hover:text-on-surface'
                        }`}
                      >
                        <span className="material-symbols-outlined text-lg">
                          {g.icon}
                        </span>
                        <span className="text-xs font-label-md uppercase tracking-wider">{g.label}</span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row justify-end gap-4 pt-12 border-t border-outline-variant">
                <button 
                  className="px-8 py-3.5 border border-on-background text-primary font-label-md text-xs uppercase tracking-widest hover:bg-surface-container-high transition-all active:scale-97 font-bold" 
                  type="button"
                >
                  {t('profile.cancel')}
                </button>
                <button 
                  className="btn-primary px-10 py-3.5 font-label-md text-xs uppercase tracking-widest hover:shadow-lg active:scale-97 transition-all font-bold" 
                  type="submit"
                >
                  {t('profile.save')}
                </button>
              </div>
            </form>
          </div>
        </div>
      </main>
    </div>
  );
}