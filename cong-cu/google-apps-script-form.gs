/**
 * NHẬN FORM BÁO GIÁ WEBSITE VIETTEX → GOOGLE SHEET + EMAIL
 *
 * Cách cài (khoảng 5 phút, làm 1 lần):
 * 1. Tạo Google Sheet mới, đặt tên "Viettex – Yêu cầu báo giá web".
 * 2. Trong Sheet: Tiện ích mở rộng → Apps Script. Xoá code mẫu, dán toàn bộ file này, bấm Lưu.
 * 3. Bấm Triển khai → Tùy chọn triển khai mới → Loại: Ứng dụng web.
 *    - Thực thi với tư cách: Tôi
 *    - Người có quyền truy cập: Bất kỳ ai
 *    Bấm Triển khai, cấp quyền, rồi sao chép "URL ứng dụng web" (dạng https://script.google.com/macros/s/.../exec).
 * 4. Mở assets/js/main.js trên website, dán URL đó vào:  var FORM_ENDPOINT = 'https://script.google.com/...';
 * 5. Tải main.js lên lại. Gửi thử 1 form trên web → kiểm tra Sheet có dòng mới và email báo.
 */
var EMAIL_NHAN = 'maymacviettex@gmail.com';
var COT = ['Thời gian', 'Họ tên', 'Số điện thoại', 'Đơn vị', 'Loại đồng phục', 'Số lượng', 'Ghi chú', 'Trang gửi'];

function doPost(e) {
  var p = (e && e.parameter) || {};
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
  if (sheet.getLastRow() === 0) sheet.appendRow(COT);
  var row = [new Date(), p.ho_ten || '', "'" + (p.so_dien_thoai || ''), p.don_vi || '', p.loai_dong_phuc || '', p.so_luong || '', p.ghi_chu || '', p.trang || ''];
  sheet.appendRow(row);
  try {
    MailApp.sendEmail(EMAIL_NHAN, 'Web Viettex: yêu cầu báo giá từ ' + (p.ho_ten || 'khách'),
      COT.slice(1).map(function (c, i) { return c + ': ' + String(row[i + 1]).replace(/^'/, ''); }).join('\n'));
  } catch (err) { /* hết hạn mức email: dữ liệu vẫn nằm trong Sheet */ }
  return ContentService.createTextOutput('ok');
}
