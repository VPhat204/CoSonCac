import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import api, { getUploadUrl } from '../utils/api';
import { useAppearance } from '../features/info/hooks/useAppearance';
import { translations } from '../utils/translations';

export default function Navbar() {
  const { lang, setLang } = useAppearance();
  const t = translations[lang] || translations.vi;

  const location = useLocation();
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const [showSearchDropdown, setShowSearchDropdown] = useState(false);
  const [searching, setSearching] = useState(false);
  const [showMobileMenu, setShowMobileMenu] = useState(false);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/costumes?search=${encodeURIComponent(searchQuery.trim())}`);
      setShowSearchDropdown(false);
      setSearchQuery('');
      setShowMobileMenu(false);
    }
  };

  useEffect(() => {
    if (!searchQuery.trim()) {
      setSearchResults([]);
      setShowSearchDropdown(false);
      return;
    }

    const delayDebounce = setTimeout(async () => {
      setSearching(true);
      try {
        const data = await api.get(`/products?keyword=${encodeURIComponent(searchQuery.trim())}`);
        setSearchResults(data);
        setShowSearchDropdown(true);
      } catch (err) {
        console.error('Lỗi tìm kiếm:', err.message);
      } finally {
        setSearching(false);
      }
    }, 300);

    return () => clearTimeout(delayDebounce);
  }, [searchQuery]);

  useEffect(() => {
    const handleCloseDropdown = (e) => {
      if (!e.target.closest('form')) {
        setShowSearchDropdown(false);
      }
    };
    window.addEventListener('click', handleCloseDropdown);
    return () => window.removeEventListener('click', handleCloseDropdown);
  }, []);

  const [showNotifications, setShowNotifications] = useState(false);
  const [unreadCount, setUnreadCount] = useState(0);
  const [notifications, setNotifications] = useState([]);
  const [isAuthenticated, setIsAuthenticated] = useState(Boolean(localStorage.getItem('token')));
  const [cartCount, setCartCount] = useState(0);
  const [visibleCount, setVisibleCount] = useState(10);

  const syncCartCount = () => {
    try {
      const cart = JSON.parse(localStorage.getItem('cart') || '[]');
      const count = cart.reduce((total, item) => total + (item.quantity || 0), 0);
      setCartCount(count);
    } catch (err) {
      setCartCount(0);
    }
  };

  useEffect(() => {
    const syncAuthState = () => setIsAuthenticated(Boolean(localStorage.getItem('token')));
    
    const handleSync = () => {
      syncAuthState();
      syncCartCount();
    };

    handleSync();

    window.addEventListener('storage', handleSync);
    window.addEventListener('focus', handleSync);

    return () => {
      window.removeEventListener('storage', handleSync);
      window.removeEventListener('focus', handleSync);
    };
  }, []);

  useEffect(() => {
    if (!isAuthenticated) {
      setNotifications([]);
      setUnreadCount(0);
      return;
    }

    async function loadNotifications() {
      try {
        const list = await api.get('/notifications');
        setNotifications(list);
        setUnreadCount(list.filter((n) => n.is_read === 0).length);
      } catch (err) {
        console.error('Không thể lấy thông báo:', err.message);
      }
    }

    loadNotifications();
    const interval = setInterval(loadNotifications, 15000);
    return () => {
      clearInterval(interval);
    };
  }, [isAuthenticated]);

  const toggleNotifications = async () => {
    const nextShow = !showNotifications;
    setShowNotifications(nextShow);

    if (!nextShow) {
      setVisibleCount(10);
    }

    if (nextShow && unreadCount > 0) {
      try {
        const unread = notifications.filter(n => n.is_read === 0);
        for (const item of unread) {
          await api.put(`/notifications/${item.id}/read`);
        }
        setUnreadCount(0);
        setNotifications(prev => prev.map(n => ({ ...n, is_read: 1 })));
      } catch (err) {
        console.error('Không thể đánh dấu thông báo đã đọc:', err.message);
      }
    }
  };

  const getLinkClass = (path) => {
    const isCurrent = location.pathname === path;
    return isCurrent
      ? "text-primary font-bold border-b-2 border-secondary pb-1 font-label-md text-label-md hover:text-secondary transition-colors duration-300"
      : "text-on-surface font-medium font-label-md text-label-md hover:text-secondary transition-colors duration-300";
  };

  return (
    <header className="w-full top-0 sticky z-50 bg-surface border-b border-on-surface-variant/20 parchment-texture">
      <nav className="flex justify-between items-center max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop py-unit">
        
        {/* Left Side: Brand & Desktop Menu Links */}
        <div className="flex items-center gap-12">
          {/* Hamburger Menu Icon for Mobile & Tablet */}
          <button
            onClick={() => setShowMobileMenu(true)}
            className="md:hidden text-primary hover:text-secondary transition-all flex items-center p-1"
            aria-label="Open mobile menu"
          >
            <span className="material-symbols-outlined text-[28px]">menu</span>
          </button>

          <Link className="font-headline-lg text-headline-lg text-primary tracking-tighter" to="/">
            Cổ Phong Các
          </Link>
          
          <div className="hidden md:flex items-center gap-8">
            <Link className={getLinkClass('/')} to="/">{t.navHome}</Link>
            <Link className={getLinkClass('/costumes')} to="/costumes">{t.navStore}</Link>
            <Link className={getLinkClass('/tailoring')} to="/tailoring">{t.navTailoring}</Link>
            <Link className={getLinkClass('/about')} to="/about">{t.navStory}</Link>
          </div>
        </div>

        {/* Right Side: Search Box & Actions Panel */}
        <div className="flex items-center gap-6">
          <form onSubmit={handleSearchSubmit} className="hidden lg:flex items-center bg-surface-container px-4 py-1.5 border border-outline/30 relative">
            <span className="material-symbols-outlined text-on-surface-variant text-sm mr-2">search</span>
            <input 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onFocus={() => searchQuery.trim() && setShowSearchDropdown(true)}
              className="bg-transparent border-none focus:ring-0 text-label-md placeholder:text-on-surface-variant/50 w-48 outline-none" 
              placeholder={t.navSearchPlaceholder} 
              type="text" 
            />

            {/* Autocomplete Dropdown */}
            {showSearchDropdown && (searchQuery.trim() !== '') && (
              <div className="absolute left-0 right-0 top-full mt-2 bg-surface border border-outline shadow-2xl z-50 max-h-96 overflow-y-auto divide-y divide-outline/30 w-72 md:w-80 rounded-sm">
                {searching ? (
                  <p className="text-xs text-on-surface-variant italic p-4 text-center">{t.navSearching}</p>
                ) : searchResults.length === 0 ? (
                  <p className="text-xs text-on-surface-variant italic p-4 text-center">{t.navNoResults}</p>
                ) : (
                  <>
                    <div className="max-h-64 overflow-y-auto divide-y divide-outline/10">
                      {searchResults.slice(0, 5).map((costume) => (
                        <Link 
                          key={costume.id}
                          to={`/costumes/${costume.id}`}
                          onClick={() => {
                            setShowSearchDropdown(false);
                            setSearchQuery('');
                          }}
                          className="flex gap-3 items-center p-3 hover:bg-surface-container transition-colors"
                        >
                          <div className="w-10 h-10 bg-cover bg-center border border-outline flex-shrink-0">
                            <img 
                              className="w-full h-full object-cover" 
                              src={getUploadUrl(costume.main_image) || 'https://images.unsplash.com/photo-1590073844006-33379778ae09?q=80&w=600&auto=format&fit=crop'} 
                              alt={costume.name} 
                            />
                          </div>
                          <div className="flex-1 min-w-0 text-left">
                            <h4 className="font-bold text-xs text-on-surface truncate">{costume.name}</h4>
                            <span className="text-[10px] text-primary font-bold block mt-0.5">
                              {costume.price ? parseFloat(costume.price).toLocaleString('vi-VN') : 0}₫
                            </span>
                          </div>
                        </Link>
                      ))}
                    </div>
                    {searchResults.length > 5 && (
                      <button
                        type="submit"
                        onClick={() => {
                          setShowSearchDropdown(false);
                        }}
                        className="w-full text-center py-2.5 text-xs font-bold text-primary hover:text-secondary transition-colors bg-surface-container-low font-label-md border-t border-outline/20"
                      >
                        {t.navViewList} ({searchResults.length} {lang === 'vi' ? 'sản phẩm' : lang === 'zh' ? '个商品' : 'items'})
                      </button>
                    )}
                  </>
                )}
              </div>
            )}
          </form>

          <div className="flex items-center gap-4 relative">
            {/* Notification Bell Dropdown */}
            <div className="relative">
              <button 
                onClick={toggleNotifications}
                className="text-primary hover:text-secondary transition-colors flex items-center relative p-1" 
                title={t.tooltipNotifications}
              >
                <span className="material-symbols-outlined">notifications</span>
                {unreadCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-primary text-white text-[9px] font-bold w-4 h-4 rounded-full flex items-center justify-center border border-surface">
                    {unreadCount}
                  </span>
                )}
              </button>

              {/* Notification Dropdown Panel */}
              {showNotifications && (
                <div className="absolute right-0 mt-3 w-80 bg-surface border border-outline p-4 z-50 shadow-xl rounded-sm">
                  <div className="flex justify-between items-center border-b border-outline-variant pb-2 mb-3">
                    <span className="font-label-md text-xs font-bold text-primary uppercase tracking-wider">{t.navNewNotifications}</span>
                    <button 
                      onClick={() => {
                        setShowNotifications(false);
                        setVisibleCount(10);
                      }} 
                      className="text-xs text-on-surface-variant hover:text-primary font-bold"
                    >
                      {t.navClose}
                    </button>
                  </div>
                  <div className="space-y-3 max-h-80 overflow-y-auto">
                    {notifications.length === 0 ? (
                      <p className="text-xs text-on-surface-variant italic text-center py-4">{t.navNoNotifications}</p>
                    ) : (
                      <>
                        {notifications.slice(0, visibleCount).map(item => (
                          <div key={item.id} className="text-xs font-body-md border-b border-outline-variant/30 pb-2 last:border-0 last:pb-0">
                            <p className="text-on-surface font-medium">{item.message}</p>
                            <span className="text-[10px] text-on-surface-variant/60 block mt-1">
                              {new Date(item.created_at).toLocaleString('vi-VN')}
                            </span>
                          </div>
                        ))}
                        {notifications.length > visibleCount && (
                          <button
                            onClick={() => setVisibleCount(prev => prev + 10)}
                            className="w-full text-center py-2 text-xs font-bold text-primary hover:text-secondary transition-colors border-t border-outline/20 mt-2"
                          >
                            {t.navShowMore} (+10)
                          </button>
                        )}
                      </>
                    )}
                  </div>
                </div>
              )}
            </div>

            <Link className="text-primary hover:text-secondary transition-colors flex items-center relative p-1" to="/cart" title={t.tooltipCart}>
              <span className="material-symbols-outlined">shopping_bag</span>
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-secondary text-white text-[9px] font-bold w-4 h-4 rounded-full flex items-center justify-center border border-surface">
                  {cartCount}
                </span>
              )}
            </Link>

            {isAuthenticated ? (
              <Link className="flex items-center text-primary hover:text-secondary transition-colors p-1" to="/profile" title={t.tooltipAccount}>
                <span className="material-symbols-outlined">person</span>
              </Link>
            ) : (
              <Link className="rounded-full border border-primary/20 bg-primary/10 px-3 py-1.5 text-sm font-semibold text-primary transition-colors hover:bg-primary/20" to="/login">
                {t.navLogin}
              </Link>
            )}
          </div>
        </div>
      </nav>

      {/* ─── Mobile/Tablet Side Menu Drawer ─── */}
      {showMobileMenu && (
        <div className="fixed inset-0 z-50 flex md:hidden">
          {/* Backdrop Overlay */}
          <div
            onClick={() => setShowMobileMenu(false)}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm transition-opacity"
          />

          {/* Drawer Panel */}
          <div className="relative flex w-full max-w-xs flex-col bg-surface parchment-texture border-r border-outline/30 p-6 shadow-2xl transition-all duration-300">
            <div className="flex items-center justify-between border-b border-outline/20 pb-4 mb-6">
              <span className="font-headline-lg text-headline-md text-primary tracking-tighter">Cổ Phong Các</span>
              <button
                onClick={() => setShowMobileMenu(false)}
                className="text-on-surface-variant hover:text-primary transition-colors p-1"
                aria-label="Close menu"
              >
                <span className="material-symbols-outlined text-[24px]">close</span>
              </button>
            </div>

            {/* Mobile/Tablet Search */}
            <form onSubmit={handleSearchSubmit} className="flex items-center bg-surface-container px-4 py-2 border border-outline/30 mb-6 relative">
              <span className="material-symbols-outlined text-on-surface-variant text-sm mr-2">search</span>
              <input 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="bg-transparent border-none focus:ring-0 text-label-md placeholder:text-on-surface-variant/50 w-full outline-none" 
                placeholder={t.navSearchPlaceholder} 
                type="text" 
              />
            </form>

            {/* Menu Links */}
            <div className="flex flex-col gap-4 mb-auto">
              <Link 
                className={`py-2 text-[15px] font-bold uppercase tracking-wider border-b border-outline/10 transition-colors ${
                  location.pathname === '/' ? 'text-primary' : 'text-on-surface hover:text-secondary'
                }`}
                to="/"
                onClick={() => setShowMobileMenu(false)}
              >
                {t.navHome}
              </Link>
              <Link 
                className={`py-2 text-[15px] font-bold uppercase tracking-wider border-b border-outline/10 transition-colors ${
                  location.pathname === '/costumes' ? 'text-primary' : 'text-on-surface hover:text-secondary'
                }`}
                to="/costumes"
                onClick={() => setShowMobileMenu(false)}
              >
                {t.navStore}
              </Link>
              <Link 
                className={`py-2 text-[15px] font-bold uppercase tracking-wider border-b border-outline/10 transition-colors ${
                  location.pathname === '/tailoring' ? 'text-primary' : 'text-on-surface hover:text-secondary'
                }`}
                to="/tailoring"
                onClick={() => setShowMobileMenu(false)}
              >
                {t.navTailoring}
              </Link>
              <Link 
                className={`py-2 text-[15px] font-bold uppercase tracking-wider border-b border-outline/10 transition-colors ${
                  location.pathname === '/about' ? 'text-primary' : 'text-on-surface hover:text-secondary'
                }`}
                to="/about"
                onClick={() => setShowMobileMenu(false)}
              >
                {t.navStory}
              </Link>
            </div>

            {/* Language Selector in Drawer Footer */}
            <div className="border-t border-outline/20 pt-6 mt-6">
              <span className="text-[10px] font-bold uppercase text-on-surface-variant block mb-3">{t.appTitleLanguage || 'Ngôn Ngữ'}</span>
              <div className="grid grid-cols-3 gap-2">
                <button
                  onClick={() => { setLang('vi'); setShowMobileMenu(false); }}
                  className={`py-2 text-xs font-bold rounded-lg border transition-all ${
                    lang === 'vi'
                      ? 'border-primary bg-primary/10 text-primary'
                      : 'border-outline/30 bg-surface-container/50 text-on-surface-variant'
                  }`}
                >
                  VI
                </button>
                <button
                  onClick={() => { setLang('en'); setShowMobileMenu(false); }}
                  className={`py-2 text-xs font-bold rounded-lg border transition-all ${
                    lang === 'en'
                      ? 'border-primary bg-primary/10 text-primary'
                      : 'border-outline/30 bg-surface-container/50 text-on-surface-variant'
                  }`}
                >
                  EN
                </button>
                <button
                  onClick={() => { setLang('zh'); setShowMobileMenu(false); }}
                  className={`py-2 text-xs font-bold rounded-lg border transition-all ${
                    lang === 'zh'
                      ? 'border-primary bg-primary/10 text-primary'
                      : 'border-outline/30 bg-surface-container/50 text-on-surface-variant'
                  }`}
                >
                  ZH
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
