// Sinh trang xem trước: danh mục Áo polo (lưới sản phẩm) + 4 trang chi tiết
const fs = require('fs');
const path = require('path');
const ROOT = process.argv[2];
const src = fs.readFileSync(path.join(ROOT, 'ao-polo-dong-phuc.html'), 'utf8');
const cut = (a, b) => { const i = src.indexOf(a); const j = src.indexOf(b, i); if (i < 0 || j < 0) throw new Error('missing ' + a); return src.slice(i, j); };

const headAssets = cut('  <link rel="icon"', '  <!-- TODO Google Ads');
let header = cut('<a class="skip-link"', '<main id="main">').replace(/ aria-current="page"/g, '');
const quoteRaw = cut('<section class="section section--soft quote-section">', '</main>');
const footer = cut('<footer class="footer">', '<script src="assets/js/main.js"');
const DOMAIN = 'https://viettexuniform.vn/';
const CAT_PREVIEW = 'xem-truoc-ao-polo.html';
const HOT = '0904 673 188';
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const ICON = {
  phone: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z"/></svg>',
  pen: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 19l7-7 3 3-7 7-3-3z"/><path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z"/><path d="M2 2l7.6 7.6"/><circle cx="11" cy="11" r="2"/></svg>',
  img: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.4 14.5L16 10 4 20"/><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/></svg>',
  medal: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="6"/><path d="M15.5 13.5L17 22l-5-3-5 3 1.5-8.5"/></svg>',
  doc: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M16 13H8M16 17H8"/></svg>',
  ruler: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M21.3 8.7l-6-6a1 1 0 0 0-1.4 0L2.7 13.9a1 1 0 0 0 0 1.4l6 6a1 1 0 0 0 1.4 0L21.3 10.1a1 1 0 0 0 0-1.4zM7.5 10.5l2 2M10.5 7.5l2 2M13.5 4.5l2 2M4.5 13.5l2 2"/></svg>',
  zoom: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3M11 8v6M8 11h6"/></svg>',
  plus: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><rect x="3" y="3" width="18" height="18" rx="3"/><path d="M12 8v8M8 12h8"/></svg>',
  link: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7"/><path d="M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7"/></svg>'
};
const C = { coban: '#1F3FC4', be: '#D9C3A3', nau: '#5A3214', navy: '#1C2A4A', trang: '#FFFFFF', do: '#D7262E' };

