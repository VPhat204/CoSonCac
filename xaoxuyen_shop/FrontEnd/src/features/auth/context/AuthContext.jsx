import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { authService } from '../services/auth.service';
import { clearAppearance, loadAppearanceForUser } from '../../info/hooks/useAppearance';
import api from '../../../utils/api';

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [isAuthenticated, setIsAuthenticated] = useState(Boolean(localStorage.getItem('token')));
  const [user, setUser] = useState(() => {
    const userStr = localStorage.getItem('user');
    try { return userStr ? JSON.parse(userStr) : null; } catch { return null; }
  });
  const [authLoading, setAuthLoading] = useState(Boolean(localStorage.getItem('token')));

  // ── Fetch user mới nhất từ DB ─────────────────────────────────────────────
  const fetchUserFromDB = useCallback(async () => {
    const token = localStorage.getItem('token');
    if (!token) return;
    try {
      const data = await api.get('/auth/profile');
      // API đã trả về camelCase: fullName, dateOfBirth, ...
      const freshUser = {
        id:          data.id,
        fullName:    data.fullName,
        email:       data.email,
        phone:       data.phone,
        role:        data.role,
        gender:      data.gender,
        dateOfBirth: data.dateOfBirth,
        address:     data.address,
        avatar:      data.avatar,
        createdAt:   data.createdAt,
      };
      setUser(freshUser);
      localStorage.setItem('user', JSON.stringify(freshUser));
    } catch (err) {
      // Token hết hạn hoặc không hợp lệ → logout
      if (err.message?.includes('401') || err.message?.includes('403')) {
        logout();
      }
    } finally {
      setAuthLoading(false);
    }
  }, []); // eslint-disable-line

  const login = async (email, password) => {
    const data = await authService.login(email, password);

    // Nếu server yêu cầu OTP (2FA), KHÔNG lưu token/user vào localStorage
    if (data.requireOtp) {
      return data;
    }

    localStorage.setItem('token', data.token);
    localStorage.setItem('user', JSON.stringify(data.user));
    window.dispatchEvent(new Event('storage'));

    setIsAuthenticated(true);
    setUser(data.user);

    // Fetch dữ liệu mới nhất từ DB sau khi login
    api.get('/auth/profile').then(profile => {
      const freshUser = {
        id:          profile.id,
        fullName:    profile.fullName,
        email:       profile.email,
        phone:       profile.phone,
        role:        profile.role,
        gender:      profile.gender,
        dateOfBirth: profile.dateOfBirth,
        address:     profile.address,
        avatar:      profile.avatar,
        createdAt:   profile.createdAt,
      };
      setUser(freshUser);
      localStorage.setItem('user', JSON.stringify(freshUser));
    }).catch(() => {});

    loadAppearanceForUser().catch(() => {});

    return data;
  };

  const logout = () => {
    clearAppearance();
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    window.dispatchEvent(new Event('storage'));
    setIsAuthenticated(false);
    setUser(null);
  };

  const register = async (userData) => authService.register(userData);

  const forgotPassword = async (email) => authService.forgotPassword(email);

  // ── Khi app khởi động hoặc token thay đổi ────────────────────────────────
  useEffect(() => {
    if (localStorage.getItem('token')) {
      // Fetch dữ liệu user từ DB ngay khi mount/refresh
      fetchUserFromDB();
      loadAppearanceForUser().catch(() => {});
    } else {
      setAuthLoading(false);
    }

    const handleSync = () => {
      const token = localStorage.getItem('token');
      setIsAuthenticated(Boolean(token));
      if (token) {
        fetchUserFromDB();
      } else {
        const userStr = localStorage.getItem('user');
        try { setUser(userStr ? JSON.parse(userStr) : null); } catch { setUser(null); }
      }
    };

    window.addEventListener('storage', handleSync);
    return () => window.removeEventListener('storage', handleSync);
  }, []); // eslint-disable-line

  return (
    <AuthContext.Provider value={{
      isAuthenticated,
      authLoading,
      user,
      login,
      logout,
      register,
      forgotPassword,
      refreshUser: fetchUserFromDB,
    }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
