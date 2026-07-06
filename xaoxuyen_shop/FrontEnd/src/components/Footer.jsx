import React from 'react';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="bg-surface-container-highest border-t border-outline">
      <div className="max-w-container-max mx-auto px-margin-desktop py-12 grid grid-cols-1 md:grid-cols-4 gap-gutter">
        <div className="md:col-span-1">
          <h3 className="font-headline-md text-headline-md text-primary mb-6">Cổ Phong Các</h3>
          <p className="text-on-surface-variant font-body-md mb-6">
            Nơi hội tụ và tôn vinh những giá trị trang phục truyền thống Việt Nam thông qua nghệ thuật chế tác thủ công cao cấp.
          </p>
          <div className="flex gap-4">
            <a className="w-10 h-10 border border-outline flex items-center justify-center hover:bg-secondary-fixed transition-colors" href="https://stitch.withgoogle.com" target="_blank" rel="noopener noreferrer">
              <span className="material-symbols-outlined text-primary">public</span>
            </a>
            <a className="w-10 h-10 border border-outline flex items-center justify-center hover:bg-secondary-fixed transition-colors" href="#">
              <span className="material-symbols-outlined text-primary">chat</span>
            </a>
          </div>
        </div>
        <div className="md:col-span-1">
          <h4 className="font-label-md text-label-md text-on-surface font-bold uppercase mb-6 tracking-wider">Bộ Sưu Tập</h4>
          <ul className="space-y-3">
            <li><Link className="text-on-surface-variant hover:text-secondary-fixed-variant transition-all font-label-md text-label-md" to="/costumes">Trang phục Tuồng</Link></li>
            <li><Link className="text-on-surface-variant hover:text-secondary-fixed-variant transition-all font-label-md text-label-md" to="/costumes">Trang phục Chèo</Link></li>
            <li><Link className="text-on-surface-variant hover:text-secondary-fixed-variant transition-all font-label-md text-label-md" to="/costumes">Trang phục Cải Lương</Link></li>
            <li><Link className="text-on-surface-variant hover:text-secondary-fixed-variant transition-all font-label-md text-label-md" to="/costumes">Phụ kiện & Mão</Link></li>
          </ul>
        </div>
        <div className="md:col-span-1">
          <h4 className="font-label-md text-label-md text-on-surface font-bold uppercase mb-6 tracking-wider">Thông Tin</h4>
          <ul className="space-y-3">
            <li><Link className="text-on-surface-variant hover:text-secondary-fixed-variant transition-all font-label-md text-label-md" to="/about">Về chúng tôi</Link></li>
            <li><Link className="text-on-surface-variant hover:text-secondary-fixed-variant transition-all font-label-md text-label-md" to="/tailoring">Quy trình chế tác</Link></li>
            <li><Link className="text-on-surface-variant hover:text-secondary-fixed-variant transition-all font-label-md text-label-md" to="/privacy">Chính sách bảo mật</Link></li>
            <li><Link className="text-on-surface-variant hover:text-secondary-fixed-variant transition-all font-label-md text-label-md" to="/terms">Điều khoản dịch vụ</Link></li>
          </ul>
        </div>
        <div className="md:col-span-1">
          <h4 className="font-label-md text-label-md text-on-surface font-bold uppercase mb-6 tracking-wider">Bản tin di sản</h4>
          <p className="text-on-surface-variant text-label-md mb-4">Đăng ký để nhận thông tin về các bộ sưu tập giới hạn mới nhất.</p>
          <form className="flex" onSubmit={e => e.preventDefault()}>
            <input className="bg-surface border-outline focus:ring-secondary focus:border-secondary flex-grow px-4 py-2 text-label-md" placeholder="Email của bạn" type="email" />
            <button className="bg-primary text-white px-4 py-2 hover:bg-on-primary-fixed-variant transition-colors" type="submit">
              <span className="material-symbols-outlined">send</span>
            </button>
          </form>
        </div>
      </div>
      <div className="max-w-container-max mx-auto px-margin-desktop py-6 border-t border-outline/30 flex flex-col md:flex-row justify-between items-center gap-4">
        <p className="text-on-surface-variant font-label-md text-label-md">© 2026 Cổ Phong Các. Preservation of Vietnamese Heritage.</p>
        <div className="flex gap-8 text-label-md text-on-surface-variant">
          <Link className="hover:underline" to="/terms">Điều khoản</Link>
          <Link className="hover:underline" to="/privacy">Bảo mật</Link>
        </div>
      </div>
    </footer>
  );
}
