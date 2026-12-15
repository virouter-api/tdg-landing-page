# Vận hành mẫu

## Chạy thử
Node 24, không cần npm install. Từ thư mục dự án chạy node --test. Xem giao diện tĩnh bằng python -m http.server 8080 --bind 127.0.0.1 --directory public và mở http://127.0.0.1:8080/. Mở file trực tiếp sẽ thiếu script dùng đường dẫn từ gốc. Chế độ tĩnh không có API. Không thực sự gửi Zalo khi thử.

## Google Sheets
1. Dùng bảng Restricted riêng cho chiến dịch, phân quyền tối thiểu. Trong Apps Script, Project Settings → Script Properties, thêm TDG_BOOK_ID bằng phần ID giữa /d/ và /edit của URL bảng. Không công khai bảng.
2. Chạy node sheets/build.cjs từ gốc sau khi sửa catalog, validate hoặc sheets/receiver.js. Dán sheets/Code.gs vào dự án Apps Script riêng. Sao lưu nếu đã có mã. Chọn đúng setup, không chọn validQty. Kiểm tra tab Khách hàng, Chi tiết, Sales, Dashboard. Tab mặc định không bắt buộc.
3. Tùy chọn thêm sheets/discount.gs trong cùng dự án rồi chạy taoBangChietKhau một lần. Tab Chiết khấu dùng cột A và G của Khách hàng. Không nhập tay vùng A2:F. Kiểm tra dấu phân cách công thức theo locale và số dòng trống.
4. Nếu được phép, triển khai ứng dụng web chạy theo chủ sở hữu, cho phép truy cập công khai endpoint nhận lead. Đặt URL /exec trong sheets/config.json, origin là HTTPS đúng domain không dấu / cuối. Để trống khi chưa cấu hình. Không đặt khóa riêng hoặc dữ liệu cá nhân trong repo. Sau khi sửa mã máy chủ Google cần cập nhật phiên bản deployment.
5. Vercel dùng thư mục gốc, Other, output public theo vercel.json, API tại api/lead.js. Chỉ phát hành sau khi xác nhận môi trường, điều khoản hosting và quyền. Dùng bảng thử riêng cho preview. Không để preview ghi vào bảng thật.
6. Bộ mẫu chọn Sheets. Nhánh Supabase dự phòng chỉ dùng khi có yêu cầu và cấu hình phù hợp. Đổi thông báo quyền riêng tư theo dịch vụ thực dùng. Mẫu Sheets giới hạn theo số điện thoại, chưa có Turnstile. Đánh giá spam, hạn mức, phân quyền và dọn dữ liệu trước quảng cáo. Cập nhật webhook không đồng nghĩa đổi chính sách cũ trong bảng.

## Lead và đo lường
Chỉ hai trường liên hệ là tên và điện thoại Việt Nam. Cho phép nhiều SKU hoặc nhập số lượng dự kiến. API tự tính từ giá gốc. Khi lỗi giữ dữ liệu trong form, cho phép thử lại cùng mã và soạn Zalo chủ động. Không lưu nháp tên/SĐT trong web storage hay URL. Nội dung Zalo phải được khách chủ động gửi.
Chỉ chuyển trang sau xác nhận đúng mã, số mẫu, tổng số bộ và cờ logo. Đọc biên nhận một lần. Mở trực tiếp không báo thành công. Nếu tích hợp Meta theo yêu cầu, cần cơ chế đồng ý phù hợp, dùng cùng event_id cho Pixel/CAPI, không tính báo giá là Purchase. Kiểm tra trùng khi tải lại. Mẫu chưa bật Pixel, CAPI hoặc email.