const products = [
  { ma: 'VT-PL-002', mau: 'coban', tenMau: 'Xanh coban', slug: 'ao-polo-dong-phuc-xanh-coban-vt-pl-002',
    ten: 'Áo polo đồng phục xanh coban phối viền trắng đỏ', anh: 'ao-polo-dong-phuc-xanh-coban-vt-pl-002.webp', w: 1060, h: 1484,
    vien: 'Trắng – đỏ', dots: ['coban', 'trang', 'do'], cuc: 'cúc cùng màu thân áo',
    phoi: 'Nam phối quần kaki trắng, nữ phối chân váy trắng',
    phuHop: 'Cửa hàng bán lẻ, công ty công nghệ, sự kiện, team building',
    lead: 'Gam xanh coban tươi sáng, cổ và bo tay dệt sọc trắng – đỏ tạo điểm nhấn thể thao mà vẫn lịch sự. Một mẫu dùng chung cho đội ngũ nam và nữ, nổi bật ở cửa hàng và sự kiện.',
    moTa: 'Mẫu áo polo đồng phục VT-PL-002 sử dụng màu xanh coban (xanh hoàng gia) – một gam màu sáng, giàu năng lượng giúp đội ngũ dễ được nhận ra từ xa. Cổ áo và bo tay được dệt sọc trắng – đỏ đồng bộ, tạo cảm giác trẻ trung, năng động nhưng vẫn giữ nét chỉn chu của kiểu cổ bẻ. Đây là lựa chọn phù hợp cho chuỗi cửa hàng, doanh nghiệp trẻ và các chương trình sự kiện cần hình ảnh nổi bật.',
    meta: 'Áo polo đồng phục xanh coban, cổ và bo tay phối sọc trắng đỏ, form nam nữ. Thêu in logo theo yêu cầu, thiết kế miễn phí, may mẫu duyệt trước. Gọi 0904 673 188.' },
  { ma: 'VT-PL-003', mau: 'be', tenMau: 'Be', slug: 'ao-polo-dong-phuc-mau-be-vt-pl-003',
    ten: 'Áo polo đồng phục màu be phối viền navy đỏ', anh: 'ao-polo-dong-phuc-mau-be-vt-pl-003.webp', w: 1060, h: 1484,
    vien: 'Navy – trắng – đỏ', dots: ['be', 'navy', 'do'], cuc: 'cúc màu nâu gỗ',
    phoi: 'Nam phối quần kaki trắng, nữ phối chân váy trắng',
    phuHop: 'Quán cà phê, spa, showroom nội thất, văn phòng sáng tạo',
    lead: 'Màu be nhẹ nhàng, thanh lịch, cổ và bo tay phối sọc navy – trắng – đỏ, cúc nâu gỗ ấm áp. Hợp với không gian dịch vụ cần cảm giác gần gũi, tinh tế.',
    moTa: 'Mẫu áo polo đồng phục VT-PL-003 chọn tông be trung tính – màu dễ mặc, hợp nhiều vóc dáng và tạo cảm giác thân thiện với khách hàng. Viền cổ và bo tay dệt sọc navy – trắng – đỏ giúp áo không bị đơn điệu, kết hợp cúc màu nâu gỗ tạo nét ấm áp, sang trọng. Mẫu áo phù hợp quán cà phê, spa, showroom và các thương hiệu theo phong cách tối giản.',
    meta: 'Áo polo đồng phục màu be, cổ và bo tay phối sọc navy đỏ, cúc nâu gỗ, form nam nữ. Thêu in logo, thiết kế miễn phí, may mẫu duyệt trước. Gọi 0904 673 188.' },
  { ma: 'VT-PL-004', mau: 'nau', tenMau: 'Nâu', slug: 'ao-polo-dong-phuc-mau-nau-vt-pl-004',
    ten: 'Áo polo đồng phục màu nâu phối viền navy đỏ', anh: 'ao-polo-dong-phuc-mau-nau-vt-pl-004.webp', w: 1060, h: 1484,
    vien: 'Đỏ – navy – trắng', dots: ['nau', 'navy', 'do'], cuc: 'cúc màu nâu cùng tông',
    phoi: 'Nam phối quần kaki trắng, nữ phối chân váy kem',
    phuHop: 'Quán cà phê, nhà hàng, cửa hàng, kho xưởng',
    lead: 'Màu nâu trầm ấm, sang và ít lộ vết bẩn; viền cổ và bo tay dệt sọc đỏ – navy – trắng. Lựa chọn bền màu cho môi trường làm việc nhiều vận động.',
    moTa: 'Mẫu áo polo đồng phục VT-PL-004 mang gam nâu trầm – màu gắn liền với cà phê và ẩm thực, đồng thời rất thực dụng vì ít lộ vết bẩn khi làm việc cả ngày. Viền sọc đỏ – navy – trắng ở cổ và bo tay giúp tổng thể nổi bật hơn, cúc cùng tông nâu giữ vẻ đồng bộ. Mẫu áo phù hợp quán cà phê, nhà hàng, cửa hàng và bộ phận kho vận.',
    meta: 'Áo polo đồng phục màu nâu, cổ và bo tay phối sọc đỏ navy trắng, form nam nữ, phù hợp cà phê, nhà hàng. Thêu in logo, thiết kế miễn phí. Gọi 0904 673 188.' },
  { ma: 'VT-PL-005', mau: 'navy', tenMau: 'Xanh navy', slug: 'ao-polo-dong-phuc-xanh-navy-vt-pl-005',
    ten: 'Áo polo đồng phục xanh navy phối viền trắng đỏ', anh: 'ao-polo-dong-phuc-xanh-navy-vt-pl-005.webp', w: 1056, h: 1484,
    vien: 'Trắng – đỏ', dots: ['navy', 'trang', 'do'], cuc: 'cúc cùng màu thân áo',
    phoi: 'Nam phối quần kaki navy, nữ phối quần jeans',
    phuHop: 'Văn phòng, ngân hàng, kỹ thuật, nhân viên kinh doanh',
    lead: 'Xanh navy chững chạc, chuyên nghiệp, cổ và bo tay dệt sọc trắng – đỏ cổ điển. Dễ phối với quần âu, kaki hay jeans – mặc được cả tuần.',
    moTa: 'Mẫu áo polo đồng phục VT-PL-005 sử dụng màu xanh navy – gam màu kinh điển của đồng phục doanh nghiệp vì vừa lịch sự vừa bền màu. Viền sọc trắng – đỏ ở cổ và bo tay tạo điểm nhấn tinh tế, giúp logo thêu ở ngực nổi rõ hơn. Áo dễ phối với quần âu, kaki hay jeans, phù hợp văn phòng, ngân hàng, đội ngũ kỹ thuật và kinh doanh.',
    meta: 'Áo polo đồng phục xanh navy, cổ và bo tay phối sọc trắng đỏ, form nam nữ, lịch sự cho văn phòng, kỹ thuật. Thêu in logo, thiết kế miễn phí. Gọi 0904 673 188.' }
];

const GALLERY_SLOTS = [
  { n: 2, label: 'Áo nam – mặt trước' },
  { n: 3, label: 'Áo nữ – mặt trước' },
  { n: 4, label: 'Mặt sau áo' },
  { n: 5, label: 'Cận cổ và bo tay' },
  { n: 6, label: 'Cận chất vải, logo' }
];

