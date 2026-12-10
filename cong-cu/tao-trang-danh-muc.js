// Sinh các trang danh mục (công sở, mầm non, tiểu học…) theo giao diện trang Áo polo đồng phục.
//   node cong-cu/tao-trang-danh-muc.js .             -> ghi đè trang chính thức (dong-phuc-*.html, bao-ho-lao-dong.html)
//   node cong-cu/tao-trang-danh-muc.js . xem-truoc   -> chỉ ghi bản xem trước xem-truoc-<tên>.html (noindex)
// Nội dung bài giới thiệu: cong-cu/noi-dung-danh-muc/<tên>.json (sửa trực tiếp ở đó).
// Thêm mẫu: điền vào mảng "mau" của danh mục bên dưới (cùng trường dữ liệu với mẫu áo polo); ảnh đặt ở assets/img/san-pham/.
const fs = require('fs');
const path = require('path');
const ROOT = process.argv[2];
const CT = require('./chi-tiet-chung.js');
const XEM_TRUOC = process.argv[3] === 'xem-truoc';
const CHI = process.argv.slice(XEM_TRUOC ? 4 : 3); // giới hạn danh mục cần ghi, ví dụ: . xem-truoc dong-phuc-mam-non
const src = fs.readFileSync(path.join(ROOT, 'ao-polo-dong-phuc.html'), 'utf8').replace(/\r\n/g, '\n');
const cut = (a, b) => { const i = src.indexOf(a); const j = src.indexOf(b, i); if (i < 0 || j < 0) throw new Error('missing ' + a); return src.slice(i, j); };
const headAssets = cut('  <link rel="icon"', '  <!-- TODO Google Ads').replace(/\s*<link rel="stylesheet" href="assets\/css\/san-pham\.css">/, '').replace(/\s*$/, '\n');
const header = cut('<a class="skip-link"', '<main id="main">').replace(/ aria-current="page"/g, '');
const footer = cut('<footer class="footer">', '<script src="assets/js/main.js"');
const DOMAIN = 'https://viettexuniform.vn/';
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

/* ---------- Mẫu sản phẩm theo danh mục ----------
   Trường: ma, mau (khóa lọc màu), mauHex, tenMau, slug, ten, anh (trong assets/img/san-pham/), w, h,
           kieu, phoi, phuHop, lead, moTa, meta, chatLieu */
