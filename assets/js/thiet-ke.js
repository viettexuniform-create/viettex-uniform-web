/* VIETTEX – hiển thị "Thiết kế mới" từ assets/data/thiet-ke-moi.js */
(function () {
  var NHOM = {
    'hoc-sinh': 'Học sinh', 'sinh-vien': 'Sinh viên', 'cong-so': 'Công sở',
    'polo': 'Áo polo', 'dich-vu': 'Ngành dịch vụ', 'bao-ho': 'Bảo hộ lao động'
  };
  var data = (window.VIETTEX_DESIGNS || []).slice().sort(function (a, b) {
    return (b.ngay || '').localeCompare(a.ngay || '');
  });
  var today = new Date(); today.setHours(0, 0, 0, 0);

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function fmtDate(d) {
    var p = (d || '').split('-'); return p.length === 3 ? p[2] + '/' + p[1] + '/' + p[0] : '';
  }
  function isNew(d) {
    var t = new Date(d); if (isNaN(t)) return false;
    return (today - t) / 86400000 <= 3;
  }
  function card(item, idx) {
    return '<article class="design-card reveal in">' +
      (item.link ? '<a class="design-open" href="' + esc(item.link) + '" aria-label="Xem chi tiết ' + esc(item.ten) + '">' : '<button type="button" class="design-open" data-idx="' + idx + '" aria-label="Xem chi tiết ' + esc(item.ten) + '">') +
        '<div class="media design-media" data-label="Ảnh: ' + esc(item.anh) + '">' +
          '<img src="' + esc(item.anh) + '" alt="' + esc(item.ten) + '" loading="lazy" width="800" height="1000">' +
          (isNew(item.ngay) ? '<span class="badge-new">Mới</span>' : '') +
          (item.demo ? '<span class="badge-demo">Ảnh minh hoạ</span>' : '') +
        '</div>' +
        '<div class="body">' +
          '<div class="design-meta"><span class="tag">' + esc(NHOM[item.nhom] || item.nhom) + '</span><time datetime="' + esc(item.ngay) + '">' + fmtDate(item.ngay) + '</time></div>' +
          '<h3>' + esc(item.ten) + '</h3>' +
          '<span class="design-code">Mã: ' + esc(item.ma) + '</span>' +
        '</div>' +
      (item.link ? '</a>' : '</button>') + '</article>';
  }
  function markMissing(root) {
    root.querySelectorAll('.media img').forEach(function (img) {
      var mark = function () { img.parentElement.classList.add('missing'); };
      if (img.complete && img.naturalWidth === 0) mark();
      img.addEventListener('error', mark);
    });
  }

  /* ---------- Hộp xem chi tiết ---------- */
  var modal;
  function openModal(item) {
    if (!modal) {
      modal = document.createElement('dialog');
      modal.className = 'design-modal';
      document.body.appendChild(modal);
      modal.addEventListener('click', function (e) { if (e.target === modal || e.target.closest('.modal-close')) modal.close(); });
    }
    var quote = 'lien-he.html?mau=' + encodeURIComponent(item.ma) + '#bao-gia';
    modal.innerHTML =
      '<div class="modal-inner">' +
        '<button type="button" class="modal-close" aria-label="Đóng">×</button>' +
        '<div class="media modal-media" data-label="Ảnh: ' + esc(item.anh) + '"><img src="' + esc(item.anh) + '" alt="' + esc(item.ten) + '"></div>' +
        '<div class="modal-body">' +
          '<span class="eyebrow">' + esc(NHOM[item.nhom] || item.nhom) + ' · ' + fmtDate(item.ngay) + '</span>' +
          '<h2>' + esc(item.ten) + '</h2>' +
          '<p class="design-code">Mã mẫu: <strong>' + esc(item.ma) + '</strong></p>' +
          (item.mo_ta ? '<p>' + esc(item.mo_ta) + '</p>' : '') +
          (item.chat_lieu ? '<p><strong>Chất liệu gợi ý:</strong> ' + esc(item.chat_lieu) + '</p>' : '') +
          (item.demo ? '<p class="form-note" style="text-align:left">Ảnh minh hoạ – thiết kế thực tế được may theo logo và màu của Quý đơn vị.</p>' : '') +
          '<div class="hero-cta" style="margin-top:20px">' +
            '<a class="btn btn--primary" href="' + quote + '">Báo giá mẫu này</a>' +
            '<a class="btn btn--outline" href="https://zalo.me/0904673188" target="_blank" rel="noopener">Hỏi qua Zalo</a>' +
          '</div>' +
        '</div>' +
      '</div>';
    markMissing(modal);
    modal.showModal();
  }
  document.addEventListener('click', function (e) {
    var btn = e.target.closest('button.design-open');
    if (btn) openModal(data[+btn.getAttribute('data-idx')]);
  });

  /* ---------- Trang chủ: 6 mẫu mới nhất ---------- */
  var home = document.getElementById('tk-home');
  if (home) {
    var n = +home.getAttribute('data-limit') || 6;
    home.innerHTML = data.slice(0, n).map(function (it, i) { return card(it, i); }).join('');
    markMissing(home);
  }

  /* ---------- Trang danh mục: mẫu mới theo nhóm (data-tk-nhom="hoc-sinh") ---------- */
  document.querySelectorAll('[data-tk-nhom]').forEach(function (box) {
    var nhom = box.getAttribute('data-tk-nhom');
    var lim = +box.getAttribute('data-limit') || 4;
    var list = data.filter(function (d) { return d.nhom === nhom; }).slice(0, lim);
    var wrap = box.closest('[data-tk-section]');
    if (!list.length) { if (wrap) wrap.hidden = true; return; }
    box.innerHTML = list.map(function (it) { return card(it, data.indexOf(it)); }).join('');
    markMissing(box);
  });

  /* ---------- Trang Thiết kế mới: lọc + xem thêm ---------- */
  var grid = document.getElementById('tk-grid');
  if (grid) {
    var PAGE = 12, shown = PAGE, current = 'all';
    var filterBox = document.getElementById('tk-filter');
    var more = document.getElementById('tk-more');
    var count = document.getElementById('tk-count');
    var params = new URLSearchParams(location.search);
    if (params.get('nhom') && NHOM[params.get('nhom')]) current = params.get('nhom');

    var used = {}; data.forEach(function (d) { used[d.nhom] = (used[d.nhom] || 0) + 1; });
    var chips = [['all', 'Tất cả (' + data.length + ')']];
    Object.keys(NHOM).forEach(function (k) { if (used[k]) chips.push([k, NHOM[k] + ' (' + used[k] + ')']); });
    filterBox.innerHTML = chips.map(function (c) {
      return '<button type="button" class="chip" data-nhom="' + c[0] + '">' + c[1] + '</button>';
    }).join('');

    var render = function () {
      var list = [];
      data.forEach(function (d, i) { if (current === 'all' || d.nhom === current) list.push(i); });
      grid.innerHTML = list.length
        ? list.slice(0, shown).map(function (i) { return card(data[i], i); }).join('')
        : '<p class="empty">Chưa có thiết kế trong nhóm này. Liên hệ để nhận mẫu thiết kế riêng miễn phí.</p>';
      markMissing(grid);
      more.hidden = list.length <= shown;
      if (count) count.textContent = list.length + ' thiết kế';
      filterBox.querySelectorAll('.chip').forEach(function (b) {
        b.setAttribute('aria-pressed', b.getAttribute('data-nhom') === current ? 'true' : 'false');
      });
    };
    filterBox.addEventListener('click', function (e) {
      var b = e.target.closest('.chip'); if (!b) return;
      current = b.getAttribute('data-nhom'); shown = PAGE; render();
      var u = new URL(location.href);
      if (current === 'all') u.searchParams.delete('nhom'); else u.searchParams.set('nhom', current);
      history.replaceState(null, '', u);
    });
    more.addEventListener('click', function () { shown += PAGE; render(); });
    render();

    // Dữ liệu có cấu trúc cho Google (danh sách sản phẩm)
    var ld = document.createElement('script');
    ld.type = 'application/ld+json';
    ld.textContent = JSON.stringify({
      '@context': 'https://schema.org', '@type': 'ItemList', name: 'Thiết kế đồng phục mới – Viettex Uniform',
      itemListElement: data.slice(0, 30).map(function (d, i) {
        return { '@type': 'ListItem', position: i + 1, item: {
          '@type': 'ImageObject', name: d.ten + ' (' + d.ma + ')', description: d.mo_ta || d.ten,
          contentUrl: new URL(d.anh, location.href).href, datePublished: d.ngay } };
      })
    });
    document.head.appendChild(ld);
  }
})();
