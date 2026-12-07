# Sơ đồ trang website Viettex Uniform (cập nhật 07/12/2026)

Tài liệu này là việc **"tìm web đối thủ, tham khảo danh mục, bố cục"** và **"lên danh sách nội dung, sơ đồ trang"** trong sheet *Tổng hợp VIETTEX → 0.Các công việc cần làm*.

## 1. Học từ đối thủ: dongphucphuongthao.vn

| Hạng mục | Phương Thảo làm gì | Viettex áp dụng |
|---|---|---|
| Menu | Mega menu "Đồng phục công sở" chia 4 nhóm: Công sở, Ngành dịch vụ, Kỹ thuật, Khác | Menu 2 cấp, **Học sinh – Sinh viên đứng đầu**, rồi Doanh nghiệp |
| Trang danh mục | Mỗi loại một URL riêng `/dong-phuc-{loai}/` (vest, sơ mi, nhà hàng, khách sạn, spa, bảo hộ…) → bắt nhiều từ khoá | Mỗi cấp học / ngành một trang riêng (10 trang mới) |
| Nội dung SEO | Trang danh mục có bài viết dài (H2/H3), vải, quy trình, báo giá | Mỗi trang có: hạng mục may, bảng vải, quy trình 6 bước, hỏi đáp (FAQ schema) |
| Blog | `/tin-tuc/` chia Kiến thức · Tư vấn · Xu hướng, khoảng 200+ bài | Trang **Cẩm nang** + 2 bài đầu tiên |
| Sản phẩm | ~240 trang mẫu có mã (PL014…), không ghi giá, nút "Liên hệ tư vấn" | Đã có **Thiết kế mới** có mã mẫu VT-…, nút "Báo giá mẫu này" |
| Chuyển đổi | Hotline đầu trang, nút nổi Gọi/Zalo/Messenger, popup form, form cuối trang | Đã có: hotline, nút nổi Zalo/Gọi, thanh dưới trên điện thoại, form báo giá ở mọi trang |
| Trang chủ | Banner → danh mục → sản phẩm nổi bật → mới nhất → logo khách hàng → form | Giữ bố cục hiện tại; **cần bổ sung logo khách hàng thật** |

**Khoảng trống của đối thủ = cơ hội của Viettex:** Phương Thảo **không có danh mục đồng phục học sinh, mầm non, sinh viên/áo lớp** (chỉ có vài bài blog). Viettex lấy học sinh – sinh viên làm mũi nhọn nên đã làm trang riêng cho từng cấp học để chiếm các từ khoá này.

Điểm yếu đối thủ nên tránh: URL trùng/đánh số (`/7909/`, `-2`), sitemap trộn http/https, mã mẫu bị bỏ trống.

## 2. Sơ đồ trang mới

```
Trang chủ (index.html)
├── HỌC SINH – SINH VIÊN  (mũi nhọn)
│   ├── Đồng phục học sinh – trang tổng (dong-phuc-hoc-sinh.html)
│   ├── Theo cấp học
│   │   ├── Mầm non .............. dong-phuc-mam-non.html        (mới)
│   │   ├── Tiểu học ............. dong-phuc-tieu-hoc.html       (mới)
│   │   ├── THCS ................. dong-phuc-thcs.html           (mới)
│   │   └── THPT ................. dong-phuc-thpt.html           (mới)
│   └── Theo nhu cầu
│       ├── Đồng phục thể dục .... dong-phuc-the-duc.html        (mới)
│       ├── Đồng phục giáo viên .. dong-phuc-giao-vien.html      (mới)
│       └── Sinh viên – áo lớp ... dong-phuc-sinh-vien.html      (mới)
├── DOANH NGHIỆP
│   ├── Tất cả sản phẩm (san-pham.html)
│   ├── Đồng phục công sở ........ dong-phuc-cong-so.html
│   ├── Áo polo – áo thun ........ ao-polo-dong-phuc.html        (mới)
│   ├── Nhà hàng – khách sạn – spa dong-phuc-nha-hang-khach-san.html (mới)
│   └── Bảo hộ lao động .......... bao-ho-lao-dong.html          (mới)
├── Thiết kế mới (thiet-ke-moi.html) – cập nhật mỗi ngày
├── Cẩm nang (kien-thuc.html)                                     (mới)
│   ├── Cách chọn vải đồng phục học sinh                          (mới)
│   └── Quy trình may đồng phục cho nhà trường                    (mới)
├── Giới thiệu (gioi-thieu.html)
├── Liên hệ – báo giá (lien-he.html) → Cảm ơn (cam-on.html)
└── Chính sách (chinh-sach.html)
```

Mỗi trang danh mục mới gồm: breadcrumb → tiêu đề + form báo giá (chọn sẵn loại đồng phục) → hạng mục may → mẫu thiết kế mới cùng nhóm (tự lấy từ "Thiết kế mới") → vì sao chọn → bảng chất liệu → quy trình 6 bước → hỏi đáp → danh mục liên quan → nút báo giá/Zalo.

## 3. Nội dung cần bổ sung (theo thứ tự ưu tiên)

1. **Ảnh thật** cho từng cấp học (mầm non, tiểu học, THCS, THPT, thể dục, giáo viên, áo lớp). Hiện dùng ảnh minh hoạ; `dong-phuc-the-duc.html` dùng tạm ảnh áo polo, `dong-phuc-giao-vien.html` dùng tạm ảnh sơ mi nữ công sở.
2. **Logo + tên trường/doanh nghiệp đã may** (có đồng ý) – đối thủ dùng mục này làm điểm tin cậy chính.
3. **Bảng size học sinh theo độ tuổi** của xưởng → làm bài Cẩm nang "Bảng size đồng phục học sinh".
4. Bài Cẩm nang tiếp theo (gợi ý, mỗi tuần 1–2 bài): xu hướng đồng phục học sinh năm học mới; 20 ý tưởng áo lớp; chọn vải polo CVC/TC/cotton; đồng phục công sở nữ theo ngành.
5. Khi có nhiều mẫu thật: cân nhắc trang riêng cho từng mẫu (như đối thủ) để lên Google Hình ảnh.
6. Có thể thêm sau: đồng phục áo khoác/hoodie học sinh, đồng phục bệnh viện, vest công sở – mỗi cái một trang nếu Viettex nhận làm.

## 4. Gợi ý nhóm quảng cáo Google Ads

| Nhóm từ khoá | Trang đích |
|---|---|
| đồng phục mầm non, may đồng phục mầm non | dong-phuc-mam-non.html |
| đồng phục tiểu học / THCS / THPT / cấp 2 / cấp 3 | trang cấp học tương ứng |
| áo lớp, đồng phục lớp, áo khoa, đồng phục sinh viên | dong-phuc-sinh-vien.html |
| đồng phục thể dục học sinh | dong-phuc-the-duc.html |
| đồng phục giáo viên | dong-phuc-giao-vien.html |
| may áo polo đồng phục công ty | ao-polo-dong-phuc.html |
| đồng phục nhà hàng / khách sạn / spa | dong-phuc-nha-hang-khach-san.html |
| quần áo bảo hộ lao động | bao-ho-lao-dong.html |