const MAM_NON = [
  { ma: 'VT-MN-001', mau: 'kemnavy', mauHex: 'linear-gradient(90deg,#EFE6D2 50%,#1C2A4A 50%)', tenMau: 'Kem phối navy', slug: 'dong-phuc-mam-non-ao-polo-kem-phoi-navy-vt-mn-001',
    ten: 'Đồng phục mầm non áo polo kem phối navy', anh: 'dong-phuc-mam-non-ao-polo-kem-phoi-navy-vt-mn-001.webp', w: 1199, h: 1312,
    kieu: 'Áo polo cộc tay màu kem, cổ và bo tay navy viền trắng, nẹp 2 cúc navy; bé trai quần short navy cạp chun, bé gái chân váy xếp ly navy viền 2 sọc trắng.',
    phuHop: 'Trường mầm non song ngữ, quốc tế, mặc hằng ngày và dịp lễ',
    lead: 'Áo polo màu kem nhẹ nhàng phối cổ và bo tay navy, logo trường thêu ở ngực. Bé trai mặc quần short navy, bé gái chân váy xếp ly navy viền trắng – trang nhã, chỉn chu cho các bé.',
    moTa: 'Mẫu đồng phục mầm non VT-MN-001 kết hợp áo polo màu kem với cổ, bo tay navy viền trắng – phối màu kinh điển, sáng sủa mà vẫn sang. Bé trai mặc quần short navy cạp chun dễ tự mặc, bé gái mặc chân váy xếp ly navy có viền sọc trắng đồng bộ với cổ áo. Bộ đồng phục phù hợp trường mầm non song ngữ, quốc tế mặc hằng ngày và trong các dịp lễ.',
    meta: 'Đồng phục mầm non áo polo kem phối navy, quần short và chân váy xếp ly navy cho bé trai, bé gái. Thêu logo trường, thiết kế miễn phí. Gọi 0904 673 188.' },
  { ma: 'VT-MN-002', mau: 'xanhnhat', mauHex: '#BFDDF2', tenMau: 'Xanh nhạt', slug: 'dong-phuc-mam-non-ao-thun-xanh-nhat-vt-mn-002',
    ten: 'Đồng phục mầm non áo thun xanh nhạt quần short navy', anh: 'dong-phuc-mam-non-ao-thun-xanh-nhat-vt-mn-002.webp', w: 1122, h: 1402,
    kieu: 'Áo thun cổ tròn cộc tay màu xanh nhạt, viền cổ navy, logo in ngực trái; quần short navy cạp chun cho cả bé trai và bé gái.',
    phuHop: 'Mặc hằng ngày, giờ vận động, dã ngoại; trường mầm non, nhóm lớp tư thục',
    lead: 'Áo thun cổ tròn xanh nhạt mát mắt, viền cổ navy, logo in nhỏ ở ngực, đi cùng quần short navy cạp chun. Đơn giản, thoải mái để bé chạy nhảy cả ngày.',
    moTa: 'Mẫu đồng phục mầm non VT-MN-002 chọn kiểu áo thun cổ tròn màu xanh nhạt – kiểu dáng dễ mặc, dễ cởi, phù hợp các bé nhỏ tuổi. Viền cổ navy đồng bộ với quần short navy cạp chun tạo tổng thể gọn gàng. Bộ đồng phục phù hợp mặc hằng ngày, giờ vận động và các buổi dã ngoại của trường mầm non, nhóm lớp tư thục.',
    meta: 'Đồng phục mầm non áo thun cổ tròn xanh nhạt viền navy, quần short navy cạp chun, mềm mát cho bé vận động. In logo trường, thiết kế miễn phí. Gọi 0904 673 188.' },
  { ma: 'VT-MN-003', mau: 'navy', mauHex: '#1C2A4A', tenMau: 'Navy phối be', slug: 'dong-phuc-mam-non-ao-polo-navy-kaki-be-vt-mn-003',
    ten: 'Đồng phục mầm non áo polo navy quần váy kaki be', anh: 'dong-phuc-mam-non-ao-polo-navy-kaki-be-vt-mn-003.webp', w: 1199, h: 1312,
    kieu: 'Áo polo cộc tay navy, cổ và bo tay dệt sọc kem, nẹp 2 cúc; bé trai quần short kaki be, bé gái chân váy xếp ly kaki be.',
    phuHop: 'Trường mầm non quốc tế, song ngữ, phong cách học đường cổ điển',
    lead: 'Áo polo navy với cổ và bo tay dệt sọc kem, logo thêu ở ngực; bé trai quần short kaki be, bé gái chân váy xếp ly be. Phong cách học đường cổ điển, lịch sự.',
    moTa: 'Mẫu đồng phục mầm non VT-MN-003 lấy cảm hứng từ phong cách học đường cổ điển: áo polo navy có cổ và bo tay dệt sọc kem, kết hợp quần short và chân váy xếp ly kaki màu be. Gam navy – be bền màu, ít lộ bẩn, giúp các bé trông chững chạc mà vẫn đáng yêu. Bộ đồng phục phù hợp trường mầm non quốc tế, song ngữ.',
    meta: 'Đồng phục mầm non áo polo navy cổ sọc kem, quần short và chân váy xếp ly kaki be cho bé. Thêu logo trường, thiết kế miễn phí. Gọi 0904 673 188.' },
  { ma: 'VT-MN-004', mau: 'kemxanh', mauHex: 'linear-gradient(90deg,#EFE6D2 50%,#1F5A3A 50%)', tenMau: 'Kem phối xanh lá', slug: 'dong-phuc-mam-non-ao-polo-kem-phoi-xanh-la-vt-mn-004',
    ten: 'Đồng phục mầm non áo polo kem phối xanh lá', anh: 'dong-phuc-mam-non-ao-polo-kem-phoi-xanh-la-vt-mn-004.webp', w: 1199, h: 1312,
    kieu: 'Áo polo cộc tay màu kem, cổ, nẹp và bo tay xanh lá đậm; bé trai quần short xanh lá, bé gái chân váy xếp ly xanh lá viền 2 sọc kem.',
    phuHop: 'Trường mầm non theo phong cách xanh – thiên nhiên, mặc hằng ngày',
    lead: 'Áo polo kem phối cổ, nẹp và bo tay xanh lá đậm; quần short và chân váy xếp ly cùng tông xanh lá, viền sọc kem. Tươi mát, gần gũi thiên nhiên.',
    moTa: 'Mẫu đồng phục mầm non VT-MN-004 phối màu kem với xanh lá đậm – cặp màu tươi mát, gợi cảm giác thiên nhiên và an lành. Cổ, nẹp và bo tay xanh lá đồng bộ với quần short, chân váy xếp ly có viền sọc kem ở gấu. Bộ đồng phục phù hợp trường mầm non theo phong cách xanh, mặc hằng ngày.',
    meta: 'Đồng phục mầm non áo polo kem phối xanh lá, quần short và chân váy xếp ly xanh lá viền kem cho bé. Thêu logo trường, thiết kế miễn phí. Gọi 0904 673 188.' }
];
const CT_TRE_EM = { danhCho: 'Bé trai &amp; bé gái', chatLieu: 'Cá sấu cotton (tùy chọn: thun cotton, CVC; quần – váy kaki, tuyết mưa)', size: 'Size 1–6 (1–7 tuổi); may theo số đo khi cần',
  slots: ['Bé trai – mặt trước', 'Bé gái – mặt trước', 'Mặt sau áo', 'Cận cổ áo và logo', 'Cận chất vải, quần – váy'], sizeTitle: 'Hướng dẫn chọn size đồng phục mầm non',
  sizeTable: '<table><thead><tr><th>Size</th><th>1</th><th>2</th><th>3</th><th>4</th><th>5</th><th>6</th></tr></thead><tbody><tr><td>Độ tuổi</td><td>1–2</td><td>2–3</td><td>3–4</td><td>4–5</td><td>5–6</td><td>6–7</td></tr><tr><td>Chiều cao (cm)</td><td>80–90</td><td>90–100</td><td>100–108</td><td>108–115</td><td>115–122</td><td>122–130</td></tr><tr><td>Cân nặng (kg)</td><td>10–13</td><td>13–15</td><td>15–17</td><td>17–20</td><td>20–23</td><td>23–26</td></tr></tbody></table>' };

