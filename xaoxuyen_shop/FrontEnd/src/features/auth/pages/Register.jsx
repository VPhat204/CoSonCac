import React from 'react';
import { Link } from 'react-router-dom';
import { useRegister } from '../hooks/useRegister';

export default function Register() {
  const {
    fullName,
    setFullName,
    email,
    setEmail,
    phone,
    setPhone,
    password,
    setPassword,
    confirmPassword,
    setConfirmPassword,
    termsAccepted,
    setTermsAccepted,
    showPassword,
    setShowPassword,
    showConfirmPassword,
    setShowConfirmPassword,
    handleSubmit
  } = useRegister();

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
            <section className="relative hidden lg:flex min-h-[680px] flex-col justify-end overflow-hidden bg-gradient-to-br from-primary/85 via-primary/60 to-surface-container">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(255,255,255,0.24),_transparent_28%),radial-gradient(circle_at_bottom_right,_rgba(255,255,255,0.14),_transparent_36%)]" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#07111c] via-[#07111c]/55 to-transparent" />
              <div className="relative z-10 p-12 xl:p-14">
                <div className="inline-flex items-center rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-[10px] uppercase tracking-[0.35em] text-white">
                  Cộng đồng di sản
                </div>
                <h1 className="mt-6 font-display-lg text-4xl font-semibold leading-tight text-white">
                  Tạo tài khoản để đồng hành cùng vẻ đẹp phục trang Việt
                </h1>
                <p className="mt-4 max-w-md text-sm leading-7 text-white/80">
                  Gia nhập cộng đồng yêu thích phục trang truyền thống, theo dõi đơn hàng và khám phá những giá trị tinh tế của văn hóa Việt.
                </p>
                <div className="mt-8 flex items-center gap-3 text-sm text-white/80">
                  <div className="flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-white/10">
                    <span className="material-symbols-outlined">diversity_3</span>
                  </div>
                  <div>
                    <p className="font-semibold text-white">Đăng ký dễ dàng</p>
                    <p>Chỉ vài bước để bắt đầu hành trình của bạn.</p>
                  </div>
                </div>
              </div>
            </section>

            <section className="flex items-center justify-center p-8 sm:p-10 lg:p-12">
              <div className="w-full max-w-[480px]">
                <div className="mb-8 text-center lg:text-left">
                  <div className="mb-4 inline-flex h-14 w-14 items-center justify-center rounded-2xl border border-primary/30 bg-primary/10 text-primary shadow-lg shadow-primary/10">
                    <span className="material-symbols-outlined text-3xl">person_add</span>
                  </div>
                  <h2 className="font-display-lg text-3xl font-semibold text-on-surface">Đăng ký tài khoản</h2>
                  <p className="mt-3 text-sm leading-6 text-on-surface-variant">
                    Tạo tài khoản để trải nghiệm các bộ phục trang và theo dõi đơn hàng một cách thuận tiện.
                  </p>
                </div>

                <form className="space-y-4" onSubmit={handleSubmit}>
                  <div className="space-y-2">
                    <label className="font-label-md text-[11px] uppercase tracking-[0.28em] text-on-surface-variant" htmlFor="fullName">
                      Họ và tên
                    </label>
                    <input
                      required
                      id="fullName"
                      type="text"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Nguyễn Văn An"
                      className="w-full rounded-2xl border border-white/10 bg-surface/90 px-4 py-3.5 text-sm text-on-surface outline-none transition focus:border-primary focus:bg-surface-container"
                    />
                  </div>

                  <div className="grid gap-4 md:grid-cols-2">
                    <div className="space-y-2">
                      <label className="font-label-md text-[11px] uppercase tracking-[0.28em] text-on-surface-variant" htmlFor="email">
                        Email
                      </label>
                      <input
                        required
                        id="email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="example@honviet.vn"
                        className="w-full rounded-2xl border border-white/10 bg-surface/90 px-4 py-3.5 text-sm text-on-surface outline-none transition focus:border-primary focus:bg-surface-container"
                      />
                    </div>

                    <div className="space-y-2">
                      <label className="font-label-md text-[11px] uppercase tracking-[0.28em] text-on-surface-variant" htmlFor="phone">
                        Số điện thoại
                      </label>
                      <input
                        required
                        id="phone"
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="0901 234 567"
                        className="w-full rounded-2xl border border-white/10 bg-surface/90 px-4 py-3.5 text-sm text-on-surface outline-none transition focus:border-primary focus:bg-surface-container"
                      />
                    </div>
                  </div>

                  <div className="grid gap-4 md:grid-cols-2">
                    <div className="space-y-2">
                      <label className="font-label-md text-[11px] uppercase tracking-[0.28em] text-on-surface-variant" htmlFor="password">
                        Mật khẩu
                      </label>
                      <div className="relative">
                        <input
                          required
                          id="password"
                          type={showPassword ? 'text' : 'password'}
                          value={password}
                          onChange={(e) => setPassword(e.target.value)}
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

                    <div className="space-y-2">
                      <label className="font-label-md text-[11px] uppercase tracking-[0.28em] text-on-surface-variant" htmlFor="confirmPassword">
                        Xác nhận mật khẩu
                      </label>
                      <div className="relative">
                        <input
                          required
                          id="confirmPassword"
                          type={showConfirmPassword ? 'text' : 'password'}
                          value={confirmPassword}
                          onChange={(e) => setConfirmPassword(e.target.value)}
                          placeholder="••••••••"
                          className="w-full rounded-2xl border border-white/10 bg-surface/90 px-4 py-3.5 pr-12 text-sm text-on-surface outline-none transition focus:border-primary focus:bg-surface-container"
                        />
                        <button
                          type="button"
                          onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                          className="absolute right-4 top-1/2 -translate-y-1/2 text-on-surface-variant/70 transition-colors hover:text-primary"
                        >
                          <span className="material-symbols-outlined text-lg">
                            {showConfirmPassword ? 'visibility' : 'visibility_off'}
                          </span>
                        </button>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 rounded-2xl border border-white/10 bg-surface/60 px-3 py-3">
                    <input
                      checked={termsAccepted}
                      onChange={(e) => setTermsAccepted(e.target.checked)}
                      className="mt-1 rounded border-on-surface-variant text-primary focus:ring-primary"
                      id="terms"
                      type="checkbox"
                    />
                    <label className="text-sm leading-6 text-on-surface-variant" htmlFor="terms">
                      Tôi đồng ý với các{' '}
                      <Link className="font-semibold text-primary hover:underline" to="/terms">
                        Điều khoản dịch vụ
                      </Link>{' '}
                      và{' '}
                      <Link className="font-semibold text-primary hover:underline" to="/privacy">
                        Chính sách bảo mật
                      </Link>
                    </label>
                  </div>

                  <button
                    type="submit"
                    className="w-full rounded-2xl bg-gradient-to-r from-primary to-secondary px-4 py-3.5 font-label-md text-xs uppercase tracking-[0.3em] text-on-primary shadow-lg shadow-primary/20 transition hover:opacity-90"
                  >
                    Tạo tài khoản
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
                      Bạn đã có tài khoản?
                      <Link className="ml-1 font-semibold text-primary hover:underline" to="/login">
                        Đăng nhập ngay
                      </Link>
                    </p>
                  </div>
                </form>
              </div>
            </section>
          </div>
        </main>
      </div>
    </div>
  );
}
