# Deadline Tracker

Ứng dụng web theo dõi hạn nộp và lịch học bằng ba tab riêng gồm Deadline, Học phần và Buổi học. Mỗi timeline có dashboard, khung xem chi tiết và thanh tổng quan để di chuyển giữa các mốc.

## Chạy ứng dụng

Mở [Claude_Minecraft_Theme.html](Claude_Minecraft_Theme.html) bằng trình duyệt. Ứng dụng chạy trực tiếp từ một tệp HTML, không cần cài thư viện hay build. Để thử với dữ liệu mẫu, bấm **START** rồi chọn **Xem mẫu** trong Sổ nhiệm vụ. Trên từng timeline trống cũng có nút mở dữ liệu mẫu.

## Sảnh Đấu trường và Sổ nhiệm vụ

- Bấm **START** để mở Sổ nhiệm vụ. Ba chân dung ở sảnh đưa thẳng tới nhóm **Deadline**, **Học phần** hoặc **Buổi học** trong sổ. Các nút cùng tên ở mép dưới mở trực tiếp timeline.
- Đồng vàng, ngọc đỏ và vé xanh ở góc trên lần lượt cho biết số deadline chưa xong, số học phần và số deadline đã xong. Bấm vào một số để xem danh sách tương ứng.
- Bấm **linh vật** ở góc dưới bên trái để mở tối đa hai rương deadline chưa xong. Sảnh ưu tiên các hạn sắp tới, sau đó mới hiển thị công việc quá hạn nếu còn chỗ. Bấm một rương để tới đúng mốc trên timeline. Bấm ra ngoài hoặc nhấn **Esc** để đóng. Khi không có deadline chưa xong, linh vật mở Sổ nhiệm vụ.
- Chọn **Lịch tuần** để vào timeline Buổi học. Chọn **Hạn 24h** hoặc **Yêu thích** để mở ngay danh sách đã lọc trong sổ.
- Chọn nhóm bên trái rồi lọc theo trạng thái ở hàng trên. Bấm một ô để đọc thông tin, sau đó bấm **Xem timeline** để đi tới đúng mốc. Trên điện thoại dọc, các nhóm nằm phía trên và chi tiết nằm dưới danh sách.
- Trong timeline, bấm biểu tượng túi để mở lại sổ hoặc mũi tên vàng để về sảnh. Khi đánh dấu **Xong**, một dải thông báo hiện tên công việc rồi tự ẩn.
- Có thể mở thẳng từng màn hình bằng cách thêm `?view=lobby`, `?view=book`, `?view=deadlines`, `?view=courses` hoặc `?view=sessions` vào cuối địa chỉ. Dùng `?view=lobby&demo=1` để thử cả sảnh và sổ. Dữ liệu mẫu chỉ được nạp cho nhóm chưa có dữ liệu thật.

## Đổi giao diện

**Đấu trường** là giao diện mặc định. Để chuyển giữa **Đấu trường** và **Minecraft**, bấm ảnh đại diện hoặc bánh răng ở sảnh, bánh răng trong Sổ nhiệm vụ hoặc biểu tượng áo trên timeline. Bạn có thể đổi ngay khi đang xem lịch. Hai giao diện dùng chung dữ liệu và trình duyệt ghi nhớ lựa chọn nếu cho phép lưu cục bộ.

- Ở tab **Deadline**, dùng **Thêm deadline**, **Dán JSON** và **Copy prompt** dưới tiêu đề. Bấm **⋯** để nhập file, xuất JSON hoặc đặt lại danh sách.
- Ở tab **Buổi học**, mở **Tổng quan học phần** dưới các chỉ số buổi học để xem giờ học, thời điểm kết thúc kỳ và bộ lọc yêu thích.
- Tranh nền, biểu tượng và phông chữ đều nằm sẵn trong tệp HTML. Sảnh và Sổ nhiệm vụ dùng phông hệ thống. Các timeline Đấu trường dùng Manrope và Source Serif 4, có giấy phép SIL Open Font License ở cuối tệp.

## Timeline deadline