/* ---------- Danh sách danh mục ---------- */
const HS = ['dong-phuc-hoc-sinh.html', 'Đồng phục học sinh'];
const DM = [
  { slug: 'dong-phuc-hoc-sinh', ten: 'Đồng phục học sinh', nhom: 'hs', cha: null, mau: [], gop: ['VT-MN-001', 'VT-MN-002', 'VT-MN-003', 'VT-MN-004', 'VT-PL-009', 'VT-PL-007', 'VT-PL-008'] },
  { slug: 'dong-phuc-mam-non', ten: 'Đồng phục mầm non', nhom: 'hs', cha: HS, mau: MAM_NON, ct: CT_TRE_EM },
  { slug: 'dong-phuc-tieu-hoc', ten: 'Đồng phục tiểu học', nhom: 'hs', cha: HS, mau: [], ref: ['VT-PL-009', 'VT-MN-003', 'VT-MN-001', 'VT-PL-007'] },
  { slug: 'dong-phuc-thcs', ten: 'Đồng phục THCS', nhom: 'hs', cha: HS, mau: [], ref: ['VT-PL-009', 'VT-PL-007', 'VT-MN-003', 'VT-PL-005'] },
  { slug: 'dong-phuc-thpt', ten: 'Đồng phục THPT', nhom: 'hs', cha: HS, mau: [], ref: ['VT-PL-009', 'VT-PL-005', 'VT-PL-007', 'VT-PL-006'] },
  { slug: 'dong-phuc-the-duc', ten: 'Đồng phục thể dục', nhom: 'hs', cha: HS, mau: [], ref: ['VT-PL-007', 'VT-PL-008', 'VT-PL-002', 'VT-MN-002'] },
  { slug: 'dong-phuc-giao-vien', ten: 'Đồng phục giáo viên', nhom: 'hs', cha: HS, mau: [], ref: ['VT-PL-005', 'VT-PL-006', 'VT-PL-003', 'VT-PL-009'] },
  { slug: 'dong-phuc-sinh-vien', ten: 'Đồng phục sinh viên – áo lớp', nhom: 'hs', cha: null, mau: [], ref: ['VT-PL-009', 'VT-PL-007', 'VT-PL-008', 'VT-PL-002'] },
  { slug: 'dong-phuc-cong-so', ten: 'Đồng phục công sở', nhom: 'dn', cha: null, mau: [], ref: ['VT-PL-005', 'VT-PL-006', 'VT-PL-003', 'VT-PL-009'] },
  { slug: 'dong-phuc-nha-hang-khach-san', ten: 'Đồng phục nhà hàng – khách sạn – spa', nhom: 'dn', cha: null, mau: [], ref: ['VT-PL-004', 'VT-PL-003', 'VT-PL-009', 'VT-PL-002'] },
  { slug: 'bao-ho-lao-dong', ten: 'Quần áo bảo hộ lao động', nhom: 'dn', cha: null, mau: [], ref: ['VT-PL-005', 'VT-PL-004', 'VT-PL-006', 'VT-PL-002'] }
];
for (const d of DM) d.nd = JSON.parse(fs.readFileSync(path.join(ROOT, 'cong-cu/noi-dung-danh-muc', d.slug + '.json'), 'utf8'));
const POLO = { slug: 'ao-polo-dong-phuc', ten: 'Áo polo đồng phục', nhom: 'dn', nd: { heroImg: 'assets/img/ao-polo-dong-phuc.jpg' } };
const POLO_HTML = fs.readFileSync(path.join(ROOT, 'ao-polo-dong-phuc.html'), 'utf8');
const cardByCode = ma => { const m = MAM_NON.find(p => p.ma === ma); if (m) return card(m); const re = new RegExp('        <article class="p-card"[\\s\\S]*?<span class="p-code">' + ma + '</span>[\\s\\S]*?</article>'); const r = re.exec(POLO_HTML); if (!r) throw new Error('khong thay mau ' + ma); return r[0].replace(/<span class="p-badge">Mới<\/span>/, ''); };
const ALL = [...DM.slice(0, 9), POLO, ...DM.slice(9)];
const laXemTruoc = slug => XEM_TRUOC && DM.some(d => d.slug === slug) && (!CHI.length || CHI.includes(slug));
const href = slug => (laXemTruoc(slug) ? 'xem-truoc-' + slug : slug) + '.html';

