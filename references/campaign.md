# Mẫu chiến dịch Tết 2027 · V9.2

Chỉ áp dụng số liệu sau khi làm đúng chiến dịch. Khi chuyển sang Trung thu hoặc dịp khác, đối chiếu brief mới với catalogue, giá, phí, số lượng, thời hạn, quyền ảnh và CTA. Giữ nguyên các quyết định đã chốt nếu chỉ sửa chi tiết. Đánh dấu thông tin chưa duyệt trong bản nháp nội bộ.

## Nội dung mẫu
- Tâm Đạo · Tết 2027
- Quà Tết doanh nghiệp / Mang dấu ấn riêng
- Chiết khấu ngay 30% cho đơn từ 5 triệu
- 16 mẫu quà từ 686.000đ/bộ. In logo từ 10 bộ · Miễn phí thiết kế.
- CTA “Nhận báo giá doanh nghiệp”, “Xem bộ sưu tập”, “Thêm vào giỏ”, “Nhận thiết kế miễn phí”, “Nhận báo giá miễn phí”.
- Sản xuất dự kiến 10–15 ngày tùy số lượng. Có hóa đơn VAT. Hỗ trợ giao hàng miễn phí theo điều kiện. Miễn thiết kế mockup, xác nhận phí in riêng.

## Chính sách
Tổng giá niêm yết mỗi đơn bằng tổng đơn giá nhân số lượng trên mọi mẫu. Áp dụng duy nhất một mức cho toàn bộ tiền quà, trước phí in. Không suy ngược từ thực trả. Phân biệt mốc logo tính theo bộ và chiết khấu tính theo tiền.

| Tổng triệu đồng | Cấp | Giảm |
|---|---|---|
| Dưới 5 | Giá niêm yết | 0% |
| [5,10) | Khách sỉ | 30% |
| [10,30) | Đại lý | 40% |
| [30,100) | Đại lý cấp 1 | 45% |
| [100,200) | Nhà phân phối mức 1 | 50% |
| [200,300) | Nhà phân phối mức 2 | 55% |
| Từ 300 | Báo giá riêng | Không tự tính |

Dưới 5 triệu hiện số tiền còn thiếu. Khi chưa chọn mẫu chỉ có số lượng, để trống giá. Không xác nhận khách đã chọn in logo khi chỉ vừa đủ điều kiện. Hiện giá gốc, giảm và giá sau giảm ở giỏ, form, Zalo và trang cảm ơn.

## Bản đồ thay đổi
- public/catalog.js dùng đơn vị nghìn đồng, public/pricing.js và API dùng đồng. Giữ SKU duy nhất. Trong public/index.html kiểm tra images, heroPhotos, danh sách slide, nhóm đối tượng, mô tả loại theo chỉ số, giá từ, số mẫu và bộ lọc. Đổi khóa tet27biz khi đổi danh mục vì giỏ lưu theo chỉ số.
- Đổi chính sách ở pricing.js, điều kiện trong api/lead.js, nội dung SEO, Hero, chi tiết, FAQ, form, giỏ, Zalo, cam-on.html, công thức sheets/discount.gs và tests. Cập nhật cả tab Chiết khấu đã có bằng bản sao kiểm thử trước. Không chạy lại hàm tạo tab để ghi đè dữ liệu.
- Tìm năm cũ, tên mùa, địa chỉ, ngưỡng trong HTML, JS, Apps Script và ảnh. Không thay số hàng loạt vì có giá trị CSS và SKU trùng.
