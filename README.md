# Cờ Caro

[Chơi trên web](https://caro.mndp.cloud) · Bàn 15 × 15, X đi trước. Năm quân liên tiếp trở lên theo một hàng, cột hoặc đường chéo là thắng, kể cả khi hai đầu bị chặn.

- **Chơi online** bằng mã phòng hoặc đường dẫn. Hai người đổi bên khi cùng chọn tái đấu. Tải lại trên cùng trình duyệt để trở về đúng vị trí.
- **Đấu với máy** hoặc **Hai người** trên một thiết bị. Bản production lưu giao diện và phông chữ để chơi offline sau lần tải thành công đầu tiên.
- Dùng chuột, chạm hoặc phím mũi tên và Enter. Nút quay lại trong ván online sẽ hỏi trước khi đóng phòng.

## Phát triển

Dùng Node.js 22.12+ và npm. Chạy `npm ci`, `npm run dev` và `npm test`. Để thử bản production, chạy `npm run build`, sau đó `npm run preview -- --port 4191` và `npm run smoke` từ một terminal khác có Chrome. Đặt biến URL để thử trên một deployment khác. `node tests/server.js` kiểm tra trực tiếp RPC. Hai bài kiểm tra tích hợp tạo phòng tạm trên Supabase đã cấu hình.

## Hạ tầng

Vercel build bằng npm run build và phục vụ dist. Khi tạo backend mới, chạy các migration SQL trong supabase/migrations theo thứ tự rồi đặt host và publishable key ở src/rooms.js. Chỉ dùng khóa công khai cho trình duyệt.

Caro dùng schema caro_private. Bảng không cấp quyền trực tiếp cho trình duyệt. Hàm caro_play xử lý lượt, kiểm tra chiến thắng, khóa từng phòng và quản lý vị trí bằng UUID cục bộ. Tin nhắn Realtime chỉ báo có thay đổi. Dữ liệu lấy từ hàm đọc caro_state, kiểm tra lại mỗi 6 giây khi tab hiển thị. Phòng hết hạn sau hai giờ không thay đổi và được dọn khi có phòng mới. Rời phòng chủ động sẽ xóa phòng. Không có tài khoản hay khôi phục vị trí giữa các thiết bị.
