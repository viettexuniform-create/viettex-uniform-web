# Website Viettex Uniform – Hướng dẫn

Website HTML tĩnh, chạy trên mọi hosting (cPanel, Netlify, Vercel, GitHub Pages...). Tải toàn bộ thư mục này lên thư mục gốc của tên miền **viettexuniform.vn**.

## Các trang
| Trang | Vai trò |
|---|---|
| `index.html` | Trang chủ – kiêm trang đích Google Ads chung |
| `dong-phuc-hoc-sinh.html` | Trang đích Ads + SEO cho **đồng phục học sinh** (sản phẩm mũi nhọn) |
| `dong-phuc-mam-non.html`, `dong-phuc-tieu-hoc.html`, `dong-phuc-thcs.html`, `dong-phuc-thpt.html` | Trang đích theo **cấp học** |
| `dong-phuc-the-duc.html`, `dong-phuc-giao-vien.html`, `dong-phuc-sinh-vien.html` | Thể dục, giáo viên, **sinh viên – áo lớp** |
| `dong-phuc-cong-so.html` | Trang đích Ads + SEO cho **đồng phục công sở** |
| `ao-polo-dong-phuc.html`, `dong-phuc-nha-hang-khach-san.html`, `bao-ho-lao-dong.html` | Trang đích nhóm **doanh nghiệp** |
| `kien-thuc.html` + bài viết | **Cẩm nang** (blog): kiến thức, tư vấn, xu hướng |
| `thiet-ke-moi.html` | **Thiết kế mới mỗi ngày** – lưới mẫu, lọc theo nhóm, bấm xem chi tiết và “Báo giá mẫu này” |
| `them-thiet-ke.html` | Công cụ nội bộ để đăng mẫu mới (không hiện trên Google) |
| `san-pham.html` | Danh mục 6 dòng sản phẩm |
| `gioi-thieu.html` | Giới thiệu, pháp nhân, quy trình – tăng uy tín |
| `lien-he.html` | Liên hệ, form báo giá, bản đồ |
| `cam-on.html` | Trang cảm ơn sau khi gửi form (dùng để đo chuyển đổi Ads, không cho Google index) |
| `chinh-sach.html` | Bảo hành, đổi size, bảo mật |

Thông tin doanh nghiệp lấy từ Google Sheet "Tổng hợp VIETTEX" (sheet 1). Màu và logo lấy từ `D:\VIETTEX` (bộ màu đã duyệt 12/2026, logo khách chọn).

## Đăng thiết kế mới mỗi ngày
1. Mở `them-thiet-ke.html` (bấm đúp file, hoặc mở địa chỉ ten-mien/them-thiet-ke.html nếu đã tải lên).
2. Điền tên, nhóm, chất liệu, mô tả, chọn ảnh → **Thêm vào danh sách**. Ảnh tự cắt khung dọc 4:5, rộng 800 px, nén nhẹ, mã mẫu tự tăng (VT-HS-001, VT-HS-002…).
3. Chép ảnh vừa tải về vào `assets/img/thiet-ke/`.
4. Bấm **Tải file danh sách** → chép đè `assets/data/thiet-ke-moi.js`.
5. Tải 2 file lên hosting. Trang chủ tự hiện 8 mẫu mới nhất; mẫu đăng trong 3 ngày có nhãn “Mới”.
- 6 mẫu hiện có là **ảnh minh hoạ** (nhãn “Ảnh minh hoạ”). Khi đã có thiết kế thật, tích ô “Xoá các mẫu minh hoạ” trước khi tải file danh sách.
- Nút “Báo giá mẫu này” mở trang Liên hệ và điền sẵn mã mẫu vào form.

## Hình ảnh theo phong cách viettexuniform.vn
- Trang chủ và Giới thiệu hiện **banner gốc của Viettex** (học sinh sơ mi trắng – cà vạt navy, nhà máy, áo polo). Banner đã được lưu thành `assets/img/banner-viettex.jpg` và `banner-viettex-vuong.jpg`, nên không phụ thuộc web cũ.
- Các con số 15+ năm, 20.000 m²+ nhà máy, 500+ nhân sự, 1.000+ khách hàng lấy từ banner đó.
- Ảnh học sinh đã đổi sang tông sơ mi trắng – cà vạt/quần tối màu cho giống banner.

## Lưu ý về tên miền
`viettexuniform.vn` hiện đang chạy **cổng đặt mua đồng phục học sinh** (đã thông báo Bộ Công Thương). Nếu đưa website này lên cùng tên miền, cần bên quản trị web cũ giữ lại các trang đặt hàng/chính sách, và đổi link “Phụ huynh đặt hàng online” (đầu trang, chân trang) sang địa chỉ cổng đặt hàng mới. Nếu dùng tên miền khác, tìm–thay `viettexuniform.vn/` trong các file (trừ link đặt hàng và banner).

