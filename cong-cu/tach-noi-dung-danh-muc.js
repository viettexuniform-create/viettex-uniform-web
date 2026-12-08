// Chạy MỘT LẦN: tách nội dung bài viết từ các trang danh mục cũ ra cong-cu/noi-dung-danh-muc/<slug>.json
// (sau khi trang đã chuyển sang giao diện mới thì không chạy lại – sửa nội dung trực tiếp trong file .json)
const fs = require('fs'); const path = require('path');
const ROOT = process.argv[2]; const slugs = process.argv.slice(3);
const txt = s => s.replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
for (const slug of slugs) {
  const s = fs.readFileSync(path.join(ROOT, slug + '.html'), 'utf8').replace(/\r\n/g, '\n');
  if (s.includes('seo-article')) { console.log(slug, '– đã là giao diện mới, bỏ qua (không ghi đè nội dung .json)'); continue; }
  const title = (s.match(/<title>([^<]*)<\/title>/) || [])[1];
  const desc = (s.match(/<meta name="description" content="([^"]*)"/) || [])[1];
  const ogImage = ((s.match(/<meta property="og:image" content="https:\/\/viettexuniform\.vn\/([^"]*)"/) || [])[1]) || 'assets/img/og-image.jpg';
  const main = s.slice(s.indexOf('<main id="main">'), s.indexOf('</main>'));
  const lead = txt((main.match(/<p class="hero-lead">([\s\S]*?)<\/p>/) || [])[1] || '');
  const heroImg = (main.match(/<div class="hero-media"><img src="([^"]*)"/) || [])[1] || '';
  const faq = [];
  let out = '';
  for (const m of main.matchAll(/<section([^>]*)>([\s\S]*?)<\/section>/g)) {
    const attrs = m[1]; let x = m[2];
    if (/hero|quote-section|data-tk-section/.test(attrs)) continue;
    if (/<h2[^>]*>Danh mục liên quan<\/h2>/.test(x)) continue;
    x = x.replace(/<aside[\s\S]*?<\/aside>/g, '')
      .replace(/<svg[\s\S]*?<\/svg>/g, '')
      .replace(/<span class="eyebrow">[\s\S]*?<\/span>/g, '')
      .replace(/<div class="cat-links">[\s\S]*?<\/div>/g, '')
      .replace(/<a [^>]*class="(?:btn|link-arrow)[^"]*"[^>]*>[\s\S]*?<\/a>/g, '')
      .replace(/<div class="media"[\s\S]*?<\/div>/g, '');
    x = x.replace(/<(article|div) class="(?:product-card|feature)[^"]*">([\s\S]*?)<\/\1>/g, (_, t, b) => {
      const h = (b.match(/<h3>([\s\S]*?)<\/h3>/) || [])[1] || ''; const p = (b.match(/<p>([\s\S]*?)<\/p>/) || [])[1] || '';
      return `<li><strong>${h.trim()}:</strong> ${p.trim()}</li>`;
    });
    x = x.replace(/<li class="reveal"><h3>([\s\S]*?)<\/h3><p>([\s\S]*?)<\/p><\/li>/g, '<li><strong>$1:</strong> $2</li>')
      .replace(/<ol class="steps">/g, '<ol>');
    x = x.replace(/<details[^>]*><summary>([\s\S]*?)<\/summary><div>([\s\S]*?)<\/div><\/details>/g, (_, q, a) => { faq.push({ q: txt(q), a: txt(a) }); return `<h3>${q.trim()}</h3><p>${a.trim()}</p>`; });
    x = x.replace(/<div class="grid[^"]*">\s*((?:<li>[\s\S]*?<\/li>\s*)+)<\/div>/g, '<ul>$1</ul>');
    x = x.replace(/<\/?(div|article|section)[^>]*>/g, '')
      .replace(/ class="reveal"| style="[^"]*"/g, '')
      .replace(/<p>\s*<\/p>/g, '')
      .split('\n').map(l => l.trim()).filter(Boolean).join('\n');
    out += x + '\n';
  }
  const data = { title, desc, ogImage, heroImg, lead, faq, bai: out.trim() };
  fs.writeFileSync(path.join(ROOT, 'cong-cu/noi-dung-danh-muc', slug + '.json'), JSON.stringify(data, null, 2));
  console.log(slug, 'faq', faq.length, 'bai', out.length);
}
