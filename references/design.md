# Hệ thống thiết kế TDG

## Ngôn ngữ và bố cục
Viết cho người mua quà doanh nghiệp cần duyệt ngân sách. Dùng “bộ” xuyên suốt, giá Việt Nam dạng 686.000đ/bộ. Đưa lợi ích và điều kiện lên cùng màn hình. Không tạo khan hiếm, lời chứng thực hay quan hệ đối tác chưa được xác nhận.

1. Header gọn 56px trên mobile, biểu tượng + Tâm Đạo, giỏ hàng ẩn badge 0. Desktop có điều hướng và hotline.
2. Hero gồm nhãn mùa, H1 hai nhịp, ưu đãi, ảnh thật, giá từ, điều kiện in logo, một nút chính và liên kết xem mẫu. Ở 320–390px xuống dòng chủ động sau con số ưu đãi. Xem mobile.png. Desktop chữ trái ảnh phải.
3. Bốn lợi ích ngắn, lưới 2×2. Tránh lặp Hero. Danh mục có lọc nhóm người nhận, khoảng giá, xóa lọc, số kết quả và mở rộng.
4. Ảnh quà cùng tỉ lệ, giữ trọn hộp, logo, màu trà. Tên có chỗ cho hai dòng, giá và CTA thẳng hàng. Bấm ảnh xem chi tiết, bấm thêm chuyển thành bộ tăng giảm. Không có so sánh.
5. Khối in logo nền đỏ trầm, ảnh thật và tiêu đề champagne. Ảnh BIDV chỉ minh họa. Dùng đúng quyền và ngữ cảnh. Tiếp đến chọn quà, nhận báo giá, duyệt thiết kế, sản xuất và giao.
6. Form, câu chuyện trà Việt, FAQ về ngưỡng giá, phí in, giao hàng, VAT và chân trang. Đối chiếu liên hệ với https://tdgtea.com/pages/contact khi phát hành.
7. Thanh dưới đổi từ gọi/Zalo/báo giá sang xem giỏ có số mẫu và số bộ. Tránh che Hero, CTA thiết kế, hộp thoại, bàn phím, form, footer và vùng an toàn iPhone.

## Màu và chữ
| Vai trò | Giá trị |
|---|---|
| Nền, thẻ, khối tóm tắt | #FBFAF7, #FFFFFF, #F6E9E6 |
| Chữ chính, phụ | #1D1D1F, #605C59 |
| CTA, tương tác, chữ trên đỏ | #781923, #942935, #F3D69E |
| Tiêu đề | Noto Serif Display, H1 khoảng 30–34px mobile và 52–60px desktop, line-height 1.18 |
| Thân bài, số, nút | Be Vietnam Pro, 16px, phụ 14px, giá 17px semibold |

Giữ font và giấy phép đi cùng. Dùng lề 16px, khe cột 12px, nhịp 4/8/12/16/24/32, khoảng cách khối 56–64px mobile. Điều chỉnh H1 khi hẹp để không cắt dấu. Nút thêm dạng viên 36px với vùng chạm 44px. Nút gửi rộng toàn khung cao 52px. Dùng SVG currentColor cho mũi tên chéo, tránh emoji iOS. Đặt meta color-scheme light và CSS color-scheme: only light trên cả ba trang. Giữ phần chân trang tối có chủ đích. Hỗ trợ giảm chuyển động, chữ lớn, focus rõ và tương phản văn bản thường 4,5:1.
