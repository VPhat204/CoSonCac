import React from 'react';
import { Link } from 'react-router-dom';
import Sidebar from '../../../components/Sidebar';
import { useWishlist } from '../hooks/useWishlist';
import { useTranslation } from '../../../hooks/useTranslation';

export default function Wishlist() {
  const { t } = useTranslation();
  const { wishlist, removeFromWishlist, handleAddToCart } = useWishlist();

  const getImageUrl = (url) => {
    if (!url) return '';
    if (url.startsWith('http') || url.startsWith('data:')) return url;
    return `http://localhost:5000/uploads/${url}`;
  };

  return (
    <div className="min-h-screen bg-background text-on-surface font-body-md">
      <main className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter">
          {/* Sidebar */}
          <Sidebar />

          {/* Wishlist Content */}
          <div className="lg:col-span-9">
            <div className="flex flex-col md:flex-row justify-between items-baseline gap-4 mb-8 pb-4 border-b border-outline">
              <div className="space-y-1">
                <h1 className="font-display-lg text-display-lg text-on-background">
                  {t('wishlist.title')}
                </h1>
                <p className="font-body-md text-body-md text-on-surface-variant">
                  {t('wishlist.subtitle')}
                </p>
              </div>
              <div className="flex items-center gap-4">
                <span className="font-label-md text-label-md text-on-surface-variant">
                  {t('wishlist.filter')}
                </span>
                <select className="bg-transparent border-b border-on-background focus:ring-0 focus:border-secondary font-label-md text-label-md py-1 cursor-pointer">
                  <option>{t('wishlist.allCategories')}</option>
                  <option>Tuồng</option>
                  <option>Cải Lương</option>
                  <option>{t('wishlist.accessories')}</option>
                </select>
              </div>
            </div>

            {wishlist.length === 0 ? (
              <div className="border border-outline p-12 text-center bg-surface-container-low">
                <span className="material-symbols-outlined text-5xl text-outline/50 mb-4 block">favorite</span>
                <p className="font-headline-md text-headline-md text-primary">
                  {t('wishlist.emptyTitle')}
                </p>
                <p className="text-on-surface-variant mt-2 mb-8">
                  {t('wishlist.emptyDesc')}
                </p>
                <Link to="/costumes" className="btn-primary inline-block px-8 py-4 font-label-md text-label-md uppercase tracking-widest">
                  {t('wishlist.exploreNow')}
                </Link>
              </div>
            ) : (
              <>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {wishlist.map((item) => (
                    <div key={item.id} className="product-card border border-on-background bg-surface-container flex flex-col group overflow-hidden">
                      <div className="relative aspect-[3/4] overflow-hidden bg-surface-dim">
                        <img 
                          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 grayscale-[20%] group-hover:grayscale-0" 
                          src={getImageUrl(item.image)} 
                          alt={item.name}
                        />
                        <button 
                          onClick={() => removeFromWishlist(item.id)}
                          className="absolute top-4 right-4 bg-surface/80 p-2 hover:bg-white transition-colors"
                        >
                          <span className="material-symbols-outlined text-primary">close</span>
                        </button>
                        <div className="absolute bottom-4 left-4">
                          <span className="bg-secondary-container text-on-secondary-container font-label-md text-[10px] px-3 py-1 uppercase tracking-widest border border-secondary">
                            {item.category || t('wishlist.heritage')}
                          </span>
                        </div>
                      </div>
                      <div className="p-6 flex flex-col gap-4">
                        <h3 className="font-headline-md text-headline-md text-on-surface">{item.name}</h3>
                        <p className="font-body-md text-on-surface-variant line-clamp-2">{item.description || t('wishlist.handcrafted')}</p>
                        <div className="flex flex-col gap-2 mt-auto">
                          <Link to={`/costumes/${item.id}`} className="w-full bg-on-background text-secondary-fixed font-label-md py-3 hover:bg-secondary hover:text-on-secondary transition-all active:opacity-70 uppercase tracking-widest text-center">
                            {t('wishlist.viewDetails')}
                          </Link>
                          <button 
                            onClick={() => handleAddToCart(item)}
                            className="w-full border border-on-background text-on-background font-label-md py-3 hover:bg-on-background hover:text-surface transition-all active:opacity-70 uppercase tracking-widest flex items-center justify-center gap-2"
                          >
                            <span className="material-symbols-outlined text-[18px]">shopping_cart</span>
                            {t('wishlist.addToCart')}
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-12 p-12 border border-dashed border-outline text-center bg-surface-container-low">
                  <p className="font-headline-md text-headline-md text-on-surface-variant mb-4">
                    {t('wishlist.discoverMore')}
                  </p>
                  <Link to="/costumes" className="border border-secondary text-secondary font-label-md px-8 py-3 hover:bg-secondary hover:text-on-secondary transition-all uppercase tracking-widest inline-block">
                    {t('wishlist.viewNewCollection')}
                  </Link>
                </div>
              </>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}