const chips = [
  ['dong-phuc-hoc-sinh.html', 'Đồng phục học sinh'], ['dong-phuc-sinh-vien.html', 'Sinh viên – áo lớp'],
  ['dong-phuc-the-duc.html', 'Đồng phục thể dục'], ['dong-phuc-giao-vien.html', 'Đồng phục giáo viên'],
  ['dong-phuc-cong-so.html', 'Đồng phục công sở'], [CAT_PREVIEW, 'Áo polo đồng phục'],
  ['dong-phuc-nha-hang-khach-san.html', 'Nhà hàng – khách sạn – spa'], ['bao-ho-lao-dong.html', 'Bảo hộ lao động']
];

const previewBar = '<div class="preview-bar"><strong>BẢN XEM TRƯỚC CHỜ DUYỆT</strong> · Trang này chưa có trên menu website. Ô viền nét đứt màu nâu = thông tin Viettex cần xác nhận.</div>\n';

function page({ title, desc, body, schema, quote, extraScripts = '' }) {
  return `<!DOCTYPE html>
<html lang="vi">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${esc(title)}</title>
  <meta name="description" content="${esc(desc)}">
  <!-- BẢN XEM TRƯỚC: khi duyệt xong đổi thành "index, follow" và thêm canonical -->
  <meta name="robots" content="noindex, nofollow">
  <meta name="theme-color" content="#0C284C">
  <meta property="og:type" content="website">
  <meta property="og:locale" content="vi_VN">
  <meta property="og:site_name" content="Viettex Uniform">
  <meta property="og:title" content="${esc(title)}">
  <meta property="og:description" content="${esc(desc)}">

${headAssets}  <link rel="stylesheet" href="assets/css/san-pham.css">
  <script type="application/ld+json">
${JSON.stringify({ '@context': 'https://schema.org', '@graph': schema }, null, 2)}
  </script>
</head>
<body>
${previewBar}${header}<main id="main">
${body}
${quote}</main>

${footer}<script src="assets/js/main.js" defer></script>
<script src="assets/js/san-pham.js" defer></script>
${extraScripts}</body>
</html>
`;
}

function quoteFor(ma) {
  let q = quoteRaw;
  if (ma) {
    q = q.replace('<h2>Áo polo đồng phục mang màu thương hiệu bạn</h2>', `<h2>Nhận báo giá mẫu ${ma}</h2>`)
         .replace('<p>Gửi logo – nhận mẫu thiết kế và báo giá miễn phí.</p>', `<p>Gửi logo và số lượng – Viettex gửi bản thiết kế mẫu ${ma} theo màu thương hiệu của bạn cùng báo giá miễn phí.</p>`)
         .replace('placeholder="Màu sắc, chất liệu, thời gian cần hàng..."></textarea>', `placeholder="Màu sắc, chất liệu, thời gian cần hàng...">Tôi quan tâm mẫu ${ma}. </textarea>`);
  }
  return q;
}

const crumbs = items => `<nav class="crumbs" aria-label="Breadcrumb"><ol>${items.map((c, i) => i === items.length - 1 ? `<li aria-current="page">${esc(c[1])}</li>` : `<li><a href="${c[0]}">${esc(c[1])}</a></li>`).join('')}</ol></nav>`;
const crumbSchema = items => ({ '@type': 'BreadcrumbList', itemListElement: items.map((c, i) => ({ '@type': 'ListItem', position: i + 1, name: c[1], item: DOMAIN + (c[0] === 'index.html' ? '' : c[0]) })) });
const dots = keys => `<span class="dots" aria-hidden="true">${keys.map(k => `<i style="background:${C[k]}"></i>`).join('')}</span>`;

function card(p, badge = true) {
  return `        <article class="p-card" data-mau="${p.mau}">
          <a class="p-img" href="${p.slug}.html" tabindex="-1" aria-hidden="true">${badge ? '<span class="p-badge">Mới</span>' : ''}<img src="assets/img/san-pham/${p.anh}" alt="${esc(p.ten)}, mẫu ${p.ma} – nam và nữ" width="${p.w}" height="${p.h}" loading="lazy"><span class="p-cta">Xem chi tiết</span></a>
          <div class="p-body">
            <span class="p-code">${p.ma}</span>
            <h3><a href="${p.slug}.html">${esc(p.ten)}</a></h3>
            ${dots(p.dots)}
          </div>
        </article>`;
}
const slot = `        <div class="p-slot" aria-hidden="true">${ICON.plus}<strong>Mẫu mới sắp cập nhật</strong><span>Vị trí dành cho thiết kế tiếp theo</span></div>`;

