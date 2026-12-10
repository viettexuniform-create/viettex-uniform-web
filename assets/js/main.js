/* VIETTEX – main.js */
(function () {
  document.documentElement.classList.add("js");
  // Menu mobile
  var toggle = document.querySelector('.nav-toggle');
  var nav = document.querySelector('.nav');
  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  }

  // Ảnh chưa có -> hiện khung chờ có ghi chú (xem data-label)
  document.querySelectorAll('.media img').forEach(function (img) {
    var mark = function () { img.parentElement.classList.add('missing'); };
    if (img.complete && img.naturalWidth === 0) mark();
    img.addEventListener('error', mark);
  });

  // Hiệu ứng xuất hiện khi cuộn
  var items = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
      });
    }, { threshold: 0.12 });
    items.forEach(function (el) { io.observe(el); });
  } else {
    items.forEach(function (el) { el.classList.add('in'); });
  }


  // Trang liên hệ: điền sẵn mã mẫu khi bấm "Báo giá mẫu này" (?mau=VT-...)
  var mau = new URLSearchParams(location.search).get("mau");
  var note = document.getElementById("q-note");
  if (mau && note && /^[A-Za-z0-9-]{2,20}$/.test(mau)) note.value = "Tôi quan tâm mẫu " + mau + ". ";

  // Nút có data-note: điền sẵn nội dung yêu cầu vào form (vd. "Đặt lịch khảo sát")
  document.querySelectorAll('[data-note]').forEach(function (a) {
    a.addEventListener('click', function () {
      if (note) { note.value = a.getAttribute('data-note'); setTimeout(function () { var n = document.getElementById('q-name'); (n || note).focus({ preventScroll: true }); }, 400); }
    });
  });

  // Năm bản quyền
  document.querySelectorAll('[data-year]').forEach(function (el) { el.textContent = new Date().getFullYear(); });

  // Form báo giá: kiểm tra dữ liệu rồi chuyển sang trang cảm ơn (đo chuyển đổi Google Ads)
  document.querySelectorAll('form[data-quote-form]').forEach(function (form) {
    form.addEventListener('submit', function (ev) {
      ev.preventDefault();
      var ok = true;
      form.querySelectorAll('[required]').forEach(function (input) {
        var field = input.closest('.field');
        var valid = input.value.trim() !== '';
        if (valid && input.type === 'tel') valid = /^(0|\+84)[0-9\s.]{8,12}$/.test(input.value.trim());
        if (field) field.classList.toggle('invalid', !valid);
        input.setAttribute('aria-invalid', valid ? 'false' : 'true');
        if (!valid) ok = false;
      });
      if (!ok) { var first = form.querySelector('.invalid input, .invalid select'); if (first) first.focus(); return; }

      var btn = form.querySelector('button[type="submit"]');
      if (btn) { btn.disabled = true; btn.textContent = 'Đang gửi...'; }

      /* ============================================================
         NƠI NHẬN DỮ LIỆU FORM
         Dán địa chỉ Web App của Google Apps Script vào FORM_ENDPOINT
         (hướng dẫn: cong-cu/google-apps-script-form.gs). Dữ liệu sẽ ghi
         vào Google Sheet và gửi email báo cho Viettex.
         Khi để trống: khách được mời gửi qua email / Zalo / gọi điện,
         không chuyển sang trang cảm ơn để tránh mất yêu cầu.
         ============================================================ */
      var FORM_ENDPOINT = '';
      var reset = function () { if (btn) { btn.disabled = false; btn.textContent = 'Nhận báo giá'; } };
      var data = new FormData(form);
      data.append('trang', location.pathname.split('/').pop() || 'index.html');

      if (!FORM_ENDPOINT) {
        var lines = [];
        form.querySelectorAll('input, select, textarea').forEach(function (el) {
          if (!el.name || !el.value.trim()) return;
          var lab = form.querySelector('label[for="' + el.id + '"]');
          lines.push((lab ? lab.textContent.replace('*', '').trim() : el.name) + ': ' + el.value.trim());
        });
        var text = 'Yêu cầu báo giá đồng phục\n' + lines.join('\n');
        var mail = 'mailto:maymacviettex@gmail.com?subject=' + encodeURIComponent('Yêu cầu báo giá đồng phục') + '&body=' + encodeURIComponent(text);
        if (navigator.clipboard) navigator.clipboard.writeText(text).catch(function () {});
        var box = form.querySelector('.form-fallback') || document.createElement('div');
        box.className = 'form-fallback';
        box.setAttribute('role', 'status');
        box.innerHTML = '<p><strong>Gần xong!</strong> Bấm một trong các nút dưới đây để gửi yêu cầu tới Viettex Uniform (nội dung đã được sao chép sẵn):</p>' +
          '<a class="btn btn--primary btn--block" href="' + mail + '">Gửi qua email</a>' +
          '<a class="btn btn--outline btn--block" href="https://zalo.me/0904673188" target="_blank" rel="noopener">Gửi qua Zalo 0904 673 188</a>' +
          '<a class="btn btn--outline btn--block" href="tel:0904673188">Gọi ngay 0904 673 188</a>';
        form.appendChild(box);
        reset();
        return;
      }
      var fail = function () {
        alert('Gửi chưa thành công. Vui lòng gọi hotline 0904 673 188 hoặc nhắn Zalo để được hỗ trợ ngay.');
        reset();
      };
      fetch(FORM_ENDPOINT, { method: 'POST', body: data, mode: 'no-cors' })
        .then(function (res) {
          // Google Apps Script trả về phản hồi "opaque" (không đọc được) khi gửi thành công ở chế độ no-cors
          if (res.type === 'opaque' || res.ok) window.location.href = 'cam-on.html';
          else fail();
        })
        .catch(fail);
    });
  });
})();