const SIDE = [
  ['Học sinh – sinh viên', [['dong-phuc-mam-non', 'Đồng phục mầm non'], ['dong-phuc-tieu-hoc', 'Đồng phục tiểu học'], ['dong-phuc-thcs', 'Đồng phục THCS'], ['dong-phuc-thpt', 'Đồng phục THPT'], ['dong-phuc-the-duc', 'Đồng phục thể dục'], ['dong-phuc-giao-vien', 'Đồng phục giáo viên'], ['dong-phuc-sinh-vien', 'Sinh viên – áo lớp']]],
  ['Doanh nghiệp', [['dong-phuc-cong-so', 'Đồng phục công sở'], ['ao-polo-dong-phuc', 'Áo polo đồng phục'], ['dong-phuc-nha-hang-khach-san', 'Nhà hàng – khách sạn – spa'], ['bao-ho-lao-dong', 'Bảo hộ lao động']]]
];
const CHIPS = [['dong-phuc-hoc-sinh', 'Đồng phục học sinh'], ['dong-phuc-sinh-vien', 'Sinh viên – áo lớp'], ['dong-phuc-the-duc', 'Đồng phục thể dục'], ['dong-phuc-giao-vien', 'Đồng phục giáo viên'],
  ['dong-phuc-cong-so', 'Đồng phục công sở'], ['ao-polo-dong-phuc', 'Áo polo đồng phục'], ['dong-phuc-nha-hang-khach-san', 'Nhà hàng – khách sạn – spa'], ['bao-ho-lao-dong', 'Bảo hộ lao động']];