/* ======================= TRANG DANH MỤC ======================= */
const catCrumbs = [['index.html', 'Trang chủ'], ['san-pham.html', 'Sản phẩm'], [CAT_PREVIEW, 'Áo polo đồng phục']];
const SIZE_TABLES = `
          <table>
            <thead><tr><th>Size nam</th><th>S</th><th>M</th><th>L</th><th>XL</th><th>2XL</th><th>3XL</th></tr></thead>
            <tbody><tr><td>Chiều cao (cm)</td><td>158–165</td><td>165–170</td><td>170–175</td><td>175–180</td><td>178–183</td><td>180–185</td></tr>
            <tr><td>Cân nặng (kg)</td><td>50–57</td><td>58–65</td><td>66–72</td><td>73–80</td><td>81–88</td><td>89–95</td></tr></tbody>
          </table>
          <table>
            <thead><tr><th>Size nữ</th><th>S</th><th>M</th><th>L</th><th>XL</th><th>2XL</th></tr></thead>
            <tbody><tr><td>Chiều cao (cm)</td><td>148–155</td><td>155–160</td><td>158–163</td><td>162–167</td><td>165–170</td></tr>
            <tr><td>Cân nặng (kg)</td><td>40–46</td><td>47–52</td><td>53–58</td><td>59–64</td><td>65–70</td></tr></tbody>
          </table>`;

