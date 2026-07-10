/**
 * useAppearance — Cài đặt giao diện riêng biệt theo từng user.
 *
 * Flow:
 *  1. initAppearance()      → App.js gọi khi khởi động, apply localStorage ngay
 *  2. loadAppearanceForUser() → AuthContext gọi sau login / khi đã có token
 *                              fetch DB → apply → lưu localStorage
 *  3. useAppearance hook    → component dùng để đọc + cập nhật settings
 *  4. clearAppearance()     → AuthContext gọi khi logout → reset DOM về default
 *
 * Cô lập theo user:
 *  - localStorage key = "appearance_<userId>"
 *  - DB query dùng JWT → server chỉ trả data của đúng user đó
 *  - Singleton reset khi userId thay đổi
 */
import { useState, useEffect, useCallback } from 'react';
import { fetchSettings, saveSettings } from '../api/settingsApi';

// ─── Defaults ─────────────────────────────────────────────────────────────────
const DEFAULTS = { theme: 'light', fontSize: 'medium', lang: 'vi' };

// ─── localStorage helpers (keyed by userId) ───────────────────────────────────
function storageKey(userId) {
  return userId ? `appearance_${userId}` : 'appearance_guest';
}
function loadLocal(userId) {
  try {
    const raw = localStorage.getItem(storageKey(userId));
    return raw ? { ...DEFAULTS, ...JSON.parse(raw) } : { ...DEFAULTS };
  } catch { return { ...DEFAULTS }; }
}
function saveLocal(userId, prefs) {
  localStorage.setItem(storageKey(userId), JSON.stringify(prefs));
}

// ─── DOM helpers ──────────────────────────────────────────────────────────────
function applyToDOM({ theme, fontSize }) {
  const html = document.documentElement;
  if (theme === 'light') { html.removeAttribute('data-theme'); }
  else                   { html.setAttribute('data-theme', theme); }
  html.setAttribute('data-fontsize', fontSize);
}

// ─── DB mapping ───────────────────────────────────────────────────────────────
function dbToLocal(row) {
  return {
    theme:    row.theme     || DEFAULTS.theme,
    fontSize: row.font_size || DEFAULTS.fontSize,
    lang:     row.language  || DEFAULTS.lang,
  };
}
function localToDb(prefs) {
  return { theme: prefs.theme, font_size: prefs.fontSize, language: prefs.lang };
}

// ─── Đọc userId từ localStorage ───────────────────────────────────────────────
function getCurrentUserId() {
  try {
    const raw = localStorage.getItem('user');
    if (!raw) return null;
    const u = JSON.parse(raw);
    return u?.id ? String(u.id) : null;
  } catch { return null; }
}

// ─── Module-level singleton ───────────────────────────────────────────────────
let _userId    = null;
let _current   = { ...DEFAULTS };
let _listeners = [];

function _notify() {
  _listeners.forEach(fn => fn({ ..._current }));
}

function _apply(prefs, userId) {
  _current = prefs;
  _userId  = userId;
  applyToDOM(prefs);
  _notify();
}

// ─── Public: App.js gọi một lần trước render ─────────────────────────────────
export function initAppearance() {
  const uid = getCurrentUserId();
  _userId  = uid;
  _current = loadLocal(uid);
  applyToDOM(_current);
}

// ─── Public: AuthContext gọi ngay sau login thành công ───────────────────────
/**
 * Fetch settings của user từ DB và apply ngay lập tức.
 * Gọi sau khi token đã được lưu vào localStorage.
 */
export async function loadAppearanceForUser() {
  const uid = getCurrentUserId();
  const token = localStorage.getItem('token');

  // Lấy cài đặt guest hiện tại (trước khi đăng nhập)
  const guestPrefs = loadLocal(null);

  // Bước 1: Load local preference cho user mới
  let localPrefs = loadLocal(uid);
  
  // Nếu có sự thay đổi ngôn ngữ từ guest, ưu tiên áp dụng ngôn ngữ này cho user
  if (guestPrefs.lang && guestPrefs.lang !== 'vi') {
    localPrefs.lang = guestPrefs.lang;
    saveLocal(uid, localPrefs);
  }

  _apply(localPrefs, uid);

  if (!token || !uid) return;

  try {
    const row   = await fetchSettings();
    // Race condition: nếu user đã logout trong lúc fetch → bỏ qua
    if (getCurrentUserId() !== uid) return;
    const prefs = dbToLocal(row);
    
    // Nếu guest có lựa chọn ngôn ngữ khác mặc định (vi), ta cập nhật lên DB của user
    if (guestPrefs.lang && guestPrefs.lang !== 'vi' && prefs.lang !== guestPrefs.lang) {
      prefs.lang = guestPrefs.lang;
      await saveSettings(localToDb(prefs)).catch(() => {});
    }

    saveLocal(uid, prefs);
    _apply(prefs, uid);
  } catch {
    // Fallback: dùng và tin tưởng vào local preference
  }
}

// ─── Public: AuthContext gọi khi logout ──────────────────────────────────────
export function clearAppearance() {
  _userId  = null;
  _current = { ...DEFAULTS };
  applyToDOM(_current);
  _notify();
}

// ─── Hook ─────────────────────────────────────────────────────────────────────
export function useAppearance() {
  const [state, setState] = useState(() => ({ ..._current }));

  // Đăng ký nhận cập nhật từ bất kỳ caller nào
  useEffect(() => {
    const handler = (next) => setState(next);
    _listeners.push(handler);
    // Đồng bộ ngay khi mount (trường hợp settings đã được load trước đó)
    setState({ ..._current });
    return () => { _listeners = _listeners.filter(l => l !== handler); };
  }, []);

  const setTheme = useCallback((theme) => {
    const next = { ..._current, theme };
    saveLocal(_userId, next);
    _apply(next, _userId);
    if (localStorage.getItem('token')) {
      saveSettings(localToDb(next)).catch(() => {});
    }
  }, []);

  const setFontSize = useCallback((fontSize) => {
    const next = { ..._current, fontSize };
    saveLocal(_userId, next);
    _apply(next, _userId);
    if (localStorage.getItem('token')) {
      saveSettings(localToDb(next)).catch(() => {});
    }
  }, []);

  const setLang = useCallback((lang) => {
    const next = { ..._current, lang };
    saveLocal(_userId, next);
    _apply(next, _userId);
    if (localStorage.getItem('token')) {
      saveSettings(localToDb(next)).catch(() => {});
    }
  }, []);

  return { ...state, setTheme, setFontSize, setLang };
}
