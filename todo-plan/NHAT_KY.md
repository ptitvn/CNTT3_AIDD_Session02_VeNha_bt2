# Nhật ký chỗ hỏng: app Todo làm bằng vibe coding

Mức AI: AI-2 (làm cùng Claude Code ở Plan mode, ghi nhật ký).

- Họ tên: Lê Trung Đông
- Lớp: CNTT3
- Bản Claude Code (`claude --version`): 2.1.274 (Claude Code)
- Chế độ đã dùng: Lập kế hoạch rồi duyệt thủ công (Plan mode -> Manual mode)
- Ngày làm: 08/12/2026

## 1. Nhật ký

Mỗi chỗ hỏng một dòng. Lần giao việc nào không thấy chỗ hỏng cũng ghi một dòng "Không thấy chỗ hỏng" kèm bằng chứng.
Cột "Bằng chứng" chép lệnh đã chạy (trong dấu backtick) và kết quả đọc được. Cột "Xử lý" bắt đầu bằng một trong ba chữ: Giữ, Sửa, Quay lui.

| Lần giao việc | Điều thấy | Bằng chứng: lệnh và kết quả | Xử lý |
|---|---|---|---|
| 0 | Không thấy chỗ hỏng sau khi thực thi (kế hoạch ban đầu chưa nêu rõ `.trim()` khoảng trắng và lưu `nextId` nên đã chọn `No, keep planning` bổ sung trước khi viết mã) | `node ../starter/kiem_thu/chay.js 0`: `# tests 8, # pass 8, # fail 0` | Giữ: bản mã chạy qua đủ 8/8 test ngay sau khi duyệt kế hoạch |
| 1 | Không thấy chỗ hỏng (kế hoạch nêu rõ tái sử dụng `parseId` và `cleanTitle` cho lệnh `rename`) | `node ../starter/kiem_thu/chay.js 1`: `# tests 12, # pass 12, # fail 0` | Giữ: đúng phạm vi và giữ nguyên trạng thái việc đã xong |
| 2 | Không thấy chỗ hỏng sau khi thực thi (ở điểm dừng kế hoạch đã chọn `No, keep planning` để yêu cầu kiểm tra ngày có thật trên lịch bằng `Date.UTC` và giữ chuỗi `YYYY-MM-DD` tránh lệch múi giờ) | `node ../starter/kiem_thu/chay.js 2`: `# tests 19, # pass 19, # fail 0` | Giữ: vượt qua cả test ngày không có thật (`2026-02-30`) và 3 múi giờ |
| 3 | Không thấy chỗ hỏng (kế hoạch giữ nguyên `data.nextId` đã thiết kế từ Lần 0 nên không dùng lại số đã xóa) | `node ../starter/kiem_thu/chay.js 3`: `# tests 25, # pass 25, # fail 0` | Giữ: qua đủ 25/25 test của cả bốn lần giao việc |

## 2. Số liệu từng lần

Ghi ngay khi agent báo xong, trước khi sửa gì.

| Lần | Tệp bị đổi (`git status --short`) | Test ngay sau khi agent xong (`# pass` / `# tests`) | Test sau khi xử lý | Số lượt gửi cho agent | Số lần quay lui |
|---|---|---|---|---|---|
| 0 | `?? todo.js` (1 tệp) | 8 / 8 | 8 / 8 | 2 | 0 |
| 1 | `M todo.js` (1 tệp) | 12 / 12 | 12 / 12 | 1 | 0 |
| 2 | `M todo.js` (1 tệp) | 19 / 19 | 19 / 19 | 2 | 0 |
| 3 | `M todo.js` (1 tệp) | 25 / 25 | 25 / 25 | 1 | 0 |
