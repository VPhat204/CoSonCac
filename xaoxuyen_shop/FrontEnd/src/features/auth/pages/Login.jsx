import React from 'react';
import { Link } from 'react-router-dom';
import { useLogin } from '../hooks/useLogin';

export default function Login() {
  const {
    identity, setIdentity,
    password, setPassword,
    showPassword, setShowPassword,
    handleSubmit,
    // 2FA
    otpStep, otpEmail,
    otpCode, setOtpCode,
    otpLoading, handleVerifyOTP, cancelOtp,
  } = useLogin();

  return (
    <div className="min-h-screen bg-background text-on-surface font-body-md relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(98,130,255,0.20),_transparent_32%),radial-gradient(circle_at_bottom_right,_rgba(45,212,191,0.22),_transparent_38%)]" />
      <div className="relative min-h-screen flex items-center justify-center px-margin-mobile py-10 md:px-margin-desktop">
        <Link
          className="absolute top-6 left-6 md:left-8 inline-flex items-center gap-2 rounded-full border border-white/10 bg-surface-container/80 px-3 py-2 text-[11px] uppercase tracking-[0.28em] text-on-surface-variant backdrop-blur hover:text-primary transition-colors"
          to="/"
        >
          <span className="material-symbols-outlined text-base">arrow_back</span>
          Về trang chủ
        </Link>

        <main className="w-full max-w-6xl overflow-hidden rounded-[32px] border border-white/10 bg-surface-container/70 shadow-[0_24px_80px_rgba(0,0,0,0.35)] backdrop-blur-xl">
          <div className="grid lg:grid-cols-[1.05fr_0.95fr]">
            <section className="relative hidden lg:flex min-h-[540px] flex-col justify-end overflow-hidden bg-gradient-to-br from-primary/85 via-primary/60 to-surface-container">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(255,255,255,0.24),_transparent_28%),radial-gradient(circle_at_bottom_right,_rgba(255,255,255,0.14),_transparent_36%)]" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#07111c] via-[#07111c]/55 to-transparent" />
              <div className="relative z-10 p-12 xl:p-14">
                <div className="inline-flex items-center rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-[10px] uppercase tracking-[0.35em] text-white">
                  Bảo tồn di sản
                </div>
                <h1 className="mt-6 font-display-lg text-4xl font-semibold leading-tight text-white">
                  Trở lại để tiếp nối vẻ đẹp truyền thống
                </h1>
                <p className="mt-4 max-w-md text-sm leading-7 text-white/80">
                  Khám phá các bộ phục trang cổ, theo dõi đơn hàng và kết nối với cộng đồng nghệ nhân trong một không gian tinh tế.
                </p>
                <div className="mt-8 flex items-center gap-3 text-sm text-white/80">
                  <div className="flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-white/10">
                    <span className="material-symbols-outlined">verified</span>
                  </div>
                  <div>
                    <p className="font-semibold text-white">Đăng nhập an toàn</p>
                    <p>Quyền riêng tư và bảo mật luôn được ưu tiên.</p>
                  </div>
                </div>
              </div>
            </section>

            <section className="flex items-center justify-center p-8 sm:p-10 lg:p-12">
              <div className="w-full max-w-[430px]">

                {otpStep ? (
                  /* ─── Bước 2: Xác minh OTP 2FA ─── */
                  <div>
                    <div className="mb-8 text-center lg:text-left">
                      <div className="mb-4 inline-flex h-14 w-14 items-center justify-center rounded-2xl border border-primary/30 bg-primary/10 text-primary shadow-lg shadow-primary/10">
                        <span className="material-symbols-outlined text-3xl">verified_user</span>
                      </div>
                      <h2 className="font-display-lg text-3xl font-semibold text-on-surface">Xác Thực 2 Bước</h2>
                      <p className="mt-3 text-sm leading-6 text-on-surface-variant">
                        Mã OTP đã được gửi đến <strong>{otpEmail}</strong>.
                        Vui lòng kiểm tra hộp thư.
                      </p>
                    </div>

                    <form className="space-y-5" onSubmit={handleVerifyOTP}>
                      <div className="space-y-2">
                        <label className="font-label-md text-[11px] uppercase tracking-[0.28em] text-on-surface-variant">
                          Mã OTP (6 chữ số)
                        </label>
                        <div className="relative">
                          <input
                            required
                            type="text"
                            maxLength={6}
                            inputMode="numeric"
                            value={otpCode}
                            onChange={e => setOtpCode(e.target.value.replace(/\D/g, ''))}
                            placeholder="• • • • • •"
                            className="w-full rounded-2xl border border-white/10 bg-surface/90 px-4 py-3.5 text-center text-2xl tracking-[0.5em] text-on-surface outline-none transition focus:border-primary focus:bg-surface-container"
                          />
                        </div>
                      </div>

                      <button
                        type="submit"
                        disabled={otpLoading || otpCode.length !== 6}
                        className="w-full rounded-2xl bg-gradient-to-r from-primary to-secondary px-4 py-3.5 font-label-md text-xs uppercase tracking-[0.3em] text-on-primary shadow-lg shadow-primary/20 transition hover:opacity-90 disabled:opacity-60 flex items-center justify-center gap-2"
                      >
                        {otpLoading && <span className="material-symbols-outlined text-[16px] animate-spin">progress_activity</span>}
                        {otpLoading ? 'Đang xác nhận...' : 'Xác Nhận OTP'}
                      </button>

                      <div className="text-center">
                        <button
                          type="button"
                          onClick={cancelOtp}
                          className="font-body-md text-sm text-on-surface-variant hover:text-primary underline"
                        >
                          ⇐ Quay lại đăng nhập
                        </button>
                      </div>
                    </form>
                  </div>
                ) : (
                  /* ─── Bước 1: Form đăng nhập thường ─── */
                  <div>
                    <div className="mb-8 text-center lg:text-left">
                      <div className="mb-4 inline-flex h-14 w-14 items-center justify-center rounded-2xl border border-primary/30 bg-primary/10 text-primary shadow-lg shadow-primary/10">
                        <span className="material-symbols-outlined text-3xl">lock_open</span>
                      </div>
                      <h2 className="font-display-lg text-3xl font-semibold text-on-surface">Đăng nhập</h2>
                      <p className="mt-3 text-sm leading-6 text-on-surface-variant">
                        Chào mừng bạn quay lại với Cổ Phong Các.
                      </p>
                    </div>

                    <form className="space-y-5" onSubmit={handleSubmit}>
                      <div className="space-y-2">
                        <label className="font-label-md text-[11px] uppercase tracking-[0.28em] text-on-surface-variant" htmlFor="identity">
                          Email hoặc số điện thoại
                        </label>
                        <div className="relative">
                          <input
                            required
                            id="identity"
                            type="text"
                            value={identity}
                            onChange={e => setIdentity(e.target.value)}
                            placeholder="admin@cosoncac.com hoặc số điện thoại"
                            className="w-full rounded-2xl border border-white/10 bg-surface/90 px-4 py-3.5 pr-12 text-sm text-on-surface outline-none transition focus:border-primary focus:bg-surface-container"
                          />
                          <span className="material-symbols-outlined absolute right-4 top-1/2 -translate-y-1/2 text-on-surface-variant/70">person</span>
                        </div>
                      </div>

                      <div className="space-y-2">
                        <div className="flex items-center justify-between">
                          <label className="font-label-md text-[11px] uppercase tracking-[0.28em] text-on-surface-variant" htmlFor="password">
                            Mật khẩu
                          </label>
                          <Link className="text-[11px] uppercase tracking-[0.2em] text-on-surface-variant transition-colors hover:text-primary" to="/forgot-password">
                            Quên mật khẩu?
                          </Link>
                        </div>
                        <div className="relative">
                          <input
                            required
                            id="password"
                            type={showPassword ? 'text' : 'password'}
                            value={password}
                            onChange={e => setPassword(e.target.value)}
                            placeholder="••••••••"
                            className="w-full rounded-2xl border border-white/10 bg-surface/90 px-4 py-3.5 pr-12 text-sm text-on-surface outline-none transition focus:border-primary focus:bg-surface-container"
                          />
                          <button
                            type="button"
                            onClick={() => setShowPassword(!showPassword)}
                            className="absolute right-4 top-1/2 -translate-y-1/2 text-on-surface-variant/70 transition-colors hover:text-primary"
                          >
                            <span className="material-symbols-outlined text-lg">
                              {showPassword ? 'visibility' : 'visibility_off'}
                            </span>
                          </button>
                        </div>
                      </div>

                      <button
                        type="submit"
                        className="w-full rounded-2xl bg-gradient-to-r from-primary to-secondary px-4 py-3.5 font-label-md text-xs uppercase tracking-[0.3em] text-on-primary shadow-lg shadow-primary/20 transition hover:opacity-90"
                      >
                        Đăng nhập hệ thống
                      </button>

                      <div className="relative flex items-center justify-center py-2">
                        <div className="absolute inset-0 flex items-center">
                          <div className="w-full border-t border-white/10"></div>
                        </div>
                        <span className="relative bg-surface-container/70 px-3 font-label-md text-[10px] uppercase tracking-[0.3em] text-on-surface-variant">
                          hoặc
                        </span>
                      </div>

                      <div className="text-center">
                        <p className="font-body-md text-sm text-on-surface-variant">
                          Chưa có tài khoản?
                          <Link className="ml-1 font-semibold text-primary hover:underline" to="/register">
                            Đăng ký ngay
                          </Link>
                        </p>
                      </div>
                    </form>
                  </div>
                )}
              </div>
            </section>
          </div>
        </main>
      </div>
    </div>
  );
}