const crumbs = items => `<nav class="crumbs" aria-label="Breadcrumb"><ol>${items.map((c, i) => i === items.length - 1 ? `<li aria-current="page">${esc(c[1])}</li>` : `<li><a href="${c[0]}">${esc(c[1])}</a></li>`).join('')}</ol></nav>`;
const card = p => `        <article class="p-card" data-mau="${p.mau}">
          <a class="p-img" href="${p.slug}.html" tabindex="-1" aria-hidden="true"><span class="p-badge">Mới</span><img src="assets/img/san-pham/${p.anh}" alt="${esc(p.ten)}, mẫu ${p.ma}" width="${p.w}" height="${p.h}" loading="lazy"><span class="p-cta">Xem chi tiết</span></a>
          <div class="p-body">
            <span class="p-code">${p.ma}</span>
            <h3><a href="${p.slug}.html">${esc(p.ten)}</a></h3>
          </div>
        </article>`;
const slot = `        <div class="p-slot" aria-hidden="true">${ICON.plus}<strong>Mẫu mới sắp cập nhật</strong><span>Vị trí dành cho thiết kế tiếp theo</span></div>`;
const strip = (id, title, cards, hidden) => `<section class="seen-sec" id="${id}" aria-labelledby="${id}-tieu-de"${hidden ? ' data-seen hidden' : ''}>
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

function build(d) {
  const url = d.slug + '.html';
  const self = href(d.slug);
  const cr = [['index.html', 'Trang chủ'], ['san-pham.html', 'Sản phẩm'], ...(d.cha ? [[href('dong-phuc-hoc-sinh'), d.cha[1]]] : []), [self, d.ten]];
  const ten = d.ten.toLowerCase().replace(/thcs|thpt/g, m => m.toUpperCase());
  const n = d.mau.length;
  const mauKeys = [...new Set(d.mau.map(p => p.mau))];
  const related = [...ALL.filter(o => o !== d && o.nhom === d.nhom), ...ALL.filter(o => o !== d && o.nhom !== d.nhom)].slice(0, 8);
  const faqSchema = d.nd.faq.length ? [{ '@type': 'FAQPage', mainEntity: d.nd.faq.map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) }] : [];
  const schema = [
    { '@type': 'BreadcrumbList', itemListElement: cr.map((c, i) => ({ '@type': 'ListItem', position: i + 1, name: c[1], item: DOMAIN + (c[0] === 'index.html' ? '' : c[0].replace(/^xem-truoc-/, '')) })) },
    { '@type': 'CollectionPage', name: d.ten, url: DOMAIN + url, description: d.nd.desc,
      ...(n ? { mainEntity: { '@type': 'ItemList', itemListElement: d.mau.map((p, i) => ({ '@type': 'ListItem', position: i + 1, url: DOMAIN + p.slug + '.html', name: p.ten + ' ' + p.ma })) } } : {}) },
    ...faqSchema
  ];
  let body = `<section class="cat-top">
  <div class="container">
    ${crumbs(cr)}
    <div class="cat-title cat-title--center">
      <h1>${esc(d.ten)}</h1>
    </div>
    <nav class="cat-chips" aria-label="Danh mục sản phẩm">${CHIPS.map(c => `<a href="${href(c[0])}"${c[0] === d.slug || (d.cha && c[0] === 'dong-phuc-hoc-sinh') ? ' aria-current="page"' : ''}>${c[1]}</a>`).join('')}</nav>
  </div>
</section>

<section>
  <div class="container catalog">
    <aside class="cat-side" aria-label="Danh mục">
${SIDE.map(g => `      <h2>${g[0]}</h2>
      <ul>
${g[1].map(i => `        <li><a href="${href(i[0])}"${i[0] === d.slug ? ' aria-current="page"' : ''}>${i[1]}${i[0] === d.slug && n ? ` <small>${n}</small>` : ''}</a></li>`).join('\n')}
      </ul>`).join('\n')}
      <div class="side-call">Cần tư vấn ${esc(ten)}?<strong>${HOT}</strong><a href="lien-he.html#bao-gia" class="btn btn--primary">Nhận báo giá</a></div>
    </aside>

    <div>
      <div class="cat-toolbar">
        <span class="cat-count" aria-live="polite">${n ? n + ' mẫu' : d.gop ? d.gop.length + ' mẫu' : 'Thiết kế theo yêu cầu'}</span>
