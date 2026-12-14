# Quy ước dự án Đặt phòng họp

1. **Màu chủ đạo**: Dùng màu đỏ `#b3121b` cho nút chính, tên ứng dụng trên thanh điều hướng và mục điều hướng đang chọn (kèm gạch chân).
2. **Thanh điều hướng**: Đặt ở trên cùng với 3 mục: `Đặt phòng`, `Phòng họp`, `Lịch của tôi`.
3. **Định dạng ngày**: Hiển thị cho người dùng dạng `DD/MM/YYYY` (ví dụ `14/12/2026`); trong dữ liệu và API giữ `YYYY-MM-DD` (ví dụ `2026-12-14`).
4. **Trình bày danh sách**: Mọi danh sách (phòng họp, lịch đặt) đều hiển thị dạng thẻ (card), không dùng bảng (`<table>`).
5. **Màn Phòng họp** (theo `docs/design/rooms.png`): Có bộ lọc theo ngày; mỗi thẻ phòng hiển thị tên phòng, `Sức chứa: X người`, các khung giờ đã đặt trong ngày (hoặc `Còn trống cả ngày`) và nút `Đặt phòng này` để chuyển sang đặt phòng đó.
6. **Không quản lý phòng**: Không thêm chức năng tạo, sửa hoặc xóa phòng họp.
7. **Màn Lịch của tôi** (theo `docs/design/my-bookings.png`): Hiển thị các lịch của người dùng `Nam` dạng thẻ gồm tiêu đề, tên phòng, `ngày · giờ bắt đầu–giờ kết thúc`, nhãn trạng thái (`Đã đặt` hoặc `Đã hủy`).
8. **Hủy lịch (soft-delete)**: Khi hủy lịch, đổi trạng thái bản ghi thành đã hủy, không xóa dòng khỏi cơ sở dữ liệu; lịch đã hủy không hiện nút `Hủy lịch` và không tính là trùng giờ khi đặt mới.
9. **Xác nhận trước khi hủy**: Khi bấm `Hủy lịch`, phải hiển thị hộp thoại hỏi xác nhận trước khi thực hiện hủy.
10. **Người dùng thử & dữ liệu**: Chỉ dùng một người dùng mặc định là `Nam`, chưa làm đăng nhập; không chép tên phòng hay dữ liệu giả từ ảnh mockup vào ứng dụng, chỉ dùng dữ liệu từ API/CSDL.
11. **Ngôn ngữ**: Toàn bộ giao diện và thông báo cho người dùng đều dùng tiếng Việt.
