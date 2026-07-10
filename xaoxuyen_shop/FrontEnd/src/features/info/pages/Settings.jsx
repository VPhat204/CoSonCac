import React, { useState, useEffect } from 'react';
import { useAuth } from '../../auth/context/AuthContext';
import { useNavigate, useLocation } from 'react-router-dom';
import Sidebar from '../../../components/Sidebar';
import { useAppearance } from '../hooks/useAppearance';
import { securityApi } from '../api/securityApi';
import {
  getNotificationSettings,
  updateNotificationSetting,
  getPrivacySettings,
  updatePrivacySetting,
} from '../api/notificationsApi';
import { translations } from '../../../utils/translations';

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
  const { lang } = useAppearance();
  const t = translations[lang] || translations.vi;

  // ── Đổi mật khẩu: 3 bước ────────────────────────────────────
  // step 1 = nhập email + mk cũ  |  step 2 = nhập OTP + mk mới  |  step 3 = xong
  const [pwStep, setPwStep] = useState(1);
  const [pwForm, setPwForm] = useState({ email: user?.email || '', currentPwd: '', otp: '', newPwd: '', confirmPwd: '' });
  const [pwLoading, setPwLoading] = useState(false);
  const [pwError, setPwError] = useState('');

  const handleRequestOTP = async (e) => {
    e.preventDefault();
    setPwError('');
    if (!pwForm.email || !pwForm.currentPwd) {
      setPwError(lang === 'vi' ? 'Vui lòng nhập đầy đủ Email và mật khẩu hiện tại.' : lang === 'zh' ? '请填写您的邮箱和当前密码。' : 'Please fill in your Email and current password.');
      return;
    }
    setPwLoading(true);
    try {
      await securityApi.requestChangePasswordOTP(pwForm.email, pwForm.currentPwd);
      setPwStep(2);
      onSaved(lang === 'vi' ? 'Mã OTP đã được gửi về Email của bạn!' : lang === 'zh' ? 'OTP验证码已发送至您的邮箱！' : 'OTP code has been sent to your email!');
    } catch (err) {
      setPwError(err.message || (lang === 'vi' ? 'Gửi OTP thất bại.' : lang === 'zh' ? '发送OTP失败。' : 'Failed to send OTP.'));
    } finally {
      setPwLoading(false);
    }
  };

  const handleVerifyOTP = async (e) => {
    e.preventDefault();
    setPwError('');
    if (!pwForm.otp) {
      setPwError(lang === 'vi' ? 'Vui lòng nhập mã OTP.' : lang === 'zh' ? '请填写OTP验证码。' : 'Please enter the OTP code.');
      return;
    }
    if (pwForm.newPwd.length < 8) {
      setPwError(lang === 'vi' ? 'Mật khẩu mới phải có ít nhất 8 ký tự.' : lang === 'zh' ? '新密码必须至少为8个字符。' : 'New password must be at least 8 characters.');
      return;
    }
    if (pwForm.newPwd !== pwForm.confirmPwd) {
      setPwError(t.errPasswordsMismatch);
      return;
    }
    setPwLoading(true);
    try {
      await securityApi.verifyChangePasswordOTP(pwForm.email, pwForm.otp, pwForm.newPwd);
      setPwStep(3);
      setPwForm({ email: user?.email || '', currentPwd: '', otp: '', newPwd: '', confirmPwd: '' });
      onSaved(t.toastPasswordSuccess);
    } catch (err) {
      setPwError(err.message || (lang === 'vi' ? 'Xác thực OTP thất bại.' : lang === 'zh' ? '验证OTP失败。' : 'Failed to verify OTP.'));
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
        <SectionTitle icon="key">{t.secTitlePassword}</SectionTitle>

        {pwStep === 3 ? (
          <div className="p-5 border border-primary/40 bg-primary/5 max-w-md flex items-center gap-3">
            <span className="material-symbols-outlined text-primary text-[24px]" style={{ fontVariationSettings: "'FILL' 1" }}>check_circle</span>
            <div>
              <p className="font-label-md text-[13px] text-primary font-bold">
                {lang === 'vi' ? 'Đổi mật khẩu thành công!' : lang === 'zh' ? '密码修改成功！' : 'Password changed successfully!'}
              </p>
              <p className="text-[12px] text-on-surface-variant mt-0.5">
                {lang === 'vi' ? 'Các phiên đăng nhập khác đã bị vô hiệu hóa.' : lang === 'zh' ? '其他活跃会话已被全部注销。' : 'All other active sessions have been terminated.'}
              </p>
            </div>
            <button onClick={() => setPwStep(1)} className="ml-auto text-[12px] text-on-surface-variant underline">
              {lang === 'vi' ? 'Đổi tiếp' : lang === 'zh' ? '继续修改' : 'Change again'}
            </button>
          </div>
        ) : pwStep === 1 ? (
          /* Bước 1: Nhập mật khẩu cũ + email */
          <form onSubmit={handleRequestOTP} className="space-y-5 max-w-md">
            <div className="p-3 border border-outline/40 bg-surface-container text-[12px] text-on-surface-variant">
              <span className="material-symbols-outlined text-[14px] align-middle mr-1">info</span>
              {lang === 'vi' ? 'Nhập đúng Email và mật khẩu hiện tại. Hệ thống sẽ gửi mã OTP về Email để xác nhận.' : lang === 'zh' ? '请输入正确的电子邮箱和当前密码。系统将发送OTP至您的邮箱进行确认。' : 'Enter the correct Email and current password. An OTP will be sent to confirm.'}
            </div>
            <div className="flex flex-col gap-1">
              <label className="text-[10px] font-bold uppercase text-on-surface-variant">Email</label>
              <input
                type="email"
                required
                value={pwForm.email}
                onChange={e => setPwForm({ ...pwForm, email: e.target.value })}
                className="bg-transparent border-b border-outline focus:border-primary focus:ring-0 px-0 py-2 text-sm font-body-md"
              />
            </div>
            <div className="flex flex-col gap-1">
              <label className="text-[10px] font-bold uppercase text-on-surface-variant">{t.secOldPassword}</label>
              <input
                type="password"
                required
                value={pwForm.currentPwd}
                onChange={e => setPwForm({ ...pwForm, currentPwd: e.target.value })}
                className="bg-transparent border-b border-outline focus:border-primary focus:ring-0 px-0 py-2 text-sm font-body-md"
                placeholder={t.secOldPassword}
              />
            </div>
            {pwError && <p className="text-[12px] text-error font-label-md">{pwError}</p>}
            <button
              type="submit"
              disabled={pwLoading}
              className="px-8 py-2.5 bg-primary text-white font-label-md uppercase tracking-wider hover:bg-on-background transition-colors disabled:opacity-60 flex items-center gap-2"
            >
              {pwLoading && <span className="material-symbols-outlined text-[16px] animate-spin">progress_activity</span>}
              {pwLoading ? (lang === 'vi' ? 'Đang gửi...' : lang === 'zh' ? '发送中...' : 'Sending...') : (lang === 'vi' ? 'Gửi Mã OTP' : lang === 'zh' ? '发送OTP' : 'Send OTP')}
            </button>
          </form>
        ) : (
          /* Bước 2: Nhập OTP + mật khẩu mới */
          <form onSubmit={handleVerifyOTP} className="space-y-5 max-w-md">
            <div className="p-3 border border-primary/30 bg-primary/5 text-[12px] text-primary">
              <span className="material-symbols-outlined text-[14px] align-middle mr-1">mark_email_read</span>
              {lang === 'vi' ? 'Mã OTP đã được gửi tới ' : lang === 'zh' ? 'OTP验证码已发送至 ' : 'OTP has been sent to '} <strong>{pwForm.email}</strong>. {lang === 'vi' ? 'Hiệu lực trong 5 phút.' : lang === 'zh' ? '5分钟内有效。' : 'Valid for 5 minutes.'}
            </div>
            <div className="flex flex-col gap-1">
              <label className="text-[10px] font-bold uppercase text-on-surface-variant">{lang === 'vi' ? 'Mã OTP (6 chữ số)' : lang === 'zh' ? 'OTP验证码 (6位)' : 'OTP Code (6 digits)'}</label>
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
              <label className="text-[10px] font-bold uppercase text-on-surface-variant">{t.secNewPassword}</label>
              <input
                type="password"
                required
                minLength={8}
                value={pwForm.newPwd}
                onChange={e => setPwForm({ ...pwForm, newPwd: e.target.value })}
                className="bg-transparent border-b border-outline focus:border-primary focus:ring-0 px-0 py-2 text-sm font-body-md"
                placeholder={lang === 'vi' ? 'Tối thiểu 8 ký tự' : lang === 'zh' ? '最少8位字符' : 'Min 8 characters'}
              />
            </div>
            <div className="flex flex-col gap-1">
              <label className="text-[10px] font-bold uppercase text-on-surface-variant">{t.secConfirmPassword}</label>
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
                {pwLoading ? (lang === 'vi' ? 'Đang xác nhận...' : lang === 'zh' ? '验证中...' : 'Verifying...') : (lang === 'vi' ? 'Xác Nhận & Đổi Mật Khẩu' : lang === 'zh' ? '确认并修改' : 'Confirm & Change')}
              </button>
              <button type="button" onClick={() => { setPwStep(1); setPwError(''); }} className="text-[12px] text-on-surface-variant underline">
                {lang === 'vi' ? 'Quay lại' : lang === 'zh' ? '返回' : 'Back'}
              </button>
            </div>
          </form>
        )}
      </div>

      {/* ─── 2. Xác Thực Hai Bước (2FA) ─── */}
      <div>
        <SectionTitle icon="verified_user">{t.secTitle2FA}</SectionTitle>
        <SettingRow
          label={lang === 'vi' ? 'Bật xác thực hai bước' : lang === 'zh' ? '启用双重验证' : 'Enable Two-Factor Authentication'}
          description={t.secDesc2FA}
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
              {lang === 'vi' ? 'Xác thực 2 bước đang hoạt động' : lang === 'zh' ? '双重验证已启用' : '2FA is active'}
            </p>
            <p>{lang === 'vi' ? 'Mã OTP sẽ được gửi về ' : lang === 'zh' ? '验证码将发送至 ' : 'OTP code will be sent to '} <strong>{user?.email}</strong> {lang === 'vi' ? 'mỗi lần đăng nhập.' : lang === 'zh' ? '每次登录。' : 'upon logging in.'}</p>
            <p className="text-[11px] italic text-on-surface-variant/70">{lang === 'vi' ? 'Lưu ý: Kiểm tra hộp thư Spam nếu không thấy email OTP.' : lang === 'zh' ? '注意：若未收到邮件，请检查垃圾箱。' : 'Note: Check your Spam folder if you do not receive the email.'}</p>
          </div>
        )}
      </div>

      {/* ─── 3. Phiên Đăng Nhập ─── */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <SectionTitle icon="devices">{t.secTitleDevices}</SectionTitle>
          <button
            onClick={fetchSessions}
            className="text-[12px] text-on-surface-variant hover:text-primary underline flex items-center gap-1"
          >
            <span className="material-symbols-outlined text-[14px]">refresh</span>
            {lang === 'vi' ? 'Làm mới' : lang === 'zh' ? '刷新' : 'Refresh'}
          </button>
        </div>
        {sessionsLoading ? (
          <div className="flex items-center gap-2 text-on-surface-variant text-[13px] py-4">
            <span className="material-symbols-outlined text-[18px] animate-spin">progress_activity</span>
            {lang === 'vi' ? 'Đang tải phiên đăng nhập...' : lang === 'zh' ? '加载会话中...' : 'Loading sessions...'}
          </div>
        ) : sessions.length === 0 ? (
          <p className="text-[13px] text-on-surface-variant italic py-2">{lang === 'vi' ? 'Không tìm thấy phiên đăng nhập nào.' : lang === 'zh' ? '未找到活跃会话。' : 'No active sessions found.'}</p>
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
                  ? <span className="text-[10px] bg-primary text-white px-2 py-0.5 font-bold uppercase tracking-wider">{lang === 'vi' ? 'Hiện tại' : lang === 'zh' ? '当前' : 'Current'}</span>
                  : (
                    <button
                      onClick={() => handleDeleteSession(s.id)}
                      className="text-[11px] text-error underline font-label-md hover:no-underline transition-all"
                    >
                      {lang === 'vi' ? 'Đăng xuất' : lang === 'zh' ? '注销' : 'Logout'}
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
        <SectionTitle icon="pause_circle">{lang === 'vi' ? 'Tạm Khóa Tài Khoản' : lang === 'zh' ? '停用账户' : 'Deactivate Account'}</SectionTitle>
        {deactivateSent ? (
          <div className="p-5 border border-yellow-500/60 bg-yellow-50/10 max-w-lg flex items-start gap-3">
            <span className="material-symbols-outlined text-yellow-600 text-[24px]" style={{ fontVariationSettings: "'FILL' 1" }}>send</span>
            <div>
              <p className="font-label-md text-[13px] text-yellow-700 font-bold">{lang === 'vi' ? 'Yêu cầu đã được gửi!' : lang === 'zh' ? '请求已发送！' : 'Request sent successfully!'}</p>
              <p className="text-[12px] text-on-surface-variant mt-1">{lang === 'vi' ? 'Quản trị viên sẽ xem xét và phản hồi trong vòng 24 giờ.' : lang === 'zh' ? '管理员将在24小时内审核并处理。' : 'An administrator will review and respond within 24 hours.'}</p>
            </div>
          </div>
        ) : (
          <div className="p-5 border border-yellow-600/40 bg-yellow-50/10 max-w-lg space-y-4">
            <p className="font-body-md text-[13px] text-on-surface-variant">
              {lang === 'vi' ? 'Yêu cầu này sẽ được gửi đến Quản trị viên để xét duyệt. Tài khoản chỉ bị khóa sau khi Admin phê duyệt. Nếu muốn xóa vĩnh viễn, vui lòng liên hệ bộ phận hỗ trợ.' : lang === 'zh' ? '此请求将发送给管理员进行审批。只有在管理员批准后，您的账户才会被停用。如果需要永久注销，请联系支持团队。' : 'This request will be sent to the Admin for review. The account will be deactivated only after approval. If you want to permanently delete your account, please contact support.'}
            </p>
            <div className="flex flex-col gap-1.5">
              <label className="text-[10px] font-bold uppercase text-on-surface-variant">{lang === 'vi' ? 'Lý do yêu cầu' : lang === 'zh' ? '申请原因' : 'Reason for request'} <span className="text-error">*</span></label>
              <textarea
                rows={3}
                value={deactivateReason}
                onChange={e => setDeactivateReason(e.target.value)}
                placeholder={lang === 'vi' ? 'Nhập lý do bạn muốn tạm khóa tài khoản...' : lang === 'zh' ? '请输入你想停用账户的原因...' : 'Enter the reason why you want to deactivate your account...'}
                className="bg-transparent border border-outline/40 focus:border-yellow-600 focus:ring-0 p-2 text-sm font-body-md resize-none"
              />
            </div>
            <button
              onClick={handleDeactivateRequest}
              disabled={deactivateLoading}
              className="px-6 py-2 border border-yellow-600 text-yellow-700 font-label-md uppercase text-[12px] tracking-wider hover:bg-yellow-600 hover:text-white transition-all disabled:opacity-60 flex items-center gap-2"
            >
              {deactivateLoading && <span className="material-symbols-outlined text-[14px] animate-spin">progress_activity</span>}
              {deactivateLoading ? (lang === 'vi' ? 'Đang gửi...' : lang === 'zh' ? '发送中...' : 'Sending...') : (lang === 'vi' ? 'Gửi Yêu Cầu Tạm Khóa' : lang === 'zh' ? '发送停用申请' : 'Send Deactivation Request')}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

// ─── Notifications Tab ──────────────────────────────────────────────────────────
function NotificationsTab({ onSaved, onError }) {
  const { lang } = useAppearance();
  const t = translations[lang] || translations.vi;

  const [settings, setSettings] = useState({
    orderUpdates: true,
    promotions: false,
    newProducts: true,
    systemAlerts: true,
    emailDigest: false,
    smsNotif: false,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    getNotificationSettings()
      .then(fetchedSettings => {
        if (active) {
          setSettings(fetchedSettings);
          setLoading(false);
        }
      })
      .catch(err => {
        console.error('Lỗi khi tải cài đặt thông báo:', err);
        if (active) {
          onError && onError(lang === 'vi' ? 'Không thể tải cài đặt thông báo.' : lang === 'zh' ? '无法加载通知设置。' : 'Unable to load notification settings.');
          setLoading(false);
        }
      });
    return () => { active = false; };
  }, [onError, lang]);

  const toggle = async (key) => {
    const newValue = !settings[key];
    // Optimistic UI update
    setSettings(s => ({ ...s, [key]: newValue }));
    
    try {
      await updateNotificationSetting(key, newValue);
      onSaved(t.toastSaveSuccess);
    } catch (err) {
      console.error('Lỗi khi lưu cài đặt thông báo:', err);
      // Revert state
      setSettings(s => ({ ...s, [key]: !newValue }));
      onError && onError(lang === 'vi' ? 'Không thể lưu cài đặt thông báo.' : lang === 'zh' ? '无法保存通知设置。' : 'Unable to save notification settings.');
    }
  };

  const rows = [
    { 
      key: 'orderUpdates', 
      label: lang === 'vi' ? 'Cập nhật đơn hàng' : lang === 'zh' ? '订单状态更新' : 'Order updates', 
      desc: lang === 'vi' ? 'Thông báo khi trạng thái đơn thay đổi (xác nhận, vận chuyển, hoàn tất).' : lang === 'zh' ? '订单状态变更时接收通知（确认，已发货，已完成）。' : 'Get notified when order status changes (confirmed, shipping, completed).' 
    },
    { 
      key: 'promotions', 
      label: lang === 'vi' ? 'Khuyến mãi & ưu đãi' : lang === 'zh' ? '促销与特惠' : 'Promotions & Offers', 
      desc: lang === 'vi' ? 'Nhận thông báo về chương trình giảm giá và voucher độc quyền.' : lang === 'zh' ? '获取关于折扣活动和专属优惠券的通知。' : 'Get notified about discounts and exclusive vouchers.' 
    },
    { 
      key: 'newProducts', 
      label: lang === 'vi' ? 'Sản phẩm mới' : lang === 'zh' ? '新品上市' : 'New Products', 
      desc: lang === 'vi' ? 'Thông báo khi có trang phục mới được thêm vào bộ sưu tập.' : lang === 'zh' ? '当有新的传统服饰上新时接收通知。' : 'Get notified when new costumes are added to the collection.' 
    },
    { 
      key: 'systemAlerts', 
      label: lang === 'vi' ? 'Cảnh báo hệ thống' : lang === 'zh' ? '系统安全警告' : 'System Alerts', 
      desc: lang === 'vi' ? 'Thông báo bảo mật quan trọng, đăng nhập lạ, thay đổi mật khẩu.' : lang === 'zh' ? '重要的安全通知，异常登录提醒，密码重置提示。' : 'Important security notifications, foreign login alerts, password changes.' 
    },
    { 
      key: 'emailDigest', 
      label: lang === 'vi' ? 'Bản tin email hàng tuần' : lang === 'zh' ? '每周邮件摘要' : 'Weekly Email Digest', 
      desc: lang === 'vi' ? 'Tóm tắt hoạt động và tin tức từ Hồn Việt Phục Trang mỗi tuần.' : lang === 'zh' ? '每周接收关于古风服饰动态和新闻的邮件摘要。' : 'Get a weekly summary of activities and news from Hon Viet Phu Trang.' 
    },
    { 
      key: 'smsNotif', 
      label: lang === 'vi' ? 'Thông báo SMS' : lang === 'zh' ? '短信通知' : 'SMS Notifications', 
      desc: lang === 'vi' ? 'Nhận SMS khi đơn hàng được giao hoặc có sự kiện quan trọng.' : lang === 'zh' ? '订单开始派送或有重大事件时发送短信通知。' : 'Receive SMS when order is out for delivery or during important events.' 
    },
  ];

  if (loading) {
    return (
      <div className="flex items-center gap-2 text-on-surface-variant text-[13px] py-8">
        <span className="material-symbols-outlined text-[18px] animate-spin">progress_activity</span>
        {lang === 'vi' ? 'Đang tải cài đặt thông báo...' : lang === 'zh' ? '加载通知设置中...' : 'Loading notification settings...'}
      </div>
    );
  }

  return (
    <div>
      <SectionTitle icon="notifications">{t.tabNotifications}</SectionTitle>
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
function PrivacyTab({ onSaved, onError }) {
  const { lang } = useAppearance();
  const t = translations[lang] || translations.vi;

  const [priv, setPriv] = useState({
    profilePublic: true,
    activityLog: true,
    dataCollection: false,
    thirdParty: false,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    getPrivacySettings()
      .then(fetchedSettings => {
        if (active) {
          setPriv(fetchedSettings);
          setLoading(false);
        }
      })
      .catch(err => {
        console.error('Lỗi khi tải cài đặt quyền riêng tư:', err);
        if (active) {
          onError && onError(lang === 'vi' ? 'Không thể tải cài đặt quyền riêng tư.' : lang === 'zh' ? '无法加载隐私设置。' : 'Unable to load privacy settings.');
          setLoading(false);
        }
      });
    return () => { active = false; };
  }, [onError, lang]);

  const toggle = async (key) => {
    const newValue = !priv[key];
    // Optimistic UI update
    setPriv(p => ({ ...p, [key]: newValue }));
    
    try {
      await updatePrivacySetting(key, newValue);
      onSaved(t.toastSaveSuccess);
    } catch (err) {
      console.error('Lỗi khi lưu cài đặt quyền riêng tư:', err);
      // Revert state
      setPriv(p => ({ ...p, [key]: !newValue }));
      onError && onError(lang === 'vi' ? 'Không thể lưu cài đặt quyền riêng tư.' : lang === 'zh' ? '无法保存隐私设置。' : 'Unable to save privacy settings.');
    }
  };

  const rows = [
    { 
      key: 'profilePublic', 
      label: lang === 'vi' ? 'Hồ sơ công khai' : lang === 'zh' ? '公开个人资料' : 'Public Profile', 
      desc: lang === 'vi' ? 'Cho phép người khác xem thông tin cơ bản của hồ sơ.' : lang === 'zh' ? '允许其他用户查看您的基本公开资料信息。' : 'Allow others to view basic details of your profile.' 
    },
    { 
      key: 'activityLog', 
      label: lang === 'vi' ? 'Ghi nhật ký hoạt động' : lang === 'zh' ? '记录活动日志' : 'Activity history log', 
      desc: lang === 'vi' ? 'Lưu lịch sử duyệt sản phẩm và tương tác trên hệ thống.' : lang === 'zh' ? '记录商品浏览历史及系统交互，以优化推荐。' : 'Save product browsing history and system interactions.' 
    },
    { 
      key: 'dataCollection', 
      label: lang === 'vi' ? 'Thu thập dữ liệu hành vi' : lang === 'zh' ? '行为数据收集' : 'Behavioral data collection', 
      desc: lang === 'vi' ? 'Cho phép thu thập dữ liệu để cải thiện trải nghiệm cá nhân hoá.' : lang === 'zh' ? '允许收集匿名数据以改善个性化推荐体验。' : 'Allow data collection to improve personalized suggestions.' 
    },
    { 
      key: 'thirdParty', 
      label: lang === 'vi' ? 'Chia sẻ với bên thứ ba' : lang === 'zh' ? '与第三方共享' : 'Share with third parties', 
      desc: lang === 'vi' ? 'Chia sẻ dữ liệu ẩn danh với đối tác phân tích dịch vụ.' : lang === 'zh' ? '与分析服务合作伙伴共享匿名加密数据。' : 'Share anonymous data with analysis service partners.' 
    },
  ];

  if (loading) {
    return (
      <div className="flex items-center gap-2 text-on-surface-variant text-[13px] py-8">
        <span className="material-symbols-outlined text-[18px] animate-spin">progress_activity</span>
        {lang === 'vi' ? 'Đang tải cài đặt quyền riêng tư...' : lang === 'zh' ? '加载隐私设置中...' : 'Loading privacy settings...'}
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div>
        <SectionTitle icon="shield_person">{t.privTitle}</SectionTitle>
        <div className="divide-y divide-outline/20">
          {rows.map(r => (
            <SettingRow key={r.key} label={r.label} description={r.desc}>
              <ToggleSwitch id={`toggle-priv-${r.key}`} checked={priv[r.key]} onChange={() => toggle(r.key)} />
            </SettingRow>
          ))}
        </div>
      </div>

      <div className="p-5 border border-outline bg-surface-container-low">
        <p className="font-label-md text-[14px] text-on-surface mb-1">
          {lang === 'vi' ? 'Tải xuống dữ liệu của bạn' : lang === 'zh' ? '下载您的数据' : 'Download your data'}
        </p>
        <p className="font-body-md text-[12px] text-on-surface-variant mb-4">
          {lang === 'vi' ? 'Yêu cầu bản sao toàn bộ thông tin tài khoản, đơn hàng và hoạt động theo quy định GDPR.' : lang === 'zh' ? '根据 GDPR 规定，申请一份您的账户信息、订单和活动记录副本。' : 'Request a full copy of your account information, orders, and activity records in compliance with GDPR.'}
        </p>
        <button
          onClick={() => onSaved(lang === 'vi' ? 'Đã gửi yêu cầu. Bạn sẽ nhận email trong vòng 24h.' : lang === 'zh' ? '申请已提交。您将在24小时内收到邮件。' : 'Request submitted. You will receive an email within 24 hours.')}
          className="px-6 py-2 border border-primary text-primary font-label-md uppercase tracking-wider hover:bg-primary hover:text-white transition-all text-[12px] flex items-center gap-2"
        >
          <span className="material-symbols-outlined text-[16px]">download</span>
          {lang === 'vi' ? 'Yêu Cầu Xuất Dữ Liệu' : lang === 'zh' ? '申请数据导出' : 'Request Data Export'}
        </button>
      </div>
    </div>
  );
}

export default function Settings() {
  const { user } = useAuth();
  const { lang } = useAppearance();
  const t = translations[lang] || translations.vi;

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
    notifications: <NotificationsTab onSaved={showToast} onError={showError} />,
    appearance:    <AppearanceTab    onSaved={showToast} onError={showError} />,
    privacy:       <PrivacyTab       onSaved={showToast} onError={showError} />,
  };

  const tabs = [
    { id: 'security', label: t.tabSecurity, icon: 'lock' },
    { id: 'notifications', label: t.tabNotifications, icon: 'notifications' },
    { id: 'appearance', label: t.tabAppearance, icon: 'palette' },
    { id: 'privacy', label: t.tabPrivacy, icon: 'shield_person' },
  ];

  return (
    <div className="min-h-screen bg-background text-on-surface font-body-md">
      <main className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter">

          {/* Sidebar — giống hệt PurchaseHistory */}
          <Sidebar />

          {/* Nội dung chính col-span-9 */}
          <div className="lg:col-span-9">
            <header className="mb-8">
              <h1 className="font-headline-lg text-headline-lg text-primary mb-2">{t.settingsTitle}</h1>
              <p className="font-body-lg text-body-lg text-on-surface-variant">
                {t.settingsSubtitle} — <strong>{user?.email}</strong>
              </p>
            </header>

            {/* Tab bar — đúng class PurchaseHistory */}
            <div className="flex border-b border-outline mb-8 overflow-x-auto scrollbar-none gap-2">
              {tabs.map(tab => (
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
