// Sinh trang xem trước: danh mục Áo polo (lưới sản phẩm) + 4 trang chi tiết
const fs = require('fs');
const path = require('path');
const ROOT = process.argv[2];
const src = fs.readFileSync(path.join(ROOT, 'ao-polo-dong-phuc.html'), 'utf8').replace(/\r\n/g, '\n');
const cut = (a, b) => { const i = src.indexOf(a); const j = src.indexOf(b, i); if (i < 0 || j < 0) throw new Error('missing ' + a); return src.slice(i, j); };

const headAssets = cut('  <link rel="icon"', '  <!-- TODO Google Ads').replace(/\s*<link rel="stylesheet" href="assets\/css\/san-pham\.css">/, '').replace(/\s*$/, '\n');
let header = cut('<a class="skip-link"', '<main id="main">').replace(/ aria-current="page"/g, '');
const quoteRaw = src.includes('quote-section') ? cut('<section class="section section--soft quote-section">', '</main>') : '';
const XEM_TRUOC = process.argv[3] === 'xem-truoc'; // node cong-cu/tao-trang-polo.js . xem-truoc => chỉ ghi xem-truoc-ao-polo.html
const footer = cut('<footer class="footer">', '<script src="assets/js/main.js"');
const DOMAIN = 'https://viettexuniform.vn/';
const CAT_PREVIEW = XEM_TRUOC ? 'xem-truoc-ao-polo.html' : 'ao-polo-dong-phuc.html'; // trang danh mục chính thức (trên menu)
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
const C = { coban: '#1F3FC4', be: '#D9C3A3', nau: '#5A3214', navy: '#1C2A4A', trang: '#FFFFFF', do: '#D7262E', xanhduong: '#2E5AA8', xanhtroi: '#6CC4E8', vang: '#F2B630', dodo: '#7D1F2B' };

