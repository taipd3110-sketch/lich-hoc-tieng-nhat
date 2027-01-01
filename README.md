# Hành trình học tiếng Nhật của Tài 🌸

Lịch học tiếng Nhật: đánh dấu buổi học, ghi chú, tự tính học phí 250.000đ/buổi, phạt BTVN 50.000đ, ôn tập Hiragana.

- **Trang web:** https://taipd3110-sketch.github.io/lich-hoc-tieng-nhat/
- **Dữ liệu:** lưu trên Firebase Firestore. Lịch, học phí và ghi chú để công khai: ai có link cũng xem được (để theo dõi cùng cô giáo), chỉ chủ lịch đăng nhập Google mới sửa được. Quy tắc nằm trong `firestore.rules`.
- **Tự động đăng (CI/CD):** mỗi lần đẩy code lên nhánh `main`, GitHub Actions chạy `scripts/check.mjs` để kiểm tra, rồi đăng lại trang lên GitHub Pages. Xem tiến trình ở tab **Actions**.

## Các file
| File | Vai trò |
|---|---|
| `index.html` | Khung trang (chỉ còn HTML) |
| `app.css` | Toàn bộ giao diện |
| `js/01-…10-*.js` | Logic của trang, chia theo phần: lưu trữ, lịch, con giáp và phong cảnh, tiền phạt, bảng chữ và số đếm, giọng đọc, bài học, luyện nghe, ôn tổng hợp, giao diện chung |
| `data/lessons.js` | Nội dung bài học, mỗi dòng một bài (`"7":{...}`) |
| `js/08a-…`, `js/08b-…` | Minigame hội thoại "Đi làm ở Nhật" (`#di-lam`): 08a là nội dung tình huống, 08b là cách chơi |
| `game.js` | Minigame 3D |
| `sw.js` | Service worker: mở nhanh, xem được khi mất mạng |
| `scripts/build.mjs` | Gom trang vào `_site/`: nối `data/lessons.js` và `js/*.js` thành `app.js`, tự gắn phiên bản |
| `scripts/check.mjs` | Bước kiểm tra trước khi đăng (cú pháp từng file, dữ liệu bài học: không còn ký hiệu LaTeX/markdown thô, furigana 人・階・分 đúng, hội thoại đủ cột, và gom thử trang) |
| `firebase-config.txt` | Cấu hình web của Firebase (không phải mật khẩu, được phép công khai) |
| `.github/workflows/deploy.yml` | Quy trình kiểm tra và đăng trang |
| `firestore.rules` | Quy tắc đọc/ghi Firestore (bản lưu; phải dán vào Firebase Console mới có hiệu lực) |

## Sửa trang
- **Thêm hoặc sửa bài:** sửa dòng của bài đó trong `data/lessons.js` (phần `LS_HB` phải là JSON hợp lệ). Chạy `node scripts/check.mjs` để bắt lỗi dữ liệu.
- **Thêm file JavaScript mới:** đặt trong `js/`, tên bắt đầu bằng số để giữ thứ tự (các file được nối theo thứ tự tên). Không khai báo trùng tên giữa các file.
- **Phiên bản bộ nhớ đệm:** không cần tự tăng nữa. Khi đăng, `build.mjs` băm nội dung và gắn vào `app.js?v=…`, `app.css?v=…`, `game.js?v=…` và tên bộ nhớ đệm trong `sw.js`.
- **Xem thử trên máy:** `node scripts/build.mjs` rồi `npx serve _site` (mở thẳng `index.html` trong repo sẽ không chạy vì thiếu `app.js`).

Không đưa file sao lưu dữ liệu (`*.json`) lên repo này vì repo công khai.