${mauKeys.length > 1 ? `        <div class="color-filter" role="group" aria-label="Lọc theo màu">
          <button type="button" class="cf" aria-pressed="true" data-mau="all">Tất cả</button>
${mauKeys.map(k => { const p = d.mau.find(o => o.mau === k); return `          <button type="button" class="cf" aria-pressed="false" data-mau="${k}"><i style="background:${p.mauHex}"></i>${p.tenMau}</button>`; }).join('\n')}
        </div>
` : ''}      </div>
      <div class="p-grid p-grid--tall">
${n ? d.mau.map(card).join('\n') : d.gop ? d.gop.map(cardByCode).join('\n') : ''}
      </div>${!n && d.ref ? `
      <div class="cat-empty">
        <img src="${d.nd.heroImg}" alt="${esc(d.ten)} – Viettex Uniform" width="1000" height="750" loading="lazy">
        <div>
          <h2>Thiết kế ${esc(ten)} theo yêu cầu</h2>
          <p>Mỗi trường, mỗi đơn vị có màu sắc và logo riêng, vì vậy Viettex Uniform thiết kế ${esc(ten)} theo nhận diện của Quý đơn vị: gửi logo, màu chủ đạo và số lượng – nhận bản thiết kế và báo giá miễn phí.</p>
          <ul class="checklist"><li>Lên mẫu theo logo, màu nhận diện – miễn phí</li><li>Gửi mẫu vải thật, may mẫu duyệt trước</li><li>Đủ size, đóng gói theo lớp hoặc phòng ban</li></ul>
          <a href="lien-he.html#bao-gia" class="btn btn--primary">Nhận thiết kế miễn phí</a>
        </div>
      </div>
      <h2 class="cat-sub">Mẫu đồng phục Viettex đã thiết kế – tham khảo kiểu dáng, phối màu</h2>
      <div class="p-grid p-grid--tall">
${d.ref.map(cardByCode).join('\n')}
      </div>` : ''}
      <div class="cat-help">
        <p>Chưa thấy mẫu ưng ý? Viettex thiết kế ${esc(ten)} theo yêu cầu của Quý đơn vị – miễn phí.</p>
        <a href="lien-he.html#bao-gia" class="btn btn--primary">Liên hệ tư vấn</a>
        <a href="tel:0904673188" class="btn btn--outline">${ICON.phone}${HOT}</a>
      </div>
    </div>
  </div>
</section>

<section class="section section--soft">
  <div class="container">
    <div class="seo-article seo-article--short prose collapsed" id="bai-viet">
      <p class="seo-lead">${esc(d.nd.lead)}</p>
${d.nd.bai.split('\n').map(l => '      ' + l).join('\n')}
    </div>
    <div class="seo-toggle"><button type="button" class="btn btn--outline" aria-expanded="false" aria-controls="bai-viet">Xem thêm nội dung</button></div>
  </div>
</section>
${strip('da-xem', 'Sản phẩm đã xem', '', true)}
${strip('lien-quan', 'Sản phẩm liên quan', related.map(o => `        <a class="seen-card" href="${href(o.slug)}"><span class="seen-img"><img src="${o.nd.heroImg}" alt="${esc(o.ten)}" width="1000" height="750" loading="lazy"></span><span class="seen-name">${esc(o.ten)}</span></a>`).join('\n'))}
`;
  // Link nội bộ trong bài viết trỏ sang bản xem trước khi đang xem trước
  body = body.replace(/\n      <div class="p-grid p-grid--tall">\s*<\/div>/, '');
  const bodyFixed = XEM_TRUOC ? body.replace(/href="([a-z-]+)\.html"/g, (m, s) => laXemTruoc(s) ? `href="xem-truoc-${s}.html"` : m) : body;
  return shell({ title: d.nd.title, desc: d.nd.desc, url, ogImage: d.nd.ogImage, schema, body: bodyFixed });
}

function shell(o) {
  return `<!DOCTYPE html>
