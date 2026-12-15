---
name: tdg-landing-page
description: Thiết kế, đánh giá hoặc triển khai landing page quà tặng TDG Tea / Trà Tâm Đạo từ catalogue. Dùng cho trang mobile, CTA, giỏ nhiều mẫu, chiết khấu, báo giá và Google Sheets của TDG.
---

# TDG Tea · Thiết kế landing page

Giúp người phụ trách mua quà chọn nhiều mẫu, hiểu giá và gửi một yêu cầu tư vấn. Viết bằng tiếng Việt tự nhiên. Phân biệt quy chuẩn thương hiệu với chính sách riêng từng chiến dịch.

## Chọn cách làm
- Review giao diện theo [thiết kế](references/design.md) và [kiểm thử](references/qa.md). Nêu lỗi theo mức ảnh hưởng, vị trí, bằng chứng và cách sửa. Không tự triển khai khi người dùng chỉ hỏi nguyên nhân.
- Khi chỉnh trang có sẵn, kiểm tra nhánh, thay đổi chưa lưu, nguồn giá và luồng gửi hiện hành. Sửa đúng nguồn trong dự án. Bản đang được duyệt có ưu tiên cao hơn mẫu kèm skill.
- Khi tạo trang mới, đọc quy chuẩn, xem [ảnh mobile](references/mobile.png), đối chiếu catalogue và yêu cầu mới. Chạy node scripts/create.cjs <thu-muc-moi> từ thư mục skill. Mẫu tại assets/starter là bản Tết 2027 V9.2 đã tách kết nối thật. Chỉ chỉnh bản sao.
- Khi đổi ưu đãi, catalogue, CTA hoặc form, đọc [nghiệp vụ](references/campaign.md). Làm rõ cơ sở tính và khoảng chưa quy định khi chúng ảnh hưởng đến số tiền khách trả.
- Khi làm Google Sheets, Vercel hoặc đo chuyển đổi, đọc [vận hành](references/operations.md). Không tự nối chiến dịch mới vào nơi nhận lead cũ.

## Trước khi giao
Kiểm tra theo [bảng nghiệm thu](references/qa.md) phù hợp với thay đổi. Báo đường dẫn, phiên bản, phần đã đo, phần mô phỏng và giới hạn. Chỉ xuất bản, gửi dữ liệu hoặc thay cấu hình bên ngoài khi được phép. Tách kết quả thiết kế khỏi số liệu kinh doanh.
