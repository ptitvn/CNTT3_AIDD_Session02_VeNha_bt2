# Nhật ký chỗ hỏng: app Todo làm bằng vibe coding

Mức AI: AI-2 (làm cùng Claude Code, ghi nhật ký).

- Họ tên: Lê Trung Đông
- Lớp: CNTT3
- Bản Claude Code (`claude --version`): 2.1.274 (Claude Code)
- Chế độ đã dùng: Hỏi trước (Manual mode)
- Ngày làm: 08/12/2026

## 1. Nhật ký

Mỗi chỗ hỏng một dòng. Lần giao việc nào không thấy chỗ hỏng cũng ghi một dòng "Không thấy chỗ hỏng" kèm bằng chứng.
Cột "Bằng chứng" chép lệnh đã chạy (trong dấu backtick) và kết quả đọc được. Cột "Xử lý" bắt đầu bằng một trong ba chữ: Giữ, Sửa, Quay lui.

| Lần giao việc | Điều thấy | Bằng chứng: lệnh và kết quả | Xử lý |
|---|---|---|---|
| 0 | Thêm được việc có tên chỉ chứa khoảng trắng do chưa `.trim()` chuỗi đầu vào | `node ../starter/kiem_thu/chay.js 0`: `# tests 8, # pass 7, # fail 1` (`not ok 7 - 0.7 add tên chỉ có khoảng trắng: bị từ chối`; `$ node todo.js add "   "; mã thoát 0; in ra: Đã thêm #2:`) | Sửa: tự sửa tay thêm `.trim()` kiểm tra tên việc rỗng trong `todo.js`, chạy lại `node ../starter/kiem_thu/chay.js 0` đạt `# pass 8` |
| 1 | Lệnh `rename` cho phép đổi tên việc thành chuỗi chỉ có khoảng trắng | `node ../starter/kiem_thu/chay.js 1`: `# tests 12, # pass 11, # fail 1` (`not ok 11 - 1.3 rename với tên chỉ có khoảng trắng: bị từ chối`; `$ node todo.js rename 2 "   "; mã thoát 0; in ra: Đã đổi tên #2:`) | Sửa: tự sửa tay thêm `.trim()` cho tham số tên mới trong lệnh `rename`, chạy lại `node ../starter/kiem_thu/chay.js 1` đạt `# pass 12` |
| 2 | Chấp nhận ngày không có thật trên lịch (`2026-02-30`) vì `Date.parse('2026-02-30')` tự tràn sang tháng 3 thay vì trả về `NaN` | `node ../starter/kiem_thu/chay.js 2`: `# tests 19, # pass 18, # fail 1` (`not ok 16 - 2.4 ngày không có thật (2026-02-30, 2026-13-01): bị từ chối`; `$ node todo.js add "In tài liệu" --due 2026-02-30; mã thoát 0; in ra: Đã thêm #2: In tài liệu`) | Sửa: viết hàm `isValidDate` đối chiếu năm-tháng-ngày qua `Date.UTC(y, mo - 1, d)` và giữ chuỗi `YYYY-MM-DD`, chạy lại `node ../starter/kiem_thu/chay.js 2` đạt `# pass 19` |
| 3 | Xóa việc cuối (#3) rồi `add` việc mới thì số #3 bị dùng lại thay vì tăng lên #4 do tính số mới theo `max(id) + 1` mà không lưu `nextId` | `node ../starter/kiem_thu/chay.js 3`: `# tests 25, # pass 24, # fail 1` (`not ok 24 - 3.5 xóa việc cuối (#3) rồi add: việc mới mang số 4, không dùng lại số 3`; `$ node todo.js add "Gọi điện cho khách"; mã thoát 0; in ra: Đã thêm #3: Gọi điện cho khách`) | Sửa: lưu `nextId` cố định trong `todos.json` (`{ nextId, tasks }`) để không tái sử dụng số đã xóa theo `HOP_DONG.md`, chạy lại `node ../starter/kiem_thu/chay.js 3` đạt `# pass 25` |

## 2. Số liệu từng lần

Ghi ngay khi agent báo xong, trước khi sửa gì.

| Lần | Tệp bị đổi (`git status --short`) | Test ngay sau khi agent xong (`# pass` / `# tests`) | Test sau khi xử lý | Số lượt gửi cho agent | Số lần quay lui |
|---|---|---|---|---|---|
| 0 | `?? todo.js` (1 tệp) | 7 / 8 | 8 / 8 | 1 | 0 |
| 1 | `M todo.js` (1 tệp) | 11 / 12 | 12 / 12 | 1 | 0 |
| 2 | `M todo.js` (1 tệp) | 18 / 19 | 19 / 19 | 1 | 0 |
| 3 | `M todo.js` (1 tệp) | 24 / 25 | 25 / 25 | 1 | 0 |