<html lang="vi">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${esc(o.title)}</title>
  <meta name="description" content="${esc(o.desc)}">
  <link rel="canonical" href="${DOMAIN}${o.url}">
  <meta name="robots" content="${XEM_TRUOC ? 'noindex, nofollow' : 'index, follow'}">
  <meta name="theme-color" content="#0C284C">
  <meta property="og:type" content="website">
  <meta property="og:locale" content="vi_VN">
  <meta property="og:site_name" content="Viettex Uniform">
  <meta property="og:title" content="${esc(o.title)}">
  <meta property="og:description" content="${esc(o.desc)}">
  <meta property="og:url" content="${DOMAIN}${o.url}">
  <meta property="og:image" content="${DOMAIN}${o.ogImage}">
  <meta name="twitter:card" content="summary_large_image">

${headAssets}  <link rel="stylesheet" href="assets/css/san-pham.css">

  <!-- TODO Google Ads / Analytics: dán mã gtag.js (Google tag) của Quý đơn vị vào đây -->

  <script type="application/ld+json">
${JSON.stringify({ '@context': 'https://schema.org', '@graph': o.schema }, null, 2)}
  </script>
</head>
<body>
${XEM_TRUOC ? '<div class="preview-bar"><strong>BẢN XEM TRƯỚC CHỜ DUYỆT</strong> · Trang này chưa có trên website chính thức – trang đang chạy chưa thay đổi.</div>\n' : ''}${header}<main id="main">
${o.body}</main>

${footer}<script src="assets/js/main.js" defer></script>
<script src="assets/js/san-pham.js" defer></script>
</body>
</html>
`.split('href="#bao-gia"').join('href="lien-he.html#bao-gia"');
}

/* ---------- Trang chi tiết sản phẩm (giao diện như trang chi tiết áo polo) ---------- */
function buildChiTiet(d, p) {
  const ct = d.ct;
  const catHref = href(d.slug);
  const pc = [['index.html', 'Trang chủ'], ['san-pham.html', 'Sản phẩm'], ...(d.cha ? [[href('dong-phuc-hoc-sinh'), d.cha[1]]] : []), [catHref, d.ten], [p.slug + '.html', p.ma]];
  const full = `${p.ten} ${p.ma}`;
  const CONTACT = `lien-he.html?mau=${p.ma}#bao-gia`;
  const idx = d.mau.indexOf(p);
  const others = d.mau.length > 1 ? Array.from({ length: Math.min(4, d.mau.length - 1) }, (_, k) => d.mau[(idx + k + 1) % d.mau.length]) : [];
  const folder = `assets/img/san-pham/${p.ma.toLowerCase()}/`;
  const body = `<section class="pd-wrap">
  <div class="container">
    ${crumbs(pc)}
    <div class="pd">
${CT.gallery(ROOT, p, full, ICON)}

      <div class="pd-info">
        <h1>${esc(full)}</h1>
        <div class="pd-meta"><span>Mã số: <b>${p.ma}</b></span><span>Danh mục: <b><a href="${catHref}">${esc(d.ten)}</a></b></span><span>Dành cho: <b>${ct.danhCho}</b></span></div>
        <p class="pd-lead">${esc(p.lead)}</p>
        <ul class="pd-commit">
          <li>${ICON.pen}Thiết kế mẫu miễn phí</li>
          <li>${ICON.img}May mẫu duyệt trước</li>
          <li>${ICON.medal}Thêu, in logo theo yêu cầu</li>
          <li>${ICON.doc}Hợp đồng, hóa đơn VAT</li>
        </ul>
        <dl class="pd-specs">
          <div><dt>Chất liệu</dt><dd>${ct.chatLieu}</dd></div>
          <div><dt>Kiểu dáng</dt><dd>${esc(p.kieu)}</dd></div>
          <div><dt>Màu sắc</dt><dd><span class="sw" aria-hidden="true"><i style="background:${p.mauHex}"></i></span>${esc(p.tenMau)} (nhận đổi màu theo nhận diện của trường)</dd></div>
          <div><dt>Phù hợp</dt><dd>${esc(p.phuHop)}</dd></div>
          <div><dt>Size</dt><dd>${ct.size}</dd></div>
        </dl>
        <div class="pd-colors">
          <p>Các mẫu ${esc(d.ten.toLowerCase())} khác: <span>${d.mau.length} mẫu</span></p>
          <ul>${d.mau.map(o => `<li><a href="${o.slug}.html"${o === p ? ' aria-current="page"' : ''} title="${esc(o.tenMau)} – ${o.ma}"><img src="assets/img/san-pham/${o.anh}" alt="${esc(o.tenMau)} ${o.ma}" width="62" height="78" loading="lazy"></a></li>`).join('')}</ul>
        </div>
        <button type="button" class="size-btn" data-open="bang-size">${ICON.ruler}${ct.sizeTitle}</button>
        <div class="pd-actions">
          <a href="tel:0904673188" class="btn btn--outline">${ICON.phone}${HOT}</a>
          <a href="${CONTACT}" class="btn btn--primary">Liên hệ tư vấn</a>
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

${CT.chiTiet({ full, ma: p.ma, danhMuc: d.ten, danhMucHref: catHref, doiTuong: ct.danhCho, chatLieu: ct.chatLieu, kieu: p.kieu, mau: `${esc(p.tenMau)} (nhận đổi màu theo nhận diện của trường)`, phuHop: p.phuHop, size: ct.size, sizeHtml: ct.sizeTable, moTa: p.moTa, CONTACT, laTreEm: true })}${others.length ? `
<section class="pd-similar">
  <div class="container">
    <h2 class="pd-detail-title">Sản phẩm tương tự <a href="${catHref}">Xem tất cả →</a></h2>
    <div class="p-grid p-grid--tall">
