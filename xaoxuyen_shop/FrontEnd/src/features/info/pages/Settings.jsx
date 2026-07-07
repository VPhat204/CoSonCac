import React, { useState, useEffect } from 'react';
import { useAuth } from '../../auth/context/AuthContext';
import { useNavigate, useLocation } from 'react-router-dom';
import Sidebar from '../../../components/Sidebar';
import { useAppearance } from '../hooks/useAppearance';
import { securityApi } from '../api/securityApi';
import {
  getNotificationSettings,
  updateNotificationSetting,
  updateAllNotificationSettings,
} from '../api/notificationsApi';

// ─── Tab definitions (no danger/delete tab) ────────────────────────────────────
const TABS = [
  { id: 'security', label: 'Bảo Mật', icon: 'lock' },
  { id: 'notifications', label: 'Thông Báo', icon: 'notifications' },
  { id: 'appearance', label: 'Giao Diện', icon: 'palette' },
  { id: 'privacy', label: 'Quyền Riêng Tư', icon: 'shield_person' },
];

// ─── Shared micro-components ────────────────────────────────────────────────────
function SectionTitle({ icon, children }) {
  return (
    <div className="flex items-center gap-3 mb-6 pb-3 border-b border-outline/30">
      <span className="material-symbols-outlined text-primary text-[20px]">{icon}</span>
      <h3 className="font-label-md text-[14px] text-on-surface uppercase tracking-widest">{children}</h3>
    </div>
  );
}

