import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';

const CatalogContext = createContext();

export function CatalogProvider({ children }) {
  const [wishlist, setWishlist] = useState([]);

  const loadWishlist = useCallback(() => {
    const userStr = localStorage.getItem('user');
    if (userStr) {
      try {
        const currentUser = JSON.parse(userStr);
        if (currentUser.id) {
          const wishlistKey = `wishlist_${currentUser.id}`;
          const stored = JSON.parse(localStorage.getItem(wishlistKey) || '[]');
          setWishlist(stored);
          return;
        }
      } catch (err) {
        console.error('Error parsing user or loading wishlist:', err);
      }
    }
    setWishlist([]);
  }, []);

  useEffect(() => {
    loadWishlist();

    const handleSync = () => {
      loadWishlist();
    };

    window.addEventListener('storage', handleSync);
    return () => window.removeEventListener('storage', handleSync);
  }, [loadWishlist]);

  const removeFromWishlist = useCallback((productId) => {
    const userStr = localStorage.getItem('user');
    if (!userStr) return;
    const currentUser = JSON.parse(userStr);
    if (!currentUser.id) return;

    const wishlistKey = `wishlist_${currentUser.id}`;
    const updated = wishlist.filter(item => item.id !== productId);
    setWishlist(updated);
    localStorage.setItem(wishlistKey, JSON.stringify(updated));
    window.dispatchEvent(new Event('storage'));
  }, [wishlist]);

  const toggleWishlist = useCallback((product) => {
    const userStr = localStorage.getItem('user');
    if (!userStr) return false;
    const currentUser = JSON.parse(userStr);
    if (!currentUser.id) return false;

    const wishlistKey = `wishlist_${currentUser.id}`;
    const isExist = wishlist.some(item => item.id === product.id);

    let updated;
    let added = false;
    if (isExist) {
      updated = wishlist.filter(item => item.id !== product.id);
    } else {
      const mainImg = product.images?.find(img => img.is_main === 1) || product.images?.[0] || {};
      updated = [...wishlist, {
        id: product.id,
        name: product.name,
        price: parseFloat(product.price),
        image: mainImg.image_url || '',
        description: product.description || 'Cổ phục di sản',
        category: product.category_name || 'Di sản',
        material: product.material || 'Gấm thêu',
        rating: product.rating || '5.0'
      }];
      added = true;
    }

    setWishlist(updated);
    localStorage.setItem(wishlistKey, JSON.stringify(updated));
    window.dispatchEvent(new Event('storage'));
    return added;
  }, [wishlist]);

  return (
    <CatalogContext.Provider value={{
      wishlist,
      loadWishlist,
      removeFromWishlist,
      toggleWishlist
    }}>
      {children}
    </CatalogContext.Provider>
  );
}

export function useCatalogContext() {
  const context = useContext(CatalogContext);
  if (!context) {
    throw new Error('useCatalogContext must be used within a CatalogProvider');
  }
  return context;
}