const catBody = `<section class="cat-top">
  <div class="container">
    ${crumbs(catCrumbs)}
    <div class="cat-title">
      <h1>Áo polo đồng phục</h1>
      <p>Mẫu áo polo nam nữ cho công ty, cửa hàng, sự kiện – đổi màu theo nhận diện thương hiệu, thêu in logo theo yêu cầu.</p>
    </div>
    <nav class="cat-chips" aria-label="Danh mục sản phẩm">${chips.map(c => `<a href="${c[0]}"${c[0] === CAT_PREVIEW ? ' aria-current="page"' : ''}>${c[1]}</a>`).join('')}</nav>
  </div>
</section>

<section>
  <div class="container catalog">
    <aside class="cat-side" aria-label="Danh mục">
      <h2>Học sinh – sinh viên</h2>
      <ul>
        <li><a href="dong-phuc-mam-non.html">Đồng phục mầm non</a></li>
        <li><a href="dong-phuc-tieu-hoc.html">Đồng phục tiểu học</a></li>
        <li><a href="dong-phuc-thcs.html">Đồng phục THCS</a></li>
        <li><a href="dong-phuc-thpt.html">Đồng phục THPT</a></li>
        <li><a href="dong-phuc-the-duc.html">Đồng phục thể dục</a></li>
        <li><a href="dong-phuc-giao-vien.html">Đồng phục giáo viên</a></li>
        <li><a href="dong-phuc-sinh-vien.html">Sinh viên – áo lớp</a></li>
      </ul>
      <h2>Doanh nghiệp</h2>
      <ul>
        <li><a href="dong-phuc-cong-so.html">Đồng phục công sở</a></li>
        <li><a href="${CAT_PREVIEW}" aria-current="page">Áo polo đồng phục <small>${products.length}</small></a></li>
        <li><a href="dong-phuc-nha-hang-khach-san.html">Nhà hàng – khách sạn – spa</a></li>
        <li><a href="bao-ho-lao-dong.html">Bảo hộ lao động</a></li>
      </ul>
      <div class="side-call">Cần tư vấn mẫu polo?<strong>${HOT}</strong><a href="#bao-gia" class="btn btn--primary">Nhận báo giá</a></div>
    </aside>

    <div>
      <div class="cat-toolbar">
        <span class="cat-count" aria-live="polite">${products.length} mẫu</span>
        <div class="color-filter" role="group" aria-label="Lọc theo màu áo">
          <button type="button" class="cf" aria-pressed="true" data-mau="all">Tất cả</button>
${products.map(p => `          <button type="button" class="cf" aria-pressed="false" data-mau="${p.mau}"><i style="background:${C[p.mau]}"></i>${p.tenMau}</button>`).join('\n')}
        </div>
      </div>
      <div class="p-grid">
${products.map(p => card(p)).join('\n')}
${[1, 2, 3, 4].map(() => slot).join('\n')}
      </div>
      <div class="cat-help">
        <p>Chưa thấy mẫu ưng ý? Viettex thiết kế áo polo theo màu thương hiệu của bạn – miễn phí.</p>
        <a href="#bao-gia" class="btn btn--primary">Liên hệ tư vấn</a>
        <a href="tel:0904673188" class="btn btn--outline">${ICON.phone}${HOT}</a>
      </div>
    </div>
  </div>
</section>

<section class="section section--soft">
  <div class="container">
    <div class="seo-article prose collapsed" id="bai-viet">
      <h2>Áo polo đồng phục – lịch sự, năng động, dễ nhận diện</h2>
      <p><strong>Áo polo đồng phục</strong> cân bằng giữa vẻ chỉn chu của sơ mi và sự thoải mái của áo thun. Dưới đây là những điều nên biết về kiểu dáng, chất liệu, màu sắc và cách thêu in logo trước khi đặt may áo polo cho công ty, cửa hàng hay sự kiện.</p>
      <div class="toc"><strong>Nội dung chính</strong>
        <ol><li>Áo polo đồng phục là gì?</li><li>Vì sao nên chọn polo làm đồng phục</li><li>Bảng giá may áo polo đồng phục</li><li>Chất liệu vải may polo</li><li>Form áo nam và nữ</li><li>Gợi ý phối màu áo và viền cổ</li><li>Thêu hay in logo?</li><li>Bảng size áo polo</li><li>Quy trình đặt may</li><li>Kinh nghiệm tiết kiệm chi phí</li></ol>
      </div>

      <h2>Áo polo đồng phục là gì?</h2>
      <p>Áo polo là kiểu áo thun có cổ bẻ giống sơ mi, nẹp cài 2–3 cúc và tay ngắn có bo. Khi được may đồng bộ về màu sắc, kiểu dáng và gắn logo của một tập thể, áo polo trở thành đồng phục giúp nhận diện doanh nghiệp, cửa hàng, trường học hay câu lạc bộ.</p>

      <h2>Vì sao nhiều doanh nghiệp chọn polo làm đồng phục?</h2>
      <h3>Lịch sự nhưng vẫn năng động</h3>
      <p>Cổ bẻ và nẹp cúc giữ vẻ chỉn chu khi gặp khách hàng, trong khi vải dệt kim co giãn giúp người mặc thoải mái vận động cả ngày.</p>
      <h3>Một mẫu cho nhiều môi trường</h3>
      <p>Polo phù hợp văn phòng, showroom, cửa hàng, nhân viên kỹ thuật, sự kiện và team building – doanh nghiệp không cần may nhiều loại đồng phục.</p>
      <h3>Quảng bá thương hiệu</h3>
      <p>Màu áo theo bộ nhận diện, viền cổ phối màu và logo thêu sắc nét giúp khách hàng nhớ thương hiệu mỗi khi gặp nhân viên của bạn.</p>
      <h3>Dễ mặc, dễ giặt, chi phí hợp lý</h3>
      <p>Áo polo ít nhăn, không cần là kỹ như sơ mi và có chi phí may thấp hơn, phù hợp đơn số lượng lớn.</p>

      <h2>Bảng giá may áo polo đồng phục</h2>
      <p>Đơn giá phụ thuộc chất liệu, số lượng, kiểu phối viền và số vị trí thêu in logo. Viettex báo giá theo từng đơn để bạn chủ động ngân sách.</p>
      <table>
        <thead><tr><th>Số lượng</th><th>Cá sấu CVC</th><th>Cá sấu TC</th><th>Cá sấu poly</th><th>Cotton 100%</th></tr></thead>
        <tbody>
          <tr><td>20 – 99 áo</td><td>Liên hệ</td><td>Liên hệ</td><td>Liên hệ</td><td>Liên hệ</td></tr>
          <tr><td>100 – 299 áo</td><td>Liên hệ</td><td>Liên hệ</td><td>Liên hệ</td><td>Liên hệ</td></tr>
          <tr><td>Từ 300 áo</td><td>Liên hệ</td><td>Liên hệ</td><td>Liên hệ</td><td>Liên hệ</td></tr>
        </tbody>
      </table>

      <h2>Chất liệu vải may áo polo đồng phục</h2>
      <table>
        <thead><tr><th>Chất liệu</th><th>Ưu điểm</th><th>Nên dùng cho</th></tr></thead>
        <tbody>
          <tr><td>Cá sấu CVC</td><td>Tỷ lệ cotton cao: mềm, thấm hút, đứng form</td><td>Polo văn phòng, cửa hàng</td></tr>
          <tr><td>Cá sấu TC</td><td>Nhiều polyester: bền màu, ít nhăn, giá tốt</td><td>Đơn số lượng lớn</td></tr>
          <tr><td>Cá sấu poly / mè</td><td>Nhẹ, nhanh khô, bền màu</td><td>Nhà máy, sự kiện ngoài trời</td></tr>
          <tr><td>Cotton 100%</td><td>Mềm, mát, thấm hút tốt</td><td>Môi trường ít vận động</td></tr>
        </tbody>
      </table>

      <h2>Form áo polo nam và nữ</h2>
      <p>Cùng một mẫu, Viettex may hai form riêng: <strong>áo nam form suông vừa người</strong>, vai và thân thẳng; <strong>áo nữ form ôm nhẹ</strong>, chiết eo tôn dáng. Nhờ vậy cả tập thể đồng bộ mà mỗi người đều mặc vừa vặn – như các mẫu VT-PL-002 đến VT-PL-005 ở trên.</p>

      <h2>Gợi ý phối màu áo và viền cổ</h2>
      <table>
        <thead><tr><th>Màu thân áo</th><th>Viền cổ – bo tay</th><th>Phong cách</th><th>Gợi ý ngành</th></tr></thead>
        <tbody>
${products.map(p => `          <tr><td><a href="${p.slug}.html">${p.tenMau} (${p.ma})</a></td><td>${p.vien}</td><td>${{ coban: 'Tươi sáng, nổi bật', be: 'Nhẹ nhàng, thanh lịch', nau: 'Ấm, sang, ít lộ bẩn', navy: 'Chững chạc, chuyên nghiệp' }[p.mau]}</td><td>${p.phuHop}</td></tr>`).join('\n')}
        </tbody>
      </table>
      <p>Viền cổ và bo tay dệt sọc là chi tiết nhỏ nhưng tạo khác biệt lớn: chỉ cần đổi màu sọc theo màu logo, áo polo trơn đã trở thành đồng phục mang dấu ấn riêng.</p>

      <h2>Thêu hay in logo trên áo polo?</h2>
      <ul>
        <li><strong>Thêu vi tính:</strong> sang, bền, hợp logo nhỏ ở ngực trái và tay áo.</li>
        <li><strong>In lụa:</strong> màu tươi, chi phí tốt cho đơn lớn, hợp hình in lớn sau lưng.</li>
        <li><strong>In chuyển nhiệt:</strong> in được logo nhiều màu, chi tiết nhỏ, hợp đơn số lượng ít.</li>
      </ul>

      <h2>Bảng size áo polo tham khảo</h2>
      <p class="todo">Số liệu theo chuẩn phổ biến – cần thay bằng bảng size thực tế của xưởng Viettex.</p>
      ${SIZE_TABLES}

      <h2>Quy trình đặt may áo polo đồng phục</h2>
      <ol>
        <li><strong>Tư vấn:</strong> tiếp nhận số lượng, ngân sách, thời gian cần hàng.</li>
        <li><strong>Thiết kế:</strong> lên mẫu theo màu và logo thương hiệu – miễn phí.</li>
        <li><strong>Báo giá &amp; hợp đồng:</strong> chốt chất liệu, đơn giá, tiến độ, xuất hóa đơn VAT.</li>
        <li><strong>May mẫu:</strong> may mẫu thật để duyệt form, màu và vị trí logo.</li>
        <li><strong>Sản xuất:</strong> cắt – may – thêu in – kiểm tra chất lượng.</li>
        <li><strong>Giao hàng:</strong> đóng gói theo size hoặc phòng ban, giao tận nơi.</li>
      </ol>

      <h2>Kinh nghiệm may áo polo đồng phục tiết kiệm chi phí</h2>
      <ul>
        <li>Gom đơn đồng phục hằng ngày và áo sự kiện để có đơn giá tốt hơn.</li>
        <li>Chọn 1–2 vị trí logo chính thay vì thêu in nhiều chỗ.</li>
        <li>Dùng màu vải có sẵn, chỉ phối màu ở viền cổ và bo tay để tạo khác biệt.</li>
        <li>Lấy danh sách size trước khi đặt để hạn chế may thừa, may thiếu.</li>
      </ul>
    </div>
    <div class="seo-toggle"><button type="button" class="btn btn--outline" aria-expanded="false" aria-controls="bai-viet">Xem thêm nội dung</button></div>
  </div>
</section>
`;

