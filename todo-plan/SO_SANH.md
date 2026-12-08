# So sánh Vibe coding (`todo-vibe`) và Plan mode (`todo-plan`)

- Họ tên: Lê Trung Đông
- Lớp: CNTT3
- Ngày làm: 08/12/2026

## Bảng số liệu đo được

| Tiêu chí (đo được) | Lấy từ | Vibe coding (`todo-vibe`) | Plan mode (`todo-plan`) |
|---|---|---|---|
| Số chỗ hỏng | Số dòng Sửa và Quay lui trong nhật ký | 4 | 0 |
| Số lần quay lui | Bảng số liệu | 0 | 0 |
| Số tệp bị đổi, cộng bốn lần | `kiem_tra.mjs so-sanh` | 8 (2 + 2 + 2 + 2) | 5 (1 + 1 + 1 + 2) |
| Số test qua ngay sau khi agent xong, từng lần | Bảng số liệu | Lần 0: 7/8; Lần 1: 11/12; Lần 2: 18/19; Lần 3: 24/25 | Lần 0: 8/8; Lần 1: 12/12; Lần 2: 19/19; Lần 3: 25/25 |
| Số lượt gửi cho agent | Bảng số liệu | 4 (1 + 1 + 1 + 1) | 6 (2 + 1 + 2 + 1) |

## Kết luận

1. Trong lần thực nghiệm này, chế độ lập kế hoạch (`todo-plan`) giảm số chỗ hỏng sau khi viết mã từ 4 chỗ hỏng ở `todo-vibe` xuống còn 0 chỗ hỏng nhờ rà soát kế hoạch với `HOP_DONG.md` trước khi cho sửa tệp.
2. Ở cả bốn lần giao việc, `todo-plan` đều vượt qua tuyệt đối bộ test ngay khi agent làm xong (`8/8`, `12/12`, `19/19`, `25/25`), trong khi `todo-vibe` đều hụt 1 test biên ở mỗi lần (`7/8`, `11/12`, `18/19`, `24/25`) và không có trường hợp nào phải quay lui (`0` lần quay lui ở cả hai bên).
3. Đổi lại, `todo-plan` cần 6 lượt gửi cho agent (nhiều hơn 2 lượt so với 4 lượt gửi của `todo-vibe`) do phải phản hồi bổ sung kế hoạch ở Lần 0 và Lần 2, đồng thời tổng số lượt tệp bị đổi qua bốn mốc commit là 5 so với 8 của `todo-vibe`.
4. Tuy nhiên, kết quả sinh mã của agent không cố định giữa các lần chạy nên chỉ 1 cặp so sánh (4 lần giao việc mỗi bên) chưa đủ cỡ mẫu để kết luận chung cho mọi dự án hay mọi phiên làm việc.