${others.map(card).join('\n')}
    </div>
  </div>
</section>
` : ''}
<dialog class="size-modal" id="bang-size" aria-labelledby="bang-size-title">
  <div class="inner">
    <button type="button" class="modal-x" data-close aria-label="Đóng">&times;</button>
    <h2 id="bang-size-title">${ct.sizeTitle}</h2>
    <p class="pd-note">Bảng size tham khảo cho đơn tập thể – Viettex nhận may theo số đo riêng khi cần.</p>
    ${ct.sizeTable}
    <p style="font-size:.9rem;color:var(--muted)">Nếu chiều cao và cân nặng rơi vào hai size, hãy chọn size lớn hơn. Đơn tập thể: Viettex nhận lấy danh sách size cho từng bé. Hotline <a href="tel:0904673188"><strong>${HOT}</strong></a>.</p>
  </div>
</dialog>
<dialog class="img-modal" id="phong-anh" aria-label="Ảnh phóng to">
  <img src="assets/img/san-pham/${p.anh}" alt="${esc(full)} – ảnh phóng to" data-close>
</dialog>
`;
  const schema = [
    { '@type': 'BreadcrumbList', itemListElement: pc.map((c, i) => ({ '@type': 'ListItem', position: i + 1, name: c[1], item: DOMAIN + (c[0] === 'index.html' ? '' : c[0].replace(/^xem-truoc-/, '')) })) },
    CT.faqSchema({ ma: p.ma, laTreEm: true }),
    { '@type': 'Product', name: full, sku: p.ma, image: DOMAIN + 'assets/img/san-pham/' + p.anh, description: p.moTa, color: p.tenMau, category: d.ten, brand: { '@type': 'Brand', name: 'Viettex Uniform' } }
  ];
  return shell({ title: `${full} | Viettex Uniform`, desc: p.meta, url: p.slug + '.html', ogImage: 'assets/img/san-pham/' + p.anh, schema, body }).split('href="#bao-gia"').join(`href="${CONTACT}"`);
}

for (const d of DM) {
  if (CHI.length && !CHI.includes(d.slug)) continue;
  const f = (XEM_TRUOC ? 'xem-truoc-' : '') + d.slug + '.html';
  const html = build(d);
  fs.writeFileSync(path.join(ROOT, f), html);
  console.log('wrote', f, html.length);
  for (const p of d.mau) {
    const h = buildChiTiet(d, p);
    fs.writeFileSync(path.join(ROOT, p.slug + '.html'), h);
    console.log('wrote', p.slug + '.html', h.length);
  }
}