- **Quản lý hạn nộp.** Thêm, sửa, đánh dấu hoàn thành hoặc mở lại từng deadline. Có thể xóa từng mục hoặc dùng **Reset tất cả** để xóa toàn bộ deadline sau khi xác nhận. Nếu bỏ trống giờ, hạn mặc định là 23:59 theo giờ địa phương.
- **Theo dõi thời gian còn lại.** Tên deadline nằm ở cột trái. Chiều dài thanh biểu diễn thời gian còn lại trên cùng trục thời gian. Màu xanh cho hạn còn trên 3 ngày, vàng cho hạn còn trên 24 giờ đến 3 ngày, đỏ cho hạn còn tối đa 24 giờ.
- **Xem chi tiết.** Rê chuột trực tiếp lên thanh để xem tên, hạn nộp và đếm ngược trong popup theo giao diện đã chọn. Nút **Tới hạn** đưa khung xem đến mốc của deadline.
- **Điều chỉnh khung xem.** Chọn 6 giờ, 24 giờ, 3 ngày, 7 ngày, 30 ngày hoặc toàn bộ. Kéo ngang timeline, dùng các nút mũi tên hoặc kéo khung trên thanh tổng quan. Chọn **Bây giờ** để quay về thời điểm hiện tại.
- **Xem dashboard.** Theo dõi tổng số deadline, số đang theo dõi, đến hạn trong 24 giờ, quá hạn và đã hoàn thành.

## Timeline học phần

- **Xem lịch theo từng học phần.** Khi đủ dữ liệu về thứ và giờ, thanh bắt đầu đúng giờ của buổi đầu và kết thúc đúng giờ của buổi cuối. Nếu thiếu thứ hoặc giờ, timeline dùng mốc theo ngày. Một học phần có nhiều lịch học có thể có nhiều thanh ở các hàng con.
- **Phóng vào lịch cần xem.** Bấm vào vùng hàng của lịch học, kể cả khoảng trống, để khung xem vừa với thanh tương ứng. Trong chế độ quan sát, có thể chuyển giữa **Buổi đầu** và **Buổi cuối** hoặc đổi độ rộng khung xem. Các khung có sẵn gồm 6 giờ, 24 giờ, 3 ngày, 7 ngày, tuần lịch, 14 ngày, 30 ngày, 60 ngày và toàn bộ.
- **Đọc ngày giờ trên trục.** Rê chuột trong vùng timeline để xem ngày giờ tại vị trí con trỏ ở trục trên. Rê trực tiếp lên thanh học phần để mở popup và hiện hai đường chiếu tới mốc đầu, cuối. Popup có thông tin lịch học, đếm ngược và tổng thời gian học khi tính được.
- **Di chuyển và đánh dấu.** Kéo hoặc cuộn ngang để di chuyển. Thanh tổng quan học kỳ luôn hiện hai mốc của vùng đang xem. Vạch vàng chỉ thời điểm hiện tại đến giờ và phút. Chọn **Ngày đánh dấu** để thêm vạch đỏ tại ngày cần đối chiếu.
- **Xem dashboard và lọc yêu thích.** Bấm dấu sao cạnh tên học phần để lưu yêu thích. Bấm ô **Yêu thích** để lọc. Dashboard hiển thị số học phần, số đang học, số đã kết thúc, tổng giờ theo lịch và đếm ngược đến mốc kết thúc muộn nhất.

## Nhập dữ liệu và sao lưu

1. Chọn **Copy prompt** trong tab tương ứng. Ở giao diện Minecraft, nút cho thời khóa biểu có tên **Copy prompt học phần**. Gửi prompt kèm ảnh lịch hoặc thời khóa biểu cho LLM.
2. Sao chép kết quả JSON, dán thẳng vào hộp nhập tương ứng trên web và bấm **Đọc dữ liệu**. Kiểm tra bản xem trước rồi xác nhận các mục cần thêm.
3. Với deadline, thao tác dán JSON bổ sung dữ liệu vào danh sách hiện tại. Các mục có thể trùng được đánh dấu ở bước xem trước. Bạn cũng có thể dùng **Nhập file** và **Xuất JSON** để chuyển hoặc sao lưu danh sách deadline.

Ví dụ JSON tối thiểu cho deadline với giờ mặc định 23:59:

```json
[
  { "name": "Nộp báo cáo", "date": "2026-12-15", "time": null }
]
```

Dữ liệu được lưu trong bộ nhớ cục bộ của trình duyệt nếu trình duyệt cho phép. Khi bộ nhớ bị chặn, hãy giữ tab đang làm việc và xuất JSON để giữ lại danh sách deadline.

## Timeline buổi học

Mở tab **Buổi học** để xem từng buổi theo cột ngày và trục giờ dọc. Tab mặc định mở **Tuần lịch**. Cụm **‹ Hôm nay ›**, ô chế độ xem và **Ngày đánh dấu** nằm dưới **Tổng quan học kỳ**. **Hôm nay** giữ chế độ xem đang chọn và tự khóa nếu khoảng đang xem đã chứa thời điểm hiện tại. Đổi khoảng hoặc chế độ xem giữ cụm nút ở cùng vị trí trên màn hình. Các buổi được tạo từ lịch hằng tuần đã nhập. Lịch thiếu thứ hoặc giờ vẫn xem được ở tab **Học phần**.

