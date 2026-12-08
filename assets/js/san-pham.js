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

  // Khung ảnh 6 ô (trang chi tiết)
  // Ảnh 2–6 lấy từ thư mục data-folder, tên 2.jpg … 6.jpg (nhận cả .webp, .png, .jpeg).
  // Ô chưa có ảnh hiện khung "đang cập nhật"; thêm data-hide-empty vào .pd-gallery để ẩn các ô trống.
  var gal = document.querySelector('.pd-gallery');
  if (gal) {
    var folder = gal.getAttribute('data-folder');
    var altBase = gal.getAttribute('data-alt') || '';
    var thumbs = [].slice.call(gal.querySelectorAll('.pd-thumb'));
    var mainBtn = gal.querySelector('.pd-main');
    var mainImg = mainBtn.querySelector('img');
    var empty = gal.querySelector('.pd-empty');
    var counter = gal.querySelector('.pd-counter');
    var zoomImg = document.querySelector('#phong-anh img');
    var srcs = thumbs.map(function (t) { var i = t.querySelector('img'); return i ? i.getAttribute('src') : null; });
    var cur = 0;
    var EXT = ['jpg', 'webp', 'png', 'jpeg'];

    var show = function (idx) {
      var list = thumbs.filter(function (t) { return !t.hidden; });
      if (!list.length) return;
      idx = (idx + list.length) % list.length;
      var t = list[idx];
      var k = thumbs.indexOf(t);
      cur = idx;
      thumbs.forEach(function (x) { var on = x === t; x.classList.toggle('is-active', on); x.setAttribute('aria-selected', on ? 'true' : 'false'); });
      if (srcs[k]) {
        mainImg.src = srcs[k];
        mainImg.alt = altBase + ' – ' + t.getAttribute('data-label');
        if (zoomImg) zoomImg.src = srcs[k];
        mainBtn.hidden = false; empty.hidden = true;
      } else {
        empty.querySelector('strong').textContent = 'Ô ảnh ' + t.getAttribute('data-n') + ': ' + t.getAttribute('data-label');
        empty.querySelector('code').textContent = folder + t.getAttribute('data-n') + '.jpg';
        mainBtn.hidden = true; empty.hidden = false;
      }
      if (counter) counter.textContent = (idx + 1) + ' / ' + list.length;
    };

    thumbs.forEach(function (t) {
      t.addEventListener('click', function () { show(thumbs.filter(function (x) { return !x.hidden; }).indexOf(t)); });
      if (!t.classList.contains('is-empty')) return;
      var n = t.getAttribute('data-n');
      var tryExt = function (e) {
        if (e >= EXT.length) { if (gal.hasAttribute('data-hide-empty')) { t.hidden = true; show(0); } return; }
        var probe = new Image();
        var url = folder + n + '.' + EXT[e];
        probe.onload = function () {
          srcs[thumbs.indexOf(t)] = url;
          t.classList.remove('is-empty');
          t.innerHTML = '<img src="' + url + '" alt="" width="80" height="112">';
          if (t.classList.contains('is-active')) show(cur);
        };
        probe.onerror = function () { tryExt(e + 1); };
        probe.src = url;
      };
      tryExt(0);
    });
    gal.querySelector('.pd-prev').addEventListener('click', function () { show(cur - 1); });
    gal.querySelector('.pd-next').addEventListener('click', function () { show(cur + 1); });
    // Vuốt trên điện thoại
    var x0 = null;
    gal.querySelector('.pd-stage').addEventListener('touchstart', function (e) { x0 = e.touches[0].clientX; }, { passive: true });
    gal.querySelector('.pd-stage').addEventListener('touchend', function (e) {
      if (x0 === null) return;
      var dx = e.changedTouches[0].clientX - x0;
      if (Math.abs(dx) > 40) show(cur + (dx < 0 ? 1 : -1));
      x0 = null;
    });
  }

  // Sản phẩm đã xem: trang chi tiết ghi lại (tối đa 10 mẫu, lưu trên trình duyệt của khách)
  var KEY = 'viettex-da-xem';
  var readSeen = function () { try { return JSON.parse(localStorage.getItem(KEY)) || []; } catch (e) { return []; } };
  if (gal) {
    try {
      var h1 = document.querySelector('.pd-info h1, main h1');
      var first = gal.querySelector('.pd-thumb img');
      var u = location.pathname.split('/').pop();
      if (h1 && first && u) {
        var list = readSeen().filter(function (x) { return x.u !== u; });
        list.unshift({ u: u, t: h1.textContent.trim(), i: first.getAttribute('src') });
        localStorage.setItem(KEY, JSON.stringify(list.slice(0, 10)));
      }
    } catch (e) { /* trình duyệt chặn lưu trữ: bỏ qua */ }
  }
  var seenSec = document.querySelector('[data-seen]');
  if (seenSec) {
    var seen = readSeen();
    if (seen.length) {
      var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
      seenSec.querySelector('.seen-strip').innerHTML = seen.map(function (x) {
        return '<a class="seen-card seen-card--sp" href="' + esc(x.u) + '"><span class="seen-img"><img src="' + esc(x.i) + '" alt="' + esc(x.t) + '" width="1060" height="1484" loading="lazy"></span><span class="seen-name">' + esc(x.t) + '</span></a>';
      }).join('');
      seenSec.hidden = false;
    }
  }
  // Nút ‹ › của các dải sản phẩm (ẩn khi không cần cuộn)
  document.querySelectorAll('.seen-sec').forEach(function (sec) {
    var strip = sec.querySelector('.seen-strip');
    var nav = sec.querySelector('.seen-nav');
    var step = function (d) { strip.scrollBy({ left: d * strip.clientWidth * 0.8, behavior: 'smooth' }); };
    sec.querySelector('.seen-prev').addEventListener('click', function () { step(-1); });
    sec.querySelector('.seen-next').addEventListener('click', function () { step(1); });
    var upd = function () { nav.hidden = strip.scrollWidth <= strip.clientWidth + 2; };
    upd();
    window.addEventListener('resize', upd);
  });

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
