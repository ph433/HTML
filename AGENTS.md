# Phiên bản và lịch sử thay đổi

- Mỗi lần cập nhật tính năng, giao diện hoặc sửa lỗi mà người dùng thấy được, tăng số phiên bản hiển thị tại `#app-version` cạnh tên Deadline Tracker trong `Claude_Minecraft_Theme.html` trước khi đẩy preview. Tăng patch cho sửa lỗi hoặc chỉnh giao diện nhỏ, minor cho tính năng mới và major cho thay đổi phá vỡ tương thích.
- Thêm mục mới vào lịch sử trong `README.md` với cùng số phiên bản, ngày giờ theo mẫu `DD/MM/YYYY HH:mm (UTC+7)` và mô tả thay đổi. Giữ lại các mục cũ.

# Giao diện Đấu trường Liên Quân

## Dùng đúng hình gốc

- Bám sát ảnh và video người dùng cung cấp về nhân vật, màu sắc, tỷ lệ, vị trí, kích thước và khoảng cách. Giữ chữ, số liệu và thao tác thật của Deadline Tracker. Chỉ điều chỉnh bố cục khi cần cho kích thước màn hình hoặc theo yêu cầu của người dùng.
- Chỉ tạo hình mới khi người dùng yêu cầu rõ ràng cho hình đó. Mặc định không gọi Gemini Image Generation, Imagen hay công cụ sinh ảnh khác. Không dùng tranh MOBA tương tự, prompt “inspired by Arena of Valor”, SVG hoặc CSS tự vẽ để thay tranh, tướng, trang phục, nền, banner, huy hiệu, vật phẩm, rương hay linh vật gốc.
- Khi sửa giao diện, kiểm tra cả ảnh đang nhúng và ảnh mới tạo chưa commit. Với ảnh tự sinh chưa được người dùng duyệt, tìm đúng hình gốc để thay. Không coi việc một ảnh đã có trong repo là bằng chứng về nguồn gốc.

## Tìm ảnh theo thứ tự

1. Dùng lại ảnh trong dự án nếu xác minh được nguồn gốc từ tài liệu người dùng cung cấp.
2. Đối chiếu bộ 59 ảnh WebP trích từ video trong `Claude_Minecraft_Theme.html` của `ph433/HTML`, nhánh `preview/ui-arena`, commit `9ed7d631f17e29f747337c8a9dabc2dba57b1727`. Hai nhánh cùng có bản v1.26.0 nên hãy tra theo commit. Đọc bản tham chiếu bằng các lệnh sau.

   ```sh
   git fetch origin preview/ui-arena
   git show 9ed7d631f17e29f747337c8a9dabc2dba57b1727:Claude_Minecraft_Theme.html
   ```

   Trích giá trị `data:image/webp;base64` từ biến CSS tương ứng và giữ nguyên dữ liệu ảnh khi dùng lại. Có thể đổi tên biến để phù hợp với nhánh đang làm. Chỉ lấy các ảnh cần thiết và tham khảo cách bố trí. Không chép đè cả tệp hay merge nhánh tham chiếu.

   | Thành phần | Biến CSS trong bản tham chiếu |
   | --- | --- |
   | Nền sảnh ngang | `--dawn`, `--hem`, `--fold` |
   | Nền sảnh dọc | `--palace` |
   | Nút START và hai nút hình thoi | `--start-art`, `--choice`, `--pencil` |
   | Ảnh đại diện, linh vật, rương | `--avatar`, `--pet`, `--bigbox` |
   | Thẻ nhân vật | `--portrait0` đến `--portrait8` |
   | Banner, huy hiệu, cài đặt | `--banner`, `--rank`, `--settings` |
   | Vàng, ngọc, vé | `--coin`, `--ruby`, `--voucher` |

3. Nếu thiếu, trích đúng vùng từ video hoặc ảnh gốc người dùng đã cung cấp. Loại phần chat, mã tài khoản và thông tin cá nhân khỏi ảnh nhúng.
4. Nếu vẫn thiếu, báo rõ hình nào còn thiếu, vị trí cần dùng và nguồn đã kiểm tra. Tiếp tục các phần độc lập. Không tự tạo hình để lấp chỗ trống.

## Phối hợp và kiểm tra trước khi đẩy preview

- Khi Antigravity làm giao diện Liên Quân cho PR #8, chỉ commit và push lên `preview/anti-giao-dien-lien-quan`. Không ghi vào `preview/ui-arena` của Codex. Chờ người dùng duyệt trước khi merge vào `main`.
- Giữ ứng dụng chạy trong một tệp HTML. Bảo toàn dữ liệu, khóa `localStorage`, logic ba timeline, chức năng đổi giao diện và các cải tiến hiện có ngoài phạm vi yêu cầu.
- Khi thay đổi UI, chụp màn hình máy tính, điện thoại dọc và ngang. So sánh với cùng cảnh trong ảnh hoặc video gốc. Kiểm tra các nút, thao tác chọn thẻ và đường dẫn tới đúng mốc trên timeline.
- Trong báo cáo, ghi nguồn từng ảnh đã thay bằng tên biến kèm commit hoặc tên tệp kèm mốc video. Nêu các điểm còn khác mẫu và phần chưa kiểm tra. Không khẳng định giống hoàn toàn khi chưa xác minh.
