# TDG Tea · Landing Page

Skill Codex dành cho thiết kế và kiểm thử landing page quà tặng doanh nghiệp của Trà Tâm Đạo. Bản 1.0 kèm mẫu Tết 2027 V9.2, giỏ nhiều mẫu, tính chiết khấu và tích hợp Google Sheets.

![Giao diện mobile và giỏ hàng](references/mobile.png)

## Dùng với Codex

Sao chép thư mục kho mã vào ~/.codex/skills/tdg-landing-page rồi mở phiên Codex mới. Ví dụ yêu cầu

> $tdg-landing-page Rà soát trang quà Tết trên mobile và kiểm tra các ngưỡng chiết khấu.

## Tạo dự án độc lập

Chạy từ thư mục gốc với Node.js 24. Chọn tên thư mục đích chưa tồn tại.

~~~sh
node scripts/create.cjs ../tdg-campaign
cd ../tdg-campaign
node --test
python -m http.server 8080 --bind 127.0.0.1 --directory public
~~~

Mở http://127.0.0.1:8080/ để xem giao diện tĩnh. Bản mẫu không kết nối bảng nhận lead thật. Trước khi phát hành, kiểm tra thông tin liên hệ, quyền sử dụng hình ảnh, chính sách giá, xử lý dữ liệu và cấu hình riêng cho chiến dịch.

## Tài liệu

- [Hướng dẫn skill](SKILL.md)
- [Thiết kế](references/design.md)
- [Chính sách chiến dịch mẫu](references/campaign.md)
- [Google Sheets và Vercel](references/operations.md)
- [Kiểm thử](references/qa.md)
- [Giấy phép font](assets/starter/public/FONT-LICENSES.txt)