- **Khung buổi học.** Khi có tiết, viền vàng báo đang có lớp và buổi đang diễn ra hiển thị số phút còn lại, phần trăm đã trôi qua và thanh tiến độ. Khi không có tiết, viền tím hiển thị buổi sắp tới và đếm ngược đến giờ bắt đầu.
- **Duyệt lịch theo tuần.** Trang tím hiện một mảnh cho mỗi buổi trong tuần đang xem, kể cả các buổi cùng môn. Buổi đã qua có màu xám. Dùng mũi tên để lật qua các tuần có lịch hoặc bấm **Tuần hiện tại** để quay về tuần này. Tiêu đề hiện tuần trong năm, tuần của môn và số thứ tự của buổi đang chọn.
- **Xem riêng một môn.** Bấm mảnh để chuyển viền tím sang môn đó, rồi bấm **Chỉ môn này** để xem toàn bộ các buổi của môn, kể cả buổi đã kết thúc. Bấm **Hủy chọn** để quay về tuần và mảnh trước đó.
- **Quan sát trên timeline.** Bấm mảnh đang có viền tím để mở thanh của buổi và giữ khung lịch đang chọn. Dùng **Buổi trước** hoặc **Buổi sau** để chuyển buổi cùng môn, **Hiện tại** để nhảy về buổi trong tuần này, và **Trang tím** để quay lại khung buổi học.
- **Ghi chú, nghỉ và học bù.** Bấm **Sửa buổi học** hoặc bấm lại đúng thanh đang xem. Popup mở khi rê đúng tên môn hoặc thanh timeline, hiển thị tuần trong năm và ghi chú màu đỏ. Buổi nghỉ vẫn hiện mờ trên timeline và được bỏ qua khi đếm ngược. Lịch học bù thay ngày giờ của buổi đó. Các chỉnh sửa được lưu trên trình duyệt.
- **Dashboard.** Xem tổng số buổi, số đã kết thúc, số còn lại, tiến độ hoàn thành, số còn hôm nay và số còn trong tuần từ thứ Hai đến Chủ nhật. Buổi đang diễn ra được tính là còn lại cho đến lúc kết thúc. Khi có tiết, dashboard hiện dải xanh với tên môn và thời gian còn lại, đồng thời vạch **Bây giờ** trên timeline chuyển xanh.

## Lịch sử cập nhật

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

### v1.24.0 — 13/12/2026 06:55 (UTC+7)

Thêm giao diện **Đấu trường** lấy cảm hứng từ Liên Quân với ba tranh nền riêng cho ba tab, biểu tượng đồng hồ cát có cánh và bảng thống kê viền vàng. Có thể chuyển về **Minecraft** bằng nút **Giao diện**. Trên điện thoại, các tab nằm dưới tên ứng dụng và các thao tác quản lý file nằm trong menu **⋯**.

Lịch dọc hiển thị thứ cùng ngày, làm nổi bật hôm nay và tách giờ học khỏi tên môn. Tab Buổi học ưu tiên tiến độ buổi học và cho phép mở rộng thống kê học phần. Phần đếm ngược deadline dùng tiếng Việt.

### v1.25.0 — 13/12/2026 07:21 (UTC+7)

Thêm sảnh toàn màn hình với lối tắt tới từng timeline, số liệu từ lịch hiện có và nút **START**. Sổ nhiệm vụ hiển thị deadline, học phần và từng buổi học dạng lưới. Có thể lọc theo trạng thái, đọc ghi chú, xem lịch nghỉ hoặc học bù và chuyển tới mục đã chọn trên timeline.

Đổi nền và hộp thoại sang tông chàm, dùng màu vàng để đánh dấu lựa chọn và thêm thông báo khi hoàn thành deadline. Bố cục tự điều chỉnh khi xoay điện thoại. Giao diện Minecraft và dữ liệu đã lưu được giữ nguyên.

### v1.26.0 — 13/12/2026 11:40 (UTC+7)

Dùng ảnh tĩnh trích từ video Liên Quân cho nền sảnh, nút **START**, linh vật, huy hiệu, rương và thẻ nhân vật. Sảnh hiển thị số liệu của Deadline Tracker và tự sắp xếp lại các nút khi xoay màn hình. Ảnh nền đã loại phần trò chuyện và mã tài khoản.

Bấm linh vật để xem nhanh tối đa hai deadline rồi chọn rương để tới hạn nộp. Trong Sổ nhiệm vụ, mỗi học phần có thẻ nhân vật kèm tên và mã môn. Màn hình ngang hiển thị năm thẻ mỗi hàng và thông tin môn đang chọn ở dưới.
