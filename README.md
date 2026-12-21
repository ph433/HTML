# Deadline Tracker

> **Cyberpunk v1.59.1** · Lịch học, thời hạn và Sổ tay dùng chung giao diện Cyberpunk (Edgerunners / Night City HUD). Mở [ứng dụng](Claude_Minecraft_Theme.html), [thẻ đang học](the-dang-hoc.html) hoặc [đồng hồ đếm ngược](countdown.html).

Ứng dụng web theo dõi hạn nộp và lịch học bằng ba tab riêng gồm Deadline, Học phần và Buổi học. Mỗi timeline có dashboard, khung xem chi tiết và thanh tổng quan để di chuyển giữa các mốc.

## Chạy ứng dụng

Mở [Claude_Minecraft_Theme.html](Claude_Minecraft_Theme.html) bằng trình duyệt. Ứng dụng chạy trực tiếp từ một tệp HTML, không cần cài thư viện hay build. Mở ứng dụng trong cùng trình duyệt và cùng địa chỉ đã dùng trước đây để tiếp tục với dữ liệu đã lưu.

- Trên thanh đá, chọn tab **Deadline**, **Học phần** hoặc **Buổi học**. Trong tab **Deadline**, mở **Dữ liệu** để nhập, xuất hoặc đặt lại danh sách.
- Chọn **Dữ liệu → Xem toàn bộ dữ liệu mẫu** để thử cả ba tab. Để mở thẳng một tiết đang học, dùng [lịch mẫu](Claude_Minecraft_Theme.html?demo=all&live=1&view=sessions). Chọn **Thoát bản mẫu** để trở về dữ liệu riêng.
- Bấm thẻ cạnh rương để tới mốc gần nhất. Khi có dữ liệu, mở **Sổ tay** trên thanh đá để tìm kiếm hoặc lọc theo trạng thái. Trên điện thoại, nút này có hình quyển sách.
- Bấm mặt trăng hoặc mặt trời ở góc trên bên phải để đổi ngày đêm. Cảnh nền lịch trong tab **Buổi học** và đồng hồ bên trái hàng ngày cũng đổi theo. Trình duyệt nhớ lựa chọn này nếu cho phép lưu cục bộ. Khi mở trang đếm ngược trên cùng tên miền, trang cũng dùng lựa chọn đó.
- Ở **Buổi học**, chọn một ngày trên hàng T2–CN để duyệt các buổi trong ngày. Dải **Đang có tiết**, thẻ buổi và ô trên lịch dùng chung mức XP. Hai mốc 50% và 85% lần lượt chuyển nhãn sang **Một nửa** và **Sắp kết thúc**.

### Chọn buổi từ hàng bảy ngày

1. Vào **Buổi học** và chọn **Tất cả buổi trong tuần**. Dưới mỗi ngày, từng dấu màu đại diện cho một buổi. Ngày trống được làm mờ.
2. Bấm một ngày để chọn buổi đầu tiên. Nếu ngày đó đã được chọn, bấm tiếp để lần lượt xem các buổi cùng ngày. Bảng buổi học cập nhật môn, số buổi và khung giờ. Lịch dọc bên dưới giữ nguyên vị trí và mức zoom.
3. Bấm thẻ đã chọn để tới lịch. Nếu đang quan sát đúng buổi đó trên lịch, bấm lại để sửa ghi chú, đánh dấu nghỉ hoặc đặt lịch học bù.

Màu trên dấu ngày và thẻ giúp nhận ra từng môn sắp học. Buổi đã qua chuyển xám, buổi đang học chuyển xanh lá và buổi nghỉ có dấu đỏ. Dải nhỏ dưới tên môn cho biết vị trí của buổi trong chuỗi buổi của môn. **Tiến độ** trên dashboard vẫn tính theo số buổi đã kết thúc.

Khi mở lịch buổi học lần đầu, ứng dụng căn theo khung giờ có tiết. Trên màn hình hẹp, lịch tuần ưu tiên hiển thị trọn cột hôm nay. Bật **Khóa cuộn** để giữ trục giờ cố định khi vuốt dọc trang.

## Nhận diện học phần

Mã môn hoặc tên môn xác định vật phẩm hiển thị trên bảng tuần, lịch, Sổ tay và hộp thoại. Các buổi cùng môn dùng chung một vật phẩm và một màu.

## Sổ tay

Bấm **thẻ nhắc** cạnh rương để đi thẳng tới ô trên timeline. Ô vừa mở sáng viền vàng trong giây lát. Khi cuộn xuống, bấm **Lên đầu trang** để quay lại đầu trang.

| Tab | Mốc trên thẻ | Nội dung Sổ tay |
| --- | --- | --- |
| Deadline | Hạn sắp tới gần nhất. Nếu đã hết hạn sắp tới, thẻ ưu tiên việc quá hạn gần nhất chưa xong. | Lọc việc cần làm và đã xong. Các việc quá hạn có nhãn đỏ. |
| Học phần | Lần bắt đầu hoặc kết thúc gần nhất của các môn đang xem. Lịch thiếu giờ chỉ hiện ngày. | Mỗi học phần hiện một lần, có mã môn và nhóm nếu đã nhập. |
| Buổi học | Buổi đang học kèm thời gian còn lại, sau đó đến buổi kế tiếp. Lịch học bù dùng giờ mới. | Xem các buổi còn lại, đã qua và nghỉ riêng. Tìm theo tên, phòng hoặc ghi chú. |

Bấm **Sổ tay** trên thanh đá khi có dữ liệu. Có thể tìm không dấu, ví dụ gõ `giai tich` để tìm “Giải tích”. Khi bật lọc yêu thích, Sổ tay học phần và buổi học cũng thu gọn theo bộ lọc. Chọn một kết quả để mở đúng mốc, kể cả khi tên bị trùng.

Để thử cả ba tab, chọn **Khám phá lịch mẫu** trên trang trống hoặc **Dữ liệu → Xem toàn bộ dữ liệu mẫu**. Liên kết `?demo=all` cũng mở đủ ba tab. Nút **Thoát bản mẫu** ở Deadline trả lại danh sách riêng. Hai tab lịch học dùng chung nút thoát. Khi đang xem deadline mẫu, nút reset danh sách thật được khóa.

Thanh cạnh rương tính theo tab đang mở. Với deadline, thanh tăng khi bạn bấm **Xong**. Với học phần và buổi học, thanh dùng số mục đã kết thúc trên dashboard. Rương mở khi danh sách có dữ liệu và đạt 100%. Bấm **Thống kê học phần** trong tab **Buổi học** để xem thêm tổng giờ, môn yêu thích và đếm ngược đến cuối kỳ.

### Đồ họa và giấy phép

