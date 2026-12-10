// Phần dùng chung cho trang chi tiết sản phẩm (áo polo, mầm non, ...)
// - Khung ảnh: ảnh chính + các ảnh khai báo trong assets/img/san-pham/<mã>/anh.json (không còn ô trống)
// - Thông số, bảng size, quy trình đặt may, hỏi đáp
const fs = require('fs');
const path = require('path');

const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const HOT = '0904 673 188';

function anhPhu(ROOT, ma) {
  const f = path.join(ROOT, 'assets/img/san-pham', ma.toLowerCase(), 'anh.json');
  if (!fs.existsSync(f)) return [];
  try {
    return JSON.parse(fs.readFileSync(f, 'utf8').replace(/^﻿/, ''))
      .filter(a => fs.existsSync(path.join(ROOT, 'assets/img/san-pham', ma.toLowerCase(), a.file)));
  } catch (e) { console.warn('anh.json loi', ma, e.message); return []; }
}

// ICON: bộ icon của trình sinh trang (cần zoom)
function gallery(ROOT, p, full, ICON) {
  const folder = `assets/img/san-pham/${p.ma.toLowerCase()}/`;
  const list = [{ src: `assets/img/san-pham/${p.anh}`, label: 'Ảnh chính', alt: full, w: p.w, h: p.h },
    ...anhPhu(ROOT, p.ma).map(a => ({ src: folder + a.file, label: a.label, alt: a.alt || `${full} – ${a.label}`, w: a.w, h: a.h }))];
  const thumbs = list.length > 1 ? `        <div class="pd-thumbs" role="tablist" aria-label="Ảnh sản phẩm">
${list.map((a, i) => `          <button type="button" class="pd-thumb${i ? '' : ' is-active'}" role="tab" aria-selected="${i ? 'false' : 'true'}" data-n="${i + 1}" data-label="${esc(a.label)}"><img src="${a.src}" alt="" width="80" height="112"${i ? ' loading="lazy"' : ''}></button>`).join('\n')}
        </div>
` : '';
  return `      <!-- Ảnh phụ: khai báo trong ${folder}anh.json (file, w, h, label, alt) -->
      <div class="pd-gallery${list.length > 1 ? '' : ' pd-gallery--one'}" data-alt="${esc(full)}">
${thumbs}        <div class="pd-stage">
          <button type="button" class="pd-main" data-open="phong-anh" aria-label="Phóng to ảnh ${p.ma}">
            <img src="${list[0].src}" alt="${esc(list[0].alt)}" width="${p.w}" height="${p.h}" fetchpriority="high">
            <span class="pd-zoom" aria-hidden="true">${ICON.zoom}</span>
          </button>
${list.length > 1 ? `          <button type="button" class="pd-nav pd-prev" aria-label="Ảnh trước">‹</button>
          <button type="button" class="pd-nav pd-next" aria-label="Ảnh sau">›</button>
          <span class="pd-counter" aria-live="polite">1 / ${list.length}</span>
` : ''}        </div>
      </div>`;
}

const LOGO = 'Thêu vi tính, in lụa, in chuyển nhiệt hoặc in DTF – tư vấn theo logo và ngân sách';