function ToggleSwitch({ checked, onChange, id }) {
  return (
    <button
      id={id}
      role="switch"
      aria-checked={checked}
      onClick={() => onChange(!checked)}
      className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors duration-200 focus:outline-none ${checked ? 'bg-primary' : 'bg-outline'
        }`}
    >
      <span className={`inline-block h-4 w-4 transform rounded-full bg-white shadow transition-transform duration-200 ${checked ? 'translate-x-6' : 'translate-x-1'}`} />
    </button>
  );
}

function SettingRow({ label, description, children }) {
  return (
    <div className="flex items-center justify-between gap-6 py-4 border-b border-outline/20 last:border-0">
      <div className="flex-1 min-w-0">
        <p className="font-label-md text-[14px] text-on-surface">{label}</p>
        {description && (
          <p className="font-body-md text-[12px] text-on-surface-variant mt-0.5 leading-relaxed">{description}</p>
        )}
      </div>
      <div className="shrink-0">{children}</div>
    </div>
  );
}

// ─── Security Tab ─────────────────────────────────────────────────────
function SecurityTab({ onSaved, onError }) {
  const { user } = useAuth();

  // ── Đổi mật khẩu: 3 bước ────────────────────────────────────
  // step 1 = nhập email + mk cũ  |  step 2 = nhập OTP + mk mới  |  step 3 = xong
  const [pwStep, setPwStep] = useState(1);
  const [pwForm, setPwForm] = useState({ email: user?.email || '', currentPwd: '', otp: '', newPwd: '', confirmPwd: '' });
  const [pwLoading, setPwLoading] = useState(false);
  const [pwError, setPwError] = useState('');

  const handleRequestOTP = async (e) => {
    e.preventDefault();
    setPwError('');
    if (!pwForm.email || !pwForm.currentPwd) { setPwError('Vui lòng nhập đầy đủ Email và mật khẩu hiện tại.'); return; }
    setPwLoading(true);
    try {
      await securityApi.requestChangePasswordOTP(pwForm.email, pwForm.currentPwd);
      setPwStep(2);
      onSaved('Mã OTP đã được gửi về Email của bạn!');
    } catch (err) {
      setPwError(err.message || 'Gửi OTP thất bại.');
    } finally {
      setPwLoading(false);
    }
  };

  const handleVerifyOTP = async (e) => {
    e.preventDefault();
    setPwError('');
    if (!pwForm.otp) { setPwError('Vui lòng nhập mã OTP.'); return; }
    if (pwForm.newPwd.length < 8) { setPwError('Mật khẩu mới phải có ít nhất 8 ký tự.'); return; }
    if (pwForm.newPwd !== pwForm.confirmPwd) { setPwError('Mật khẩu xác nhận không khớp.'); return; }
    setPwLoading(true);
    try {
      await securityApi.verifyChangePasswordOTP(pwForm.email, pwForm.otp, pwForm.newPwd);
      setPwStep(3);
      setPwForm({ email: user?.email || '', currentPwd: '', otp: '', newPwd: '', confirmPwd: '' });
      onSaved('Đổi mật khẩu thành công! Các phiên đăng nhập khác đã được đăng xuất.');
    } catch (err) {
      setPwError(err.message || 'Xác thực OTP thất bại.');
    } finally {
      setPwLoading(false);
    }
  };

  // ── 2FA ──────────────────────────────────────────────────────────
  const [twoFA, setTwoFA] = useState(false);
  const [twoFALoading, setTwoFALoading] = useState(false);

  useEffect(() => {
    securityApi.get2FAStatus().then(setTwoFA).catch(() => {});
  }, []);

  const handle2FAToggle = async (enabled) => {
    setTwoFALoading(true);
    try {
      await securityApi.toggle2FA(enabled);
      setTwoFA(enabled);
      onSaved(enabled ? 'Đã bật xác thực 2 bước. OTP sẽ được yêu cầu khi đăng nhập.' : 'Đã tắt xác thực 2 bước.');
    } catch (err) {
      onError && onError(err.message || 'Cập nhật 2FA thất bại.');
    } finally {
      setTwoFALoading(false);
    }
  };

  // ── Sessions ─────────────────────────────────────────────────
  const [sessions, setSessions] = useState([]);
  const [sessionsLoading, setSessionsLoading] = useState(true);

  const fetchSessions = () => {
    setSessionsLoading(true);
    securityApi.getSessions()
      .then(setSessions)
      .catch(() => setSessions([]))
      .finally(() => setSessionsLoading(false));
  };

  useEffect(() => { fetchSessions(); }, []);

  const handleDeleteSession = async (sessionId) => {
    try {
      await securityApi.deleteSession(sessionId);
      setSessions(prev => prev.filter(s => s.id !== sessionId));
      onSaved('Đã đăng xuất phiên làm việc đó.');
    } catch (err) {
      onError && onError(err.message || 'Đăng xuất phiên thất bại.');
    }
  };

  // ── Tạm Khóa Tài Khoản ────────────────────────────────────────
  const [deactivateReason, setDeactivateReason] = useState('');
  const [deactivateLoading, setDeactivateLoading] = useState(false);
  const [deactivateSent, setDeactivateSent] = useState(false);

  const handleDeactivateRequest = async () => {
    if (!deactivateReason.trim()) {
      onError && onError('Vui lòng nhập lý do trước khi gửi yêu cầu.');
      return;
    }
    setDeactivateLoading(true);
    try {
      await securityApi.requestDeactivate(deactivateReason);
      setDeactivateSent(true);
      setDeactivateReason('');
      onSaved('Đã gửi yêu cầu khóa tài khoản đến Quản trị viên. Bạn sẽ được liên hệ trong vòng 24h.');
    } catch (err) {
      onError && onError(err.message || 'Gửi yêu cầu thất bại.');
    } finally {
      setDeactivateLoading(false);
    }
  };

  // ──────────────────────────────────────────────────────────────────────────
  return (
    <div className="space-y-10">

      {/* ─── 1. Đổi Mật Khẩu ─── */}
      <div>
        <SectionTitle icon="key">Đổi Mật Khẩu</SectionTitle>

        {pwStep === 3 ? (
          <div className="p-5 border border-primary/40 bg-primary/5 max-w-md flex items-center gap-3">
            <span className="material-symbols-outlined text-primary text-[24px]" style={{ fontVariationSettings: "'FILL' 1" }}>check_circle</span>
            <div>
              <p className="font-label-md text-[13px] text-primary font-bold">Đổi mật khẩu thành công!</p>
              <p className="text-[12px] text-on-surface-variant mt-0.5">Các phiên đăng nhập khác đã bị vô hiệu hóa.</p>
            </div>
            <button onClick={() => setPwStep(1)} className="ml-auto text-[12px] text-on-surface-variant underline">Đổi tiếp</button>
          </div>
        ) : pwStep === 1 ? (
          /* Bước 1: Nhập mật khẩu cũ + email */
          <form onSubmit={handleRequestOTP} className="space-y-5 max-w-md">
            <div className="p-3 border border-outline/40 bg-surface-container text-[12px] text-on-surface-variant">
              <span className="material-symbols-outlined text-[14px] align-middle mr-1">info</span>
              Nhập đúng Email và mật khẩu hiện tại. Hệ thống sẽ gửi mã OTP về Email để xác nhận.
            </div>
            <div className="flex flex-col gap-1">
              <label className="text-[10px] font-bold uppercase text-on-surface-variant">Email tài khoản</label>
              <input
                type="email"
                required
                value={pwForm.email}
                onChange={e => setPwForm({ ...pwForm, email: e.target.value })}
                className="bg-transparent border-b border-outline focus:border-primary focus:ring-0 px-0 py-2 text-sm font-body-md"
              />
            </div>
            <div className="flex flex-col gap-1">
              <label className="text-[10px] font-bold uppercase text-on-surface-variant">Mật khẩu hiện tại</label>
              <input
                type="password"
                required
                value={pwForm.currentPwd}
                onChange={e => setPwForm({ ...pwForm, currentPwd: e.target.value })}
                className="bg-transparent border-b border-outline focus:border-primary focus:ring-0 px-0 py-2 text-sm font-body-md"
                placeholder="Nhập mật khẩu hiện tại"
              />
            </div>
            {pwError && <p className="text-[12px] text-error font-label-md">{pwError}</p>}
            <button
              type="submit"
              disabled={pwLoading}
              className="px-8 py-2.5 bg-primary text-white font-label-md uppercase tracking-wider hover:bg-on-background transition-colors disabled:opacity-60 flex items-center gap-2"
            >
              {pwLoading && <span className="material-symbols-outlined text-[16px] animate-spin">progress_activity</span>}
              {pwLoading ? 'Đang gửi OTP...' : 'Gửi Mã OTP'}
            </button>
          </form>
        ) : (
          /* Bước 2: Nhập OTP + mật khẩu mới */
          <form onSubmit={handleVerifyOTP} className="space-y-5 max-w-md">
            <div className="p-3 border border-primary/30 bg-primary/5 text-[12px] text-primary">
              <span className="material-symbols-outlined text-[14px] align-middle mr-1">mark_email_read</span>
              Mã OTP đã được gửi tới <strong>{pwForm.email}</strong>. Hiệu lực trong 5 phút.
            </div>
            <div className="flex flex-col gap-1">
              <label className="text-[10px] font-bold uppercase text-on-surface-variant">Mã OTP (6 chữ số)</label>
              <input
                type="text"
                required
                maxLength={6}
                value={pwForm.otp}
                onChange={e => setPwForm({ ...pwForm, otp: e.target.value.replace(/\D/g, '') })}
                className="bg-transparent border-b border-outline focus:border-primary focus:ring-0 px-0 py-2 text-sm font-body-md tracking-[0.3em]"
                placeholder="• • • • • •"
              />
            </div>
            <div className="flex flex-col gap-1">
              <label className="text-[10px] font-bold uppercase text-on-surface-variant">Mật khẩu mới</label>
              <input
                type="password"
                required
                minLength={8}
                value={pwForm.newPwd}
                onChange={e => setPwForm({ ...pwForm, newPwd: e.target.value })}
                className="bg-transparent border-b border-outline focus:border-primary focus:ring-0 px-0 py-2 text-sm font-body-md"
                placeholder="Tối thiểu 8 ký tự"
              />
            </div>
            <div className="flex flex-col gap-1">
              <label className="text-[10px] font-bold uppercase text-on-surface-variant">Xác nhận mật khẩu mới</label>
              <input
                type="password"
                required
                value={pwForm.confirmPwd}
                onChange={e => setPwForm({ ...pwForm, confirmPwd: e.target.value })}
                className="bg-transparent border-b border-outline focus:border-primary focus:ring-0 px-0 py-2 text-sm font-body-md"
              />
            </div>
            {pwError && <p className="text-[12px] text-error font-label-md">{pwError}</p>}
            <div className="flex items-center gap-3">
              <button
                type="submit"
                disabled={pwLoading}
                className="px-8 py-2.5 bg-primary text-white font-label-md uppercase tracking-wider hover:bg-on-background transition-colors disabled:opacity-60 flex items-center gap-2"
              >
                {pwLoading && <span className="material-symbols-outlined text-[16px] animate-spin">progress_activity</span>}
                {pwLoading ? 'Đang xác nhận...' : 'Xác Nhận & Đổi Mật Khẩu'}
              </button>
              <button type="button" onClick={() => { setPwStep(1); setPwError(''); }} className="text-[12px] text-on-surface-variant underline">
                Quay lại
              </button>
            </div>
          </form>
        )}
      </div>

      {/* ─── 2. Xác Thực Hai Bước (2FA) ─── */}
      <div>
        <SectionTitle icon="verified_user">Xác Thực Hai Bước (2FA)</SectionTitle>
        <SettingRow
          label="Bật xác thực hai bước"
          description="Khi bật, mỗi lần đăng nhập hệ thống sẽ gửi mã OTP 6 chữ số về Email của bạn để xác nhận."
        >
          {twoFALoading
            ? <span className="material-symbols-outlined text-[20px] animate-spin text-on-surface-variant">progress_activity</span>
            : <ToggleSwitch id="toggle-2fa" checked={twoFA} onChange={handle2FAToggle} />
          }
        </SettingRow>
        {twoFA && (
          <div className="mt-3 p-4 border border-primary/30 bg-primary/5 text-[13px] text-on-surface-variant space-y-1.5">
            <p className="font-bold text-primary flex items-center gap-2">
              <span className="material-symbols-outlined text-[16px]">shield_check</span>
              Xác thực 2 bước đang hoạt động
            </p>
            <p>Mã OTP sẽ được gửi về <strong>{user?.email}</strong> mỗi lần đăng nhập.</p>
            <p className="text-[11px] italic text-on-surface-variant/70">Lưu ý: Kiểm tra hộp thư Spam nếu không thấy email OTP.</p>
          </div>
        )}
      </div>

      {/* ─── 3. Phiên Đăng Nhập ─── */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <SectionTitle icon="devices">Phiên Đăng Nhập</SectionTitle>
          <button
            onClick={fetchSessions}
            className="text-[12px] text-on-surface-variant hover:text-primary underline flex items-center gap-1"
          >
            <span className="material-symbols-outlined text-[14px]">refresh</span>
            Làm mới
          </button>
        </div>
        {sessionsLoading ? (
          <div className="flex items-center gap-2 text-on-surface-variant text-[13px] py-4">
            <span className="material-symbols-outlined text-[18px] animate-spin">progress_activity</span>
            Đang tải phiên đăng nhập...
          </div>
        ) : sessions.length === 0 ? (
          <p className="text-[13px] text-on-surface-variant italic py-2">Không tìm thấy phiên đăng nhập nào.</p>
        ) : (
          <div className="space-y-3">
            {sessions.map(s => (
              <div
                key={s.id}
                className={`flex items-center justify-between p-4 border transition-all ${
                  s.current ? 'border-primary bg-primary/5' : 'border-outline hover:border-outline/80'
                }`}
              >
                <div className="flex items-center gap-3">
                  <span className="material-symbols-outlined text-on-surface-variant" style={{ fontVariationSettings: "'FILL' 1" }}>
                    {s.device?.toLowerCase().includes('iphone') || s.device?.toLowerCase().includes('android')
                      ? 'smartphone' : 'laptop_mac'}
                  </span>
                  <div>
                    <p className="font-label-md text-[13px] text-on-surface">{s.device}</p>
                    <p className="text-[11px] text-on-surface-variant">{s.location} · {s.time}</p>
                  </div>
                </div>
                {s.current
                  ? <span className="text-[10px] bg-primary text-white px-2 py-0.5 font-bold uppercase tracking-wider">Hiện tại</span>
                  : (
                    <button
                      onClick={() => handleDeleteSession(s.id)}
                      className="text-[11px] text-error underline font-label-md hover:no-underline transition-all"
                    >
                      Đăng xuất
                    </button>
                  )
                }
              </div>
            ))}
          </div>
        )}
      </div>

      {/* ─── 4. Tạm Khóa Tài Khoản ─── */}
      <div>
        <SectionTitle icon="pause_circle">Tạm Khóa Tài Khoản</SectionTitle>
        {deactivateSent ? (
          <div className="p-5 border border-yellow-500/60 bg-yellow-50/10 max-w-lg flex items-start gap-3">
            <span className="material-symbols-outlined text-yellow-600 text-[24px]" style={{ fontVariationSettings: "'FILL' 1" }}>send</span>
            <div>
              <p className="font-label-md text-[13px] text-yellow-700 font-bold">Yêu cầu đã được gửi!</p>
              <p className="text-[12px] text-on-surface-variant mt-1">Quản trị viên sẽ xem xét và phản hồi trong vòng 24 giờ.</p>
            </div>
          </div>
        ) : (
          <div className="p-5 border border-yellow-600/40 bg-yellow-50/10 max-w-lg space-y-4">
            <p className="font-body-md text-[13px] text-on-surface-variant">
              Yêu cầu này sẽ được gửi đến Quản trị viên để xét duyệt. Tài khoản chỉ bị khóa sau khi Admin phê duyệt.
              Nếu muốn <strong>xóa vĩnh viễn</strong>, vui lòng liên hệ bộ phận hỗ trợ.
            </p>
            <div className="flex flex-col gap-1.5">
              <label className="text-[10px] font-bold uppercase text-on-surface-variant">Lý do yêu cầu <span className="text-error">*</span></label>
              <textarea
                rows={3}
                value={deactivateReason}
                onChange={e => setDeactivateReason(e.target.value)}
                placeholder="Nhập lý do bạn muốn tạm khóa tài khoản..."
                className="bg-transparent border border-outline/40 focus:border-yellow-600 focus:ring-0 p-2 text-sm font-body-md resize-none"
              />
            </div>
            <button
              onClick={handleDeactivateRequest}
              disabled={deactivateLoading}
              className="px-6 py-2 border border-yellow-600 text-yellow-700 font-label-md uppercase text-[12px] tracking-wider hover:bg-yellow-600 hover:text-white transition-all disabled:opacity-60 flex items-center gap-2"
            >
              {deactivateLoading && <span className="material-symbols-outlined text-[14px] animate-spin">progress_activity</span>}
              {deactivateLoading ? 'Đang gửi...' : 'Gửi Yêu Cầu Tạm Khóa'}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

// ─── Notifications Tab ──────────────────────────────────────────────────────────
function NotificationsTab({ onSaved }) {
  const [settings, setSettings] = useState({
    orderUpdates: true,
    promotions: false,
    newProducts: true,
    systemAlerts: true,
    emailDigest: false,
    smsNotif: false,
  });

  const toggle = (key) => {
    setSettings(s => ({ ...s, [key]: !s[key] }));
    onSaved('Đã lưu tuỳ chọn thông báo.');
  };

  const rows = [
    { key: 'orderUpdates', label: 'Cập nhật đơn hàng', desc: 'Thông báo khi trạng thái đơn thay đổi (xác nhận, vận chuyển, hoàn tất).' },
    { key: 'promotions', label: 'Khuyến mãi & ưu đãi', desc: 'Nhận thông báo về chương trình giảm giá và voucher độc quyền.' },
    { key: 'newProducts', label: 'Sản phẩm mới', desc: 'Thông báo khi có trang phục mới được thêm vào bộ sưu tập.' },
    { key: 'systemAlerts', label: 'Cảnh báo hệ thống', desc: 'Thông báo bảo mật quan trọng, đăng nhập lạ, thay đổi mật khẩu.' },
    { key: 'emailDigest', label: 'Bản tin email hàng tuần', desc: 'Tóm tắt hoạt động và tin tức từ Hồn Việt Phục Trang mỗi tuần.' },
    { key: 'smsNotif', label: 'Thông báo SMS', desc: 'Nhận SMS khi đơn hàng được giao hoặc có sự kiện quan trọng.' },
  ];

  return (
    <div>
      <SectionTitle icon="notifications">Tuỳ Chọn Thông Báo</SectionTitle>
      <div className="divide-y divide-outline/20">
        {rows.map(r => (
          <SettingRow key={r.key} label={r.label} description={r.desc}>
            <ToggleSwitch id={`toggle-${r.key}`} checked={settings[r.key]} onChange={() => toggle(r.key)} />
          </SettingRow>
        ))}
      </div>
    </div>
  );
}

// ─── Appearance Tab ──────────────────────────────────────────────────
function AppearanceTab({ onSaved }) {
  const { theme, fontSize, lang, setTheme, setFontSize, setLang } = useAppearance();

  const THEMES = [
    { id: 'light', label: 'Sáng',    bg: '#F7F3E8', border: '#d4af37' },
    { id: 'dark',  label: 'Tối',     bg: '#1a1a12', border: '#840f16' },
    { id: 'auto',  label: 'Tự động', bg: 'linear-gradient(135deg,#F7F3E8 50%,#1a1a12 50%)', border: '#888' },
  ];

  return (
    <div className="space-y-10">
      <div>
        <SectionTitle icon="palette">Chủ Đề Màu Sắc</SectionTitle>
        <div className="flex flex-wrap gap-4">
          {THEMES.map(t => (
            <button
              key={t.id}
              onClick={() => { setTheme(t.id); onSaved(`Đã chuyển sang chủ đề "${t.label}".`); }}
              className={`flex flex-col items-center gap-2 p-4 border-2 transition-all ${
                theme === t.id ? 'border-primary' : 'border-outline'
              }`}
            >
              <div className="w-16 h-10" style={{ background: t.bg, border: `2px solid ${t.border}` }} />
              <span className="text-[12px] font-label-md">{t.label}</span>
              {theme === t.id && (
                <span className="material-symbols-outlined text-primary text-[16px]" style={{ fontVariationSettings: "'FILL' 1" }}>check_circle</span>
              )}
            </button>
          ))}
        </div>
        <p className="mt-3 text-[11px] text-on-surface-variant italic">Thay đổi được áp dụng ngay lập tức.</p>
      </div>

      <div>
        <SectionTitle icon="format_size">Cỡ Chữ</SectionTitle>
        <div className="flex gap-3 max-w-sm">
          {[
            { id: 'small',  label: 'Nhỏ', cls: 'text-[12px]' },
            { id: 'medium', label: 'Vừa', cls: 'text-[14px]' },
            { id: 'large',  label: 'Lớn',  cls: 'text-[16px]' },
          ].map(f => (
            <button
              key={f.id}
              onClick={() => { setFontSize(f.id); onSaved(`Đã đặt cỡ chữ "${f.label}".`); }}
              className={`flex-1 py-3 border-2 font-label-md transition-all ${
                fontSize === f.id ? 'border-primary bg-primary text-white' : 'border-outline hover:bg-surface-container-high'
              }`}
            >
              <span className={f.cls}>{f.label}</span>
            </button>
          ))}
        </div>
      </div>

      <div>
        <SectionTitle icon="language">Ngôn Ngữ</SectionTitle>
        <div className="flex flex-col gap-1 max-w-xs">
          <label className="text-[10px] font-bold uppercase text-on-surface-variant">Ngôn ngữ hiển thị</label>
          <select
            value={lang}
            onChange={e => { setLang(e.target.value); onSaved('Đã thay đổi ngôn ngữ.'); }}
            className="bg-transparent border-b border-outline focus:border-primary focus:ring-0 px-0 py-2 text-sm font-body-md"
          >
            <option value="vi">🇻🇳 Tiếng Việt</option>
            <option value="en">🇺🇸 English</option>
            <option value="zh">🇨🇳 中文</option>
          </select>
        </div>
      </div>
    </div>
  );
}

// ─── Privacy Tab ────────────────────────────────────────────────────────────────
function PrivacyTab({ onSaved }) {
  const [priv, setPriv] = useState({
    profilePublic: true,
    activityLog: true,
    dataCollection: false,
    thirdParty: false,
  });

  const toggle = (key) => {
    setPriv(p => ({ ...p, [key]: !p[key] }));
    onSaved('Đã lưu tuỳ chọn quyền riêng tư.');
  };

  const rows = [
    { key: 'profilePublic', label: 'Hồ sơ công khai', desc: 'Cho phép người khác xem thông tin cơ bản của hồ sơ.' },
    { key: 'activityLog', label: 'Ghi nhật ký hoạt động', desc: 'Lưu lịch sử duyệt sản phẩm và tương tác trên hệ thống.' },
    { key: 'dataCollection', label: 'Thu thập dữ liệu hành vi', desc: 'Cho phép thu thập dữ liệu để cải thiện trải nghiệm cá nhân hoá.' },
    { key: 'thirdParty', label: 'Chia sẻ với bên thứ ba', desc: 'Chia sẻ dữ liệu ẩn danh với đối tác phân tích dịch vụ.' },
  ];

  return (
    <div className="space-y-8">
      <div>
        <SectionTitle icon="shield_person">Quyền Riêng Tư & Dữ Liệu</SectionTitle>
        <div className="divide-y divide-outline/20">
          {rows.map(r => (
            <SettingRow key={r.key} label={r.label} description={r.desc}>
              <ToggleSwitch id={`toggle-priv-${r.key}`} checked={priv[r.key]} onChange={() => toggle(r.key)} />
            </SettingRow>
          ))}
        </div>
      </div>

      <div className="p-5 border border-outline bg-surface-container-low">
        <p className="font-label-md text-[14px] text-on-surface mb-1">Tải xuống dữ liệu của bạn</p>
        <p className="font-body-md text-[12px] text-on-surface-variant mb-4">
          Yêu cầu bản sao toàn bộ thông tin tài khoản, đơn hàng và hoạt động theo quy định GDPR.
        </p>
        <button
          onClick={() => onSaved('Đã gửi yêu cầu. Bạn sẽ nhận email trong vòng 24h.')}
          className="px-6 py-2 border border-primary text-primary font-label-md uppercase tracking-wider hover:bg-primary hover:text-white transition-all text-[12px] flex items-center gap-2"
        >
          <span className="material-symbols-outlined text-[16px]">download</span>
          Yêu Cầu Xuất Dữ Liệu
        </button>
      </div>
    </div>
  );
}

// ─── Main Settings Page ────────────────────────────────────────────────────
export default function Settings() {
  const { user } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const [toast, setToast] = useState(null);

  const searchParams = new URLSearchParams(location.search);
  const activeTab    = searchParams.get('tab') || 'security';

  const switchTab = (tabId) => navigate(`/settings?tab=${tabId}`, { replace: true });

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3000);
  };

  const showError = (msg) => {
    setToast(`❌ ${msg}`);
    setTimeout(() => setToast(null), 4000);
  };

  const TAB_PANELS = {
    security:      <SecurityTab      onSaved={showToast} onError={showError} />,
    notifications: <NotificationsTab onSaved={showToast} />,
    appearance:    <AppearanceTab    onSaved={showToast} />,
    privacy:       <PrivacyTab       onSaved={showToast} />,
  };

  return (
    <div className="min-h-screen bg-background text-on-surface font-body-md">
      <main className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter">

          {/* Sidebar — giống hệt PurchaseHistory */}
          <Sidebar />

          {/* Nội dung chính col-span-9 */}
          <div className="lg:col-span-9">
            <header className="mb-8">
              <h1 className="font-headline-lg text-headline-lg text-primary mb-2">Cài Đặt Tài Khoản</h1>
              <p className="font-body-lg text-body-lg text-on-surface-variant">
                Quản lý bảo mật, thông báo và quyền riêng tư — <strong>{user?.email}</strong>
              </p>
            </header>

            {/* Tab bar — đúng class PurchaseHistory */}
            <div className="flex border-b border-outline mb-8 overflow-x-auto scrollbar-none gap-2">
              {TABS.map(tab => (
                <button
                  key={tab.id}
                  onClick={() => switchTab(tab.id)}
                  className={`px-5 py-3 font-label-md text-label-md uppercase tracking-wider border-b-2 transition-all whitespace-nowrap flex items-center gap-2 ${
                    activeTab === tab.id
                      ? 'border-primary text-primary font-bold bg-surface-container-low'
                      : 'border-transparent text-on-surface-variant hover:text-primary hover:border-outline/50'
                  }`}
                >
                  <span
                    className="material-symbols-outlined text-[16px]"
                    style={{ fontVariationSettings: activeTab === tab.id ? "'FILL' 1" : "'FILL' 0" }}
                  >{tab.icon}</span>
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Panel nội dung */}
            {TAB_PANELS[activeTab] || TAB_PANELS.security}
          </div>
        </div>
      </main>

      {/* Toast — PurchaseHistory style */}
      {toast && (
        <div className="fixed bottom-6 right-6 z-50 flex items-center gap-3 px-5 py-3 bg-inverse-surface text-secondary-fixed shadow-xl font-label-md text-[13px]">
          <span className="material-symbols-outlined text-[18px]" style={{ fontVariationSettings: "'FILL' 1" }}>check_circle</span>
          {toast}
        </div>
      )}
    </div>
  );
}
