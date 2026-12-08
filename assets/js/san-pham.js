/* VIETTEX – san-pham.js: lọc màu, bài viết thu gọn, bảng size, phóng ảnh, chia sẻ */
(function () {
  // Lọc mẫu theo màu (trang danh mục)
  var filters = document.querySelectorAll('.cf');
  var count = document.querySelector('.cat-count');
  filters.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var c = btn.getAttribute('data-mau');
      filters.forEach(function (b) { b.setAttribute('aria-pressed', b === btn ? 'true' : 'false'); });
      var n = 0;
      document.querySelectorAll('.p-grid .p-card').forEach(function (card) {
        var show = c === 'all' || card.getAttribute('data-mau') === c;
        card.hidden = !show;
        if (show) n++;
      });
      document.querySelectorAll('.p-grid .p-slot').forEach(function (s) { s.hidden = c !== 'all'; });
      if (count) count.textContent = n + ' mẫu';
    });
  });

  // Bài viết SEO: thu gọn / mở rộng
  var art = document.querySelector('.seo-article');
  var tog = document.querySelector('.seo-toggle button');
  if (art && tog) {
    tog.addEventListener('click', function () {
      var collapsed = art.classList.toggle('collapsed');
      tog.textContent = collapsed ? 'Xem thêm nội dung' : 'Thu gọn';
      tog.setAttribute('aria-expanded', collapsed ? 'false' : 'true');
      if (collapsed) art.scrollIntoView({ block: 'start' });
    });
  }

  // Mở / đóng hộp thoại (bảng size, phóng ảnh)
  document.querySelectorAll('[data-open]').forEach(function (btn) {
    var dlg = document.getElementById(btn.getAttribute('data-open'));
    if (!dlg || typeof dlg.showModal !== 'function') return;
    btn.addEventListener('click', function () { dlg.showModal(); });
  });
  document.querySelectorAll('dialog').forEach(function (dlg) {
    dlg.addEventListener('click', function (e) { if (e.target === dlg || e.target.closest('[data-close]')) dlg.close(); });
  });

  // Sao chép link
  var copy = document.querySelector('[data-copy-link]');
  if (copy) {
    copy.addEventListener('click', function () {
      var done = function () { copy.setAttribute('title', 'Đã sao chép'); copy.classList.add('ok'); };
      if (navigator.clipboard) navigator.clipboard.writeText(location.href).then(done); else done();
    });
  }
  var fb = document.querySelector('[data-share-fb]');
  if (fb) fb.href = 'https://www.facebook.com/sharer/sharer.php?u=' + encodeURIComponent(location.href);
})();
