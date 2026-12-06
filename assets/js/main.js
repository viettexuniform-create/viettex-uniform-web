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
        if (!valid) ok = false;
      });
      if (!ok) { var first = form.querySelector('.invalid input, .invalid select'); if (first) first.focus(); return; }

      var btn = form.querySelector('button[type="submit"]');
      if (btn) { btn.disabled = true; btn.textContent = 'Đang gửi...'; }

      /* ============================================================
         TODO: KẾT NỐI NƠI NHẬN DỮ LIỆU FORM
         Thay FORM_ENDPOINT bằng địa chỉ thật (Google Apps Script,
         Formspree, Getform, hoặc API website của bạn).
         Khi để trống, form chỉ chuyển sang trang cảm ơn, KHÔNG lưu dữ liệu.
         ============================================================ */
      var FORM_ENDPOINT = '';
      var done = function () { window.location.href = 'cam-on.html'; };

      if (!FORM_ENDPOINT) { done(); return; }
      fetch(FORM_ENDPOINT, { method: 'POST', body: new FormData(form) })
        .then(done)
        .catch(function () {
          alert('Gửi chưa thành công. Vui lòng gọi hotline để được hỗ trợ ngay.');
          if (btn) { btn.disabled = false; btn.textContent = 'Nhận báo giá'; }
        });
    });
  });
})();
