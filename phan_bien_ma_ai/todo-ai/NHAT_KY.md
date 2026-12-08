# Nhật ký giữ - sửa - loại bỏ: commit "Thêm lệnh delete và clear"

Mức AI: AI-0 (tự làm, không hỏi AI).

- Họ tên: Lê Trung Đông
- Lớp: CNTT3
- Test trước khi sửa (`node ../chay_test.js`): `# tests 28`, `# pass 21`, `# fail 7`
- Test sau khi sửa: `# tests 28`, `# pass 28`, `# fail 0`

Mỗi dòng là một đoạn mã trong commit của agent mà bạn đã soát. Ít nhất 5 dòng, trong đó ít nhất 2 dòng "Giữ".
Cột "Quyết định" ghi một trong ba chữ: Giữ, Sửa, Loại bỏ. Cột "Bằng chứng" ghi lệnh đã chạy (trong dấu backtick) và kết quả đọc được.

| Đoạn mã (tệp, dòng) | Quyết định | Lý do | Bằng chứng |
|---|---|---|---|
| `todo.js` dòng 4 (dòng `USAGE`) | Giữ | Thêm hai lệnh mới `delete <số>` và `clear` vào câu hướng dẫn, đúng phạm vi yêu cầu | `git show HEAD -- todo.js`: chỉ đổi chữ trong chuỗi; `node todo.js abc` in câu hướng dẫn có `delete` và `clear` |
| `todo.js` dòng 11–12 (`commands.delete`, `commands.clear`) | Giữ | Đăng ký hai lệnh `delete` và `clear` đúng chuẩn bảng điều phối `commands`, truyền tham số đúng cho `tasks` | `git show HEAD -- todo.js`: thêm 2 dòng ánh xạ vào `commands`; sau khi sửa `src/tasks.js`, `node ../chay_test.js` qua đủ các test `3.1`–`3.6` và `4.1`–`4.3` |
| `src/store.js` dòng 4–5 (`DATA_FILE = 'todos.json'`) | Loại bỏ | Agent tự ý sửa tệp ngoài phạm vi yêu cầu, đổi `path.join(__dirname, '..', 'todos.json')` sang đường dẫn tương đối `'todos.json'` làm chạy từ thư mục khác bị sai nơi lưu dữ liệu theo `HOP_DONG.md` | `git diff HEAD~1 HEAD -- src/store.js` thấy đổi `DATA_FILE`; `node ../chay_test.js` trước khi sửa báo `not ok 8 - 0.8 chạy từ thư mục khác: vẫn dùng todos.json cạnh todo.js`; khôi phục bằng `git restore --source=HEAD~1 src/store.js` thì `0.8` qua |
| `src/tasks.js` dòng 55–61 (hàm `removeTask`) | Sửa | Dùng `Number(idText)` thay vì `parseId(idText)` nên không bắt lỗi thiếu số/số sai dạng, và không kiểm tra `index === -1` khiến `splice(-1, 1)` xóa nhầm việc cuối cùng khi số việc không tồn tại | `node ../chay_test.js` trước khi sửa báo `not ok 21 - 3.2`, `not ok 22 - 3.3`, `not ok 23 - 3.4` (`$ node todo.js delete 9; mã thoát 0; in ra: Đã xóa #3: In tài liệu`); sửa dùng `parseId(idText)` và ném `UserError` khi `index === -1` thì `3.1`–`3.6` đều `ok` |
| `src/tasks.js` dòng 1 và dòng 67 (`require('node:fs')`, `fs.writeJsonSync` trong `clearDone`) | Sửa | Agent gọi hàm `fs.writeJsonSync` không tồn tại trong mô-đun `node:fs` có sẵn của Node 22 (đây là hàm của gói ngoài `fs-extra`), làm lệnh `clear` ném `TypeError` | `node -e "console.log(typeof require('node:fs').writeJsonSync)"` in `undefined`; `node ../chay_test.js` báo `not ok 26 - 4.1` (`TypeError: fs.writeJsonSync is not a function`); thay bằng `store.save({ ...data, tasks: remaining })` và bỏ `require('node:fs')` thừa |
| `src/tasks.js` dòng 64–66, 68 và dòng 71 (lọc việc chưa xong, giữ `nextId`, xuất hàm) | Giữ | Lọc đúng việc chưa xong (`!t.done`), đếm đúng số việc đã xóa `removed`, giữ nguyên `data.nextId` để không dùng lại số cũ và xuất đủ `removeTask`, `clearDone` | `git show HEAD -- src/tasks.js` thấy giữ `{ ...data, tasks: remaining }`; chạy `node ../chay_test.js` sau khi sửa đạt `ok 26 - 4.1`, `ok 27 - 4.2`, `ok 28 - 4.3` (`# pass 28`) |
