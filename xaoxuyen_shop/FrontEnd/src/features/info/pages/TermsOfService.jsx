import React from 'react';
import { Link } from 'react-router-dom';

export default function TermsOfService() {
  return (
    <div className="shop-page-container">
      <nav className="w-full top-0 bg-surface border-b border-on-background sticky z-50">
<div className="flex justify-between items-center w-full px-margin-desktop py-4 max-w-container-max mx-auto">

<a className="font-headline-md text-headline-md text-primary uppercase tracking-widest cursor-pointer active:opacity-70" href="#">
                Hồn Việt Phục Trang
            </a>

<div className="hidden md:flex items-center gap-8">
<a className="font-label-md text-label-md text-on-surface hover:text-secondary transition-colors duration-300 cursor-pointer" href="#">Tuồng</a>
<a className="font-label-md text-label-md text-on-surface hover:text-secondary transition-colors duration-300 cursor-pointer" href="#">Chèo</a>
<a className="font-label-md text-label-md text-on-surface hover:text-secondary transition-colors duration-300 cursor-pointer" href="#">Cải Lương</a>
<a className="font-label-md text-label-md text-on-surface hover:text-secondary transition-colors duration-300 cursor-pointer" href="#">Atelier</a>
<a className="font-label-md text-label-md text-on-surface hover:text-secondary transition-colors duration-300 cursor-pointer" href="#">Heritage</a>
</div>

<div className="flex items-center gap-6">
<span className="material-symbols-outlined text-primary cursor-pointer hover:text-secondary transition-colors duration-300" data-icon="shopping_bag">shopping_bag</span>
<span className="material-symbols-outlined text-primary cursor-pointer hover:text-secondary transition-colors duration-300" data-icon="person">person</span>
</div>
</div>
</nav>

<main className="flex-grow w-full max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop py-16">



<article className="max-w-3xl mx-auto legal-content">
<section className="mb-12" id="introduction">
<h2 className="font-headline-lg text-headline-lg text-on-background">1. Giới thiệu</h2>
<div className="font-body-lg text-body-lg text-on-surface-variant">
<p>Chào mừng quý khách đến với <strong>Hồn Việt Phục Trang</strong>. Khi sử dụng dịch vụ của chúng tôi, quý khách đồng ý tuân thủ các điều khoản và điều kiện được nêu rõ dưới đây. Chúng tôi cam kết mang lại những giá trị văn hóa đích thực thông qua từng sợi tơ, đường kim mũi chỉ.</p>
<p>Các điều khoản này áp dụng cho toàn bộ hoạt động giao dịch, tư vấn và đặt may trang phục truyền thống (Tuồng, Chèo, Cải Lương) tại cửa hàng và trên hệ thống trực tuyến của chúng tôi.</p>
</div>
</section>

<div className="flex items-center justify-center my-12 opacity-30">
<div className="flex-grow h-px bg-outline"></div>
<span className="mx-4 material-symbols-outlined text-primary" data-icon="auto_awesome">auto_awesome</span>
<div className="flex-grow h-px bg-outline"></div>
</div>
<section className="mb-12" id="intellectual-property">
<h2 className="font-headline-lg text-headline-lg text-on-background">2. Sở hữu Trí tuệ</h2>
<div className="font-body-lg text-body-lg text-on-surface-variant">
<p>Mọi thiết kế, hoa văn thủ công, tài liệu nghiên cứu và hình ảnh sản phẩm đều thuộc sở hữu độc quyền của Hồn Việt Phục Trang. Việc sao chép hoặc tái tạo các mẫu thêu "vân mây", "phượng múa" mà không có sự đồng ý bằng văn bản là vi phạm nghiêm trọng bản quyền nghệ thuật dân gian mà chúng tôi đang bảo tồn.</p>
</div>
</section>
<section className="mb-12" id="ordering-payments">
<h2 className="font-headline-lg text-headline-lg text-on-background">3. Đặt hàng và Thanh toán</h2>
<div className="font-body-lg text-body-lg text-on-surface-variant">
<p>Mỗi sản phẩm là một tác phẩm nghệ thuật riêng biệt. Đơn hàng chỉ được xác nhận sau khi quý khách thanh toán đặt cọc 50% giá trị hợp đồng. Chúng tôi chấp nhận thanh toán qua chuyển khoản ngân hàng hoặc thẻ tín dụng quốc tế.</p>
<ul className="list-disc pl-6 space-y-2 mb-4">
<li>Giá niêm yết chưa bao gồm thuế GTGT (nếu có).</li>
<li>Đơn giá có thể thay đổi tùy thuộc vào độ tinh xảo của họa tiết thêu tay.</li>
</ul>
</div>
</section>

<section className="mb-12 p-8 border border-outline bg-surface-container-low" id="custom-tailoring">
<div className="flex items-start gap-4 mb-4">
<span className="material-symbols-outlined text-primary text-3xl" data-icon="architecture">architecture</span>
<h2 className="font-headline-lg text-headline-lg text-on-background !mt-0 !border-0 !p-0">4. Điều khoản May đo riêng</h2>
</div>
<div className="font-body-lg text-body-lg text-on-surface-variant italic">
<p>Đối với dịch vụ Atelier (May đo cao cấp): Quý khách cần cung cấp số đo chính xác theo hướng dẫn của nghệ nhân. Chúng tôi không chịu trách nhiệm nếu sản phẩm không vừa do thông số cung cấp sai lệch vượt quá 2cm.</p>
<p>Số lần thử trang phục (Fitting) tối đa là 03 lần để đảm bảo phom dáng chuẩn mực nhất của phục trang truyền thống.</p>
</div>
</section>
<section className="mb-12" id="shipping-returns">
<h2 className="font-headline-lg text-headline-lg text-on-background">5. Vận chuyển và Hoàn trả</h2>
<div className="font-body-lg text-body-lg text-on-surface-variant">
<p>Do tính chất đặc thù của hàng thủ công mỹ nghệ và phục trang biểu diễn, chúng tôi áp dụng chính sách như sau:</p>
<ul className="space-y-4">
<li className="flex gap-4">
<span className="material-symbols-outlined text-secondary" data-icon="local_shipping">local_shipping</span>
<span>Vận chuyển toàn cầu với quy trình đóng gói chống ẩm và bảo vệ tơ lụa chuyên nghiệp.</span>
</li>
<li className="flex gap-4">
<span className="material-symbols-outlined text-secondary" data-icon="assignment_return">assignment_return</span>
<span>Không áp dụng đổi trả đối với các sản phẩm may đo theo yêu cầu (Custom-made) trừ trường hợp lỗi kỹ thuật từ phía nghệ nhân sản xuất.</span>
</li>
</ul>
</div>
</section>
<section className="mb-12" id="limitation-liability">
<h2 className="font-headline-lg text-headline-lg text-on-background">6. Giới hạn Trách nhiệm</h2>
<div className="font-body-lg text-body-lg text-on-surface-variant">
<p>Hồn Việt Phục Trang nỗ lực tối đa để tái hiện chính xác nhất các mẫu cổ phục. Tuy nhiên, do đặc thù nhuộm màu tự nhiên và thêu tay thủ công, màu sắc và chi tiết thực tế có thể có sai biệt nhỏ (dưới 5%) so với hình ảnh hiển thị trên thiết bị điện tử.</p>
</div>
</section>
<div className="traditional-border-top mt-20 pt-8 text-center opacity-60">
<p className="font-label-md text-label-md uppercase tracking-widest">Gìn giữ di sản - Kiến tạo tương lai</p>
</div>
</article>
</main>



<button className="fixed bottom-8 right-8 w-12 h-12 bg-primary text-white flex items-center justify-center shadow-lg transition-all transform translate-y-24 opacity-0 hover:bg-secondary" id="backToTop">
<span className="material-symbols-outlined" data-icon="arrow_upward">arrow_upward</span>
</button>
    </div>
  );
}