// o: { full, ma, danhMuc, danhMucHref, chatLieu, kieu, mau, phuHop, doiTuong, size, sizeHtml, moTa, CONTACT, laTreEm }
function chiTiet(o) {
  const rows = [
    ['Mã mẫu', o.ma],
    ['Danh mục', `<a href="${o.danhMucHref}">${esc(o.danhMuc)}</a>`],
    ['Dành cho', o.doiTuong],
    ['Chất liệu', o.chatLieu],
    ['Kiểu dáng', esc(o.kieu)],
    ['Màu sắc', o.mau],
    ['Size', o.size],
    ['Logo', LOGO],
    ['Đóng gói', o.laTreEm ? 'Theo size hoặc theo lớp, ghi tên từng bé khi cần' : 'Theo size, theo phòng ban hoặc chi nhánh'],
    ['Chứng từ', 'Hợp đồng, hóa đơn VAT (Công ty CP May mặc Việt-Tex)'],
    ['Phù hợp', esc(o.phuHop)]
  ];
  return `<section class="pd-detail-sec">
  <div class="container pd-detail-grid">
    <div class="pd-detail-body">
      <h2 class="pd-detail-title">Chi tiết sản phẩm</h2>
      <h3>${esc(o.full)}</h3>
      <p>${esc(o.moTa)}</p>
      <h3>Thông số mẫu ${o.ma}</h3>
      <table class="pd-spec-table"><tbody>
${rows.map(r => `        <tr><th scope="row">${r[0]}</th><td>${r[1]}</td></tr>`).join('\n')}
      </tbody></table>
      <h3 id="size">Bảng size tham khảo</h3>
      <div class="pd-size-inline">${o.sizeHtml}</div>
      <p class="pd-note">Bảng size dùng cho đơn tập thể. Nếu chiều cao và cân nặng rơi vào hai size, chọn size lớn hơn. Viettex Uniform gửi mẫu thử size và nhận may theo số đo riêng khi cần.</p>
      <h3>Quy trình đặt may mẫu ${o.ma}</h3>
      <ol class="pd-steps">
        <li><strong>Tư vấn</strong><span>Gửi logo, màu, số lượng, thời gian cần hàng qua hotline ${HOT} hoặc Zalo.</span></li>
        <li><strong>Thiết kế miễn phí</strong><span>Viettex lên bản thiết kế mẫu ${o.ma} theo màu và logo của ${o.laTreEm ? 'trường' : 'Quý khách'}.</span></li>
        <li><strong>May mẫu duyệt</strong><span>May mẫu thật để duyệt form, chất liệu, màu trước khi sản xuất.</span></li>
        <li><strong>Sản xuất &amp; giao hàng</strong><span>Kiểm tra từng sản phẩm, đóng gói ${o.laTreEm ? 'theo lớp' : 'theo phòng ban'} và giao tận nơi.</span></li>
      </ol>
      <h3>Câu hỏi thường gặp</h3>
      <div class="faq pd-faq">
${faq(o).map(([q, a], i) => `        <details${i ? '' : ' open'}><summary>${q}</summary><div>${a}</div></details>`).join('\n')}
      </div>
    </div>
    <aside class="pd-aside">
      <div class="pd-aside-card">
        <h2>Nhận báo giá mẫu ${o.ma}</h2>
        <p>Báo giá theo số lượng, chất liệu và cách thêu in logo. Tư vấn miễn phí.</p>
        <a href="${o.CONTACT}" class="btn btn--primary btn--block">Nhận báo giá</a>
        <a href="tel:0904673188" class="btn btn--outline btn--block">Gọi ${HOT}</a>
        <a href="https://zalo.me/0904673188" class="btn btn--outline btn--block" target="_blank" rel="noopener">Chat Zalo</a>
        <ul class="pd-aside-list">
          <li>Thiết kế mẫu miễn phí</li>
          <li>May mẫu duyệt trước khi sản xuất</li>
          <li>Đổi màu theo nhận diện ${o.laTreEm ? 'của trường' : 'thương hiệu'}</li>
          <li>Hợp đồng, hóa đơn VAT</li>
        </ul>
      </div>
    </aside>
  </div>
</section>
`;
}

function faq(o) {
  return [
    [`Có đổi được màu mẫu ${o.ma} không?`, `Có. Mẫu ${o.ma} là thiết kế tham khảo – Viettex Uniform giữ kiểu dáng và đổi màu thân áo, màu viền theo nhận diện ${o.laTreEm ? 'của trường' : 'thương hiệu của Quý đơn vị'}, gửi bản thiết kế miễn phí trước khi báo giá.`],
    ['Giá may phụ thuộc vào những gì?', 'Đơn giá phụ thuộc chất liệu vải, số lượng, kiểu dáng và cách thêu in logo (số vị trí, số màu). Gửi yêu cầu để nhận báo giá chi tiết từng phương án.'],
    ['Có được xem mẫu thật trước khi đặt số lượng lớn không?', 'Có. Viettex Uniform may mẫu thực tế để Quý khách kiểm tra form, chất liệu, màu và vị trí logo; chỉ sản xuất hàng loạt sau khi mẫu được duyệt.'],
    [o.laTreEm ? 'Viettex có hỗ trợ đăng ký size theo lớp không?' : 'Có may đủ size cho cả đội ngũ không?', o.laTreEm ? 'Có. Viettex gửi bảng size theo độ tuổi và mẫu thử size, hỗ trợ giáo viên tổng hợp size theo lớp và may bổ sung trong năm học.' : 'Có. Viettex may đủ dải size nam nữ, nhận danh sách size từng người và may theo số đo riêng cho trường hợp đặc biệt.']
  ];
}

function faqSchema(o) {
  return { '@type': 'FAQPage', mainEntity: faq(o).map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) };
}

module.exports = { gallery, chiTiet, faqSchema, anhPhu };