## Việc cần làm trước khi chạy thật
1. **Ảnh**: hiện đang dùng **ảnh mẫu miễn phí từ Unsplash** (giấy phép Unsplash: dùng thương mại miễn phí, không bắt buộc ghi nguồn; chân trang vẫn ghi "Một số hình ảnh minh hoạ: Unsplash"). Đây **không phải sản phẩm của Viettex** – hãy thay dần bằng ảnh thật, giữ nguyên tên file, ảnh ngang khoảng 1000×750 px, ≤ 200 KB. Ưu tiên thay trước: `nha-xuong.jpg` và `doi-ngu.jpg` (đang đặt cạnh nội dung nói về xưởng và đội ngũ của Viettex), rồi `dong-phuc-hoc-sinh.jpg`, `og-image.jpg` (1200×630, ảnh hiện khi chia sẻ Facebook/Zalo).

   Nguồn từng ảnh (mở `https://images.unsplash.com/<mã>` để xem): 
   | File | Mã ảnh Unsplash |
   |---|---|
   | dong-phuc-hoc-sinh.jpg, og-image.jpg | **Ảnh Viettex** – cắt từ banner viettexuniform.vn |
   | hoc-sinh-thpt.jpg | **Ảnh Viettex** – cắt từ banner viettexuniform.vn |
   | hoc-sinh-thcs.jpg | photo-1633307459333-2206a5e4b751 |
   | hoc-sinh-tieu-hoc.jpg | photo-1724660683879-fc8f5eb46b42 |
   | hoc-sinh-mam-non.jpg | photo-1722347600659-729caa6b10e2 |
   | dong-phuc-sinh-vien.jpg | photo-1780893006073-2f914b1ae832 |
   | dong-phuc-cong-so.jpg | photo-1711385533003-39857ecc5e89 |
   | cong-so-vest.jpg | photo-1736939666674-9e481e249366 |
   | cong-so-so-mi-nu.jpg | photo-1659353212171-dfddcc9e7c98 |
   | cong-so-quan-vay.jpg | photo-1650784854534-cdb3bc19108c |
   | cong-so-so-mi-nam.jpg | photo-1603252109612-24fa03d145c8 |
   | ao-polo-dong-phuc.jpg | **Ảnh Viettex** – cắt từ banner viettexuniform.vn |
   | dong-phuc-dich-vu.jpg | photo-1779591211588-f0302902a53f |
   | bao-ho-lao-dong.jpg | photo-1528953030358-b0c7de371f1f |
   | nha-xuong.jpg | **Ảnh Viettex** – cắt từ banner viettexuniform.vn |
| banner-viettex.jpg, banner-viettex-vuong.jpg | **Banner Viettex** – bản sao từ viettexuniform.vn (ngang cho máy tính, vuông cho điện thoại) |
   | doi-ngu.jpg | photo-1673201229733-69d19c5c4a87 |
2. **Ô viền nét đứt màu nâu** (class `todo`) là chỗ cần số liệu/nội dung thật: số lượng tối thiểu, thời gian sản xuất, đánh giá khách hàng, thời hạn bảo hành. Sửa xong thì xoá `class="todo"`. Chỉ đăng đánh giá và logo khách hàng **thật, đã được đồng ý**.
3. **Form báo giá**: mở `assets/js/main.js`, điền `FORM_ENDPOINT` (ví dụ Google Apps Script ghi vào Google Sheet, Formspree, Getform). Khi để trống, form chỉ chuyển sang trang cảm ơn và **không lưu dữ liệu**.
4. **Google Ads / Analytics**: dán Google tag (gtag.js) vào chỗ ghi chú `TODO Google Ads` trong `<head>` của mọi trang; dán mã sự kiện chuyển đổi vào `cam-on.html`.
5. **Zalo**: nút Zalo đang trỏ `zalo.me/0904673188`. Kiểm tra số này đã mở Zalo.
6. **Bản đồ**: trang Liên hệ đang nhúng bản đồ tìm theo tên "Viettex Uniform". Nên thay bằng mã nhúng chính thức từ Google Maps → Chia sẻ → Nhúng bản đồ.
7. **Mạng xã hội**: khi có link Fanpage, YouTube, LinkedIn thì thêm vào footer và vào mục `sameAs` trong khối JSON-LD ở `index.html`.
8. Sau khi lên mạng: khai báo website và gửi `sitemap.xml` trong Google Search Console; tạo/xác minh Google Business Profile cùng tên, địa chỉ, số điện thoại như trên web.

## Gợi ý chạy Google Ads
- Nhóm quảng cáo "đồng phục học sinh", "may đồng phục học sinh Hà Nội" → `dong-phuc-hoc-sinh.html`
- Nhóm "đồng phục công sở", "may áo sơ mi đồng phục" → `dong-phuc-cong-so.html`
- Nhóm chung "xưởng may đồng phục", "may đồng phục theo yêu cầu" → `index.html`
- Muốn thêm trang đích mới (ví dụ áo polo): nhân bản `dong-phuc-cong-so.html`, đổi `<title>`, `description`, `canonical`, `h1`, nội dung, rồi thêm vào `sitemap.xml`.

## Thêm ảnh cho trang chi tiết sản phẩm (khung 6 ảnh)
Mỗi mẫu polo có thư mục riêng: `assets/img/san-pham/vt-pl-002/` … `vt-pl-005/` (xem `README.txt` trong từng thư mục).
- Đặt ảnh tên `2.jpg` (áo nam – mặt trước), `3.jpg` (áo nữ – mặt trước), `4.jpg` (mặt sau), `5.jpg` (cận cổ và bo tay), `6.jpg` (cận chất vải, logo). Nhận cả .webp, .png.
- Ảnh dọc tỷ lệ 5:7, khuyên dùng 1000 × 1400 px, dưới 300 KB.
- Trang tự hiện ảnh, không cần sửa code. Ô chưa có ảnh hiện khung "Ảnh đang được cập nhật".
- Khi đăng chính thức, nếu muốn ẩn các ô trống: thêm `data-hide-empty` vào thẻ `<div class="pd-gallery" ...>`.
- Các trang danh mục/chi tiết polo được tạo bằng `node cong-cu/tao-trang-polo.js .` (sửa danh sách mẫu trong file rồi chạy lại).
