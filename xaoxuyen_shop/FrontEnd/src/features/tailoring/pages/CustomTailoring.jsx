import React from 'react';
import { Link } from 'react-router-dom';
import MotifDivider from '../../../components/MotifDivider';
import { useCustomTailoring } from '../hooks/useCustomTailoring';

export default function CustomTailoring() {
  const {
    fullName,
    setFullName,
    role,
    setRole,
    phone,
    setPhone,
    artType,
    setArtType,
    character,
    setCharacter,
    specialRequest,
    setSpecialRequest,
    height,
    setHeight,
    weight,
    setWeight,
    chest,
    setChest,
    shoulder,
    setShoulder,
    submitted,
    orderId,
    imageFile,
    setImageFile,
    imagePreview,
    setImagePreview,
    handleSubmit,
    handleFileChange,
    resetForm
  } = useCustomTailoring();

  return (
    <div className="min-h-screen bg-background font-body-md text-body-md text-on-background">
      <main className="flex-grow">
        {/* Success Modal */}
        {submitted && (
          <div className="fixed inset-0 z-50 bg-[#1b1d0e]/95 backdrop-blur-sm flex items-center justify-center p-6">
            <div className="bg-surface p-8 md:p-12 border border-on-background max-w-[500px] w-full text-center relative shadow-2xl">
              <span className="material-symbols-outlined text-6xl text-secondary mb-4 block animate-bounce">stars</span>
              <h2 className="font-headline-lg text-headline-lg text-primary mb-2">ĐĂNG KÝ THÀNH CÔNG</h2>
              <p className="font-label-md text-label-md text-secondary mb-4">Mã số hồ sơ đo may: <span className="font-bold text-on-background">{orderId}</span></p>
              <p className="text-on-surface-variant text-body-md mb-8 leading-relaxed">
                Hồ sơ đo may cho vai diễn <strong className="text-on-background">{character}</strong> của nghệ sĩ <strong className="text-on-background">{fullName}</strong> đã được lưu chuyển thành công tới nghệ nhân trưởng của Hồn Việt Phục Trang. Chúng tôi sẽ liên hệ trong 24 giờ tới.
              </p>
              <button
                onClick={resetForm}
                className="btn-primary w-full py-4 font-label-md text-label-md uppercase tracking-widest"
              >
                Gửi yêu cầu đo may khác
              </button>
            </div>
          </div>
        )}

        {/* Hero Section */}
        <section className="relative w-full overflow-hidden bg-surface py-16 md:py-24 px-margin-mobile md:px-margin-desktop">
          <div className="max-w-container-max mx-auto grid grid-cols-1 md:grid-cols-12 gap-gutter items-center">
            <div className="md:col-span-6 z-10 space-y-6">
              <span className="text-secondary font-label-md text-label-md uppercase tracking-widest block font-bold">
                Kỹ Nghệ Độc Bản
              </span>
              <h1 className="font-display-lg text-display-lg leading-tight">
                Nghệ Thuật <span className="italic text-primary">May Đo Riêng</span> Cho Nghệ Sĩ
              </h1>
              <p className="text-body-lg font-body-lg max-w-lg opacity-80 border-l-2 border-secondary pl-6">
                Nơi những giấc mơ sân khấu được hiện thực hóa qua từng đường kim mũi chỉ của các bậc nghệ nhân lâu đời, bảo tồn hồn cốt Việt trong từng dải lụa, sợi tơ.
              </p>
              <div className="pt-4">
                <a className="btn-primary inline-block px-10 py-4 font-label-md text-label-md tracking-wider uppercase" href="#registration">
                  GỬI YÊU CẦU ĐẶT MAY
                </a>
              </div>
            </div>
            <div className="md:col-span-6 relative h-[500px] md:h-[600px]">
              <div className="absolute inset-0 border border-on-background -m-4 z-0"></div>
              <img 
                className="w-full h-full object-cover relative z-10 matte-img shadow-2xl" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCOEsEyQKdmWk3AzlBGCcF_t1A_sN2TAfOZ8r7sowkXQKFyuBIv9Xo16vWdeQUrnrjzLrR7wm_dLeCUDhs3-7hn5g75WSPrZxrXzIw-oOXqmokCCO23fyppQ2AXgNFBjRn-66F2zLzhyVa5ethTF818lcyuIyvmIyY-HMELBCbv3wg75u3XXJxdjRszZEm6_LRdtIABxEDwcnIvcHtK_kCBGHAnFd49hS98p5JEHajmFL3uiammI7s4sYok0qo38eOg62kNQgUfFiDt" 
                alt="Nghệ nhân thêu trang phục Tuồng"
              />
            </div>
          </div>
        </section>

        <MotifDivider icon="stars" />

        {/* Process Section */}
        <section className="py-16 bg-surface px-margin-mobile md:px-margin-desktop">
          <div className="max-w-container-max mx-auto">
            <div className="text-center mb-16 space-y-3">
              <h2 className="font-headline-lg text-headline-lg uppercase tracking-widest">Quy Trình Chế Tác</h2>
              <p className="font-body-md text-body-md max-w-2xl mx-auto opacity-70 italic">Từ những nét phác thảo đầu tiên đến tác phẩm hoàn mỹ rực rỡ trên sàn diễn.</p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
              {/* Step 1 */}
              <div className="flex flex-col items-center text-center p-8 border border-outline hover:border-secondary transition-all group">
                <div className="w-16 h-16 border border-on-background flex items-center justify-center mb-6 group-hover:bg-on-background group-hover:text-secondary-fixed transition-colors">
                  <span className="font-headline-md text-headline-md">01</span>
                </div>
                <h3 className="font-headline-md text-headline-md mb-4">Tư Vấn &amp; Lấy Số Đo</h3>
                <p className="opacity-80">Gặp gỡ trực tiếp hoặc trực tuyến cùng nghệ nhân để thảo luận về vai diễn, nhân vật và đặc thù hình thể của nghệ sĩ.</p>
              </div>
              {/* Step 2 */}
              <div className="flex flex-col items-center text-center p-8 border border-outline hover:border-secondary transition-all group">
                <div className="w-16 h-16 border border-on-background flex items-center justify-center mb-6 group-hover:bg-on-background group-hover:text-secondary-fixed transition-colors">
                  <span className="font-headline-md text-headline-md">02</span>
                </div>
                <h3 className="font-headline-md text-headline-md mb-4">Chọn Vải &amp; Chế Tác</h3>
                <p className="opacity-80">Lựa chọn các loại lụa, gấm quý hiếm và thực hiện các kỹ thuật thêu tay, kết cườm thủ công theo bản vẽ độc quyền.</p>
              </div>
              {/* Step 3 */}
              <div className="flex flex-col items-center text-center p-8 border border-outline hover:border-secondary transition-all group">
                <div className="w-16 h-16 border border-on-background flex items-center justify-center mb-6 group-hover:bg-on-background group-hover:text-secondary-fixed transition-colors">
                  <span className="font-headline-md text-headline-md">03</span>
                </div>
                <h3 className="font-headline-md text-headline-md mb-4">Thử Đồ &amp; Hoàn Thiện</h3>
                <p className="opacity-80">Tinh chỉnh các chi tiết cuối cùng để đảmỏ sự thoải mái tuyệt đối cho nghệ sĩ trong từng chuyển động biểu diễn.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Premium Redesigned Registration Form Section */}
        <section className="py-24 bg-surface-container-low px-margin-mobile md:px-margin-desktop border-y border-outline" id="registration">
          <div className="max-w-4xl mx-auto bg-surface p-8 md:p-16 border-2 border-on-background relative shadow-2xl overflow-hidden">
            {/* Elegant Corner Ornaments */}
            <div className="absolute top-4 left-4 w-16 h-16 border-t-2 border-l-2 border-primary/30 pointer-events-none"></div>
            <div className="absolute bottom-4 right-4 w-16 h-16 border-b-2 border-r-2 border-primary/30 pointer-events-none"></div>

            <div className="text-center mb-16 space-y-3 relative">
              <span className="text-secondary font-label-md text-xs uppercase tracking-widest font-bold">Atelier Hồn Việt</span>
              <h2 className="font-display-lg text-primary text-3xl font-bold uppercase tracking-widest">Đăng Ký Bản Vẽ &amp; Đo May</h2>
              <p className="font-body-md italic text-xs text-on-surface-variant max-w-md mx-auto">
                Để phục trang được hoàn thiện chuẩn xác nhất với tầm vóc vở diễn, kính xin quý nghệ sĩ cung cấp các số liệu bên dưới.
              </p>
              <div className="flex items-center justify-center pt-2">
                <span className="w-24 h-px bg-outline-variant/60"></span>
                <span className="material-symbols-outlined text-secondary scale-75 px-3">architecture</span>
                <span className="w-24 h-px bg-outline-variant/60"></span>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-12 relative">
              {/* Section 1: Personal Info */}
              <div className="space-y-6">
                <h3 className="font-label-md text-sm text-secondary uppercase border-b border-outline-variant pb-2 tracking-widest font-bold flex items-center gap-2">
                  <span className="w-5 h-5 bg-secondary text-white text-[10px] rounded-full flex items-center justify-center font-bold">1</span>
                  Thông Tin Liên Lạc
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="flex flex-col group relative">
                    <label className="text-[10px] uppercase font-bold mb-1 text-on-surface-variant group-focus-within:text-primary transition-colors">
                      Họ và Tên Nghệ Sĩ
                    </label>
                    <input 
                      required
                      type="text" 
                      value={fullName}
                      onChange={e => setFullName(e.target.value)}
                      placeholder="Nguyễn Văn A" 
                      className="input-scroll font-body-md w-full bg-transparent border-0 border-b border-on-background py-2 px-0 text-sm focus:ring-0 focus:border-primary transition-all"
                    />
                  </div>

                  <div className="flex flex-col group relative">
                    <label className="text-[10px] uppercase font-bold mb-1 text-on-surface-variant group-focus-within:text-primary transition-colors">
                      Vai Trò Biểu Diễn
                    </label>
                    <select 
                      value={role}
                      onChange={e => setRole(e.target.value)}
                      className="input-scroll font-body-md w-full bg-transparent border-0 border-b border-on-background py-2 px-0 text-sm focus:ring-0 focus:border-primary transition-all appearance-none cursor-pointer"
                    >
                      <option value="Nghệ Sĩ Tự Do">Nghệ Sĩ Tự Do</option>
                      <option value="Trưởng Đoàn Hát">Trưởng Đoàn Hát</option>
                      <option value="Nhà Sưu Tầm Cổ Phục">Nhà Sưu Tầm Cổ Phục</option>
                      <option value="Khác">Khác</option>
                    </select>
                  </div>

                  <div className="flex flex-col md:col-span-2 group relative">
                    <label className="text-[10px] uppercase font-bold mb-1 text-on-surface-variant group-focus-within:text-primary transition-colors">
                      Số Điện Thoại Liên Hệ (Zalo nhận ảnh phác thảo)
                    </label>
                    <input 
                      required
                      type="tel" 
                      value={phone}
                      onChange={e => setPhone(e.target.value)}
                      placeholder="+84 9xx xxx xxx" 
                      className="input-scroll font-body-md w-full bg-transparent border-0 border-b border-on-background py-2 px-0 text-sm focus:ring-0 focus:border-primary transition-all"
                    />
                  </div>
                </div>
              </div>

              {/* Section 2: Project Info (Interactive Radio Cards!) */}
              <div className="space-y-6">
                <h3 className="font-label-md text-sm text-secondary uppercase border-b border-outline-variant pb-2 tracking-widest font-bold flex items-center gap-2">
                  <span className="w-5 h-5 bg-secondary text-white text-[10px] rounded-full flex items-center justify-center font-bold">2</span>
                  Thông Tin Loại Hình &amp; Vai Diễn
                </h3>
                <div className="space-y-6">
                  <div>
                    <label className="text-[10px] uppercase font-bold text-on-surface-variant tracking-wider block mb-3">
                      Lựa chọn loại hình nghệ thuật
                    </label>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                      {['Tuồng', 'Chèo', 'Cải Lương', 'Múa Cổ Điển'].map(art => (
                        <button
                          key={art}
                          type="button"
                          onClick={() => setArtType(art)}
                          className={`p-4 border text-center transition-all duration-300 rounded-sm flex flex-col items-center justify-center gap-2 ${
                            artType === art
                              ? 'border-primary bg-primary/5 text-primary shadow-sm font-bold'
                              : 'border-outline-variant/60 hover:border-secondary text-on-surface-variant hover:text-on-surface'
                          }`}
                        >
                          <span className="material-symbols-outlined text-2xl">
                            {art === 'Tuồng' ? 'theater_comedy' : 
                             art === 'Chèo' ? 'grass' : 
                             art === 'Cải Lương' ? 'temple_buddhist' : 'emoji_nature'}
                          </span>
                          <span className="text-xs font-label-md uppercase tracking-wider">{art}</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="flex flex-col group relative">
                    <label className="text-[10px] uppercase font-bold mb-1 text-on-surface-variant group-focus-within:text-primary transition-colors">
                      Tên Nhân Vật / Hình Tượng Vai Diễn
                    </label>
                    <input 
                      required
                      type="text" 
                      value={character}
                      onChange={e => setCharacter(e.target.value)}
                      placeholder="Ví dụ: Tạ Ôn Đình, Quan Công, Thần Nữ..." 
                      className="input-scroll font-body-md w-full bg-transparent border-0 border-b border-on-background py-2 px-0 text-sm focus:ring-0 focus:border-primary transition-all"
                    />
                  </div>

                  <div className="flex flex-col group relative">
                    <label className="text-[10px] uppercase font-bold mb-1 text-on-surface-variant group-focus-within:text-primary transition-colors">
                      Yêu cầu đặc biệt chế tác (Phẩm cấp vai diễn, màu sắc gấm thêu...)
                    </label>
                    <textarea 
                      value={specialRequest}
                      onChange={e => setSpecialRequest(e.target.value)}
                      placeholder="Mô tả chi tiết mong muốn của bạn (Ví dụ: Thêu rồng vàng lót nhung, mão thêu hoa cúc cổ...)" 
                      rows="3"
                      className="input-scroll font-body-md w-full bg-transparent border border-on-surface-variant/30 p-3 text-sm focus:outline-none focus:border-primary transition-all resize-none rounded-sm"
                    />
                  </div>
                </div>
              </div>

              {/* Section 3: Measurements (Beautiful layout grids) */}
              <div className="space-y-6">
                <h3 className="font-label-md text-sm text-secondary uppercase border-b border-outline-variant pb-2 tracking-widest font-bold flex items-center gap-2">
                  <span className="w-5 h-5 bg-secondary text-white text-[10px] rounded-full flex items-center justify-center font-bold">3</span>
                  Thông Số Số Đo Ước Tính
                </h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                  <div className="flex flex-col bg-surface-container-low p-4 border border-outline-variant/40 rounded-sm hover:border-secondary transition-all">
                    <span className="material-symbols-outlined text-secondary text-xl mb-1">height</span>
                    <label className="text-[9px] uppercase font-bold text-on-surface-variant">Chiều Cao (cm)</label>
                    <input 
                      type="number" 
                      value={height}
                      onChange={e => setHeight(e.target.value)}
                      placeholder="170"
                      className="w-full bg-transparent border-0 border-b border-outline-variant py-1 px-0 text-sm font-bold text-on-surface focus:ring-0 focus:border-primary transition-all"
                    />
                  </div>

                  <div className="flex flex-col bg-surface-container-low p-4 border border-outline-variant/40 rounded-sm hover:border-secondary transition-all">
                    <span className="material-symbols-outlined text-secondary text-xl mb-1">monitor_weight</span>
                    <label className="text-[9px] uppercase font-bold text-on-surface-variant">Cân Nặng (kg)</label>
                    <input 
                      type="number" 
                      value={weight}
                      onChange={e => setWeight(e.target.value)}
                      placeholder="65"
                      className="w-full bg-transparent border-0 border-b border-outline-variant py-1 px-0 text-sm font-bold text-on-surface focus:ring-0 focus:border-primary transition-all"
                    />
                  </div>

                  <div className="flex flex-col bg-surface-container-low p-4 border border-outline-variant/40 rounded-sm hover:border-secondary transition-all">
                    <span className="material-symbols-outlined text-secondary text-xl mb-1">straighten</span>
                    <label className="text-[9px] uppercase font-bold text-on-surface-variant">Vòng Ngực (cm)</label>
                    <input 
                      type="number" 
                      value={chest}
                      onChange={e => setChest(e.target.value)}
                      placeholder="90"
                      className="w-full bg-transparent border-0 border-b border-outline-variant py-1 px-0 text-sm font-bold text-on-surface focus:ring-0 focus:border-primary transition-all"
                    />
                  </div>

                  <div className="flex flex-col bg-surface-container-low p-4 border border-outline-variant/40 rounded-sm hover:border-secondary transition-all">
                    <span className="material-symbols-outlined text-secondary text-xl mb-1">square_foot</span>
                    <label className="text-[9px] uppercase font-bold text-on-surface-variant">Chiều Dài Vai (cm)</label>
                    <input 
                      type="number" 
                      value={shoulder}
                      onChange={e => setShoulder(e.target.value)}
                      placeholder="42"
                      className="w-full bg-transparent border-0 border-b border-outline-variant py-1 px-0 text-sm font-bold text-on-surface focus:ring-0 focus:border-primary transition-all"
                    />
                  </div>
                </div>
              </div>

              {/* Section 4: File Upload (Dashboard styling drag zone) */}
              <div className="space-y-6">
                <h3 className="font-label-md text-sm text-secondary uppercase border-b border-outline-variant pb-2 tracking-widest font-bold flex items-center gap-2">
                  <span className="w-5 h-5 bg-secondary text-white text-[10px] rounded-full flex items-center justify-center font-bold">4</span>
                  Tài Liệu &amp; Hình Ảnh Tham Khảo
                </h3>
                <div className="mt-2 flex flex-col items-center justify-center px-6 pt-8 pb-8 border-2 border-dashed border-outline-variant/60 hover:border-primary transition-all duration-300 rounded-sm bg-surface-container-low group cursor-pointer relative">
                  <div className="space-y-2 text-center">
                    <span className="material-symbols-outlined text-primary text-4xl mb-1 group-hover:scale-110 transition-transform">upload_file</span>
                    <div className="flex text-sm text-on-surface justify-center">
                      <label className="relative cursor-pointer font-bold text-primary hover:underline" htmlFor="file-upload">
                        <span>Tải lên bản vẽ thiết kế hoặc ảnh cổ nhân vật</span>
                        <input 
                          className="sr-only" 
                          id="file-upload" 
                          name="file-upload" 
                          type="file" 
                          accept="image/*"
                          onChange={handleFileChange}
                        />
                      </label>
                    </div>
                    <p className="text-[10px] text-on-surface-variant/60 uppercase tracking-wide">PNG, JPG, PDF lên đến 10MB</p>
                  </div>
                  
                  {imagePreview ? (
                    <div className="mt-4 flex flex-col items-center z-10 bg-surface p-2 border border-outline rounded-sm relative">
                      <img src={imagePreview} alt="Xem trước bản thiết kế" className="max-w-[200px] max-h-[150px] object-cover" />
                      <button 
                        type="button" 
                        onClick={(e) => {
                          e.stopPropagation();
                          setImageFile(null);
                          setImagePreview('');
                        }}
                        className="absolute -top-2 -right-2 bg-error text-white rounded-full w-5 h-5 flex items-center justify-center text-xs hover:bg-error/90 transition-colors"
                        title="Xóa ảnh"
                      >
                        <span className="material-symbols-outlined text-xs">close</span>
                      </button>
                      <span className="text-[10px] text-on-surface-variant mt-1.5 truncate max-w-[180px]">{imageFile?.name}</span>
                    </div>
                  ) : imageFile ? (
                    <div className="mt-4 flex items-center gap-2 bg-surface p-2 border border-outline rounded-sm z-10">
                      <span className="text-[10px] text-on-surface truncate max-w-[150px] font-bold">{imageFile.name}</span>
                      <button 
                        type="button" 
                        onClick={(e) => {
                          e.stopPropagation();
                          setImageFile(null);
                          setImagePreview('');
                        }}
                        className="text-error hover:text-error/80"
                      >
                        <span className="material-symbols-outlined text-xs">delete</span>
                      </button>
                    </div>
                  ) : null}
                </div>
              </div>

              <div className="flex justify-center pt-8">
                <button 
                  type="submit" 
                  className="btn-primary w-full md:w-auto px-20 py-5 font-headline-md tracking-widest hover:shadow-lg active:scale-95 transition-all text-sm font-bold"
                >
                  HOÀN TẤT ĐĂNG KÝ
                </button>
              </div>
            </form>
          </div>
        </section>

        {/* Featured Works Section */}
        <section className="py-24 bg-surface px-margin-mobile md:px-margin-desktop">
          <div className="max-w-container-max mx-auto">
            <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-4">
              <div>
                <h2 className="font-headline-lg text-headline-lg mb-2">Tác Phẩm Tiêu Biểu</h2>
                <p className="opacity-70 italic">Những bộ trang phục đã tỏa sáng trên các sân khấu di sản.</p>
              </div>
              <Link 
                className="font-label-md text-label-md text-secondary border-b border-secondary hover:opacity-70 transition-all uppercase tracking-widest" 
                to="/costumes"
              >
                Xem Toàn Bộ Bộ Sưu Tập
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter">
              {/* Work 1 */}
              <div className="group cursor-pointer">
                <div className="aspect-[3/4] overflow-hidden border border-on-background mb-4">
                  <img 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 matte-img" 
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuDhCdrw1X0tczwB2n12N40eqp-lllDMVCbzXa_CiXicsii-7yv9QRAsXC7wEGZLQp1WG3mqoXIlRtHebEs9ng6kxMw4zJxW7rl9W_l_6kFY4I_R1CpDy6dAMpMRDe9NrsIetzEtZ8Qn8H_n-yTNhEpj27JbBNxxGvIt9Yg0DDvEGv5-nOsM7CkyUMmjA-naCnkqqxjqaXJgFVdzfmyCfiy0sADsR6_2w_jS0L4xlFgYAToLdo6XnvzFUHpUPlXpBsJMIX5U4d8AXPP_" 
                    alt="Thiên Phụng Triều Dương"
                  />
                </div>
                <h4 className="font-headline-md text-headline-md mb-1">Mẫu "Thiên Phụng Triều Dương"</h4>
                <p className="text-xs uppercase tracking-widest opacity-50">Sử dụng cho: Vở Tuồng "Cung Đình"</p>
              </div>

              {/* Work 2 */}
              <div className="group cursor-pointer translate-y-12">
                <div className="aspect-[3/4] overflow-hidden border border-on-background mb-4">
                  <img 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 matte-img" 
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuB6MGJ1Ep-TVQriYue6G-IfnC-B-ZCJa7Nm1IMFlPeU2nZEHpy4iFDz3N5u5MJSfPYr-mBl7YTEeQpEuSPePkYpKJpT3EEykYmk1g4IY2k91moTT2jJNHvqU3OX2oMeCAacjoPRJ3pdLhwEBi35nC_TiUJdtdbIyZbw71qlRXiIBghxLve-6UoNG_-dkCRwTxCnGgONudyMfxMTi2WVRNW99yRBiuLwlq96JOLB0ht2AsW3ejiDnmH6RrLjpHuhibSGM4NjIHzOww7_" 
                    alt="Chiến Bào Long Vân"
                  />
                </div>
                <h4 className="font-headline-md text-headline-md mb-1">Mẫu "Chiến Bào Long Vân"</h4>
                <p className="text-xs uppercase tracking-widest opacity-50">Sử dụng cho: Nghệ sĩ Cải Lương ưu tú</p>
              </div>

              {/* Work 3 */}
              <div className="group cursor-pointer">
                <div className="aspect-[3/4] overflow-hidden border border-on-background mb-4">
                  <img 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 matte-img" 
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuCpdRpuCZV_YFUQgubni88tfvBM6y7gE6IUXD9Y_9hYdMrPAH17yPiHxOPj_dOC4x1oUcCi91y5z0q3NNidaica69WS_pKqPeWqNeWUStMyE3XAXTaf0Ca6EoCs4RWaXLvA1aKSJ7IhOZcX4ihzrTeUNY6gNgS4HhTAbFknoBq7pglfJQdLZVqBPKVXfgaKWx3EBDlj3qDHdjIVkB1bxtxbA7B5NzXA57s5qmBLvSSROs0tpA1HqGmE6VaeXAu7ceOLA1NnLHL74vEy" 
                    alt="Hương Sen Đồng Nội"
                  />
                </div>
                <h4 className="font-headline-md text-headline-md mb-1">Mẫu "Hương Sen Đồng Nội"</h4>
                <p className="text-xs uppercase tracking-widest opacity-50">Sử dụng cho: Diễn xướng Chèo truyền thống</p>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}