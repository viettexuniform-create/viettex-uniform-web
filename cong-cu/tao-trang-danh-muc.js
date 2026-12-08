// Sinh các trang danh mục (công sở, mầm non, tiểu học…) theo giao diện trang Áo polo đồng phục.
//   node cong-cu/tao-trang-danh-muc.js .             -> ghi đè trang chính thức (dong-phuc-*.html, bao-ho-lao-dong.html)
//   node cong-cu/tao-trang-danh-muc.js . xem-truoc   -> chỉ ghi bản xem trước xem-truoc-<tên>.html (noindex)
// Nội dung bài giới thiệu: cong-cu/noi-dung-danh-muc/<tên>.json (sửa trực tiếp ở đó).
// Thêm mẫu: điền vào mảng "mau" của danh mục bên dưới (cùng trường dữ liệu với mẫu áo polo); ảnh đặt ở assets/img/san-pham/.
const fs = require('fs');
const path = require('path');
const ROOT = process.argv[2];
const XEM_TRUOC = process.argv[3] === 'xem-truoc';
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
  plus: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><rect x="3" y="3" width="18" height="18" rx="3"/><path d="M12 8v8M8 12h8"/></svg>'
};

/* ---------- Danh sách danh mục ---------- */
const HS = ['dong-phuc-hoc-sinh.html', 'Đồng phục học sinh'];
const DM = [
  { slug: 'dong-phuc-hoc-sinh', ten: 'Đồng phục học sinh', nhom: 'hs', cha: null, mau: [] },
  { slug: 'dong-phuc-mam-non', ten: 'Đồng phục mầm non', nhom: 'hs', cha: HS, mau: [] },
  { slug: 'dong-phuc-tieu-hoc', ten: 'Đồng phục tiểu học', nhom: 'hs', cha: HS, mau: [] },
  { slug: 'dong-phuc-thcs', ten: 'Đồng phục THCS', nhom: 'hs', cha: HS, mau: [] },
  { slug: 'dong-phuc-thpt', ten: 'Đồng phục THPT', nhom: 'hs', cha: HS, mau: [] },
  { slug: 'dong-phuc-the-duc', ten: 'Đồng phục thể dục', nhom: 'hs', cha: HS, mau: [] },
  { slug: 'dong-phuc-giao-vien', ten: 'Đồng phục giáo viên', nhom: 'hs', cha: HS, mau: [] },
  { slug: 'dong-phuc-sinh-vien', ten: 'Đồng phục sinh viên – áo lớp', nhom: 'hs', cha: null, mau: [] },
  { slug: 'dong-phuc-cong-so', ten: 'Đồng phục công sở', nhom: 'dn', cha: null, mau: [] },
  { slug: 'dong-phuc-nha-hang-khach-san', ten: 'Đồng phục nhà hàng – khách sạn – spa', nhom: 'dn', cha: null, mau: [] },
  { slug: 'bao-ho-lao-dong', ten: 'Quần áo bảo hộ lao động', nhom: 'dn', cha: null, mau: [] }
];
for (const d of DM) d.nd = JSON.parse(fs.readFileSync(path.join(ROOT, 'cong-cu/noi-dung-danh-muc', d.slug + '.json'), 'utf8'));
const POLO = { slug: 'ao-polo-dong-phuc', ten: 'Áo polo đồng phục', nhom: 'dn', nd: { heroImg: 'assets/img/ao-polo-dong-phuc.jpg' } };
const ALL = [...DM.slice(0, 9), POLO, ...DM.slice(9)];
const href = slug => (XEM_TRUOC && DM.some(d => d.slug === slug) ? 'xem-truoc-' + slug : slug) + '.html';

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
  const body = `<section class="cat-top">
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
        <span class="cat-count" aria-live="polite">${n ? n + ' mẫu' : 'Mẫu đang được cập nhật'}</span>
${mauKeys.length > 1 ? `        <div class="color-filter" role="group" aria-label="Lọc theo màu">
          <button type="button" class="cf" aria-pressed="true" data-mau="all">Tất cả</button>
${mauKeys.map(k => { const p = d.mau.find(o => o.mau === k); return `          <button type="button" class="cf" aria-pressed="false" data-mau="${k}"><i style="background:${p.mauHex}"></i>${p.tenMau}</button>`; }).join('\n')}
        </div>
` : ''}      </div>
      <div class="p-grid p-grid--tall">
${d.mau.map(card).join('\n')}${n ? '\n' : ''}${Array.from({ length: n ? 4 : 8 }, () => slot).join('\n')}
      </div>
      <div class="cat-help">
        <p>Chưa thấy mẫu ưng ý? Viettex thiết kế ${esc(ten)} theo yêu cầu của bạn – miễn phí.</p>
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
  const bodyFixed = XEM_TRUOC ? body.replace(/href="([a-z-]+)\.html"/g, (m, s) => DM.some(x => x.slug === s) ? `href="xem-truoc-${s}.html"` : m) : body;
  return `<!DOCTYPE html>
<html lang="vi">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${esc(d.nd.title)}</title>
  <meta name="description" content="${esc(d.nd.desc)}">
  <link rel="canonical" href="${DOMAIN}${url}">
  <meta name="robots" content="${XEM_TRUOC ? 'noindex, nofollow' : 'index, follow'}">
  <meta name="theme-color" content="#0C284C">
  <meta property="og:type" content="website">
  <meta property="og:locale" content="vi_VN">
  <meta property="og:site_name" content="Viettex Uniform">
  <meta property="og:title" content="${esc(d.nd.title)}">
  <meta property="og:description" content="${esc(d.nd.desc)}">
  <meta property="og:url" content="${DOMAIN}${url}">
  <meta property="og:image" content="${DOMAIN}${d.nd.ogImage}">
  <meta name="twitter:card" content="summary_large_image">

${headAssets}  <link rel="stylesheet" href="assets/css/san-pham.css">

  <!-- TODO Google Ads / Analytics: dán mã gtag.js (Google tag) của bạn vào đây -->

  <script type="application/ld+json">
${JSON.stringify({ '@context': 'https://schema.org', '@graph': schema }, null, 2)}
  </script>
</head>
<body>
${XEM_TRUOC ? '<div class="preview-bar"><strong>BẢN XEM TRƯỚC CHỜ DUYỆT</strong> · Giao diện mới cho trang danh mục – trang đang chạy chưa thay đổi.</div>\n' : ''}${header}<main id="main">
${bodyFixed}</main>

${footer}<script src="assets/js/main.js" defer></script>
<script src="assets/js/san-pham.js" defer></script>
</body>
</html>
`.split('href="#bao-gia"').join('href="lien-he.html#bao-gia"');
}

for (const d of DM) {
  const f = (XEM_TRUOC ? 'xem-truoc-' : '') + d.slug + '.html';
  const html = build(d);
  fs.writeFileSync(path.join(ROOT, f), html);
  console.log('wrote', f, html.length);
}