const products = [
  { ma: 'VT-PL-002', mau: 'coban', tenMau: 'Xanh coban', slug: 'ao-polo-dong-phuc-xanh-coban-vt-pl-002',
    ten: 'Áo polo đồng phục xanh coban phối viền trắng đỏ', anh: 'ao-polo-dong-phuc-xanh-coban-vt-pl-002.webp', w: 1060, h: 1484,
    vien: 'viền trắng – đỏ', dots: ['coban', 'trang', 'do'], cuc: 'cúc cùng màu thân áo',
    phoi: 'Nam phối quần kaki trắng, nữ phối chân váy trắng',
    phuHop: 'Cửa hàng bán lẻ, công ty công nghệ, sự kiện, team building',
    lead: 'Gam xanh coban tươi sáng, cổ và bo tay dệt sọc trắng – đỏ tạo điểm nhấn thể thao mà vẫn lịch sự. Một mẫu dùng chung cho đội ngũ nam và nữ, nổi bật ở cửa hàng và sự kiện.',
    moTa: 'Mẫu áo polo đồng phục VT-PL-002 sử dụng màu xanh coban (xanh hoàng gia) – một gam màu sáng, giàu năng lượng giúp đội ngũ dễ được nhận ra từ xa. Cổ áo và bo tay được dệt sọc trắng – đỏ đồng bộ, tạo cảm giác trẻ trung, năng động nhưng vẫn giữ nét chỉn chu của kiểu cổ bẻ. Đây là lựa chọn phù hợp cho chuỗi cửa hàng, doanh nghiệp trẻ và các chương trình sự kiện cần hình ảnh nổi bật.',
    meta: 'Áo polo đồng phục xanh coban, cổ và bo tay phối sọc trắng đỏ, form nam nữ. Thêu in logo theo yêu cầu, thiết kế miễn phí, may mẫu duyệt trước. Gọi 0904 673 188.' },
  { ma: 'VT-PL-003', mau: 'be', tenMau: 'Be', slug: 'ao-polo-dong-phuc-mau-be-vt-pl-003',
    ten: 'Áo polo đồng phục màu be phối viền navy đỏ', anh: 'ao-polo-dong-phuc-mau-be-vt-pl-003.webp', w: 1060, h: 1484,
    vien: 'viền navy – trắng – đỏ', dots: ['be', 'navy', 'do'], cuc: 'cúc màu nâu gỗ',
    phoi: 'Nam phối quần kaki trắng, nữ phối chân váy trắng',
    phuHop: 'Quán cà phê, spa, showroom nội thất, văn phòng sáng tạo',
    lead: 'Màu be nhẹ nhàng, thanh lịch, cổ và bo tay phối sọc navy – trắng – đỏ, cúc nâu gỗ ấm áp. Hợp với không gian dịch vụ cần cảm giác gần gũi, tinh tế.',
    moTa: 'Mẫu áo polo đồng phục VT-PL-003 chọn tông be trung tính – màu dễ mặc, hợp nhiều vóc dáng và tạo cảm giác thân thiện với khách hàng. Viền cổ và bo tay dệt sọc navy – trắng – đỏ giúp áo không bị đơn điệu, kết hợp cúc màu nâu gỗ tạo nét ấm áp, sang trọng. Mẫu áo phù hợp quán cà phê, spa, showroom và các thương hiệu theo phong cách tối giản.',
    meta: 'Áo polo đồng phục màu be, cổ và bo tay phối sọc navy đỏ, cúc nâu gỗ, form nam nữ. Thêu in logo, thiết kế miễn phí, may mẫu duyệt trước. Gọi 0904 673 188.' },
  { ma: 'VT-PL-004', mau: 'nau', tenMau: 'Nâu', slug: 'ao-polo-dong-phuc-mau-nau-vt-pl-004',
    ten: 'Áo polo đồng phục màu nâu phối viền navy đỏ', anh: 'ao-polo-dong-phuc-mau-nau-vt-pl-004.webp', w: 1060, h: 1484,
    vien: 'viền đỏ – navy – trắng', dots: ['nau', 'navy', 'do'], cuc: 'cúc màu nâu cùng tông',
    phoi: 'Nam phối quần kaki trắng, nữ phối chân váy kem',
    phuHop: 'Quán cà phê, nhà hàng, cửa hàng, kho xưởng',
    lead: 'Màu nâu trầm ấm, sang và ít lộ vết bẩn; viền cổ và bo tay dệt sọc đỏ – navy – trắng. Lựa chọn bền màu cho môi trường làm việc nhiều vận động.',
    moTa: 'Mẫu áo polo đồng phục VT-PL-004 mang gam nâu trầm – màu gắn liền với cà phê và ẩm thực, đồng thời rất thực dụng vì ít lộ vết bẩn khi làm việc cả ngày. Viền sọc đỏ – navy – trắng ở cổ và bo tay giúp tổng thể nổi bật hơn, cúc cùng tông nâu giữ vẻ đồng bộ. Mẫu áo phù hợp quán cà phê, nhà hàng, cửa hàng và bộ phận kho vận.',
    meta: 'Áo polo đồng phục màu nâu, cổ và bo tay phối sọc đỏ navy trắng, form nam nữ, phù hợp cà phê, nhà hàng. Thêu in logo, thiết kế miễn phí. Gọi 0904 673 188.' },
  { ma: 'VT-PL-005', mau: 'navy', tenMau: 'Xanh navy', slug: 'ao-polo-dong-phuc-xanh-navy-vt-pl-005',
    ten: 'Áo polo đồng phục xanh navy phối viền trắng đỏ', anh: 'ao-polo-dong-phuc-xanh-navy-vt-pl-005.webp', w: 1056, h: 1484,
    vien: 'viền trắng – đỏ', dots: ['navy', 'trang', 'do'], cuc: 'cúc cùng màu thân áo',
    phoi: 'Nam phối quần kaki navy, nữ phối quần jeans',
    phuHop: 'Văn phòng, ngân hàng, kỹ thuật, nhân viên kinh doanh',
    lead: 'Xanh navy chững chạc, chuyên nghiệp, cổ và bo tay dệt sọc trắng – đỏ cổ điển. Dễ phối với quần âu, kaki hay jeans – mặc được cả tuần.',
    moTa: 'Mẫu áo polo đồng phục VT-PL-005 sử dụng màu xanh navy – gam màu kinh điển của đồng phục doanh nghiệp vì vừa lịch sự vừa bền màu. Viền sọc trắng – đỏ ở cổ và bo tay tạo điểm nhấn tinh tế, giúp logo thêu ở ngực nổi rõ hơn. Áo dễ phối với quần âu, kaki hay jeans, phù hợp văn phòng, ngân hàng, đội ngũ kỹ thuật và kinh doanh.',
    meta: 'Áo polo đồng phục xanh navy, cổ và bo tay phối sọc trắng đỏ, form nam nữ, lịch sự cho văn phòng, kỹ thuật. Thêu in logo, thiết kế miễn phí. Gọi 0904 673 188.' },
  { ma: 'VT-PL-006', mau: 'navy', tenMau: 'Xanh navy', slug: 'ao-polo-dong-phuc-xanh-navy-co-trang-vt-pl-006', moi: true,
    ten: 'Áo polo đồng phục xanh navy cổ trắng phối vai', anh: 'ao-polo-dong-phuc-xanh-navy-co-trang-vt-pl-006.webp', w: 1122, h: 1402,
    vien: 'cổ trắng, sọc vai trắng', dots: ['navy', 'trang'], cuc: 'cúc trắng',
    kieu: 'Polo cổ bẻ màu trắng, nẹp 2 cúc trắng, vai phối sọc trắng; tay bo cùng màu thân.',
    phoi: 'Nam phối quần âu đen, nữ phối quần âu trắng',
    phuHop: 'Văn phòng, công ty công nghệ, startup, nhân viên kinh doanh',
    lead: 'Thân xanh navy đứng dáng, cổ bẻ trắng nổi bật và đường sọc trắng chạy dọc vai – vẻ hiện đại, gọn gàng cho dân văn phòng. Logo in hoặc thêu nhỏ ở ngực trái.',
    moTa: 'Mẫu áo polo đồng phục VT-PL-006 kết hợp thân xanh navy với cổ bẻ màu trắng, tạo độ tương phản rõ nét quanh khuôn mặt. Đường sọc trắng mảnh chạy dọc vai giúp áo trông thể thao và hiện đại hơn polo trơn. Mẫu áo phù hợp văn phòng, công ty công nghệ và đội ngũ kinh doanh cần hình ảnh trẻ trung nhưng chỉn chu.',
    meta: 'Áo polo đồng phục xanh navy cổ trắng, vai phối sọc trắng, form nam nữ cho văn phòng, công ty trẻ. Thêu in logo, thiết kế miễn phí. Gọi 0904 673 188.' },
  { ma: 'VT-PL-007', mau: 'trang', tenMau: 'Trắng', slug: 'ao-polo-dong-phuc-trang-tay-raglan-xanh-vt-pl-007', moi: true,
    ten: 'Áo polo đồng phục trắng tay raglan xanh dương', anh: 'ao-polo-dong-phuc-trang-tay-raglan-xanh-vt-pl-007.webp', w: 1069, h: 1472,
    vien: 'tay raglan, cổ và nẹp xanh dương', dots: ['trang', 'xanhduong'], cuc: 'cúc trắng',
    kieu: 'Polo tay raglan xanh dương, cổ bẻ và nẹp 2 cúc cùng màu tay, thân trắng.',
    phoi: 'Nam phối quần âu đen, nữ phối chân váy đen',
    phuHop: 'Câu lạc bộ, hội nhóm, team building, sự kiện, áo lớp',
    lead: 'Thân trắng sáng, tay raglan xanh dương khỏe khoắn – kiểu phối màu thể thao, mặt trước rộng để in thêu tên đội và logo câu lạc bộ. Hợp với hội nhóm, sự kiện và áo lớp.',
    moTa: 'Mẫu áo polo đồng phục VT-PL-007 dùng kiểu tay raglan (đường ráp chéo từ cổ xuống nách) màu xanh dương trên thân trắng, đồng bộ với cổ áo và nẹp cúc. Thiết kế tạo cảm giác năng động, cử động tay thoải mái, mặt trước thoáng để in thêu tên đội và logo. Mẫu phù hợp câu lạc bộ, hội nhóm, sự kiện và team building.',
    meta: 'Áo polo đồng phục trắng tay raglan xanh dương, cổ và nẹp xanh, form nam nữ cho câu lạc bộ, sự kiện, team building. In thêu logo theo yêu cầu. Gọi 0904 673 188.' },
  { ma: 'VT-PL-008', mau: 'xanhtroi', tenMau: 'Xanh da trời', slug: 'ao-polo-dong-phuc-xanh-da-troi-co-vang-vt-pl-008', moi: true,
    ten: 'Áo polo đồng phục xanh da trời cổ vàng in hình', anh: 'ao-polo-dong-phuc-xanh-da-troi-co-vang-vt-pl-008.webp', w: 1070, h: 1470,
    vien: 'cổ, nẹp và bo tay vàng', dots: ['xanhtroi', 'vang'], cuc: 'cúc trắng',
    kieu: 'Polo cổ bẻ, nẹp 2 cúc; cổ, nẹp và bo tay màu vàng; mặt trước in hình minh họa theo chủ đề.',
    phoi: 'Nam phối quần âu đen, nữ phối chân váy xếp ly đen',
    phuHop: 'Trung tâm giáo dục, trại hè, sự kiện thiếu nhi, câu lạc bộ kỹ năng',
    lead: 'Xanh da trời tươi mát phối cổ và bo tay vàng, mặt trước in hình minh họa sinh động theo chủ đề chương trình. Hợp với trung tâm giáo dục, trại hè và sự kiện thiếu nhi.',
    moTa: 'Mẫu áo polo đồng phục VT-PL-008 nổi bật với gam xanh da trời kết hợp cổ, nẹp và bo tay màu vàng – cặp màu vui tươi, dễ gây chú ý. Mặt trước in hình minh họa và khẩu hiệu theo chủ đề, biến chiếc áo thành công cụ truyền thông cho chương trình. Mẫu phù hợp trung tâm giáo dục, trại hè, câu lạc bộ kỹ năng và sự kiện cho thiếu nhi.',
    meta: 'Áo polo đồng phục xanh da trời cổ vàng, in hình minh họa theo chủ đề cho trung tâm giáo dục, trại hè, sự kiện. Thiết kế miễn phí. Gọi 0904 673 188.' },
  { ma: 'VT-PL-009', mau: 'dodo', tenMau: 'Đỏ đô', slug: 'ao-polo-dong-phuc-do-do-vien-trang-vt-pl-009', moi: true,
    ten: 'Áo polo đồng phục đỏ đô viền trắng thêu logo', anh: 'ao-polo-dong-phuc-do-do-vien-trang-vt-pl-009.webp', w: 1068, h: 1472,
    vien: 'viền trắng ở cổ, nẹp và tay áo', dots: ['dodo', 'trang'], cuc: 'cúc cùng màu thân áo',
    kieu: 'Polo cổ bẻ, nẹp 3 cúc cùng màu; cổ, mép nẹp và tay áo chạy viền trắng; logo thêu ở ngực trái.',
    phoi: 'Nam phối quần kaki be, nữ phối chân váy xếp ly be',
    phuHop: 'Trường học, sinh viên, câu lạc bộ, nhà hàng',
    lead: 'Đỏ đô sang trọng với viền trắng mảnh ở cổ, nẹp và tay áo, logo thêu nổi ở ngực trái. Phối cùng quần kaki hoặc chân váy xếp ly màu be cho vẻ thanh lịch, đậm chất học đường.',
    moTa: 'Mẫu áo polo đồng phục VT-PL-009 chọn tông đỏ đô trầm ấm – màu sang trọng, ít lộ bẩn và rất hợp với logo thêu chỉ vàng. Viền trắng mảnh chạy quanh cổ, mép nẹp và tay áo tạo đường nét gọn gàng, cổ điển. Mẫu phù hợp trường học, sinh viên, câu lạc bộ và nhà hàng muốn hình ảnh lịch sự, đồng bộ.',
    meta: 'Áo polo đồng phục đỏ đô viền trắng, logo thêu ngực trái, form nam nữ cho trường học, sinh viên, câu lạc bộ. Thiết kế miễn phí. Gọi 0904 673 188.' }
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

const previewBar = XEM_TRUOC ? '<div class="preview-bar"><strong>BẢN XEM TRƯỚC CHỜ DUYỆT</strong> · Trang này chưa có trên website chính thức – trang đang chạy chưa thay đổi.</div>\n' : '';

function page({ title, desc, body, schema, quote, url, ogImage, extraScripts = '' }) {
  return `<!DOCTYPE html>
<html lang="vi">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${esc(title)}</title>
  <meta name="description" content="${esc(desc)}">
  <link rel="canonical" href="${DOMAIN}${url}">
  <meta name="robots" content="${XEM_TRUOC ? 'noindex, nofollow' : 'index, follow'}">
  <meta name="theme-color" content="#0C284C">
  <meta property="og:type" content="website">
  <meta property="og:locale" content="vi_VN">
  <meta property="og:site_name" content="Viettex Uniform">
  <meta property="og:title" content="${esc(title)}">
  <meta property="og:description" content="${esc(desc)}">
  <meta property="og:url" content="${DOMAIN}${url}">
  <meta property="og:image" content="${DOMAIN}${ogImage || 'assets/img/og-image.jpg'}">
  <meta name="twitter:card" content="summary_large_image">

${headAssets}  <link rel="stylesheet" href="assets/css/san-pham.css">

  <!-- TODO Google Ads / Analytics: dán mã gtag.js (Google tag) của bạn vào đây -->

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

/* Dải "Sản phẩm đã xem" (điền bằng san-pham.js từ lịch sử xem) và "Sản phẩm liên quan" trước chân trang */
const RELATED = [
  ['dong-phuc-cong-so.html', 'cong-so-so-mi-nam.jpg', 'Áo sơ mi đồng phục công sở nam'],
  ['dong-phuc-cong-so.html', 'cong-so-so-mi-nu.jpg', 'Áo sơ mi đồng phục công sở nữ'],
  ['dong-phuc-cong-so.html', 'cong-so-vest.jpg', 'Vest đồng phục công sở nam nữ'],
  ['dong-phuc-cong-so.html', 'cong-so-quan-vay.jpg', 'Quần âu và chân váy công sở'],
  ['dong-phuc-nha-hang-khach-san.html', 'dong-phuc-dich-vu.jpg', 'Đồng phục nhà hàng – khách sạn – spa'],
  ['bao-ho-lao-dong.html', 'bao-ho-lao-dong.jpg', 'Quần áo bảo hộ lao động'],
  ['dong-phuc-sinh-vien.html', 'dong-phuc-sinh-vien.jpg', 'Áo lớp – đồng phục sinh viên'],
  ['dong-phuc-hoc-sinh.html', 'dong-phuc-hoc-sinh.jpg', 'Đồng phục học sinh']
];
const stripSec = (id, title, cards, hidden = false) => `<section class="seen-sec" id="${id}" aria-labelledby="${id}-tieu-de"${hidden ? ' data-seen hidden' : ''}>
  <div class="container">
    <div class="seen-head">
      <h2 class="seen-title" id="${id}-tieu-de">${title}</h2>
      <div class="seen-nav"><button type="button" class="seen-prev" aria-label="Xem mục trước">‹</button><button type="button" class="seen-next" aria-label="Xem mục tiếp">›</button></div>
    </div>
    <div class="seen-strip">
${cards}
    </div>
  </div>
</section>`;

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
    <div class="cat-title cat-title--center">
      <h1>Đồng phục áo polo</h1>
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
${products.filter((p, i) => products.findIndex(o => o.mau === p.mau) === i).map(p => `          <button type="button" class="cf" aria-pressed="false" data-mau="${p.mau}"><i style="background:${C[p.mau]}"></i>${p.tenMau}</button>`).join('\n')}
        </div>
      </div>
      <div class="p-grid p-grid--tall">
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
    <div class="seo-article seo-article--short prose collapsed" id="bai-viet">
      <p class="seo-lead">Chọn đồng phục cho cả tập thể luôn là bài toán khó: áo thun cổ tròn thì thiếu chỉn chu, sơ mi lại gò bó và tốn công giặt là. <strong>Áo polo đồng phục</strong> nằm đúng ở giữa – đủ lịch sự để tiếp khách, đủ thoải mái để làm việc cả ngày. Là xưởng may trực tiếp, Viettex thiết kế áo polo theo màu nhận diện của từng doanh nghiệp, may mẫu để bạn mặc thử và duyệt trước khi sản xuất hàng loạt.</p>

      <h2>Giới thiệu sơ lược về áo polo</h2>
      <p>Áo polo (còn gọi là áo thun cổ bẻ, áo thun có cổ) là kiểu áo dệt kim có phần cổ bẻ giống sơ mi, nẹp trước cài 2–3 cúc và tay ngắn có bo. Nhờ chất vải dệt kim co giãn, áo ôm vừa người nhưng vẫn thoáng, không nhăn nhiều như sơ mi.</p>
      <p>Kiểu áo này bắt nguồn từ trang phục thi đấu quần vợt và môn polo vào đầu thế kỷ 20: vận động viên cần một chiếc áo gọn gàng, lịch sự nhưng dễ cử động. Từ sân đấu, áo polo dần trở thành trang phục thường ngày và ngày nay là một trong những kiểu đồng phục được doanh nghiệp, cửa hàng và trường học lựa chọn nhiều nhất.</p>
      <p>Các chi tiết làm nên một chiếc polo đồng phục đẹp gồm: <strong>cổ và bo tay dệt</strong> (có thể dệt sọc theo màu thương hiệu), <strong>nẹp cúc</strong> may thẳng, cân đối, <strong>xẻ tà</strong> giúp áo đứng dáng, và <strong>vị trí logo</strong> ở ngực trái, tay áo hoặc lưng áo.</p>

      <h2>Lợi ích khi doanh nghiệp chọn áo polo làm đồng phục</h2>
      <ul>
        <li><strong>Chuyên nghiệp, dễ tạo thiện cảm:</strong> cổ bẻ và nẹp cúc giữ vẻ chỉn chu khi gặp khách hàng, đối tác.</li>
        <li><strong>Thoải mái suốt ca làm việc:</strong> vải dệt kim co giãn, thấm hút mồ hôi, phù hợp khí hậu nóng ẩm và công việc phải di chuyển nhiều.</li>
        <li><strong>Quảng bá thương hiệu mỗi ngày:</strong> màu áo theo bộ nhận diện, viền cổ phối màu và logo thêu sắc nét giúp khách hàng nhớ tới bạn.</li>
        <li><strong>Một mẫu dùng cho nhiều bộ phận:</strong> văn phòng, bán hàng, kỹ thuật, sự kiện đều mặc được – dễ quản lý và đặt bổ sung.</li>
        <li><strong>Chi phí hợp lý, dễ bảo quản:</strong> giặt máy được, ít phải là ủi, bền màu khi chọn đúng chất liệu.</li>
      </ul>

      <h2>Mẫu áo polo đồng phục theo ngành nghề</h2>
      <p>Mỗi môi trường làm việc cần một tinh thần riêng. Dưới đây là gợi ý từ chính các mẫu Viettex đã thiết kế – bạn có thể giữ kiểu dáng và đổi sang màu thương hiệu của mình.</p>

      <h3>Văn phòng – công sở – ngân hàng</h3>
      <p>Ưu tiên gam màu trầm như xanh navy, trắng, ghi; viền cổ phối mảnh để giữ nét lịch sự. Logo thêu nhỏ ở ngực trái là lựa chọn an toàn và sang trọng.</p>
      <figure class="seo-fig"><a href="${products[3].slug}.html"><img src="assets/img/san-pham/${products[3].anh}" alt="${esc(products[3].ten)} ${products[3].ma} cho văn phòng" width="${products[3].w}" height="${products[3].h}" loading="lazy"></a><figcaption>Mẫu ${products[3].ma} – xanh navy phối viền trắng đỏ</figcaption></figure>

      <h3>Nhà hàng – quán cà phê – F&amp;B</h3>
      <p>Nhân viên phục vụ vận động liên tục và dễ dính bẩn, nên các màu nâu, be, đen hoặc đỏ đô vừa ấm cúng vừa ít lộ vết. Có thể kết hợp tạp dề cùng tông để đồng bộ không gian quán.</p>
      <div class="seo-figs">
        <figure class="seo-fig"><a href="${products[2].slug}.html"><img src="assets/img/san-pham/${products[2].anh}" alt="${esc(products[2].ten)} ${products[2].ma} cho quán cà phê" width="${products[2].w}" height="${products[2].h}" loading="lazy"></a><figcaption>Mẫu ${products[2].ma} – màu nâu</figcaption></figure>
        <figure class="seo-fig"><a href="${products[1].slug}.html"><img src="assets/img/san-pham/${products[1].anh}" alt="${esc(products[1].ten)} ${products[1].ma} cho nhà hàng, spa" width="${products[1].w}" height="${products[1].h}" loading="lazy"></a><figcaption>Mẫu ${products[1].ma} – màu be</figcaption></figure>
      </div>

      <h3>Cửa hàng – sự kiện – team building</h3>
      <p>Cần màu tươi, nổi bật để khách dễ nhận ra nhân viên từ xa: xanh coban, đỏ, cam, vàng. Logo và slogan có thể in khổ lớn ở lưng áo để tăng hiệu quả quảng bá.</p>
      <figure class="seo-fig"><a href="${products[0].slug}.html"><img src="assets/img/san-pham/${products[0].anh}" alt="${esc(products[0].ten)} ${products[0].ma} cho sự kiện" width="${products[0].w}" height="${products[0].h}" loading="lazy"></a><figcaption>Mẫu ${products[0].ma} – xanh coban phối viền trắng đỏ</figcaption></figure>

      <h2>Đặt may áo polo đồng phục tại Viettex</h2>
      <ol>
        <li><strong>Tư vấn:</strong> bạn gửi logo, số lượng, thời gian cần hàng qua hotline ${HOT} hoặc Zalo.</li>
        <li><strong>Thiết kế miễn phí:</strong> Viettex lên mẫu áo theo màu thương hiệu, phối viền và vị trí logo.</li>
        <li><strong>May mẫu duyệt trước:</strong> bạn mặc thử, chỉnh form và màu trước khi sản xuất.</li>
        <li><strong>Sản xuất và giao hàng:</strong> may hàng loạt, kiểm tra từng áo và giao tận nơi.</li>
      </ol>
    </div>
    <div class="seo-toggle"><button type="button" class="btn btn--outline" aria-expanded="false" aria-controls="bai-viet">Xem thêm nội dung</button></div>
  </div>
</section>
${stripSec('da-xem', 'Sản phẩm đã xem', '', true)}
${stripSec('lien-quan', 'Sản phẩm liên quan', RELATED.map(r => `        <a class="seen-card" href="${r[0]}"><span class="seen-img"><img src="assets/img/${r[1]}" alt="${esc(r[2])}" width="1000" height="750" loading="lazy"></span><span class="seen-name">${esc(r[2])}</span></a>`).join('\n'))}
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
  body: catBody, schema: catSchema, quote: '', url: CAT_PREVIEW, ogImage: 'assets/img/san-pham/' + products[products.length - 1].anh
}).split('href="#bao-gia"').join('href="lien-he.html#bao-gia"')]);

/* ======================= TRANG CHI TIẾT ======================= */
for (const p of products) {
  const idx = products.indexOf(p);
  const others = [1, 2, 3, 4].map(k => products[(idx + k) % products.length]);
  const pc = [['index.html', 'Trang chủ'], ['san-pham.html', 'Sản phẩm'], [CAT_PREVIEW, 'Áo polo đồng phục'], [p.slug + '.html', p.ma]];
  const full = `${p.ten} ${p.ma}`;
  const CONTACT = `lien-he.html?mau=${p.ma}#bao-gia`;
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
          <div><dt>Kiểu dáng</dt><dd>${p.kieu || `Polo cổ bẻ, nẹp 3 cúc, ${p.cuc}; cổ và bo tay dệt sọc.`} Nam form suông vừa, nữ form ôm nhẹ.</dd></div>
          <div><dt>Màu sắc</dt><dd><span class="sw" aria-hidden="true">${p.dots.map(k => `<i style="background:${C[k]}"></i>`).join('')}</span>${p.tenMau} phối ${p.vien} (nhận đổi màu theo thương hiệu)</dd></div>
          <div><dt>Phù hợp</dt><dd>${p.phuHop}</dd></div>
          <div><dt>Thông tin người mẫu</dt><dd class="todo">Nam size …, nữ size …</dd></div>
        </dl>
        <div class="pd-colors">
          <p>Các mẫu polo khác: <span>${products.length} mẫu</span></p>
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

<section class="pd-detail-sec">
  <div class="container">
    <h2 class="pd-detail-title">Chi tiết sản phẩm</h2>
    <div class="pd-detail-body">
      <h3>${esc(full)}</h3>
      <ul>
        <li><strong>Màu sắc:</strong> ${p.tenMau} phối ${p.vien} (tùy chọn).</li>
        <li><strong>Kiểu dáng:</strong> ${p.kieu ? p.kieu.replace(/\.$/, '').replace(/^./, c => c.toLowerCase()) : 'polo cổ bẻ, nẹp 3 cúc'}; nam form suông, nữ form ôm nhẹ.</li>
        <li><strong>Chất liệu:</strong> <span class="todo">cá sấu CVC</span>, TC, poly, cotton (tùy chọn).</li>
      </ul>
      <p>${esc(p.moTa.split('. ').slice(0, 2).join('. ').replace(/.?$/, '.'))}</p>
      <p><strong>In/thêu logo theo yêu cầu.</strong></p>
      <p>Vui lòng liên hệ hotline <a href="tel:0904673188"><strong>${HOT}</strong></a> để được tư vấn.</p>
      <a href="${CONTACT}" class="btn btn--primary">Liên hệ tư vấn</a>
    </div>
  </div>
</section>

<section class="pd-similar">
  <div class="container">
    <h2 class="pd-detail-title">Sản phẩm tương tự <a href="${CAT_PREVIEW}">Xem tất cả →</a></h2>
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
  let html = page({ title: `${p.ten.replace(/^./, c => c.toUpperCase())} ${p.ma} | Viettex Uniform`, desc: p.meta, body, schema, quote: '', url: p.slug + '.html', ogImage: 'assets/img/san-pham/' + p.anh });
  html = html.split('href="#bao-gia"').join(`href="${CONTACT}"`);
  if (!XEM_TRUOC || p.moi) out.push([p.slug + '.html', html]);
}

for (const [f, html] of out) { fs.writeFileSync(path.join(ROOT, f), html); console.log('wrote', f, html.length); }