const catSchema = [
  crumbSchema(catCrumbs),
  { '@type': 'CollectionPage', name: 'Áo polo đồng phục', url: DOMAIN + 'ao-polo-dong-phuc.html',
    mainEntity: { '@type': 'ItemList', itemListElement: products.map((p, i) => ({ '@type': 'ListItem', position: i + 1, url: DOMAIN + p.slug + '.html', name: p.ten + ' ' + p.ma })) } }
];
const out = [];
out.push([CAT_PREVIEW, page({
  title: 'Áo Polo Đồng Phục Nam Nữ – Mẫu Đẹp, Thêu In Logo | Viettex Uniform',
  desc: 'Mẫu áo polo đồng phục nam nữ đẹp cho công ty, cửa hàng, sự kiện. Đổi màu theo thương hiệu, thêu in logo, thiết kế miễn phí, may mẫu duyệt trước. Gọi 0904 673 188.',
  body: catBody, schema: catSchema, quote: quoteFor(null)
})]);

/* ======================= TRANG CHI TIẾT ======================= */
for (const p of products) {
  const others = products.filter(o => o !== p);
  const pc = [['index.html', 'Trang chủ'], ['san-pham.html', 'Sản phẩm'], [CAT_PREVIEW, 'Áo polo đồng phục'], [p.slug + '.html', p.ma]];
  const full = `${p.ten} ${p.ma}`;
  const body = `<section class="pd-wrap">
  <div class="container">
    ${crumbs(pc)}
    <div class="pd">
      <!-- KHUNG ẢNH 6 Ô: ảnh 2–6 đặt vào thư mục assets/img/san-pham/${p.ma.toLowerCase()}/ tên 2.jpg … 6.jpg (xem README.txt trong thư mục) -->
      <div class="pd-gallery" data-folder="assets/img/san-pham/${p.ma.toLowerCase()}/" data-alt="${esc(p.ten)} ${p.ma}">
        <div class="pd-thumbs" role="tablist" aria-label="Ảnh sản phẩm">
          <button type="button" class="pd-thumb is-active" role="tab" aria-selected="true" data-n="1" data-label="Ảnh chính"><img src="assets/img/san-pham/${p.anh}" alt="" width="80" height="112"></button>
${GALLERY_SLOTS.map(s => `          <button type="button" class="pd-thumb is-empty" role="tab" aria-selected="false" data-n="${s.n}" data-label="${s.label}"><span>${s.n}<small>${s.label}</small></span></button>`).join('\n')}
        </div>
        <div class="pd-stage">
          <button type="button" class="pd-main" data-open="phong-anh" aria-label="Phóng to ảnh ${p.ma}">
            <img src="assets/img/san-pham/${p.anh}" alt="${esc(p.ten)} ở cổ và tay áo, mẫu ${p.ma} – nam và nữ" width="${p.w}" height="${p.h}" fetchpriority="high">
            <span class="pd-zoom" aria-hidden="true">${ICON.zoom}</span>
          </button>
          <div class="pd-empty" hidden>
            ${ICON.img}
            <strong></strong>
            <span>Ảnh đang được cập nhật</span>
            <code></code>
          </div>
          <button type="button" class="pd-nav pd-prev" aria-label="Ảnh trước">‹</button>
          <button type="button" class="pd-nav pd-next" aria-label="Ảnh sau">›</button>
          <span class="pd-counter" aria-live="polite">1 / ${GALLERY_SLOTS.length + 1}</span>
        </div>
      </div>

      <div class="pd-info">
        <h1>${esc(full)}</h1>
        <div class="pd-meta"><span>Mã số: <b>${p.ma}</b></span><span>Danh mục: <b><a href="${CAT_PREVIEW}">Áo polo đồng phục</a></b></span><span>Dành cho: <b>Nam &amp; nữ</b></span></div>
        <p class="pd-lead">${esc(p.lead)}</p>
        <ul class="pd-commit">
          <li>${ICON.pen}Thiết kế mẫu miễn phí</li>
          <li>${ICON.img}May mẫu duyệt trước</li>
          <li>${ICON.medal}Thêu, in logo theo yêu cầu</li>
          <li>${ICON.doc}Hợp đồng, hóa đơn VAT</li>
        </ul>
        <dl class="pd-specs">
          <div><dt>Chất liệu</dt><dd><span class="todo">Cá sấu CVC</span> (tùy chọn: cá sấu TC, cá sấu poly, cotton)</dd></div>
          <div><dt>Kiểu dáng</dt><dd>Polo cổ bẻ, nẹp 3 cúc, ${p.cuc}; cổ và bo tay dệt sọc. Nam form suông vừa, nữ form ôm nhẹ.</dd></div>
          <div><dt>Màu sắc</dt><dd><span class="sw" aria-hidden="true">${p.dots.map(k => `<i style="background:${C[k]}"></i>`).join('')}</span>${p.tenMau} phối viền ${p.vien.toLowerCase()} (nhận đổi màu theo thương hiệu)</dd></div>
          <div><dt>Phù hợp</dt><dd>${p.phuHop}</dd></div>
          <div><dt>Thông tin người mẫu</dt><dd class="todo">Nam size …, nữ size …</dd></div>
        </dl>
        <div class="pd-colors">
          <p>Màu khác của mẫu polo phối viền: <span>${products.length} màu</span></p>
          <ul>${products.map(o => `<li><a href="${o.slug}.html"${o === p ? ' aria-current="page"' : ''} title="${o.tenMau} – ${o.ma}"><img src="assets/img/san-pham/${o.anh}" alt="${o.tenMau} ${o.ma}" width="62" height="78" loading="lazy"></a></li>`).join('')}</ul>
        </div>
        <button type="button" class="size-btn" data-open="bang-size">${ICON.ruler}Hướng dẫn chọn size áo polo</button>
        <div class="pd-actions">
          <a href="tel:0904673188" class="btn btn--outline">${ICON.phone}${HOT}</a>
          <a href="#bao-gia" class="btn btn--primary">Liên hệ tư vấn</a>
        </div>
        <div class="pd-share">Chia sẻ:
          <a data-share-fb href="https://www.facebook.com/" target="_blank" rel="noopener" aria-label="Chia sẻ lên Facebook">f</a>
          <a href="https://zalo.me/0904673188" target="_blank" rel="noopener" aria-label="Gửi qua Zalo">Zalo</a>
          <button type="button" data-copy-link aria-label="Sao chép link">${ICON.link}</button>
        </div>
      </div>
    </div>
  </div>
</section>

<section class="section section--soft" style="padding-top:64px">
  <div class="container pd-detail">
    <div>
      <h2>Chi tiết sản phẩm</h2>
      <div class="pd-box">
        <div class="prose">
          <h3>${esc(full)}</h3>
          <ul>
            <li><strong>Màu sắc:</strong> ${p.tenMau}, viền cổ và bo tay ${p.vien.toLowerCase()} (tùy chọn theo nhận diện thương hiệu).</li>
            <li><strong>Kiểu dáng:</strong> cổ bẻ dệt bo, nẹp 3 cúc, tay ngắn bo dệt; nam form suông vừa, nữ form ôm nhẹ.</li>
            <li><strong>Chất liệu:</strong> <span class="todo">cá sấu CVC</span>, có thể chọn cá sấu TC, cá sấu poly hoặc cotton.</li>
            <li><strong>Phối đồ gợi ý:</strong> ${p.phoi.charAt(0).toLowerCase() + p.phoi.slice(1)}.</li>
          </ul>
          <p>${esc(p.moTa)}</p>
          <h3>Thêu, in logo theo yêu cầu</h3>
          <p>Logo được thêu vi tính hoặc in ở ngực trái, tay áo hoặc sau lưng. Viettex gửi bản thiết kế miễn phí và may mẫu thật để bạn duyệt chất liệu, form dáng và màu sắc trước khi sản xuất hàng loạt.</p>
          <h3>Hướng dẫn bảo quản</h3>
          <ul>
            <li>Giặt nước lạnh hoặc ấm dưới 40°C, lộn trái áo trước khi giặt.</li>
            <li>Không dùng chất tẩy mạnh; giặt riêng áo màu đậm trong vài lần đầu.</li>
            <li>Phơi nơi thoáng mát, tránh nắng gắt; là ở nhiệt độ thấp, không là trực tiếp lên logo in.</li>
          </ul>
          <p>Vui lòng liên hệ hotline <a href="tel:0904673188"><strong>${HOT}</strong></a> để được tư vấn mẫu ${p.ma}.</p>
        </div>
      </div>
    </div>
    <aside class="pd-aside">
      <h3>Đặt may mẫu ${p.ma}</h3>
      <p>Gửi logo, màu thương hiệu và số lượng – nhận bản thiết kế và báo giá miễn phí.</p>
      <a href="#bao-gia" class="btn btn--primary">Liên hệ tư vấn</a>
      <a href="https://zalo.me/0904673188" class="btn btn--ghost" target="_blank" rel="noopener">Chat Zalo</a>
    </aside>
  </div>
</section>

<section class="section">
  <div class="container">
    <div class="section-head-row"><h2>Sản phẩm tương tự</h2><a href="${CAT_PREVIEW}" class="btn btn--outline">Xem tất cả áo polo</a></div>
    <div class="p-grid">
${others.map(o => card(o, false)).join('\n')}
    </div>
  </div>
</section>

<dialog class="size-modal" id="bang-size" aria-labelledby="bang-size-title">
  <div class="inner">
    <button type="button" class="modal-x" data-close aria-label="Đóng">&times;</button>
    <h2 id="bang-size-title">Hướng dẫn chọn size áo polo</h2>
    <p class="todo">Bảng size tham khảo – cần thay bằng số liệu thực tế của xưởng Viettex.</p>
    ${SIZE_TABLES}
    <p style="font-size:.9rem;color:var(--muted)">Nếu chiều cao và cân nặng rơi vào hai size, hãy chọn size lớn hơn. Đơn tập thể: Viettex nhận lấy danh sách size cho từng người. Hotline <a href="tel:0904673188"><strong>${HOT}</strong></a>.</p>
  </div>
</dialog>
<dialog class="img-modal" id="phong-anh" aria-label="Ảnh phóng to">
  <img src="assets/img/san-pham/${p.anh}" alt="${esc(p.ten)} – ảnh phóng to" data-close>
</dialog>
`;
  const schema = [
    crumbSchema(pc),
    { '@type': 'Product', name: full, sku: p.ma, image: DOMAIN + 'assets/img/san-pham/' + p.anh, description: p.moTa, color: p.tenMau, category: 'Áo polo đồng phục', brand: { '@type': 'Brand', name: 'Viettex Uniform' } }
  ];
  out.push([p.slug + '.html', page({ title: `${p.ten.replace(/^./, c => c.toUpperCase())} ${p.ma} | Viettex Uniform`, desc: p.meta, body, schema, quote: quoteFor(p.ma) })]);
}

for (const [f, html] of out) { fs.writeFileSync(path.join(ROOT, f), html); console.log('wrote', f, html.length); }