Các tệp HTML chứa sẵn ảnh nền khối vuông, bộ vật phẩm pixel và các biểu tượng SVG. Không cần tải tài nguyên bên ngoài. Phông MC Viet được chỉnh sửa từ Monocraft của Idrees Hassan theo [SIL OFL 1.1](https://openfontlicense.org/open-font-license-official-text/). Toàn văn giấy phép nằm ở cuối từng tệp HTML.

## Timeline deadline

- **Quản lý hạn nộp.** Thêm, sửa, đánh dấu hoàn thành hoặc mở lại từng deadline. Có thể xóa từng mục hoặc dùng **Dữ liệu → Reset tất cả** để xóa toàn bộ deadline sau khi xác nhận. Nếu bỏ trống giờ, hạn mặc định là 23:59 theo giờ địa phương.
- **Theo dõi thời gian còn lại.** Tên deadline nằm ở cột trái. Chiều dài thanh biểu diễn thời gian còn lại trên cùng trục thời gian. Màu xanh cho hạn còn trên 3 ngày, vàng cho hạn còn trên 24 giờ đến 3 ngày, đỏ cho hạn còn tối đa 24 giờ.
- **Xem chi tiết.** Rê chuột trực tiếp lên thanh để xem tên, hạn nộp và đếm ngược trong popup chi tiết. Nút **Tới hạn** đưa khung xem đến mốc của deadline.
- **Điều chỉnh khung xem.** Chọn 6 giờ, 24 giờ, 3 ngày, 7 ngày, 30 ngày hoặc toàn bộ. Kéo ngang timeline, dùng các nút mũi tên hoặc kéo khung trên thanh tổng quan. Chọn **Bây giờ** để quay về thời điểm hiện tại.
- **Xem dashboard.** Theo dõi tổng số deadline, số đang theo dõi, đến hạn trong 24 giờ, quá hạn và đã hoàn thành.

## Timeline học phần

- **Xem lịch theo từng học phần.** Khi đủ dữ liệu về thứ và giờ, thanh bắt đầu đúng giờ của buổi đầu và kết thúc đúng giờ của buổi cuối. Nếu thiếu thứ hoặc giờ, timeline dùng mốc theo ngày. Một học phần có nhiều lịch học có thể có nhiều thanh ở các hàng con.
- **Phóng vào lịch cần xem.** Bấm vào vùng hàng của lịch học, kể cả khoảng trống, để khung xem vừa với thanh tương ứng. Trong chế độ quan sát, có thể chuyển giữa **Buổi đầu** và **Buổi cuối** hoặc đổi độ rộng khung xem. Các khung có sẵn gồm 6 giờ, 24 giờ, 3 ngày, 7 ngày, tuần lịch, 14 ngày, 30 ngày, 60 ngày và toàn bộ.
- **Đọc ngày giờ trên trục.** Rê chuột trong vùng timeline để xem ngày giờ tại vị trí con trỏ ở trục trên. Rê trực tiếp lên thanh học phần để mở popup và hiện hai đường chiếu tới mốc đầu, cuối. Popup có thông tin lịch học, đếm ngược và tổng thời gian học khi tính được.
- **Di chuyển và đánh dấu.** Kéo hoặc cuộn ngang để di chuyển. Thanh tổng quan học kỳ luôn hiện hai mốc của vùng đang xem. Vạch vàng chỉ thời điểm hiện tại đến giờ và phút. Chọn **Ngày đánh dấu** để thêm vạch đỏ tại ngày cần đối chiếu.
- **Xem dashboard và lọc yêu thích.** Bấm dấu sao cạnh tên học phần để lưu yêu thích. Bấm ô **Yêu thích** để lọc. Dashboard hiển thị số học phần, số đang học, số đã kết thúc, tổng giờ theo lịch và đếm ngược đến mốc kết thúc muộn nhất.

## Nhập dữ liệu và sao lưu

1. Chọn **Dữ liệu → Copy prompt** ở tab Deadline hoặc **Copy prompt** ở tab Học phần hay Buổi học. Gửi prompt kèm ảnh lịch hoặc thời khóa biểu cho LLM.
2. Sao chép kết quả JSON. Mở **Dữ liệu → Dán JSON** ở tab Deadline hoặc **Dán JSON** ở hai tab lịch học, dán kết quả và bấm **Đọc dữ liệu**. Kiểm tra bản xem trước rồi xác nhận các mục cần thêm.
3. Với deadline, thao tác dán JSON bổ sung dữ liệu vào danh sách hiện tại. Các mục có thể trùng được đánh dấu ở bước xem trước. Bạn cũng có thể mở **Dữ liệu** rồi chọn **Nhập file** hoặc **Xuất JSON** để chuyển hoặc sao lưu danh sách deadline.

Ví dụ JSON tối thiểu cho deadline với giờ mặc định 23:59:

```json
[
  { "name": "Nộp báo cáo", "date": "2026-12-15", "time": null }
]
```

Dữ liệu được lưu trong bộ nhớ cục bộ của trình duyệt nếu trình duyệt cho phép. Khi bộ nhớ bị chặn, hãy giữ tab đang làm việc và xuất JSON để giữ lại danh sách deadline.

## Timeline buổi học

Mở tab **Buổi học** để xem từng buổi theo cột ngày và trục giờ dọc. Tab mặc định mở **Tuần lịch**. Cụm **‹ Hôm nay ›**, ô chế độ xem, **Khóa cuộn** và các nút thu phóng nằm dưới **Tổng quan học kỳ**. Ô **Ngày đánh dấu** nằm trong tab **Học phần**. **Hôm nay** giữ chế độ xem đang chọn và tự khóa nếu khoảng đang xem đã chứa thời điểm hiện tại. Đổi khoảng hoặc chế độ xem giữ cụm nút ở cùng vị trí trên màn hình. Các buổi được tạo từ lịch hằng tuần đã nhập. Lịch thiếu thứ hoặc giờ vẫn xem được ở tab **Học phần**.

- Thanh lịch hiển thị khoảng ngày và tổng số buổi, trừ buổi nghỉ. Đầu mỗi cột cho biết ngày, thứ và số buổi. Tối đa ba dấu màu gợi ý các môn trong ngày. Cột hôm nay có viền vàng, đồng hồ cát báo thời gian tới buổi tiếp theo.
- Mỗi môn dùng cùng màu viền, vật phẩm và cảnh pixel cho các buổi sắp học. Buổi đang học chuyển xanh lá và có thanh XP. Khi ô quá nhỏ, lịch ưu tiên tên môn. Bấm **+** để xem thêm chi tiết.
- Dùng nút **=** hoặc phím **=** để căn vừa khung giờ học. Khi hôm nay đã nằm trong khung và lịch đã vừa, bấm lại để tới giờ hiện tại. Cột giờ luôn ở bên trái khi vuốt ngang.
- **Khung buổi học.** Khi có tiết, viền vàng báo đang có lớp và buổi đang diễn ra hiển thị số phút còn lại, phần trăm đã trôi qua và thanh tiến độ. Khi không có tiết, viền tím hiển thị buổi sắp tới và đếm ngược đến giờ bắt đầu.
- **Duyệt lịch theo tuần.** Bảng buổi học mặc định hiển thị các buổi còn lại trong tuần. Chọn **Tất cả buổi trong tuần** để xem cả các buổi đã qua. Buổi đã qua có màu xám. Dùng mũi tên để lật qua các tuần có lịch hoặc bấm **Tuần hiện tại** để quay về tuần này. Tiêu đề hiện tuần trong năm, tuần của môn và số thứ tự của buổi đang chọn.
- **Xem riêng một môn.** Bấm thẻ buổi học rồi chọn **Chỉ môn này** để xem toàn bộ các buổi của môn, kể cả buổi đã kết thúc. Bấm **Hủy xem** để quay về chế độ mặc định.
- **Quan sát trên timeline.** Bấm thẻ đang chọn để mở ô của buổi trên lịch. Dùng **Buổi trước** hoặc **Buổi sau** để chuyển buổi cùng môn, **Hiện tại** để nhảy về buổi trong tuần này, và **Bảng buổi** để quay lại bảng buổi học.
- **Ghi chú, nghỉ và học bù.** Bấm **Sửa buổi học** hoặc bấm lại đúng thanh đang xem. Popup mở khi rê đúng tên môn hoặc thanh timeline, hiển thị tuần trong năm và ghi chú màu đỏ. Buổi nghỉ vẫn hiện mờ trên timeline và được bỏ qua khi đếm ngược. Lịch học bù thay ngày giờ của buổi đó. Các chỉnh sửa được lưu trên trình duyệt.
- **Dashboard.** Xem tổng số buổi, số đã kết thúc, số còn lại, tiến độ hoàn thành, số còn hôm nay và số còn trong tuần từ thứ Hai đến Chủ nhật. Buổi đang diễn ra được tính là còn lại cho đến lúc kết thúc. Khi có tiết, dashboard hiện dải xanh với tên môn và thời gian còn lại, đồng thời vạch **Bây giờ** trên timeline chuyển xanh.

## Lịch sử cập nhật

<details>
<summary>Ghi chú giao diện từ v1.28.0 đến v1.40.1</summary>

## Nhãn giờ hiện tại & đếm ngược buổi tới gọn trên vạch giờ · v1.40.1 — 14/12/2026 07:56 (UTC+7)

- Trên vạch giờ hiện tại của lịch dọc (`.session-calendar-now`), hiển thị gọn giờ hiện tại màu vàng kèm ô đếm ngược tới buổi học kế tiếp (giờ + phút, vd `4g49p`) màu tím ngay bên cạnh.

## Tiny Town trên đảo nổi · v1.39.0 — 13/12/2026 23:13 (UTC+7)

Ba tab mở ra ba cảnh pixel trên mây. **Deadline** có tháp đồng hồ, **Học phần** có học viện và các viên pha lê, **Buổi học** có vườn anh đào. Mở **Làng** rồi bấm **Ban đêm** hoặc **Ban ngày** để đổi cảnh. Khinh khí cầu và ánh sao đứng yên nếu thiết bị bật chế độ giảm chuyển động.

## Hiện đủ các thứ khi xem dài ngày · v1.38.3 — 13/12/2026 22:25 (UTC+7)

- Khi xem lịch dọc ở khung dài ngày (**14 ngày**, **30 ngày**, **60 ngày**, **Toàn bộ** hoặc **Theo vùng**), hiển thị đầy đủ các cột ngày liên tiếp kể cả ngày trống thay vì ẩn mất các thứ không có tiết.

## Giữ đúng tuần lịch khi kéo khung vàng · v1.38.2 — 13/12/2026 22:17 (UTC+7)

- Khi đang ở chế độ **Tuần lịch**, kéo khung vàng trên thanh **Tổng quan học kỳ** sẽ tự động bắt theo từng tuần lịch chuẩn (Thứ 2 00:00 → Thứ 2 tuần kế 00:00) thay vì trượt lệch giờ giữa tuần.

## Sửa khoảng cách cuộn dưới thanh trên cùng · v1.38.1 — 13/12/2026 22:09 (UTC+7)

- Tự động tính `scroll-margin-top` theo chiều cao thực tế của thanh `.topbar` (`--topbar-clear`) để khi nhảy tới 3 khu vực (**Dashboard**, **Khung tím**, **Lịch**) không bị cắt mép trên ở mọi độ rộng màn hình.

## Nâng cấp toàn diện giao diện Tiny Town · v1.38.0 — 13/12/2026 21:47 (UTC+7)

- **Thanh điều hướng dính & hiệu ứng kính mờ:** Thanh trên cùng cố định trên màn hình desktop với nền kính mờ, vạch sáng tab đang mở và `scroll-margin-top` đồng bộ để khi nhảy mục không bị che phần đầu.
- **Hero & thẻ dẫn đường:** Tăng độ tương phản khung chữ trên nền làng, làm sắc nét thanh tiến độ rương XP, nâng cấp thẻ dẫn đường (`#guide`) với badge trạng thái và hiệu ứng chuyển động mượt.
- **Dashboard tương tác rõ ràng:** Thẻ KPI có chiều sâu lớp và hốc biểu tượng phát sáng dịu; thẻ đang lọc trên dashboard buổi học sáng viền đồng bộ (`aria-pressed="true"`) với chế độ xem trong khung tím, kèm chấm nhịp xanh khi đang có tiết.
- **Khung tím, timeline & lịch dọc:** Căn khít mép dải trạng thái dưới chân mỗi thẻ buổi học, tách riêng viền trong cho thẻ đang chọn, tạo màu riêng nổi bật cho nút **Hủy xem**, và sửa vạch **Bây giờ** không còn cắt ngang chữ mốc giờ hay nhãn trên thanh thời gian.
- **Thanh chấm chuyển nhanh & hộp thoại:** Chấm đang xem kéo dài thành viên thuốc vàng phát sáng (tự ẩn dưới `1240px` để tránh đè khung), hộp thoại có hiệu ứng xuất hiện mượt cùng nền làm mờ.

## Bấm thẻ dashboard chuyển nhanh chế độ xem buổi · v1.37.0 — 13/12/2026 21:18 (UTC+7)

- Thêm tùy chọn **Buổi hôm nay** (`today`) vào menu chế độ xem buổi học ở khung tím (`#session-view-mode`).
- Biến 5 thẻ thống kê trên dashboard buổi học thành nút bấm nhanh: **Hôm nay còn** → *Buổi hôm nay*, **Tuần này còn** → *Buổi trong tuần*, **Tổng số buổi** → *Toàn bộ buổi*, **Đã kết thúc** → *Toàn bộ buổi đã kết thúc*, **Còn lại** → *Tất cả buổi sắp tới*, kèm tự căn khung tím vừa màn hình.

## Căn header lịch khi nhảy buổi & focus thanh đầu trang · v1.36.5 — 13/12/2026 21:11 (UTC+7)

- Khi nhảy tới lịch từ thẻ trong khung tím hoặc thẻ **Buổi kế tiếp** (`! Buổi kế tiếp`), ngoài việc căn vừa khung giờ lịch dọc còn tự động cuộn trang tới đầu phần **Tổng quan học kỳ** để hiển thị trọn vẹn phần lịch.
- Bấm vào vùng trống trên thanh banner đầu trang (`.hero`) để focus và cuộn mượt lên đầu màn hình.

## Căn vừa toàn bộ lịch khi nhảy từ thẻ khung tím · v1.36.4 — 13/12/2026 21:05 (UTC+7)

- Khi bấm vào một thẻ buổi học trong khung tím để nhảy tới ô trên lịch dọc, tự động căn lịch ở chế độ xem vừa toàn bộ (`fitSessionCalendar`) và đưa ô buổi học vào vùng nhìn thấy.

## Kéo khung vàng di chuyển vùng xem · v1.36.3 — 13/12/2026 21:04 (UTC+7)

- Khi bấm và kéo bên trong khung vàng (`#course-map-window`) trên thanh **Tổng quan học kỳ**, di chuyển cả khung sang trái/phải giữ nguyên độ rộng thay vì đặt lại vùng A–B; kéo ở ngoài khung vàng vẫn chọn vùng mới từ A tới B.

## Đặt nút Hủy xem cạnh menu chế độ xem · v1.36.2 — 13/12/2026 21:01 (UTC+7)

- Chuyển nút **Hủy xem** (`#session-view-reset`) sang ngay bên cạnh menu xổ xuống **Chế độ xem buổi** (`#session-view-mode`), còn nút **Tuần hiện tại** chỉ hiện khi đang xem theo tuần.

## Nút = đưa về hôm nay và chuyển qua lại thanh vàng · v1.36.1 — 13/12/2026 20:54 (UTC+7)

- Khi cột ngày hôm nay chưa hiển thị hoặc lịch chưa căn vừa, bấm nút **=** (`#session-zoom-fit`) sẽ đưa về vùng quan sát vừa chứa ngày hôm nay.
- Bấm tiếp **=** để nhảy tới quan sát thanh giờ vàng hiện tại, và bấm lại lần nữa để quay về vùng chứa ngày hôm nay.

## Thanh chấm chuyển nhanh khu vực · v1.36.0 — 13/12/2026 20:52 (UTC+7)

- Thêm thanh chấm dọc cố định bên lề trái (`#section-rail`) hoạt động giống thanh nhảy mục của khung chat: hiển thị các phần đang có (**Dashboard**, **Khung tím**, **Lịch**), tự sáng chấm của phần đang xem và bấm để cuộn tới đầu phần đó vừa màn hình.

## Căn thanh header tím lên đầu màn hình · v1.35.3 — 13/12/2026 20:47 (UTC+7)

- Khi bấm vùng trống trên phần đầu bảng tím hoặc đổi chế độ xem buổi học, luôn căn mép trên của bảng tím sát đầu màn hình thay vì căn giữa khi ít buổi.

## Khóa cuộn chỉ khóa dọc · v1.35.2 — 13/12/2026 20:41 (UTC+7)

- Chế độ **Khóa cuộn** trên lịch dọc (`#session-calendar`) nay chỉ khóa cuộn và zoom theo chiều dọc, vẫn cho phép cuộn ngang (`overflow-x: auto`, `touch-action: pan-x`, `Shift + cuộn`).
- Hỗ trợ giữ chuột trái và kéo để cuộn ngang trên lịch dọc (và kéo cả hai chiều khi mở khóa cuộn).

## Nút Hủy xem & tự căn khung khi đổi chế độ · v1.35.1 — 13/12/2026 20:40 (UTC+7)

- Khi chọn chế độ xem trong menu **Chế độ xem buổi** (`#session-view-mode`), tự động focus và căn khung bảng tím vừa màn hình.
- Đổi nút **Tuần hiện tại** thành **Hủy xem** ở các chế độ không theo tuần (**Toàn bộ buổi**, **Tất cả buổi sắp tới**, **Toàn bộ buổi đã kết thúc**, **Có ghi chú**, **Chỉ môn này**) để quay nhanh về chế độ **Buổi trong tuần** hiện tại.

## Kéo chọn vùng trên thanh tổng quan & focus · v1.35.0 — 13/12/2026 20:37 (UTC+7)

- Kéo chuột từ điểm A tới điểm B trên thanh thời gian **Tổng quan học kỳ** (`#course-overview`) để quan sát đúng khoảng thời gian vừa chọn.
- Bấm vào vùng trống trong khung **Tổng quan học kỳ** để focus và cuộn phần tổng quan cùng lịch bên dưới vừa màn hình.

## Gộp Chỉ môn này vào menu chế độ xem · v1.34.4 — 13/12/2026 20:34 (UTC+7)

- Chuyển tùy chọn **Chỉ môn này** vào menu xổ xuống chế độ xem buổi học (`#session-view-mode`), bỏ nút riêng bên cạnh.

## Focus bảng tím khi bấm vùng trống · v1.34.3 — 13/12/2026 20:30 (UTC+7)

- Bấm vào vùng trống trên phần đầu nền lâu đài tím của bảng tuần (**Buổi học**) để focus và căn khung bảng tím vừa màn hình.

## Khóa cuộn mặc định · v1.34.2 — 13/12/2026 20:27 (UTC+7)

- Bật sẵn chế độ **Khóa cuộn** ở chế độ xem lịch dọc của tab **Buổi học** để tránh cuộn hoặc zoom nhầm khi lướt trang; bấm nút **Khóa cuộn** để mở khóa khi cần.

## Tiny Town trên cả ba timeline · v1.31.0 — 13/12/2026 19:16 (UTC+7)

Mở `?demo=all&view=sessions` để thử với thời khóa biểu mẫu. Mở **Làng** cạnh **Sổ tay** để đổi cảnh ngày và đêm cho làng, nền trang và bản đồ tổng quan.

- **Buổi học** dùng bảng tuần có nền lâu đài tím. Mỗi thẻ ghi tên môn, số buổi, tuần của môn, ngày giờ, phòng nếu có và thời gian còn lại. Buổi đã qua chuyển xám. Buổi đang chọn có viền tím và cờ vàng. Khi đang học, khung vàng hiển thị tiến độ của buổi đó.
- **Trên bảng tuần**, rê chuột lên tên môn để xem chi tiết. Bấm thẻ để chọn, bấm lại thẻ đang chọn để tới ô lịch. Trong lịch, bấm lại ô đang chọn để ghi chú, đánh dấu nghỉ hoặc nhập lịch học bù.
- **Trong lịch dọc**, cột hôm nay có dấu kim cương. Vạch giờ chuyển xanh khi có tiết. Bấm **−**, **=** hoặc **+** để thu nhỏ, xem vừa các buổi hoặc phóng to. Các ô hẹp ưu tiên tên môn, còn chi tiết đầy đủ có trong popup.
- **Học phần** dùng cùng chân dung với bảng tuần, Sổ tay và popup. Mã môn hoặc tên môn quyết định chân dung. Nhiều môn có thể dùng chung một nhân vật.
- **Deadline** dùng biểu tượng vật phẩm và thanh chia vạch theo trạng thái. Kéo khung vàng trên bản đồ tổng quan để di chuyển vùng xem.

## Sổ tay Tiny Town · v1.30.0 — 13/12/2026 17:36 (UTC+7)
Bấm **thẻ nhân vật** cạnh rương để đi thẳng tới ô trên timeline. Ô vừa mở sáng viền vàng trong giây lát. Khi cuộn xuống, bấm **Lên đầu trang** để quay lại đầu trang.
## Tiny Town · v1.28.0 — 13/12/2026 12:40 (UTC+7)

Mỗi tab có một cảnh pixel riêng. Tab **Deadline** mở ra ngôi làng bên sông, **Học phần** có cổng thành và **Buổi học** có rừng cây mùa thu. Bấm **đồng hồ ở góc phải** để bật đèn trong làng hoặc trở về ban ngày. Trình duyệt nhớ lựa chọn này nếu cho phép lưu cục bộ.

Thanh cạnh rương tính theo tab đang mở. Với deadline, thanh tăng khi bạn bấm **Xong**. Với học phần và buổi học, thanh dùng số mục đã kết thúc trên dashboard. Rương mở khi danh sách có dữ liệu và đạt 100%. Bấm **Thống kê học phần** trong tab **Buổi học** để xem thêm tổng giờ, môn yêu thích và đếm ngược đến cuối kỳ.


</details>

### Điều hướng giữa các buổi học — 11/12/2026 15:29 (UTC+7)

Bấm **Buổi tiếp theo** hoặc **Buổi trước** nhiều lần để duyệt lần lượt các buổi. Nút lùi dừng ở buổi đang học hoặc buổi sắp tới gần nhất nếu hiện tại không có tiết. Các nút tự tắt khi hết buổi theo hướng tương ứng. Khung viền vàng hiển thị số thứ tự và tổng số buổi của môn.

### Sửa nút Buổi đầu và Buổi cuối — 11/12/2026 15:37 (UTC+7)

Trong tab **Buổi học**, hai nút chọn đúng buổi đầu hoặc buổi cuối của môn và đồng bộ ngày giờ, số buổi, nội dung chi tiết và trạng thái đang học trong khung quan sát.

### Popup tên môn và số buổi có thể đi tiếp — 11/12/2026 15:43 (UTC+7)

Rê chuột hoặc chạm tên môn trong khung vàng để xem giờ học, thông tin lịch và trạng thái của buổi đang chọn. Cạnh **Buổi tiếp theo**, bộ đếm giảm theo số buổi còn có thể đi tiếp và về 0 ở buổi cuối.

### v1.0.0 — 11/12/2026 15:46 (UTC+7)

Hiển thị số phiên bản cạnh biểu tượng đồng hồ cát và tên **Deadline Tracker**. Đây là mốc bắt đầu đánh số phiên bản. Mỗi bản cập nhật giao diện, tính năng hoặc sửa lỗi sẽ tăng số phiên bản và có mục ghi lại trong README.

### v1.0.1 — 11/12/2026 15:49 (UTC+7)

Tên môn trong khung vàng mở cùng popup Minecraft với thanh buổi học trên timeline, gồm ngày giờ, đếm ngược, số buổi và thông tin lịch.

### v1.0.2 — 11/12/2026 15:54 (UTC+7)

Bỏ gạch chân dưới tên môn trong khung vàng. Tên môn chuyển xanh khi buổi đang xem diễn ra và hiển thị vàng ở các buổi khác.

### v1.1.0 — 11/12/2026 15:57 (UTC+7)

Thêm đếm ngược cạnh nút **Buổi tiếp theo**. Thời gian tự cập nhật đến lúc bắt đầu buổi mà nút sẽ mở và đổi theo buổi đang xem. Dòng đếm ngược ẩn khi không còn buổi để đi tiếp.

### v1.2.0 — 11/12/2026 16:03 (UTC+7)

Thêm khung viền tím bên dưới khung quan sát. Khung hiển thị tên môn, ngày giờ, số thứ tự của buổi tiếp theo và đếm ngược đến lúc bắt đầu. Nội dung đổi theo nút **Buổi tiếp theo** và tự ẩn khi không còn buổi để đi tiếp.

### v1.3.0 — 11/12/2026 16:05 (UTC+7)

Dashboard tab **Buổi học** hiển thị số buổi còn lại hôm nay và trong tuần lịch từ thứ Hai đến Chủ nhật. Buổi đang diễn ra được tính vào số còn lại cho đến lúc kết thúc. Khi có tiết, dashboard hiện dải xanh với tên môn và thời gian còn lại.

### v1.4.0 — 11/12/2026 16:17 (UTC+7)

Gộp khung quan sát buổi học thành một khung vàng khi đang có tiết và tím khi không có tiết. Dùng vùng trái và phải có viền sáng khi rê chuột để đổi buổi. Nút **Nhảy tới timeline** đưa khung thời gian tới buổi đang hiển thị, còn bộ đếm bên cạnh cho biết số lần có thể đi tiếp. Tên môn dùng chung popup với thanh timeline ở cả hai trạng thái.

### Đưa v1.4.0 lên bản chính — 11/12/2026 16:20 (UTC+7)

Tổng kết thay đổi từ PR #2 gồm điều hướng qua từng buổi, khung quan sát vàng/tím, popup dùng chung với timeline, đếm ngược và thống kê hôm nay/tuần này.

### v1.5.0 — 11/12/2026 18:33 (UTC+7)

Trong tab **Buổi học**, chọn **Sửa buổi học** để thêm ghi chú, đánh dấu nghỉ hoặc đặt ngày giờ học bù. Buổi nghỉ vẫn xuất hiện mờ trên timeline và được bỏ qua trong điều hướng, đếm ngược và thống kê buổi học. Buổi học bù thay thế lịch của buổi đó, còn **Theo lịch gốc** khôi phục ngày giờ ban đầu. Thay đổi được lưu trên trình duyệt.

### v1.6.0 — 11/12/2026 18:40 (UTC+7)

Popup từng buổi hiển thị ghi chú đã nhập thành một dòng riêng, kể cả với buổi nghỉ hoặc học bù. Bật **Chỉ môn này** để duyệt lùi, tới và nhảy trên timeline theo học phần đang chọn. Số lượt đi tiếp được tính theo phạm vi đang chọn.

### v1.7.0 — 11/12/2026 18:47 (UTC+7)

Thêm ô **Chọn môn** cạnh **Chỉ môn này**, chỉ liệt kê môn còn buổi chưa kết thúc. Chọn một môn để mở buổi khả dụng gần nhất và giới hạn điều hướng theo môn đó. Trong cùng khung, xem trước tối đa ba môn khác kế tiếp theo giờ học, kèm số buổi và đếm ngược.

### v1.8.0 — 11/12/2026 21:37 (UTC+7)

Khung tím hiển thị từng trang tối đa 6 buổi kế tiếp, kể cả khi nhiều buổi thuộc cùng một môn. Rê chuột để xem popup, bấm vào mảnh để nhảy tới timeline. Khi có tiết, khung vàng chỉ hiện buổi đang diễn ra. Bỏ bộ đếm lượt đi tiếp, ẩn mũi tên ở đầu hoặc cuối danh sách và tô đỏ ghi chú trong popup.

### v1.9.0 — 11/12/2026 21:47 (UTC+7)

Khung tím lấy lịch tuần hiện tại (thứ Hai đến Chủ nhật), tối đa 6 buổi mỗi trang. Buổi đã kết thúc vẫn hiện màu xám và xem lại được. Sang tuần mới, danh sách tự đổi theo lịch tuần mới. Khi đang có tiết, khung chỉ hiện buổi đang diễn ra. Bấm một mảnh để xuống timeline sẽ chuyển focus xuống thanh của buổi và bỏ viền chọn trên mảnh.

### v1.10.0 — 11/12/2026 21:57 (UTC+7)

Khung tím hiển thị mỗi học phần một mảnh trong tuần đang xem. Mỗi mảnh ưu tiên buổi chưa kết thúc gần nhất, hoặc buổi đã kết thúc gần nhất nếu tuần đó hết lịch. Popup chỉ mở khi rê đúng tên môn. Viền tím đánh dấu môn được chọn sau khi bấm xuống timeline. Mũi tên lật từng tuần, đầu khung hiện tuần ISO trong năm, còn từng mảnh hiện tuần tính từ tuần có buổi đầu tiên của môn.

### v1.11.0 — 11/12/2026 22:08 (UTC+7)

Bỏ nút **Nhảy tới timeline** vì có thể bấm trực tiếp vào mảnh buổi học. Thêm nút **Tuần hiện tại** và đưa tuần của học phần đang xem xuống dưới tuần/năm. Lịch tự bỏ qua tuần trống để đến tuần có buổi học gần nhất theo hướng đang duyệt, kể cả qua học kỳ khác. Nếu không còn lịch phía trước, khung hiện **Không còn buổi học**.

### v1.12.0 — 11/12/2026 22:20 (UTC+7)

Cho chọn cả môn đã kết thúc trong khung tuần. Khi chọn môn, khung hiện toàn bộ buổi từ đầu đến cuối, khoảng tuần trong năm và số tuần của môn trên từng buổi. Các nút lật tuần được ẩn, buổi đã qua vẫn xám và buổi chưa kết thúc vẫn tím. **Hủy chọn** trở lại tuần và mảnh đang chọn trước đó.

### v1.12.1 — 11/12/2026 22:25 (UTC+7)

Dòng tuần của học phần hiển thị thêm số thứ tự và tổng số buổi cạnh tên môn. Số buổi khớp với buổi đang được chọn, kể cả khi bấm xem một buổi khác rồi quay lại khung.

### v1.12.2 — 11/12/2026 22:31 (UTC+7)

Khung tím mở với các mảnh chưa có viền chọn. Bấm lần đầu để chọn mảnh và hiện viền tím. Bấm lại đúng mảnh đã chọn để nhảy xuống timeline.

### v1.13.0 — 11/12/2026 22:39 (UTC+7)

Nút **Tuần hiện tại** bị khóa khi đang xem đúng tuần này. Trong tab **Buổi học**, các nút **Buổi đầu**, **Buổi cuối** và **Thoát** chuyển xuống ngay trên timeline và chỉ hiện khi đang quan sát một buổi. Nút **Thoát** đưa người dùng trở lại khung buổi học. Nút **Chi tiết** được bỏ khỏi khung tím.

### v1.14.0 — 11/12/2026 22:49 (UTC+7)

Khung tím luôn đánh viền mảnh khớp với môn và số buổi trên tiêu đề. Cặp mũi tên lật tuần nằm cạnh tuần/năm. Khi quan sát một thanh timeline, ba vùng bằng nhau **Buổi trước**, **Về trang tím**, **Buổi kế** xuất hiện ngay trên hoặc dưới thanh tùy khoảng trống. Hai nút ngoài duyệt các buổi của cùng học phần.

### v1.14.1 — 11/12/2026 22:55 (UTC+7)

Ba ô quan sát có cùng kích thước, theo thứ tự **Buổi trước**, **Trang tím**, **Buổi kế**. Rê chuột hoặc dùng bàn phím để mở popup của buổi đích từ hai nút ngoài.

### v1.15.0 — 11/12/2026 23:01 (UTC+7)

Nút giữa trên timeline hiện **Tuần này** khi đang xem buổi thuộc tuần khác và có buổi để nhảy về. Nút ưu tiên cùng học phần, rồi đến lịch của môn khác nếu cần. Khi đã xem buổi trong tuần hiện tại hoặc tuần này trống, nút hiện **Trang tím**.

### v1.16.0 — 11/12/2026 23:02 (UTC+7)

Bấm lại đúng buổi đang ở chế độ **Vừa buổi học** để mở bảng **Sửa buổi học** và nhập ghi chú ngay. Thao tác dùng được trên thanh timeline và trên mảnh tương ứng trong khung buổi học.

### v1.16.1 — 11/12/2026 23:07 (UTC+7)

Bỏ ô xổ xuống **Chọn môn**. Nút **Chỉ môn này** mở toàn bộ lịch của môn đang có viền tím. Cập nhật hướng dẫn sử dụng tab **Buổi học** để tổng kết các thay đổi đưa lên bản chính trong PR #3.

### v1.17.0 — 12/12/2026 07:13 (UTC+7)

Khung tím hiển thị từng buổi trong tuần, kể cả nhiều buổi của cùng một học phần. Popup lịch học hiển thị tuần ISO trong năm, hoặc khoảng tuần nếu lịch kéo dài qua nhiều tuần.

### v1.18.0 — 12/12/2026 07:26 (UTC+7)

Timeline tab **Buổi học** dùng cột ngày và trục giờ dọc. Chiều cao của mỗi mảnh thể hiện thời lượng buổi. Các buổi trùng giờ nằm cạnh nhau. Nút **Hôm nay** giữ khung quan sát đã chọn, kể cả **Tuần lịch**, và đưa lịch về khoảng chứa hôm nay. Hai mũi tên điều hướng đồng bộ tuần trên khung tím.

### v1.18.1 — 12/12/2026 07:30 (UTC+7)

Tab **Buổi học** giữ nguyên khung ngày hoặc tuần khi chọn buổi, chuyển buổi hoặc quay về trang tím. Nếu buổi đích nằm ngoài khung, lịch chuyển đến khoảng chứa buổi đó với cùng chế độ xem. Popup và các nút điều hướng cạnh thanh vẫn hoạt động.

### v1.18.2 — 12/12/2026 07:32 (UTC+7)

Nút **Hôm nay** trong tab **Buổi học** tự khóa khi khoảng đang xem đã chứa thời điểm hiện tại và bật lại khi chuyển sang khoảng khác.

### v1.19.0 — 12/12/2026 07:39 (UTC+7)

Timeline có bốn nút riêng **Buổi trước**, **Hiện tại**, **Buổi sau** và **Trang tím**. Ba nút đầu chỉ bật nếu có buổi đích hợp lệ. **Trang tím** luôn đóng chế độ quan sát và quay lại khung buổi học.

### v1.19.1 — 12/12/2026 07:46 (UTC+7)

Popup trên timeline dọc ưu tiên mở bên cạnh mảnh buổi học. Trên màn hình hẹp, popup chuyển lên trên hoặc xuống dưới và căn theo phần mảnh còn nhìn thấy.

### v1.19.2 — 12/12/2026 07:49 (UTC+7)

Chuyển cụm **‹ Hôm nay ›** và ô chế độ xem xuống cạnh **Ngày đánh dấu**, ngay dưới **Tổng quan học kỳ** ở tab **Buổi học**. Hoàn tác thay đổi vị trí popup của v1.19.1.

### v1.19.3 — 12/12/2026 07:52 (UTC+7)

Hai mũi tên **‹ ›** giữ cụm nút ở cùng vị trí trên màn hình khi lịch và chiều cao của khung tím thay đổi.

### v1.19.4 — 12/12/2026 07:54 (UTC+7)

Tab **Buổi học** mặc định mở **Tuần lịch**. Khi đổi chế độ xem, cụm điều khiển giữ nguyên vị trí trên màn hình, kể cả khi chuyển sang khung giờ ngắn.

### Đưa v1.19.4 lên bản chính — 12/12/2026 07:57 (UTC+7)

Tổng kết PR #4 gồm timeline buổi học theo trục giờ dọc, chế độ Tuần lịch mặc định, từng buổi hiện riêng trong khung tím, tuần trong năm trên popup và cụm điều khiển dưới Tổng quan học kỳ.

### v1.20.0 — 12/12/2026 09:29 (UTC+7)

Chụm hoặc tách hai ngón tay trên timeline dọc để co giãn trục giờ. Vạch thời điểm hiện tại có nhãn giờ và phút.

### v1.21.0 — 12/12/2026 09:32 (UTC+7)

Trên laptop, đưa chuột lên timeline dọc rồi giữ **Ctrl** và cuộn lên hoặc xuống để co giãn trục giờ. Hỗ trợ bánh xe chuột hoặc cuộn hai ngón trên touchpad.

### v1.22.0 — 12/12/2026 09:37 (UTC+7)

Thêm nút **− / +** để thu nhỏ và phóng to trục giờ cạnh các nút lịch. Khung buổi học hiện số buổi đang hiển thị bằng nhãn màu tím sáng.

### v1.23.0 — 12/12/2026 09:41 (UTC+7)

Nút **=** giữa **−** và **+** tự căn trục giờ theo buổi sớm nhất và muộn nhất của khoảng đang xem. Nút bị khóa nếu khung không có buổi học.

### v1.23.1 — 12/12/2026 09:47 (UTC+7)

Bấm khoảng trống trên timeline dọc để bỏ chọn buổi và ẩn thanh điều hướng của buổi. Khung lịch và vị trí cuộn được giữ nguyên.

### v1.23.2 — 12/12/2026 09:57 (UTC+7)

Bỏ bóng chữ thừa và thêm viền đen cho nhãn số buổi trên trang trong khung buổi học để chữ rõ nét, dễ đọc hơn.

### v1.28.0 — 13/12/2026 12:40 (UTC+7)

- Thêm giao diện Tiny Town cho cả ba tab, hai cảnh ngày và đêm, thanh tiến độ và rương mở khi hoàn tất. Giao diện tự căn cảnh làng theo chiều rộng màn hình.
- Đưa thao tác dán JSON, sao chép prompt, nhập file, xuất JSON và reset deadline vào menu **Dữ liệu**. Tab Buổi học có nút mở rộng **Thống kê học phần**.
- Ghi nguồn hai bộ hình CC0 của Kenney. Giữ nguyên định dạng JSON và các khóa lưu deadline, học phần, ghi chú.

### v1.28.1 — 13/12/2026 13:59 (UTC+7)

Hoàn thiện khả năng truy cập cho toàn bộ giao diện Tiny Town: bản đồ được gắn nhãn cho trình đọc màn hình, tiến độ rương thông báo thay đổi trực tiếp và menu **Dữ liệu** sử dụng cấu trúc điều hướng bàn phím chuẩn.

### v1.29.0 — 13/12/2026 14:22 (UTC+7)

Thêm nút **Xem toàn bộ dữ liệu mẫu** trong menu **Dữ liệu** để tải deadline, học phần và buổi học cùng lúc. Menu mẫu hỗ trợ mở bằng bàn phím, điều hướng bằng mũi tên và đóng bằng Escape. Liên kết `?demo=all` hoặc `?demo=all&view=sessions` tự mở dữ liệu mẫu tương ứng.

### v1.30.0 — 13/12/2026 17:36 (UTC+7)

- Thêm thẻ pháp sư với đếm ngược theo thời gian thực, mở đúng mốc trên timeline và nút **Về làng**. Thanh deadline hiển thị thời gian còn lại bằng tiếng Việt.
- Thêm **Sổ tay** theo tab, tìm không dấu và lọc trạng thái. Tách buổi nghỉ, cập nhật giờ học bù và giữ đúng chế độ xem khi mở một buổi.
- Sửa `?demo=all` để mở cả thời khóa biểu từ tab Deadline. Dùng lại dữ liệu mẫu trong bộ nhớ và khóa reset khi xem mẫu.

### v1.31.0 — 13/12/2026 19:16 (UTC+7)

- Đồng bộ giao diện Tiny Town trên bảng tuần, ba timeline, bản đồ tổng quan, bảng thống kê, Sổ tay, popup và các hộp thoại.
- Thêm nhân vật theo học phần, cờ đánh dấu buổi được chọn và biểu tượng ghi chú. Bảng tuần hiển thị thêm phòng học nếu có.
- Lịch dọc hiển thị thứ, ngày, giờ, số buổi và phòng theo kích thước ô. Khi mở lịch giữa buổi, lịch đưa cột đang học và vạch giờ vào vùng xem.
- Giữ nhãn nghỉ hoặc học bù khi thu nhỏ, sửa lời đếm ngược của từng buổi và mở rộng bốn nút điều hướng để chữ không chồng nhau.

### v1.32.0 — 13/12/2026 19:53 (UTC+7)

- Thêm bốn chế độ xem bên cạnh nút **Tuần hiện tại**. Bảng mặc định hiển thị tất cả buổi trong tuần. Có thể xem cả lịch, chỉ xem buổi chưa bắt đầu hoặc nhập số buổi sắp tới muốn xem.
- Tiêu đề hiển thị tuần hoặc khoảng tuần của danh sách. Buổi đã kết thúc vẫn có màu xám.

### v1.32.1 — 13/12/2026 19:56 (UTC+7)

- Các nút lùi, tiến và **Hôm nay** trên lịch buổi học tự căn trục giờ để xem vừa các buổi trong khung mới, giống nút **=**.

### v1.32.2 — 13/12/2026 20:01 (UTC+7)

- Hiển thị số buổi trong từng tùy chọn của bảng tuần. Thay chế độ nhập số lượng bằng **Toàn bộ buổi đã kết thúc**.

### v1.32.3 — 13/12/2026 20:06 (UTC+7)

- Đặt nút **Tuần hiện tại** giữa hai mũi tên chuyển tuần trên bảng tím.

### v1.32.4 — 13/12/2026 20:08 (UTC+7)

- Khi lịch buổi học đã căn vừa, bấm **=** để cuộn đến vạch giờ hiện tại nếu vạch nằm trong khung lịch đang xem.

### v1.32.5 — 13/12/2026 20:10 (UTC+7)

- Giữ vị trí nhìn khi lưu chỉnh sửa buổi học. Nếu giờ học giữ nguyên, lịch giữ cả vị trí cuộn ngang và dọc.

### v1.32.6 — 13/12/2026 20:11 (UTC+7)

- Nút **=** chuyển qua lại giữa căn vừa lịch buổi học và cuộn đến vạch giờ hiện tại. Khi quay lại chế độ căn vừa, lịch khôi phục vị trí cuộn ngang trước đó.

### v1.33.0 — 13/12/2026 20:12 (UTC+7)

- Thêm bộ lọc **Có ghi chú** và số buổi tương ứng trong menu chế độ xem của bảng tím.

### v1.33.1 — 13/12/2026 20:15 (UTC+7)

- Đặt ba nút chuyển tuần trên tiêu đề tuần và giữ vị trí từng nút khi tuần thay đổi.

### v1.33.2 — 13/12/2026 20:16 (UTC+7)

- Khi đổi chế độ xem lịch buổi học, tự căn trục giờ từ buổi đầu đến buổi cuối trong khung mới.

### v1.34.0 — 13/12/2026 20:19 (UTC+7)

- Thêm nút **Khóa cuộn** cạnh chế độ xem lịch buổi học. Khi bật, lịch chặn cuộn và thu phóng bằng chuột hoặc cảm ứng. Các nút chuyển lịch và căn vừa vẫn dùng được.

### v1.34.1 — 13/12/2026 20:22 (UTC+7)

- Giữ chế độ căn vừa khi chuyển bằng **Buổi trước**, **Hiện tại** hoặc **Buổi sau** trên lịch buổi học.

### v1.38.4 — 13/12/2026 22:40 (UTC+7)

- Tránh cập nhật lại tùy chọn **Chỉ môn này** mỗi giây khi trạng thái giữ nguyên, để menu chọn buổi không bị làm mới liên tục.

### v1.38.5 — 13/12/2026 22:46 (UTC+7)

- Khi khóa cuộn dọc trong lịch buổi học, vuốt dọc trên lịch vẫn cuộn được trang để về bảng tím hoặc dashboard.

### v1.39.0 — 13/12/2026 23:13 (UTC+7)

- Vẽ lại cảnh Tiny Town trên đảo nổi và đồng bộ giao diện ba tab, dashboard, sổ tay, popup, hộp sửa và màn hình khi chưa có dữ liệu.
- Thêm hàng bảy ngày vào bảng tuần. Bấm lặp trên một ngày để chọn lần lượt các buổi, kể cả khi một môn có nhiều buổi trong ngày.
- Dùng màu theo môn, tách giờ học và phòng trên thẻ, thêm dải biểu thị số thứ tự buổi. Điện thoại hẹp hiển thị mỗi thẻ một hàng.
- Căn lịch dọc lần đầu theo giờ có tiết và đưa cột hôm nay vào tầm nhìn trong tuần hiện tại. Giữ định dạng JSON và các khóa lưu dữ liệu cũ.

### v1.39.1 — 14/12/2026 06:25 (UTC+7)

- Zoom lịch dọc bằng nút hoặc hai ngón tay nhẹ hơn, nhất là khi xem cả học kỳ. Vị trí buổi học và vạch giờ hiện tại được tính theo cùng một trục giờ.
- Gom thao tác kéo và cuộn ngang theo từng khung hình. Khi kéo chọn một khoảng mới trên tổng quan buổi học, hai mốc ngày giờ thay đổi ngay và lịch chi tiết cập nhật khi thả tay.
- Giảm việc dựng lại lịch lúc mở trang và chuyển tuần. Đồng hồ, vạch giờ và tiến độ buổi đang học vẫn chạy theo giây. Các bộ đếm theo phút chỉ cập nhật khi sang phút mới hoặc khi bạn thao tác.
- Giảm hiệu ứng làm mờ khi cuộn và tạm dừng cập nhật khi tab trình duyệt bị ẩn. Lịch đồng bộ lại với giờ hiện tại khi quay về tab.

### v1.39.2 — 14/12/2026 06:31 (UTC+7)

- Trên lịch buổi học, trỏ vào tên môn để xem popup. Bấm ở bất kỳ vị trí nào trong ô để chọn buổi.

### v1.39.3 — 14/12/2026 06:33 (UTC+7)

- Bấm một lần vào thẻ buổi học trên trang tím để nhảy thẳng tới ô lịch. Các nút điều hướng cũng chuyển ngay tới vị trí đã chọn.

### v1.39.4 — 14/12/2026 06:38 (UTC+7)

- Bỏ ô Ngày đánh dấu và nút × khỏi thanh công cụ của tab Buổi học.

### v1.39.5 — 14/12/2026 06:41 (UTC+7)

- Thẻ buổi học ở trang tím và lịch dọc nhấc nhẹ khi rê chuột. Tôn trọng tùy chọn giảm chuyển động.

### v1.40.0 — 14/12/2026 06:44 (UTC+7)

- Trang tím có hai bộ lọc Buổi đầu mỗi môn và Buổi cuối mỗi môn, kèm số buổi khớp. Học phần chỉ có một buổi xuất hiện ở cả hai bộ lọc.

### v1.41.0 — 14/12/2026 07:34 (UTC+7)

- Vạch giờ trên lịch buổi học đếm ngược đến buổi kế tiếp, bỏ qua buổi nghỉ và dùng giờ đã cập nhật của buổi học bù. Khi hết lịch, nhãn chỉ hiển thị giờ hiện tại.

### v1.41.1 — 14/12/2026 07:39 (UTC+7)

- Đếm ngược tới buổi học dùng nhãn tím cạnh giờ hiện tại, chỉ hiển thị tổng số giờ và phút, làm tròn lên phút.

### v1.42.0 — 14/12/2026 12:38 (UTC+7)

- Trước buổi học, ô tím đếm tới giờ bắt đầu. Trong buổi học, ô cam đếm tới giờ kết thúc và ô xanh lá hiển thị số phút đã học.

### v1.42.1 — 14/12/2026 12:41 (UTC+7)

- Khi đang học, vạch giờ chỉ hiện ô hồng ghi số phút đã học bên cạnh đồng hồ. Trước buổi học, ô tím đếm tới giờ bắt đầu.

### v1.42.2 — 14/12/2026 12:44 (UTC+7)

- Ô buổi đang học trên lịch dọc có viền xanh sáng và nhãn Đang học khi đủ chỗ. Viền tự tắt khi buổi kết thúc.

### v1.42.3 — 14/12/2026 12:47 (UTC+7)

- Bấm thẻ trên trang tím đưa khung lịch đã căn vừa vào giữa màn hình, kể cả khi chọn lại cùng buổi.

### v1.42.4 — 14/12/2026 13:28 (UTC+7)

- Bỏ ô hồng trên vạch giờ. Toàn bộ thẻ đang học có nền chuyển sắc xanh ngọc và dải sáng bên trái.

### v1.42.5 — 14/12/2026 13:32 (UTC+7)

- Trong giờ học, mốc xanh thu gọn ở mép cột và đồng hồ hiện dưới ngày hôm nay để tên môn, phòng và giờ học dễ đọc.

### v1.42.6 — 14/12/2026 13:35 (UTC+7)

- Thẻ đang học dùng nền ngọc trầm, viền bạc hà và nhãn trạng thái phía trên. Thẻ cao tách thông tin phòng xuống chân thẻ, thẻ nhỏ ưu tiên tên môn.

### v1.42.7 — 14/12/2026 13:44 (UTC+7)

- Thẻ Đang học dùng nền kính xanh ngọc tối, viền gradient 1 px, tên môn phía trên giờ và phòng, cùng chấm trạng thái chuyển động nhẹ. Mở `the-dang-hoc.html` để xem mẫu độc lập.

### v1.42.8 — 14/12/2026 13:48 (UTC+7)

- Sửa lỗi tên môn dài bị cắt giữa dòng trên thẻ đang học khi xem lịch tuần trên điện thoại.

### v1.42.9 — 14/12/2026 13:57 (UTC+7)

- Thẻ đang học dùng lại nền xanh dương, nhân vật và phong cảnh pixel như thẻ Kiến trúc. Dấu Đang học chuyển sang xanh lá sáng.

### v1.42.10 — 14/12/2026 14:04 (UTC+7)

- Thẻ đang học có viền cyan lấp lánh, ánh vàng ở avatar và quầng xanh lá quanh nhãn trạng thái. Chế độ giảm chuyển động dùng ánh sáng tĩnh.

### v1.43.0 — 14/12/2026 18:20 (UTC+7)

- Thêm hiệu ứng cho thẻ buổi học tới (`data-next="true"`) trên lịch buổi học dọc: viền chuyển sắc hồng neon sang cyan, nền cực quang, sao băng và ánh sao lấp lánh, khung nhân vật phát sáng cùng giờ học vàng và phụ đề cyan. Tôn trọng tùy chọn giảm chuyển động.

### v1.44.0 — 14/12/2026 18:32 (UTC+7)

- Trang tím trong tab **Buổi học**: đổi chế độ mặc định **Buổi trong tuần** thành **Các buổi còn lại trong tuần** (chỉ hiện các buổi chưa kết thúc và không nghỉ trong tuần) và thêm mục **Tất cả buổi trong tuần** để xem toàn bộ lịch tuần.

## Cập nhật trên main · Đồng hồ đếm ngược

### v1.45.0 — 19/12/2026 14:31 (UTC+7)

- Thêm [Đồng hồ Minecraft](countdown.html) với thanh XP. Chọn giờ đích rồi nhấn Enter hoặc Bắt đầu. Nếu giờ đã qua, đồng hồ sẽ đếm tới ngày mai.

### v1.45.1 — 19/12/2026 14:32 (UTC+7)

- Thêm đường dẫn `/countdown.html` và `/countdown` cho Cloudflare Workers. Trang chủ vẫn mở Deadline Tracker.

## Cập nhật trên preview · Deadline Tracker

### v1.45.0 — 16/12/2026 13:14 (UTC+7)

- Trên lịch **Buổi học** dọc: đưa thẻ buổi học tiếp theo về giao diện chuẩn đồng bộ với các thẻ khác (bỏ hiệu ứng neon `data-next`).
- Tăng cường hiệu ứng cho thẻ buổi **Đang học** (`data-phase="active"`): nền cực quang cyan–ngọc lục bảo, quầng sáng viền nhịp thở, sao băng nhỏ, ánh sao lấp lánh, hào quang nhân vật và giờ học vàng – phụ đề cyan nổi bật. Tôn trọng tùy chọn giảm chuyển động.

### v1.46.0 — 16/12/2026 13:30 (UTC+7)

- Thẻ **Đang học** trên lịch dọc có viền sáng chạy xoay liên tục quanh 4 cạnh thẻ (`@property --active-angle`) cùng vệt sáng lướt qua nền.
- Thêm cụm 3 nút trạng thái **Xanh / Vàng / Đỏ** đổi màu và nhãn tự động theo tiến độ buổi học: **Bắt đầu** (xanh, `< 50%`), **Một nửa** (vàng, `50%–85%`) và **Sắp kết thúc** (đỏ, `>= 85%`), đồng bộ màu tia sáng trên viền xoay.

### v1.47.0 — 16/12/2026 14:53 (UTC+7)

- Đồng bộ hiệu ứng cho thẻ buổi **đang diễn ra** (`.lesson-tile.is-live`) trong **Trang tím**: viền sáng xoay liên tục quanh 4 cạnh thẻ, dải sáng lướt nền, sao băng, hào quang nhân vật và cụm 3 nút trạng thái **Xanh (Bắt đầu) / Vàng (Một nửa) / Đỏ (Sắp kết thúc)** theo tiến độ buổi học.

### v1.48.0 — 16/12/2026 15:45 (UTC+7)

- Bỏ khối thông tin lặp `#session-observer-body` trong **Trang tím** khi có buổi đang diễn ra.
- Thêm thanh **Progress bar** (kèm số phút còn lại và phần trăm đã trôi qua, đổi màu xanh/vàng/đỏ theo giai đoạn) ngay phía trên nút trạng thái trong thẻ buổi đang diễn ra trên Trang tím.
- Tăng hiệu ứng cho ảnh nhân vật `.resident` trên thẻ đang diễn ra: quầng sáng vàng–cyan nhịp thở và ngôi sao 4 cánh lấp lánh ở góc.

### v1.49.0 — 16/12/2026 15:56 (UTC+7)

- Avatar `.resident` trên thẻ buổi đang diễn ra dùng hiệu ứng **vỡ hạt pixel chuyển động** (`@keyframes pixel-shatter`, các hạt vuông 3×3px bắn tỏa ra quanh khung ảnh theo từng bước pixel).
- Căn chỉnh **Progress bar** vừa khít chiều rộng và mép phải bằng nút trạng thái ngay bên dưới, bỏ chữ `Còn Xp · Y%` để chỉ hiển thị thanh, thêm hiệu ứng sọc năng lượng chạy ngang cùng đầu sáng phát quang.

### v1.50.0 — 16/12/2026 17:03 (UTC+7)

- Biến thanh **Progress bar** trên thẻ buổi đang diễn ra thành hiệu ứng sao băng **Genshin Impact**: dải tiến độ là đuôi sao chổi chuyển sắc xanh dương → tím → hồng → vàng → trắng kèm bụi sao chuyển động, và đầu tiến độ hiện tại là **ngôi sao 4 cánh** tỏa sáng xoay nhẹ chạy tới.

### v1.51.0 — 16/12/2026 17:10 (UTC+7)

- Tinh chỉnh lại thanh **Progress bar** sao băng **Genshin Impact** cho giống ảnh Cầu Nguyện hơn: lõi tia sáng trắng sắc nét chạy trên nền đuôi xanh lam → tím → hồng magenta kèm các tia lửa vàng cam bay phía sau, và đầu tiến độ `.lesson-wish-head` có vòng sáng xanh–trắng, tia lóe ngang dài và ngôi sao 4 cánh mảnh nghiêng góc xoay lấp lánh.

### v1.52.0 — 16/12/2026 20:06 (UTC+7)

- Thêm chế độ **Giả lập đang học** (`#course-live-demo` trên banner dữ liệu mẫu và tham số URL `?live=1`), cố định đồng hồ lịch học mẫu vào giữa buổi đang học (`14:05` ngày `16/12/2026`, `63%` tiến độ) để có thể xem trước ngay thẻ đang học và thanh tiến độ sao băng Genshin Impact bất kỳ lúc nào trong ngày.

### v1.52.1 — 20/12/2026 14:53 (UTC+7)

- Đổi thanh tiến độ trên thẻ đang học thành thanh XP 10 ô kèm phần trăm, chuyển từ xanh sang vàng khi đã qua 85% buổi học.

### v1.52.2 — 20/12/2026 14:58 (UTC+7)

- Thẻ đang học dùng khung vàng, nền ô pixel, huy hiệu ba giai đoạn và thanh XP toàn chiều ngang. Thay viền xoay và ánh sáng quét bằng sao pixel và hiệu ứng XP theo nhịp, hỗ trợ giảm chuyển động.

### v1.52.3 — 20/12/2026 15:02 (UTC+7)

- Đồng bộ ô đang học trên lịch và thanh Đang có tiết với giao diện pixel, khung vàng và thanh XP. Thu gọn huy hiệu và ẩn XP khi ô lịch quá thấp.

### v1.53.0 — 20/12/2026 15:47 (UTC+7)

- Đồng bộ giao diện pixel cho Deadline, Học phần, Buổi học, thanh chọn ngày T2–CN, Sổ tay, biểu mẫu và hộp thoại. Các thẻ dùng chung khung vuông, nền ô, nút nổi và hiệu ứng theo từng bước.
- Thanh Đang có tiết, thẻ buổi học và ô lịch tính XP từ cùng một mốc thời gian. Huy hiệu chuyển màu ở 50% và 85%. Khi thu nhỏ lịch, ô ưu tiên thông tin buổi học.
- Đồng bộ [mẫu thẻ đang học](the-dang-hoc.html) và [đồng hồ đếm ngược](countdown.html). Giữ các đường dẫn Cloudflare của main.

### Khôi phục Minecraft v1.23.2 — 20/12/2026 15:52 (UTC+7)

- Khôi phục nguyên tệp Deadline Tracker từ 9f8aec5. Giữ đồng hồ đếm ngược và các tuyến Cloudflare.

### v1.54.0 — 20/12/2026 16:14 (UTC+7)

- Giữ phông MC Viet, nền đất, khối cỏ, thanh đá và ô vật phẩm của v1.23.2. Dùng lại chức năng của ba tab Deadline, Học phần và Buổi học từ v1.53.0.
- Thêm rương tiến độ, thẻ nhắc việc và Sổ tay dưới biển tên. Nút Làng mở ba cảnh Tiny Town theo tab và cho phép đổi ngày đêm.
- Đưa hàng ngày T2–CN, bộ lọc, lịch dọc có thu phóng và khóa cuộn, ghi chú, nghỉ và học bù vào giao diện Minecraft. Đồng bộ XP giữa dải đang học, thẻ buổi, ô lịch và [thẻ xem trước](the-dang-hoc.html).
- Giữ các khóa lưu trữ của hai bản và tách chỉnh sửa mẫu khỏi dữ liệu riêng. Điều chỉnh thanh công cụ, Sổ tay và biểu mẫu cho màn hình nhỏ.

### v1.55.0 — 21/12/2026 08:33 (UTC+7)

- Gỡ toàn bộ cảnh làng, hộp thoại, mã vẽ và bộ ảnh nhân vật cũ khỏi ứng dụng. Thay bằng cảnh rừng và núi dựng từ khối vuông, bộ vật phẩm theo môn và rương tiến độ.
- Chuyển điều hướng, Sổ tay và nút đổi ngày đêm lên thanh đá. Gom thao tác dữ liệu deadline vào menu trên cả máy tính và điện thoại.
- Đồng bộ ô chọn thứ, bảng buổi học, Sổ tay, thẻ đang học và đồng hồ đếm ngược với giao diện Minecraft. Thẻ nhắc và Sổ tay dùng cùng mốc thời gian với lịch khi giả lập đang học.
- Giữ nguyên dữ liệu học tập và định dạng nhập xuất. Tùy chọn ngày đêm được lưu riêng ở `deadline-tracker-lighting`.

### v1.56.0 — 21/12/2026 08:56 (UTC+7)

- Làm lại lịch dọc trong tab **Buổi học** với nền hồ và núi, thẻ môn theo cảnh pixel, vật phẩm, nhãn phòng và thanh XP cho tiết đang học. Tất cả hình ảnh được nhúng trong HTML.
- Thêm khoảng ngày, tổng số buổi, số buổi từng ngày và dấu màu theo môn. Làm nổi cột hôm nay và thời gian còn lại tới buổi kế tiếp.
- Giữ cột giờ khi vuốt ngang, giảm mật độ nhãn giờ khi thu nhỏ và hỗ trợ phím **=**. Đồng bộ thẻ mẫu với lịch mới.

### v1.56.1 — 21/12/2026 09:13 (UTC+7)

- Dựng lại nền lịch theo phong cách Minecraft với rừng cây khối vuông, mặt hồ và bến gỗ. Chế độ ban đêm có trăng, sao và ánh đuốc. Đồng hồ viền vàng ở góc lịch đổi theo nút ngày đêm.
- Đổi thanh điều hướng thành bảng gỗ với nút đá. Làm nổi ngày hiện tại bằng số vàng và nền xanh. Mỗi thẻ có ô vật phẩm và một cụm khối riêng như quặng kim cương, kệ sách hay tường đá.
- Chỉnh độ tương phản của nhãn phòng và thanh XP, đồng bộ thẻ đang học mẫu và căn lại nội dung khi thu nhỏ. Các hình được nhúng trực tiếp trong tệp HTML.

### v1.57.0 — 21/12/2026 09:59 (UTC+7)

- **Đồng bộ giao diện Minecraft cả 3 tab (`Deadline`, `Học phần`, `Buổi học`):** Áp dụng tiêu đề ván gỗ sồi (`--oak`), chân bảng thảm cỏ (`--turf`), khung thống kê có hốc biểu tượng kho đồ, thanh timeline/khóa học kiểu khối pixel, và nâng cấp khung quan sát (`#course-observer`) cùng thẻ buổi học theo bảng đá đen.
- **Nâng cấp pop-up và tooltip:** Thêm thanh tiêu đề gỗ cho toàn bộ hộp thoại, tách nút thao tác ở chân hộp thoại, bố trí `#course-detail-dialog` thành lưới thẻ kho đồ 2 cột gọn gàng, làm nổi bật hộp xác nhận xóa/reset và tinh chỉnh tooltip vật phẩm tím với phân cách rõ ràng.
- **Thêm hiệu ứng pixel:** Đom đóm/ánh sao lơ lửng trên banner đầu trang theo chế độ ngày đêm, hiệu ứng bật mở hộp thoại và tooltip, nhịp sáng cho thanh đang học và thẻ gấp, cùng tia hạt XP khi hoàn thành deadline hoặc đánh dấu sao yêu thích (tự tắt khi bật `prefers-reduced-motion`).

### v1.57.1 — 21/12/2026 10:07 (UTC+7)

- **Làm gọn & nâng cấp pop-up tooltip (`.deadline-tooltip`):** Đưa nhãn trạng thái lên góc phải tiêu đề thành huy hiệu màu theo trạng thái, gom giờ học + đếm ngược vào một hàng, đóng khung tiến độ buổi/tổng giờ, loại bỏ dòng ngày giờ bị lặp trên lịch buổi học và căn gọn nhãn nhập giờ trong hộp thoại thêm deadline.

### v1.57.2 — 21/12/2026 10:17 (UTC+7)

- **Đồng bộ chuyển tuần hai chiều ở tab Buổi học:** Bấm **‹**, **›** hoặc **Tuần hiện tại** trong khung quan sát (`#course-observer`) nay tự động dịch chuyển cả lịch dọc (`#session-calendar`) theo đúng tuần đang xem, đồng bộ hai chiều với nút chuyển tuần trên thanh công cụ lịch.

### v1.57.3 — 21/12/2026 10:23 (UTC+7)

- **Thêm hiệu ứng nhẹ cho thẻ buổi học:** Ô buổi học trên lịch dọc (`.course-period`) và thẻ buổi học tuần (`.lesson-tile`) có ánh lướt chéo nhẹ khi rê chuột, icon vật phẩm nhún nhẹ khi rê chuột hoặc đang chọn, và viền phát sáng dịu cho thẻ đang chọn.

### v1.57.4 — 21/12/2026 10:25 (UTC+7)

- **Gọn pop-up & tăng độ rõ hiệu ứng thẻ buổi học:** Bỏ `(còn X)` khỏi dòng tiến độ trong tooltip buổi học; tăng độ sáng vệt lướt enchanted, thêm nhịp lướt tự động cho thẻ đang chọn/đang học, tăng biên độ nhún + phát sáng cho icon vật phẩm và nâng khối rõ khi rê chuột.

### v1.57.5 — 21/12/2026 10:28 (UTC+7)

- **Hiển thị rõ hiệu ứng thẻ buổi học ngay cả khi không rê chuột:** Các thẻ buổi học sắp tới và đang học nay có icon vật phẩm lơ lửng nhẹ liên tục (`mc-item-float`); thẻ đang chọn tăng tần suất và độ sáng vệt lướt enchanted (`mc-enchant-sweep`) cùng nhịp phát sáng viền mượt hơn.

### v1.57.6 — 21/12/2026 10:30 (UTC+7)

- **Gọn vạch giờ hiện tại & nâng cấp khung cột giờ cạnh trái:** Bỏ ô đếm ngược tới tiết trên vạch vàng, chỉ giữ nhãn giờ hiện tại; nâng cấp cột giờ cạnh trái thành trụ đá khắc với từng mốc giờ đóng khung slate/xanh đêm, vạch chia giờ vàng/xanh nổi bật và đồng hồ ngày đêm đặt trong ô khay vật phẩm.

### v1.57.7 — 21/12/2026 10:35 (UTC+7)

- **Đưa nhãn giờ hiện tại sang giữa cột giờ cạnh trái:** Chuyển nhãn giờ hiện tại (`.session-gutter-now`) vào giữa cột giờ bên trái, đè lên thanh biểu thị giờ để không che nội dung buổi học; tự động đổi sang màu xanh lá khi đang có tiết diễn ra.

### v1.57.8 — 21/12/2026 10:37 (UTC+7)

- **Gộp đếm ngược vào huy hiệu góc phải trên pop-up:** Chuyển nhãn trạng thái góc phải trên cùng (`#tip-status`) của tooltip học phần/buổi học thành đếm ngược gọn dạng `2d14h` / `55m` với màu tím khi sắp tới, xanh lá khi đang diễn ra và xám khi đã kết thúc; đồng thời ẩn dòng đếm ngược trùng lặp bên dưới.

### v1.57.9 — 21/12/2026 10:39 (UTC+7)

- **Đồng bộ màu nhãn giờ hiện tại với cột giờ & tự ẩn mốc giờ trùng:** Bỏ nền vàng của `.session-gutter-now`, chuyển sang cùng tông slate/xanh đêm với cột giờ bên trái (vẫn tự đổi xanh lá khi đang có tiết); tự ẩn mốc giờ tĩnh (`08:00`, `09:00`…) khi nhãn giờ hiện tại đi vào vùng trùng để không bị đè hoặc kề sát rối mắt.

### v1.58.0 — 21/12/2026 10:49 (UTC+7)

- **Bố cục mới cho thẻ buổi học trên lịch dọc (`.course-period`):**
  - Phía đầu thẻ (cạnh icon vật phẩm) hiển thị đếm ngược gọn tới tiết (`2d14h`, `55m`, `Đã xong` hoặc `Nghỉ`) với màu theo trạng thái.
  - Dòng thông tin buổi hiển thị `Buổi X (Tuần Y)` thay cho phòng học, kèm thanh tiến độ pixel `buổi hiện tại / tổng buổi` (`.lesson-step`).
  - Đưa giờ học (`08:20–10:50`) xuống dưới cùng nằm cạnh phòng học (`B-07.09`).

### v1.58.1 — 21/12/2026 11:03 (UTC+7)

- **Hoàn thiện thẻ buổi học trên lịch dọc:** Thêm nền hộp tối viền mảnh đồng bộ cho `Buổi x · Tuần y`, giờ học và phòng học; căn giữa tiêu đề ngắn và các thành phần trên thẻ; đổi `(Tuần y)` thành `Buổi x · Tuần y`.

### v1.58.2 — 21/12/2026 11:11 (UTC+7)

- **Căn trái thẻ buổi học, mở rộng đếm ngược & làm đậm nền hộp:** Đưa toàn bộ thành phần trên thẻ lịch dọc về căn trái; mở rộng ô đếm ngược đầu thẻ hiển thị dạng `x day y hour z min`; tăng độ đậm nền tối (`#0a0a0ff0`) cho các hộp thông tin để chữ không bị nền cỏ/hoa bên dưới làm mờ.

### v1.58.3 — 21/12/2026 11:12 (UTC+7)

- **Đưa giờ học & phòng học lên ngay dưới thanh tiến độ:** Bỏ `margin-top: auto` trên `.period-bottom` để hàng giờ học + phòng học nằm gọn ngay dưới thanh tiến độ buổi, không bị đẩy sát xuống đáy che cảnh pixel.

### v1.58.4 — 21/12/2026 11:13 (UTC+7)

- **Hiển thị số lần bấm còn lại trên nút ‹ và ›:** Thêm nhãn đếm số bước còn lại tới mốc đầu/cuối của lịch ngay trên hai nút chuyển khung (`#course-back`, `#course-forward`) ở tab Học phần và Buổi học.

### v1.58.5 — 21/12/2026 11:28 (UTC+7)

- **Chống cắt chữ đếm ngược, xếp phòng dưới giờ học & khóa nút về 0:** Cho phép ô đếm ngược `x day y hour z min` tự xuống dòng gọn để hiển thị đủ không bị `...`; xếp phòng học xuống dưới giờ học để hiện đầy đủ mã phòng; khóa nút `‹` / `›` (`disabled`) khi số lần bấm còn lại về `0`.

### v1.58.6 — 21/12/2026 11:30 (UTC+7)

- **Căn bằng hai đầu thanh tiến độ với `Buổi x · Tuần y`:** Gom `.period-caption` và `.lesson-step` vào chung khung `.period-meta-stack` để hai đầu trái phải của thanh tiến độ luôn khớp đúng với chiều rộng thực tế của ô `Buổi x · Tuần y`.

### v1.58.7 — 21/12/2026 11:31 (UTC+7)

- **Tối ưu hiệu năng Sổ tay & hộp thoại:** Bỏ `backdrop-filter: blur` gây giật khi cuộn, tạm dừng toàn bộ animation nền khi đang mở hộp thoại, bật `content-visibility: auto` cho từng dòng `.journal-entry` và `contain: layout paint` cho `#journal-list`, đồng thời gom vẽ lại khi gõ tìm kiếm qua `requestAnimationFrame`.

### v1.58.8 — 21/12/2026 11:33 (UTC+7)

- **Sửa vỡ bố cục thẻ buổi học 2.5 giờ:** Bỏ `margin-bottom: -2px` gây cắt chữ dưới của tên môn học và tự xếp giờ + phòng cùng hàng khi chiều cao thẻ `<= 145px`, giúp toàn bộ nội dung vừa khít không đè lên cỏ/hoa bên dưới.

### v1.58.9 — 21/12/2026 11:34 (UTC+7)

- **Bỏ tranh đáy & nâng cấp nền thẻ buổi học:** Xóa lớp tranh biome ở đáy thẻ (`.period-info::before`), thay bằng nền gradient đa lớp có ánh hào quang theo màu môn, vân pixel nổi khối và đường nhấn đáy sắc nét giúp toàn bộ thẻ gọn, sạch và nổi bật hơn.

### v1.58.10 — 21/12/2026 11:38 (UTC+7)

- **Sửa màu thẻ xám nhầm & tối ưu xuống dòng tên học phần:** Đổi bảng màu nhóm vật phẩm `4/6/10` từ xám đá sang xanh coban (`#255094` → `#102145`) để không bị nhầm với thẻ đã kết thúc; bỏ `text-wrap: balance` trên tên môn học để giữ 1 dòng khi đủ chỗ và chỉ xuống dòng khi tên quá dài.

### v1.58.11 — 21/12/2026 11:40 (UTC+7)

- **Bỏ icon trên thẻ lịch & đưa đếm ngược xuống dưới cùng:** Xóa ô icon vật phẩm khỏi thẻ buổi học trên lịch dọc để tên môn học bắt đầu ngay từ đầu thẻ; chuyển thanh đếm ngược tới tiết (`.slot-countdown`) xuống vị trí dưới cùng.

### v1.58.12 — 21/12/2026 11:42 (UTC+7)

- **Sửa mất dấu nặng tên học phần & xếp giờ học + phòng ngang hàng sát thanh tiến độ:** Bổ sung đệm đáy cho `.period-info b` để không bị cắt dấu nặng (như `thuật`) ở dòng cuối; chuyển `.period-bottom` sang hàng ngang (`flex-direction: row`) đặt ngay sát dưới thanh tiến độ buổi học (`.lesson-step`).

### v1.58.13 — 21/12/2026 11:44 (UTC+7)

- **Căn giữa các thành phần trên thẻ lịch:** Căn giữa toàn bộ thông tin trên thẻ buổi học (`.period-meta-stack`, `.period-caption`, `.period-bottom`, `.slot-countdown` và nhãn trạng thái đang diễn ra), chỉ giữ nguyên tên học phần (`.period-info b`) căn trái.

### v1.58.14 — 21/12/2026 11:45 (UTC+7)

- **Đưa đếm ngược lên ngay dưới giờ & phòng:** Bỏ `margin-top: auto` trên `.slot-countdown` (và `.live-status`) để không còn phần tử nào bị đẩy xuống đáy thẻ, giữ toàn bộ thông tin gom gọn phía trên.

### v1.58.15 — 21/12/2026 11:47 (UTC+7)

- **Căn trái toàn bộ thẻ lịch & giữ giờ học + phòng trên cùng một hàng:** Đưa toàn bộ thành phần trên thẻ buổi học (`.period-meta-stack`, `.period-caption`, `.period-bottom`, `.slot-countdown`, trạng thái đang diễn ra) về căn trái; bỏ xuống dòng ở `.period-bottom` và tự co cỡ chữ (`clamp(8px, 5.8cqi, 10px)`) khi thẻ hẹp để giờ học và phòng luôn nằm cạnh nhau.

### v1.58.16 — 21/12/2026 11:55 (UTC+7)

- **Thêm khung viền + nền tối cho thanh tiến độ & hiển thị tổng buổi/tổng tuần:** Bổ sung viền và nền `#09090ef2` cho `.lesson-step` trên thẻ lịch; đổi nhãn thành `Buổi x/tổng buổi · Tuần y/tổng tuần` (tự co cỡ chữ theo độ rộng thẻ).

### v1.58.17 — 21/12/2026 11:58 (UTC+7)

- **Cấu trúc lại phần thân pop-up buổi học/học phần:** Giữ nguyên phần đầu (tên môn & badge đếm ngược); phần 2 hiển thị 3 dòng `Buổi x / tổng buổi`, `Tuần y / tổng tuần`, `Giờ z / tổng giờ`; phần 3 gom Thứ, Giờ, Tiết và Phòng vào chung một khối thông tin có viền và nền tối.

### v1.58.18 — 21/12/2026 11:59 (UTC+7)

- **Xóa các vạch đen trên thanh tiến độ:** Bỏ lớp kẻ sọc đen (`repeating-linear-gradient`) khỏi `.lesson-step` để thanh tiến độ buổi học hiển thị liền mạch, gọn sạch trong khung viền.

### v1.58.19 — 21/12/2026 12:01 (UTC+7)

- **Tách giờ bắt đầu & kết thúc lên góc trên trái và góc dưới trái thẻ lịch:** Đưa giờ bắt đầu (`.slot-start-time`, màu xanh dương) lên góc trên cùng bên trái và giờ kết thúc (`.slot-end-time`, màu xám) xuống góc dưới bên trái thẻ buổi học, giữ phòng học ngay dưới thanh tiến độ.

### v1.58.20 — 21/12/2026 12:02 (UTC+7)

- **Làm nổi bật màu chữ tên học phần trên thẻ lịch:** Đổi màu chữ `.period-info b` từ trắng sang tông pha rực rỡ theo màu môn (`--rim` + `#fff5a8`, thẻ kết thúc dùng `#ffd98e`, thẻ nghỉ dùng `#ffb2bd`) kèm bóng viền tối sắc nét.

### v1.58.21 — 21/12/2026 12:03 (UTC+7)

- **Chiếu 2 thanh ngang qua cột giờ bên trái khi hover thẻ lịch:** Khi di chuột (hoặc focus) vào thẻ buổi học, hiển thị hai đường kẻ nét đứt ngang từ thẻ chiếu sang cột giờ bên trái (xanh dương cho giờ bắt đầu, xám cho giờ kết thúc) kèm nhãn giờ tương ứng nổi trên cột trái.

### v1.58.22 — 21/12/2026 12:14 (UTC+7)

- **Sửa lỗi sập lưới khi hover thẻ lịch & sửa co chữ tên học phần:** Chuyển `.session-hover-guides` sang `position: absolute` để không đẩy các cột ngày xuống hàng lưới rỗng khi hover; thêm `flex: none` cho `.period-info b` để tên học phần không bị ép dẹt theo chiều dọc trên các thẻ 2.5 giờ và 4 giờ.

### v1.58.23 — 21/12/2026 12:17 (UTC+7)

- **Đóng khung phần 1 pop-up & đổi giờ học sang số thập phân:** Bỏ thanh tím chia cắt dưới `.tip-head`, thay bằng khung nền tối `#130b1e` viền `#492f6e` đồng bộ với phần 2 và phần 3; chuyển hiển thị giờ học trong pop-up sang số thập phân (ví dụ `Giờ 27.5 / 42.5 giờ`), bỏ phần phút.

### v1.58.24 — 21/12/2026 12:20 (UTC+7)

- **Sửa lỗi mất giờ kết thúc ở đáy thẻ lịch:** Gom `.slot-end-time` (góc dưới trái) và `.slot-countdown` vào chung hàng `.period-footer` với đệm gọn hơn để giờ kết thúc luôn hiển thị đầy đủ trên các thẻ 2.5 giờ.

### v1.58.25 — 21/12/2026 12:21 (UTC+7)

- **Chỉ hiện thanh trỏ cột giờ khi hover trực tiếp vào giờ bắt đầu hoặc giờ kết thúc:** Bật `pointer-events: auto` cho `.slot-start-time` và `.slot-end-time`; chỉ chiếu đường kẻ ngang và nhãn giờ cột trái tương ứng với mốc giờ đang được trỏ chuột.

### v1.58.26 — 21/12/2026 12:22 (UTC+7)

- **Khôi phục màu chữ trắng cho tên học phần trên thẻ lịch:** Bỏ lớp pha màu trên `.period-info b` để tên môn học trở lại màu trắng mặc định.

### v1.58.27 — 21/12/2026 12:23 (UTC+7)

- **Đồng nhất bố cục phần 3 pop-up:** Chuẩn hóa cả 4 dòng `Thứ`, `Giờ`, `Tiết`, `Phòng` trong `.tip-meta-list` thành cùng một kiểu hàng nhãn trái (`#a592c2`) – giá trị phải (`#e5daf5`).

### v1.59.0 — 21/12/2026 15:28 (UTC+7)

- **Chuyển toàn bộ giao diện sang chủ đề Cyber / Sci-Fi Anime HUD (nhánh mới `preview/anime-cyber-theme`):**
  - Thiết kế lại toàn bộ hệ thống màu đêm sâu (`#050912` / `#0a1222`) kết hợp điểm nhấn điện quang Cyan (`#22e5ff`), Hồng san hô (`#ff477e`), Ngọc lục bảo (`#2ef2a4`) và Vàng chiến thuật (`#ffc857`) cho cả 3 tab **Deadline**, **Học phần**, **Buổi học**, Sổ tay và toàn bộ hộp thoại.
  - Đổi bộ chữ sang `Chakra Petch` + `Be Vietnam Pro` + `JetBrains Mono` hiển thị dấu tiếng Việt sắc nét và số thẳng hàng.
  - Thay toàn bộ tranh nền Hero, cảnh nền lịch buổi học, đồng hồ cột giờ, 10 icon giao diện và bộ 17 huy hiệu môn học bằng đồ họa vector SVG Neo-Tokyo Cyber Anime (hỗ trợ 2 chế độ **Cyber Hoàng hôn** và **Cyber Nửa đêm**).
  - Giữ nguyên đầy đủ tính năng bố cục v1.58.27: pop-up 3 khung đồng nhất với giờ thập phân, thanh chiếu ngang cột giờ khi hover giờ bắt đầu/kết thúc, thẻ lịch hiển thị `Buổi x/tổng · Tuần y/tổng`, thanh tiến độ liền mạch và hiệu ứng ánh sáng holographic mượt mà.

### v1.59.1 — 21/12/2026 15:44 (UTC+7)

- **Nâng cấp theme sang chuẩn Cyberpunk (Edgerunners / Night City HUD):**
  - Đổi toàn bộ bảng màu sang phong cách **Cyberpunk** đặc trưng: nền asphalt carbon tối sâu (`#050508` / `#0b0c12`), vàng acid (`#fcee0a`), đỏ samurai (`#ff003c`), xanh dương netrunner (`#00f0ff`) và xanh lục bio-tech (`#00ff9f`), hỗ trợ 2 chế độ **Night City** (vàng/đỏ mặc định) và **Blackwall** (`body.night` xanh cyan/đỏ).
  - Tạo hình góc vát 45° (`clip-path`, `border-radius: 0`), đường sọc cảnh báo hazard stripe chéo, kết cấu scanline, viền neo-brutalist và hiệu ứng chữ sắc sai (chromatic aberration) đồng bộ trên cả 3 tab **Deadline**, **Học phần**, **Buổi học**, Sổ tay, pop-up và hộp thoại.
  - Vẽ lại toàn bộ tranh nền Hero **Night City / Blackwall**, cảnh nền lịch buổi học, đồng hồ cột giờ, icon giao diện và bộ 17 huy hiệu môn học theo phong cách vector Cyberpunk nhúng base64 SVG sắc nét, đồng thời giữ nguyên toàn bộ chức năng và bố cục của v1.58.27.

