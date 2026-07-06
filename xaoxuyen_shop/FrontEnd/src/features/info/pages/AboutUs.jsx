import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';

export default function AboutUs() {
  const revealRefs = useRef([]);

  useEffect(() => {
    const handleScroll = () => {
      revealRefs.current.forEach((el) => {
        if (!el) return;
        const windowHeight = window.innerHeight;
        const elementTop = el.getBoundingClientRect().top;
        const elementVisible = 100;
        
        if (elementTop < windowHeight - elementVisible) {
          el.classList.add('active');
        }
      });
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Initial check

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const addToRefs = (el) => {
    if (el && !revealRefs.current.includes(el)) {
      revealRefs.current.push(el);
    }
  };

  return (
    <div className="min-h-screen bg-surface text-on-surface font-body-md parchment-texture">
      <main className="min-h-screen">
        {/* Hero Section */}
        <section className="relative h-[60vh] min-h-[500px] flex items-center justify-center overflow-hidden bg-slate-950">
          <div className="absolute inset-0">
            <img 
              className="w-full h-full object-cover opacity-25" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBkzjOebG-i6HrPLyW9_mEotNS8cDb-5P3AId9I37OYy41TBQHSqj6pDywdOcXdU9ZYrvXVA4_BtUFkR5AOQ3tGNMrMAr6uX3CsIZF3Fi6zWRvsvNcHtdO5dRdqTADYzgDu0JFswnJUHFV4YTiBzDN_eS3HIjNDxM6hEWMKj3ivBCvSs-nN2spKeTcfd0mLH9_QqkXR1UwvBdYZWVAw9Qj9IeQ5mo4949ksvgF2LtawFIH-tqsRWm7vup6PiwfnXhXrxqG1Yn1tfui0" 
              alt="Atelier Banner"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent"></div>
          </div>
          <div className="relative z-10 text-center px-4 max-w-3xl">
            <span className="font-label-md text-secondary tracking-[0.2em] mb-4 block uppercase font-bold text-sm">Dòng chảy di sản</span>
            <h1 className="font-display-lg text-primary neon-text-cyan text-4xl sm:text-5xl font-bold mb-6">Sứ Mệnh Phục Dựng Hồn Việt</h1>
            <p className="font-body-lg text-on-surface-variant leading-relaxed text-sm sm:text-base border-l-2 border-primary px-6 inline-block">
              Tại Cổ Phong Các, chúng tôi không chỉ may đo y phục. Chúng tôi dệt nên những câu chuyện nghìn năm, gìn giữ ngọn lửa sân khấu truyền thống qua từng đường kim, mũi chỉ.
            </p>
          </div>
        </section>

        {/* The Storytelling Section: Introduction */}
        <section className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop py-24">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter items-center">
            <div className="scroll-reveal" ref={addToRefs}>
              <div className="border border-on-surface p-2 bg-surface-container-low">
                <img 
                  className="w-full h-auto matte-image" 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuBkzjOebG-i6HrPLyW9_mEotNS8cDb-5P3AId9I37OYy41TBQHSqj6pDywdOcXdU9ZYrvXVA4_BtUFkR5AOQ3tGNMrMAr6uX3CsIZF3Fi6zWRvsvNcHtdO5dRdqTADYzgDu0JFswnJUHFV4YTiBzDN_eS3HIjNDxM6hEWMKj3ivBCvSs-nN2spKeTcfd0mLH9_QqkXR1UwvBdYZWVAw9Qj9IeQ5mo4949ksvgF2LtawFIH-tqsRWm7vup6PiwfnXhXrxqG1Yn1tfui0" 
                  alt="Nghệ nhân thêu tay"
                />
              </div>
            </div>
            <div className="scroll-reveal pl-0 md:pl-12" ref={addToRefs}>
              <h2 className="font-headline-lg text-headline-lg text-primary mb-6">
                Khởi nguồn từ một giấc mơ sân khấu
              </h2>
              <p className="font-body-md text-body-md text-on-surface-variant mb-6 leading-loose">
                Câu chuyện của Hồn Việt Phục Trang bắt đầu từ những đêm xem Tuồng bên góc đình xưa, nơi những bộ xiêm y rực rỡ biến hóa con người thành thần thánh, anh hùng. Chứng kiến vẻ đẹp ấy dần phai nhạt theo thời gian, xưởng may của chúng tôi ra đời với tâm niệm: Trang phục chính là linh hồn của nhân vật.
              </p>
              <p className="font-body-md text-body-md text-on-surface-variant leading-loose">
                Mỗi bộ đồ được xuất xưởng là kết quả của hàng trăm giờ nghiên cứu sử liệu, tham khảo các nghệ nhân tiền bối và sự tỉ mỉ tuyệt đối của những đôi tay thợ lành nghề nhất.
              </p>
            </div>
          </div>
        </section>

        {/* Motif Divider */}
        <div className="motif-divider">
          <div className="motif-icon">
            <span className="material-symbols-outlined text-4xl" style={{ fontVariationSettings: "'FILL' 1" }}>
              filter_vintage
            </span>
          </div>
        </div>

        {/* Craftsmanship Section: Bento Grid Layout */}
        <section className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop py-12">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 h-auto md:h-[800px]">
            {/* Large Content Card */}
            <div className="md:col-span-8 bg-surface-container-highest border border-on-surface p-12 flex flex-col justify-center scroll-reveal" ref={addToRefs}>
              <h3 className="font-headline-md text-headline-md text-primary mb-8">
                Nghệ Thuật Thêu Tay Thủ Công
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <p className="font-body-md text-body-md text-on-surface-variant italic border-l-2 border-secondary pl-6">
                  "Thêu không chỉ là đâm kim, thêu là thổi hồn vào vải. Mỗi mũi kim là một nhịp thở, mỗi sợi chỉ là một lời nguyện cầu cho nghệ thuật nước nhà."
                </p>
                <p className="font-body-md text-body-md text-on-surface">
                  Chúng tôi sử dụng tơ tằm nguyên chất từ các làng nghề truyền thống. Các họa tiết như hổ phù, vân mây hay bát bửu được thêu theo kỹ thuật đa sắc, tạo nên độ nổi khối và chiều sâu mà máy móc không bao giờ đạt tới được.
                </p>
              </div>
              <div className="mt-12 overflow-hidden h-64 border border-outline">
                <img 
                  className="w-full h-full object-cover matte-image" 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuDzH3NoK880-5fshIeBGo7G4EoC3qNGTRHtMsj8J2Y3HH099YSL-AL32vlAhEAIZRWzooYTfTHbJu7fdpAMSD3rGzOZmeyisrR-CO20eMz0F161ougMOxVRHRCcs6g8d-K5zfEwwleWB_7CR-5BPryRe00p2oWYo5yu_8Kz6_VHeF9IPwBEzm0RzLdLOtzgxdIQSwDB9hmd6rW1Sb0OiddfKiXAa1AuYf5tRPU_yQCdABONzNYE8Vw0MUQ2sTJV_iOWvZSI28KuJY50" 
                  alt="Xưởng thêu truyền thống"
                />
              </div>
            </div>

            {/* Vertical Image Card */}
            <div className="md:col-span-4 bg-primary text-on-primary p-2 scroll-reveal" ref={addToRefs}>
              <div className="h-full border border-on-primary/30 flex flex-col items-center justify-center p-8 text-center">
                <div className="mb-8 w-full h-3/4">
                  <img 
                    className="w-full h-full object-cover" 
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuBoCMrFbm0MFUMce9_UnHkCi5dO3b9VLo2VqKupnW5xSK1RGCNsUspcySL4qclasmpOyNZamTbU7JAzq8JNvmu53Lsk9hbgVqBRqe2KLjYAxfp_XVjfv6kDh_50zVc_t0qHeemY-qOqqawU93zq5i2Q9avw1FT3bK_YXqm6QWHuY5w4rgRPoHqxXnGeIwi9rq-UlE_WpZClywIZucofsMPHhxC8VYpX1UZzE6H-MCGinPNHI1Kthl3b98Yr3oNDYC-QcRsatqqhESf8" 
                    alt="Trang phục Tuồng hoàn thiện"
                  />
                </div>
                <h4 className="font-headline-md text-headline-md mb-4">Di Sản Sống</h4>
                <p className="font-label-md text-label-md opacity-80">
                  Phục dựng chuẩn xác các mẫu trang phục thế kỷ XIX - XX.
                </p>
              </div>
            </div>

            {/* Bottom Small Card */}
            <div className="md:col-span-4 bg-surface-container border border-on-surface p-6 scroll-reveal flex items-center justify-center" ref={addToRefs}>
              <div className="text-center">
                <span className="material-symbols-outlined text-secondary text-5xl mb-4">history_edu</span>
                <h5 className="font-headline-sm text-lg font-bold text-primary">Nghiên Cứu Lịch Sử</h5>
              </div>
            </div>

            {/* Bottom Medium Card */}
            <div className="md:col-span-8 border border-on-surface p-6 scroll-reveal flex flex-col justify-center" ref={addToRefs}>
              <div className="flex items-center gap-8">
                <div className="hidden sm:block w-32 h-32 flex-shrink-0">
                  <img 
                    className="w-full h-full object-cover grayscale opacity-60" 
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuD8g5K4GAAtS8iJ8e95vvuNbQ2QQc4yW6v7XrJ9UhkF8DMuiQ66GGz0EaUokNEF1deZ7PBr8W3pdo20Q62Y6iUjA1eEVOjYTktgV-a14SoGQpa3Fhhmli_sTq2Z_9IC9Hz8ytI-WNSSQ1Jumh8ShCXJrsWqkM-OLTuBpKuTQi4CZcoIx4AyoL0piJXVVjxFad_jjTB1pwQ1eivWclhHK186LjThvB2wbScXe1eNs7yU6LTWhfbq35x3wH9XoMlvgS-wP916__EIaDln" 
                    alt="Chỉ thêu vàng"
                  />
                </div>
                <p className="font-body-md text-body-md text-on-surface-variant">
                  Mỗi hoa văn tại Hồn Việt Phục Trang đều được đối chiếu với các tư liệu lịch sử và tham vấn từ các nhà nghiên cứu văn hóa để đảm bảo tính xác thực cao nhất cho mỗi vở diễn.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Mission Statement: Full Width Dark Section */}
        <section className="bg-inverse-surface text-inverse-on-surface py-24 mt-24 relative overflow-hidden">
          <div className="absolute right-[-10%] top-[-10%] opacity-5 w-1/3 aspect-square border-8 border-secondary rounded-full"></div>
          <div className="max-w-4xl mx-auto px-margin-mobile text-center relative z-10">
            <h2 className="font-headline-lg text-headline-lg text-secondary-fixed mb-12">
              Sứ Mệnh Của Chúng Tôi
            </h2>
            <div className="space-y-8 font-body-lg text-body-lg leading-relaxed">
              <p>Bảo tồn không phải là cất giữ trong bảo tàng, mà là làm cho di sản ấy được "sống" trở lại trên sân khấu và trong lòng công chúng hiện đại.</p>
              <p>Hồn Việt Phục Trang cam kết đồng hành cùng các đoàn nghệ thuật, nghệ sĩ độc lập để xây dựng một hệ sinh thái trang phục chuyên nghiệp, thẩm mỹ và đậm chất dân tộc.</p>
            </div>
            <div className="mt-16">
              <button className="bg-secondary text-on-secondary px-10 py-4 font-label-md text-label-md uppercase tracking-widest hover:bg-secondary-container hover:text-on-secondary-container transition-all">
                Liên hệ hợp tác
              </button>
            </div>
          </div>
        </section>

        {/* Artisans Quote */}
        <section className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop py-24 flex flex-col items-center">
          <div className="w-24 h-px bg-outline mb-12"></div>
          <blockquote className="text-center max-w-2xl">
            <p className="font-headline-md text-headline-md italic text-on-surface-variant mb-6">
              "Chúng tôi không chỉ bán trang phục, chúng tôi chia sẻ niềm tự hào về một nền văn hiến rực rỡ."
            </p>
            <cite className="font-label-md text-label-md text-primary not-italic uppercase tracking-widest">
              — Nghệ nhân trưởng, Hồn Việt Phục Trang
            </cite>
          </blockquote>
        </section>
      </main>
    </div>
  );
}