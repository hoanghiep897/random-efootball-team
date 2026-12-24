# Random Football
Web chọn ngẫu nhiên đội bóng eFootball Exhibition cho nhóm chơi 2vs2.

**Website:** https://random-football-six.vercel.app

## Tính năng
- Random 1 hoặc 5 đội, không trùng trong một lượt; tùy chọn không lặp giữa các lượt.
- Lọc 4,5/5 sao và CLB/đội tuyển quốc gia; Reset và lịch sử lưu trong trình duyệt.
- Logo, tên trong game, icon khu vực/giải và đường dẫn chọn đội.
- Xuất ảnh PNG chia sẻ trên điện thoại và sao chép kết quả.

## Dữ liệu & cập nhật
Dữ liệu ban đầu: video eFootball v6.0.0 (https://www.youtube.com/watch?v=pYwBOtDJsVc); 83 đội (75 đội 4,5 sao, 8 đội 5 sao). Video không xác minh đầy đủ quyền chọn trong bản Exhibition mới nhất; cần đối chiếu các bản cập nhật game.

- `data/teams.js`: một bản ghi mỗi đội. `name` tên thật, `game` tên trong game, `type` (club/national), `rating` (4.5/5), `region` khu vực, `menuRegion` và `menuLeague` trỏ đến ID trong menus.js, `spanish` nhãn tiếng Tây Ban Nha nếu có, `alternateMenu` đường dẫn thay thế nếu có.
- `data/menus.js`: tên và icon khu vực / giải đấu.
- `data/logos.js`: logo từng đội (khóa là `name`), data URL WebP. Nếu đổi tên đội phải cập nhật khóa logo cùng lúc.
- `app.js`: logic ứng dụng.
- `styles.css`: giao diện và font nhúng phục vụ ảnh có tiếng Việt.
- `index.html`: trang tĩnh, không cần build.

Cập nhật số sao hoặc đổi đội: sửa bản ghi trong teams.js, sửa logo/menu tương ứng nếu cần, cập nhật dataInfo.version và nguồn, rồi chạy `node tests/smoke.cjs`. Mở index.html trực tiếp để kiểm tra; Vercel triển khai tĩnh từ thư mục gốc, không cần cài dependency. Để giữ lịch sử của người dùng, hãy giữ nguyên name trừ khi tên thực sự thay đổi. 

## Triển khai tự động
Repo đã được liên kết với dự án Vercel `random-football`. Các thay đổi được push vào nhánh `main` để Vercel triển khai bản production trên https://random-football-six.vercel.app. Sau khi commit, kiểm tra trạng thái deployment trong Vercel trước khi thông báo cập nhật.

Tài nguyên logo/icon trích từ video được cung cấp, dùng để nhận diện đội trong game; thương hiệu thuộc chủ sở hữu tương ứng. Font DejaVu có giấy phép trong styles.css.
