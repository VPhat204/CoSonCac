import React, { createContext, useContext, useState, useEffect } from 'react';

const CartContext = createContext();

export function CartProvider({ children }) {
  const [cartItems, setCartItems] = useState([]);

  // Load initial cart
  const loadCart = () => {
    try {
      const items = JSON.parse(localStorage.getItem('cart') || '[]');
      setCartItems(items);
    } catch (err) {
      console.error('Error loading cart:', err);
    }
  };

  useEffect(() => {
    loadCart();

    const handleStorageChange = () => {
      loadCart();
    };
    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, []);

  const updateQuantity = (itemId, size, delta) => {
    const updated = cartItems.map(item => {
      if (item.id === itemId && item.size === size) {
        const newQty = Math.max(1, item.quantity + delta);
        return { ...item, quantity: newQty };
      }
      return item;
    });
    setCartItems(updated);
    localStorage.setItem('cart', JSON.stringify(updated));
    window.dispatchEvent(new Event('storage'));
  };

  const deleteItem = (itemId, size) => {
    const updated = cartItems.filter(item => !(item.id === itemId && item.size === size));
    setCartItems(updated);
    localStorage.setItem('cart', JSON.stringify(updated));
    window.dispatchEvent(new Event('storage'));
  };

  const addToCart = (product, size, qty, mainImageUrl) => {
    const existingIndex = cartItems.findIndex(item => item.id === product.id && item.size === size);
    let updated;
    if (existingIndex !== -1) {
      updated = cartItems.map((item, index) => {
        if (index === existingIndex) {
          return { ...item, quantity: item.quantity + qty };
        }
        return item;
      });
    } else {
      updated = [
        ...cartItems,
        {
          id: product.id,
          name: product.name,
          image: mainImageUrl || '',
          price: parseFloat(product.price),
          size: size,
          quantity: qty,
          material: product.material || 'Gấm thêu'
        }
      ];
    }
    setCartItems(updated);
    localStorage.setItem('cart', JSON.stringify(updated));
    window.dispatchEvent(new Event('storage'));
  };

  const clearCart = () => {
    setCartItems([]);
    localStorage.removeItem('cart');
    window.dispatchEvent(new Event('storage'));
  };

  return (
    <CartContext.Provider value={{
      cartItems,
      setCartItems,
      updateQuantity,
      deleteItem,
      addToCart,
      clearCart
    }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCartContext() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCartContext must be used within a CartProvider');
  }
  return context;
}
