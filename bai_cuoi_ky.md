# TÀI LIỆU HƯỚNG DẪN THỰC HÀNH VÀ QUY CHUẨN NGHIỆM THU DỰ ÁN CUỐI KỲ

**ĐẠI HỌC PHENIKAA — TRƯỜNG CÔNG NGHỆ THÔNG TIN**

Mô hình: Hệ thống thông tin Du lịch Full-stack (E-Tourism)

- **Học phần:** Lập trình ứng dụng web trong du lịch 1 — Mã học phần: CSE703072
- **Giảng viên phụ trách:** TS. Nguyễn Văn Tánh
- **Đơn vị:** Trường Công nghệ thông tin — Đại học Phenikaa
- **Thư điện tử liên hệ:** tanh.nguyenvan@phenikaa-uni.edu.vn
- **Hà Nội, 2026**

---

## MỤC LỤC

- Phần I. Mục tiêu học thuật và khung năng lực
- Phần II. Tiêu chuẩn công nghệ và quy định kỹ thuật
- Phần III. Cấu trúc chấm điểm và kế hoạch thực thi
- Phần IV. Tổ chức và phân công nhiệm vụ
- Phần V. Kiến trúc hệ thống và thiết lập cơ sở
- Phần VI. Nghiệp vụ thương mại điện tử
- Phần VII. Kiến trúc giao diện (UI/UX)
- Phần VIII. Lập trình hành vi và thao tác DOM
- Phần IX. Bảo mật, tối ưu và triển khai
- Phần X. Quy chuẩn nghiệm thu và bàn giao
- Phụ lục tham chiếu kỹ thuật

> **Lưu ý kỹ thuật:** Mục lục trên được tạo dưới dạng trường liên kết động của Microsoft Word. Trường hợp số trang chưa hiển thị khi mở tệp lần đầu, người đọc vui lòng bấm chuột phải vào khu vực Mục lục và chọn chức năng "Update Field", hoặc bấm tổ hợp phím Ctrl+A rồi F9, để cập nhật đầy đủ số trang.

---

## PHẦN I. MỤC TIÊU HỌC THUẬT VÀ KHUNG NĂNG LỰC

### 1.1. Mục tiêu tổng quát

Dự án cuối kỳ học phần Lập trình ứng dụng web trong du lịch 1 (mã học phần CSE703072) được tổ chức nhằm đánh giá năng lực tổng hợp của sinh viên trong quá trình phát triển một ứng dụng web thương mại điện tử thuộc lĩnh vực du lịch. Nội dung dự án yêu cầu sinh viên triển khai một hệ thống thông tin du lịch theo mô hình full-stack, trong đó ba thành phần kỹ thuật cốt lõi — tầng dữ liệu, tầng nghiệp vụ và tầng giao diện — được tích hợp đồng bộ thành một sản phẩm phần mềm thống nhất, có khả năng vận hành ổn định trên môi trường mạng Internet thực tế.

Dự án đóng vai trò là cơ sở học thuật để tổng hợp và kiểm định toàn bộ chuỗi kiến thức được truyền đạt từ Buổi 1 đến Buổi 15 của học phần, bao gồm: nguyên lý kiến trúc ứng dụng web động, kỹ thuật xử lý phía máy chủ (server-side), kỹ thuật xử lý phía máy khách (client-side) và phương pháp tổ chức dữ liệu trong môi trường thương mại điện tử.

### 1.2. Chuẩn đầu ra học phần (CĐR) và thông số tổ chức

Nội dung dự án tham chiếu trực tiếp đến yêu cầu học thuật được quy định tại Đề cương chi tiết học phần, mã tham chiếu Mục 1.12.14.4.

**Bảng 1. Thông số tổ chức dự án cuối kỳ**

| Thông số | Giá trị quy định |
|---|---|
| Mã tham chiếu Chuẩn đầu ra | Mục 1.12.14.4 |
| Trọng số đánh giá | 60% tổng điểm học phần |
| Hình thức tổ chức | Theo nhóm, từ 03 đến 04 sinh viên |

Ba nhóm năng lực được kiểm định thông qua dự án bao gồm:

a) **Năng lực chuyên môn:** kiểm định kỹ năng thiết kế giao diện người dùng (UI/UX), kỹ năng thao tác cơ sở dữ liệu quan hệ và kỹ năng lập trình hướng sự kiện (event-driven programming) trên môi trường trình duyệt.

b) **Khả năng tổng hợp:** yêu cầu sinh viên tích hợp các khối kiến thức cơ sở đã học thành một hệ thống phần mềm thống nhất, có tính liên thông giữa các tầng kỹ thuật.

c) **Tính ứng dụng thực tiễn:** yêu cầu hệ thống E-Tourism được hoàn thiện đến mức đáp ứng tiêu chuẩn kỹ thuật tối thiểu để triển khai và vận hành thực tế trên môi trường Internet, không giới hạn ở môi trường máy cục bộ.

### 1.3. Mô tả sản phẩm mục tiêu (Expected Output)

Hệ thống hoàn thiện được yêu cầu đáp ứng đầy đủ cấu trúc của một nền tảng thương mại điện tử hiện đại, cụ thể bao gồm các đặc điểm sau:

- Giao diện được thiết kế đáp ứng (responsive), hiển thị chính xác trên ba nhóm thiết bị: máy tính để bàn (desktop), máy tính bảng (tablet) và điện thoại di động (mobile).
- Danh sách dịch vụ du lịch được trình bày theo cấu trúc lưới (grid layout) đồng nhất về khoảng cách và kích thước giữa các phần tử.
- Hệ thống tích hợp các thành phần tương tác động, bao gồm nút kêu gọi hành động (call-to-action) và nhãn trạng thái khuyến mãi, phục vụ mục tiêu thúc đẩy hành vi quyết định của người dùng.

---

## PHẦN II. TIÊU CHUẨN CÔNG NGHỆ VÀ QUY ĐỊNH KỸ THUẬT

### 2.1. Tiêu chuẩn công nghệ cốt lõi

Hệ thống E-Tourism được yêu cầu xây dựng trên cơ sở phối hợp đồng bộ ba nền tảng kỹ thuật, tương ứng với ba tầng trong kiến trúc ứng dụng web.

**Bảng 2. Tiêu chuẩn công nghệ theo từng tầng kiến trúc**

| Tầng kỹ thuật | Công nghệ áp dụng | Vai trò chức năng |
|---|---|---|
| Tầng dữ liệu (Database) | MySQL hoặc MariaDB | Thiết lập cấu trúc cơ sở dữ liệu quan hệ, phục vụ lưu trữ thông tin sản phẩm và người dùng |
| Tầng nghiệp vụ (Backend) | PHP phiên bản 8.x kết hợp hệ quản trị nội dung (CMS) WordPress | Xử lý logic thương mại điện tử, quản lý nội dung động |
| Tầng giao diện (Frontend) | HTML5, CSS3 và JavaScript nguyên bản (Vanilla JS) | Kết xuất giao diện, xử lý tương tác phía máy khách |

### 2.2. Quy định hạn chế kỹ thuật

Học phần áp dụng quy định nghiêm cấm sử dụng các thư viện và khung giao diện hỗ trợ sẵn đối với phần xử lý giao diện và tương tác, cụ thể:

- **Nghiêm cấm** sử dụng các khung giao diện (UI Framework): Bootstrap, Tailwind CSS, Foundation.
- **Nghiêm cấm** sử dụng thư viện hỗ trợ thao tác DOM trung gian: jQuery.

Cơ sở của quy định này xuất phát từ mục tiêu học thuật: kiểm định năng lực tự xây dựng cấu trúc CSS theo mô hình Grid và Flexbox, đồng thời kiểm định khả năng thao tác trực tiếp với Cây mô hình đối tượng tài liệu (Document Object Model — DOM).

> **Lưu ý:** Việc sử dụng các khung giao diện có sẵn ngay tại giai đoạn nền tảng được đánh giá có khả năng làm suy giảm năng lực tư duy giải quyết vấn đề cấu trúc (layout logic) của sinh viên, do đó không được chấp nhận trong phạm vi đánh giá của dự án này.

### 2.3. Kiến trúc hệ thống ba tầng (Three-tier Architecture)

Hệ thống được tổ chức theo mô hình kiến trúc ba tầng tiêu chuẩn, phân tách rõ ràng luồng xử lý dữ liệu và giao diện, cụ thể như sau:

- **Tầng trình diễn (Presentation Tier / Client):** trình duyệt của người dùng tiếp nhận mã HTML, CSS và JavaScript được máy chủ trả về, thực hiện kết xuất giao diện và xử lý phản hồi tương tác.
- **Tầng ứng dụng (Logic Tier / Server):** máy chủ Web xử lý logic nghiệp vụ bằng ngôn ngữ PHP, thực hiện việc truy vấn và xử lý dữ liệu trước khi trả kết quả về tầng trình diễn.
- **Tầng dữ liệu (Data Tier / Database):** hệ quản trị cơ sở dữ liệu MySQL thực thi các câu lệnh truy vấn SQL phục vụ việc lưu trữ và trích xuất thông tin một cách bền vững.

Việc phân tách rõ ba tầng nêu trên là cơ sở để sinh viên tổ chức công việc theo từng vai trò chuyên môn riêng biệt trong nhóm thực hiện dự án, đồng thời đảm bảo khả năng mở rộng và bảo trì hệ thống về sau.

---

## PHẦN III. CẤU TRÚC CHẤM ĐIỂM VÀ KẾ HOẠCH THỰC THI

### 3.1. Ma trận đánh giá (Rubric)

Dự án chiếm trọng số 60% tổng điểm học phần. Cơ cấu điểm được phân bổ theo bốn hạng mục chuyên môn.

**Bảng 3. Ma trận đánh giá dự án cuối kỳ**

| Tỷ lệ | Hạng mục đánh giá | Tiêu chí kiểm định |
|---|---|---|
| 20% | Kiến trúc & Cấu hình | Thiết lập cơ sở dữ liệu chuẩn utf8mb4, cấu hình tệp wp-config.php, triển khai dữ liệu thành công lên máy chủ đám mây |
| 30% | Giao diện UI/UX | Ứng dụng chính xác CSS Grid/Flexbox, thiết kế đáp ứng (Responsive) đạt chuẩn trên 03 điểm ngắt thiết bị |
| 25% | Nghiệp vụ Hệ thống | Cấu hình WooCommerce hoàn chỉnh, cấu trúc danh mục hợp lý, dữ liệu sản phẩm chuẩn hóa (bao gồm sản phẩm có biến thể) |
| 25% | Tương tác Client-side | Thuật toán JavaScript chính xác, thao tác bộ nhớ DOM hợp lệ, môi trường Console không phát sinh ngoại lệ |

> **Lưu ý:** Các tiêu chí trên được đánh giá đồng thời trên cả sản phẩm vận hành thực tế (live system) và tài liệu báo cáo kèm theo; việc thiếu một trong hai thành phần sẽ ảnh hưởng trực tiếp đến điểm số của hạng mục tương ứng.

### 3.2. Kế hoạch thực thi kỹ thuật (15 giờ)

Quá trình phát triển phần mềm được cấu trúc thành 05 phiên làm việc chuyên sâu (sprint), mỗi phiên kéo dài 03 giờ, tổng cộng 15 giờ thực hành.

**Bảng 4. Kế hoạch thực thi kỹ thuật theo 05 phiên làm việc**

| Phiên | Chủ đề | Nội dung công việc chính |
|---|---|---|
| Phiên 1 (03 giờ) | Hạ tầng Cơ sở | Thiết lập môi trường XAMPP; khởi tạo cơ sở dữ liệu MySQL; cấu hình tệp hệ thống lõi |
| Phiên 2 (03 giờ) | Nghiệp vụ Thương mại điện tử | Tích hợp tiện ích WooCommerce; xây dựng hệ thống danh mục; số hóa dữ liệu sản phẩm đa biến thể |
| Phiên 3 (03 giờ) | Giao diện (UI) | Thiết lập bộ khung (wireframe); triển khai mã CSS Grid; triển khai mã CSS Flexbox |
| Phiên 4 (03 giờ) | Hành vi (Behavior) | Xây dựng thuật toán Vanilla JavaScript; thao tác đối tượng HTML DOM; xử lý sự kiện; kiểm thử lỗi logic trên trình duyệt |
| Phiên 5 (03 giờ) | Triển khai (Deploy) | Đánh giá hiệu năng bằng Google Lighthouse; đóng gói mã nguồn; triển khai dữ liệu lên máy chủ trực tuyến; xử lý lỗi điều hướng 404 |

Sinh viên cần tuân thủ trình tự các phiên nêu trên, vì mỗi phiên là tiền đề kỹ thuật cho phiên kế tiếp; việc bỏ qua hoặc thực hiện không đầy đủ một phiên sẽ ảnh hưởng trực tiếp đến khả năng hoàn thành các phiên sau.

---

## PHẦN IV. TỔ CHỨC VÀ PHÂN CÔNG NHIỆM VỤ

### 4.1. Cơ cấu tổ chức nhóm

Dự án áp dụng mô hình phân chia công việc theo chức năng kỹ thuật, phù hợp với cấu trúc nhóm từ 03 đến 04 sinh viên. Mỗi thành viên phụ trách một phân hệ kỹ thuật riêng biệt và có trách nhiệm đảm bảo tính tích hợp (integration) của phân hệ đó vào hệ thống chung. Bốn vai trò chuyên môn được xác lập như sau:

- **Sinh viên 1 (SV1)** — Quản trị Hệ thống và Dữ liệu
- **Sinh viên 2 (SV2)** — Quản trị Nghiệp vụ và Nội dung
- **Sinh viên 3 (SV3)** — Kỹ sư Giao diện Trực quan
- **Sinh viên 4 (SV4)** — Kỹ sư Lập trình Hành vi

> **Lưu ý đối với nhóm 03 thành viên:** trường hợp nhóm chỉ có 03 sinh viên, nhiệm vụ của SV1 và SV2 có thể được hợp nhất cho một thành viên đảm nhiệm, với điều kiện thành viên đó phải hoàn thành đầy đủ danh mục công tác của cả hai vai trò được quy định tại Mục 4.2 và Mục 4.3.

### 4.2. Nhiệm vụ của SV1 — Quản trị Hệ thống và Dữ liệu

1. Thiết lập môi trường phần mềm XAMPP trên máy tính cá nhân, xử lý các xung đột cổng mạng hệ thống nếu phát sinh (ví dụ xung đột cổng 80 với phần mềm Skype hoặc dịch vụ IIS).
2. Khởi tạo cơ sở dữ liệu MySQL, cấu hình tiêu chuẩn bảng mã (collation) thành utf8mb4_unicode_ci.
3. Cài đặt lõi mã nguồn hệ quản trị nội dung (CMS), cấu hình các tham số kết nối tại tệp tin wp-config.php.
4. Cấu hình các tham số môi trường: múi giờ (Timezone) thiết lập UTC+7; cấu trúc liên kết tĩnh (Permalinks) thiết lập theo định dạng Tên bài viết (Post name).
5. Thực hiện quy trình đóng gói toàn bộ dữ liệu hệ thống và triển khai lên máy chủ đám mây trực tuyến.
6. Xử lý sự cố lỗi điều hướng (404 Error) phát sinh sau triển khai, thông qua cơ chế cấu trúc lại tệp Rewrite Rules.

### 4.3. Nhiệm vụ của SV2 — Quản trị Nghiệp vụ và Nội dung

1. Tích hợp phân hệ thương mại điện tử (WooCommerce) vào hệ thống CMS đã được khởi tạo.
2. Thiết lập chuẩn định dạng tiền tệ theo đơn vị Việt Nam Đồng (VNĐ), không sử dụng số thập phân.
3. Xây dựng cấu trúc danh mục sản phẩm (Taxonomy) theo mô hình phân cấp đa tầng logic.
4. Tiến hành số hóa và nhập liệu tối thiểu 06 bản ghi dữ liệu sản phẩm hoặc dịch vụ, đảm bảo nội dung hoàn thiện về mô tả khái quát và chi tiết lịch trình.
5. Cấu hình kỹ thuật đối với sản phẩm có biến thể (Attributes & Variations) cho tối thiểu 02 bản ghi sản phẩm.
6. Tối ưu dung lượng tài nguyên hình ảnh sản phẩm, bổ sung đầy đủ thuộc tính văn bản thay thế (thuộc tính alt) phục vụ khả năng truy cập.

### 4.4. Nhiệm vụ của SV3 — Kỹ sư Giao diện Trực quan

1. Thiết lập bộ khung cấu trúc HTML cho trang chủ (DOM Tree), tuân thủ hệ thống thẻ ngữ nghĩa (Semantic HTML5).
2. Xây dựng mã định dạng theo triết lý ưu tiên thiết bị di động (Mobile-First Design).
3. Lập trình mã CSS Grid nhằm tự động hóa cấu trúc lưới hiển thị danh sách sản phẩm trên các nhóm thiết bị khác nhau.
4. Lập trình mã CSS Flexbox nhằm đồng bộ hóa cấu trúc nội bộ của từng thẻ sản phẩm (micro-layout), đảm bảo các thành phần không bị xô lệch khi nội dung văn bản chênh lệch độ dài.
5. Kiểm định và hiệu chỉnh độ tương phản màu sắc của giao diện, đáp ứng tiêu chuẩn khả năng truy cập (Accessibility) theo công cụ Google Lighthouse.

### 4.5. Nhiệm vụ của SV4 — Kỹ sư Lập trình Hành vi

1. Cấu trúc mã JavaScript nguyên bản (Vanilla JS), đảm bảo tập lệnh chỉ khởi chạy sau khi cấu trúc HTML đã được tải hoàn thiện.
2. Xây dựng thuật toán tạo cấu trúc DOM động trong bộ nhớ và thực hiện chèn vào giao diện hiển thị.
3. Phát triển logic toán học phục vụ chức năng đếm ngược thời gian (Countdown) và hàm sinh số liệu ngẫu nhiên (mô phỏng bằng chứng xã hội).
4. Quản lý tiến trình xử lý các vòng lặp định kỳ (setInterval), đảm bảo giải phóng tài nguyên bộ nhớ hệ thống khi không còn cần thiết.
5. Xử lý ngoại lệ kỹ thuật, đảm bảo môi trường kiểm thử (tab Console của trình duyệt) không phát sinh cảnh báo lỗi trong suốt quá trình vận hành.

---

## PHẦN V. KIẾN TRÚC HỆ THỐNG VÀ THIẾT LẬP CƠ SỞ

### 5.1. Môi trường phát triển cục bộ (XAMPP)

Phần mềm XAMPP cung cấp môi trường giả lập máy chủ, phục vụ quá trình phát triển mã nguồn trong giai đoạn nội bộ trước khi triển khai thực tế. Quy trình thiết lập được thực hiện theo các bước sau:

1. Tải và cài đặt phần mềm XAMPP phiên bản tương ứng với hệ điều hành đang sử dụng.
2. Khởi động module Apache, đảm nhiệm xử lý giao thức HTTP qua cổng mạng mặc định 80 (hoặc 443 đối với HTTPS).
3. Khởi động module MySQL, đảm nhiệm xử lý truy vấn dữ liệu qua cổng mạng mặc định 3306.
4. Lưu trữ mã nguồn dự án đúng quy chuẩn đường dẫn hệ thống: `C:\xampp\htdocs\ten_du_an` (đối với hệ điều hành Windows).

> **Lưu ý xử lý sự cố:** trường hợp phát sinh xung đột cổng mạng (ví dụ module Apache không khởi động được do cổng 80 đã bị phần mềm khác chiếm dụng), sinh viên cần thay đổi cổng lắng nghe của Apache trong tệp cấu hình httpd.conf hoặc tạm thời tắt phần mềm đang chiếm dụng cổng tương ứng.

### 5.2. Cấu hình cơ sở dữ liệu MySQL

Quy trình khởi tạo cơ sở dữ liệu được thực hiện thông qua công cụ quản trị phpMyAdmin, theo các bước sau:

1. Truy cập công cụ quản trị phpMyAdmin (thông qua địa chỉ `http://localhost/phpmyadmin`).
2. Tạo không gian dữ liệu (database) mới, đặt tên định danh không chứa ký tự đặc biệt hoặc khoảng trắng.
3. Tại thuộc tính Đối chiếu (Collation), cấu hình giá trị chuẩn `utf8mb4_unicode_ci`.

Cơ sở kỹ thuật của việc lựa chọn chuẩn utf8mb4: chuẩn này đảm bảo cấp phát đầy đủ không gian 4 byte cho mỗi ký tự, là yêu cầu bắt buộc để lưu trữ an toàn dữ liệu văn bản đa ngôn ngữ, bao gồm tiếng Việt có dấu. Việc sử dụng chuẩn utf8 thông thường (3 byte/ký tự) có thể dẫn đến lỗi cắt xén hoặc mất dữ liệu đối với một số ký tự đặc biệt.

### 5.3. Triển khai hệ quản trị nội dung (CMS)

Dự án sử dụng nền tảng mã nguồn mở WordPress để định hình khung ứng dụng lõi cho tầng nghiệp vụ. Các bước triển khai bao gồm:

1. Tải tệp nén chứa hệ thống mã nguồn WordPress nguyên bản từ nguồn chính thức.
2. Giải nén cấu trúc thư mục trực tiếp vào vị trí lưu trữ của máy chủ cục bộ (thư mục htdocs).
3. Khởi chạy quy trình thiết lập thông qua trình duyệt Web, tại địa chỉ `http://localhost/ten_du_an`.

> **Phân quyền hệ thống (môi trường Linux):** đối với các môi trường triển khai thực tế sử dụng hệ điều hành Linux, quản trị viên hệ thống (SV1) cần đảm bảo máy chủ Web được cấp quyền đọc và ghi (read/write) đối với thư mục lưu trữ tài nguyên tĩnh `wp-content/uploads`, nhằm đảm bảo các tiến trình tải lên tệp tin truyền thông (hình ảnh sản phẩm) hoạt động ổn định.

### 5.4. Khai báo thông số kết nối (wp-config.php)

Tệp tin wp-config.php là tệp cấu hình hệ thống thiết lập kết nối giữa môi trường xử lý PHP và máy chủ dữ liệu MySQL. Sinh viên thực hiện đổi tên tệp wp-config-sample.php thành wp-config.php và cập nhật các tham số kết nối theo mẫu minh họa sau:

```php
// Tham số định danh cơ sở dữ liệu
define( 'DB_NAME', 'db_tourism_project' );

// Thông tin tài khoản truy cập
define( 'DB_USER', 'root' );
define( 'DB_PASSWORD', '' );

// Tham số định tuyến máy chủ
define( 'DB_HOST', 'localhost' );

// Khai báo bảng mã lưu trữ
define( 'DB_CHARSET', 'utf8mb4' );
```

Trong môi trường phát triển cục bộ bằng XAMPP, tài khoản quản trị MySQL mặc định là root, không yêu cầu mật khẩu (giá trị DB_PASSWORD được gán chuỗi rỗng). Đối với môi trường máy chủ trực tuyến thực tế, sinh viên cần thay thế các tham số trên bằng thông tin xác thực được nhà cung cấp dịch vụ lưu trữ (hosting) cấp.

### 5.5. Cấu hình môi trường nội tại và bảo mật

Hai hạng mục cấu hình bảo mật và môi trường cần được thực hiện ngay sau khi hoàn tất cài đặt CMS:

a) **Bảo mật tệp tin nguồn:** vô hiệu hóa trình chỉnh sửa mã nguồn trực tuyến (built-in file editor) nhằm hạn chế rủi ro can thiệp mã nguồn trái phép thông qua khu vực quản trị.

b) **Chuẩn hóa múi giờ (Timezone):** truy cập chức năng Cài đặt (Settings) của CMS, thiết lập tham số múi giờ thành UTC+7.

```php
// Vô hiệu hóa trình chỉnh sửa tệp tin trực tuyến
define( 'DISALLOW_FILE_EDIT', true );
```

Việc đồng bộ thời gian hệ thống theo múi giờ UTC+7 là yêu cầu kỹ thuật bắt buộc nhằm đảm bảo các thuật toán JavaScript phụ thuộc vào thời gian thực (ví dụ chức năng đếm ngược khuyến mãi được trình bày tại Mục 8.5) vận hành chính xác.

### 5.6. Tối ưu cấu trúc liên kết (Permalinks)

Cấu trúc đường dẫn URL dựa trên tham số định danh mặc định (ví dụ dạng `?p=123`) làm giảm khả năng phân tích nội dung từ công cụ tìm kiếm và gây khó khăn cho người dùng khi ghi nhớ liên kết. Quy trình tối ưu được thực hiện như sau:

1. Truy cập mục Cài đặt → Đường dẫn tĩnh (Settings → Permalinks).
2. Thay đổi định dạng liên kết thành cấu trúc ngữ nghĩa Tên bài viết (Post name), cho kết quả định dạng chuẩn dạng `.../tour-ha-noi/`.
3. Thực thi việc lưu thay đổi.

> **Lưu ý:** thao tác lưu cấu hình ở bước nêu trên yêu cầu máy chủ Apache cập nhật lại các quy tắc ghi đè URL (Rewrite Rules) được lưu trong tệp hệ thống .htaccess; do đó, sinh viên cần đảm bảo tệp .htaccess có quyền ghi hợp lệ trên hệ điều hành đang sử dụng.

---

## PHẦN VI. NGHIỆP VỤ THƯƠNG MẠI ĐIỆN TỬ

### 6.1. Tích hợp phân hệ thương mại điện tử (WooCommerce)

Việc bổ sung các thành phần xử lý logic thương mại được thực hiện thông qua thư viện mở rộng WooCommerce, tích hợp trực tiếp vào hệ thống CMS đã khởi tạo. Sau khi cài đặt, cấu hình định dạng tiền tệ cần được thiết lập như sau:

- Đơn vị tiền tệ: Việt Nam Đồng (₫).
- Định dạng tham số thập phân: thiết lập giá trị bằng 0 (không hiển thị số thập phân), phù hợp với quy ước trình bày của đơn vị tiền tệ nội địa.

### 6.2. Cấu trúc phân cấp danh mục (Taxonomy)

Cấu trúc danh mục sản phẩm cần được khởi tạo theo nhóm thông tin chuyên biệt, phân cấp tối thiểu hai tầng. Ví dụ minh họa cấu trúc phân cấp như sau:

- Danh mục cấp 1: Tour Trong Nước, Tour Quốc Tế.
- Danh mục cấp 2 (danh mục con của danh mục cấp 1 tương ứng): Tour Phía Bắc, Tour Châu Âu.
- Thẻ phân loại (Tags), phục vụ phân loại chéo không theo cấp bậc: Khám phá, Nghỉ dưỡng.

### 6.3. Quy chuẩn số hóa dữ liệu sản phẩm

Dữ liệu sản phẩm hoặc dịch vụ được nhập liệu vào hệ thống phải tuân thủ các yêu cầu sau:

- **Số lượng tối thiểu:** 06 bản ghi dữ liệu sản phẩm.
- **Định dạng nội dung:** mỗi bản ghi cần có phần mô tả khái quát (ngắn) và phần mô tả chi tiết lịch trình (dài).
- **Tham số định giá:** thiết lập đồng thời thuộc tính Giá bán chuẩn (Regular price) và Giá khuyến mãi (Sale price), phục vụ các thuật toán giao diện liên quan đến hiệu ứng khuyến mãi ở giai đoạn lập trình hành vi.
- **Tiêu chuẩn truyền thông (Media):** tệp hình ảnh sản phẩm phải được nén đạt dung lượng dưới 200KB/tệp trước khi tải lên hệ thống; mọi đối tượng hình ảnh hiển thị bắt buộc khai báo thuộc tính văn bản thay thế (alt).

### 6.4. Cấu trúc sản phẩm biến thể (Variable Products)

Sản phẩm biến thể là cấu trúc dữ liệu cho phép một thực thể sản phẩm sở hữu đồng thời nhiều thuộc tính, trong đó mỗi tổ hợp thuộc tính có cấu hình định giá độc lập. Cấu trúc này bao gồm hai lớp thực thể dữ liệu:

a) **Thuộc tính (Attributes):** là các tiêu chí đặc tả của sản phẩm. Ví dụ: thuộc tính "Hạng phòng" với các giá trị Tiêu chuẩn và Cao cấp.

b) **Biến thể (Variations):** là thực thể được cấu thành từ tổ hợp các giá trị thuộc tính, được lưu trữ thành dòng dữ liệu riêng biệt, mỗi dòng có mức giá riêng.

> **Yêu cầu kỹ thuật bắt buộc:** hệ thống phải triển khai thành công tối thiểu 02 sản phẩm có cấu trúc biến thể, trong đó giá bán giữa các biến thể của cùng một sản phẩm phải được thiết lập ở các mức giá trị khác biệt nhau, nhằm phục vụ việc kiểm định khả năng đồng bộ dữ liệu giá phía giao diện (front-end) ở giai đoạn sau.

### 6.5. Quy trình khởi tạo biến thể dữ liệu

1. Tại màn hình soạn sản phẩm, đổi loại phân loại (Product type) thành Sản phẩm có biến thể (Variable product).
2. Tại mục Thuộc tính (Attributes), khai báo tên thuộc tính và các giá trị tương ứng, phân tách các giá trị bằng ký tự gạch đứng (`|`); kích hoạt tham số "Dùng cho biến thể" (Used for variations).
3. Tại phân hệ Biến thể (Variations), thực hiện khởi tạo tự động toàn bộ tổ hợp biến thể từ tập thuộc tính đã khai báo (Generate variations).
4. Thiết lập tham số cấu hình định giá riêng biệt cho từng biến thể được sinh ra.

---

## PHẦN VII. KIẾN TRÚC GIAO DIỆN (UI/UX)

### 7.1. Kiến trúc bộ khung giao diện (Layout)

Cấu trúc bộ khung HTML của trang chủ được tổ chức thành bốn phân vùng chức năng chính. Trang chủ được yêu cầu thiết lập dưới dạng trang tĩnh (Static Page) trong cấu hình CMS.

**Bảng 5. Cấu trúc các phân vùng chức năng của bộ khung giao diện**

| Phân vùng | Chức năng |
|---|---|
| Header | Thành phần điều hướng: biểu tượng (logo) và trình đơn hệ thống (navigation menu) |
| Hero Section | Phân vùng hiển thị trọng tâm: hình nền và tiêu đề chính (thẻ H1) |
| Content Grid | Cấu trúc phân bổ danh sách đối tượng sản phẩm hoặc dịch vụ |
| Footer | Thông tin bổ trợ: chính sách sử dụng, thông tin bản quyền |

### 7.2. Kỹ thuật thiết kế đáp ứng (Responsive Design)

Phương pháp luận Mobile-First được áp dụng xuyên suốt: cấu trúc CSS được thiết lập ưu tiên cho thiết bị di động trước, sau đó được mở rộng dần lên các kích thước thiết bị lớn hơn thông qua kỹ thuật truy vấn phương tiện (Media Queries). Hai điểm ngắt (breakpoint) chuẩn được quy định như sau:

- **Máy tính bảng (Tablet):** áp dụng từ độ rộng màn hình tối thiểu (min-width) 768px.
- **Máy tính để bàn (Desktop):** áp dụng từ độ rộng màn hình tối thiểu (min-width) 1024px.

> **Lỗi kỹ thuật nghiêm trọng cần tránh:** hiện tượng xuất hiện thanh cuộn ngang (horizontal scrollbar) trên bất kỳ kích thước thiết bị nào được xem là lỗi vi phạm trực tiếp nguyên lý thiết kế đáp ứng. Nguyên nhân phổ biến của lỗi này là việc thiết lập kích thước tĩnh (đơn vị px cố định) cho các phần tử vượt quá giới hạn khung nhìn (viewport) của thiết bị; do đó, sinh viên cần ưu tiên sử dụng các đơn vị linh hoạt (phần trăm, vw, fr, rem) khi định kích thước phần tử.

### 7.3. Cấu trúc vĩ mô: CSS Grid Layout

Thuộc tính CSS Grid được sử dụng để thay thế cấu trúc khối định vị thủ công truyền thống, cho phép hệ thống tự động tính toán số lượng cột hiển thị tương ứng với độ rộng khung nhìn hiện tại, cụ thể: hiển thị 01 cột trên thiết bị di động, 02 cột trên máy tính bảng và 03 đến 04 cột trên máy tính để bàn. Hàm `repeat(auto-fit, minmax(...))` là cơ chế kỹ thuật cốt lõi thực hiện việc tính toán và phân bổ không gian tự động này.

```css
/* Thiết lập định dạng cho khối chứa (Grid Container) */
.phenikaa-product-container {
  display: grid;
  /* Thuật toán tự nội suy hệ thống lưới dựa trên không gian khả dụng */
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  /* Thiết lập khoảng cách đồng nhất giữa các phần tử lưới */
  gap: 30px;
  padding: 15px;
  box-sizing: border-box;
}
```

Trong đoạn mã trên, giá trị 280px quy định độ rộng tối thiểu của mỗi cột; khi tổng độ rộng khung nhìn không đủ chứa thêm một cột 280px, hệ thống tự động giảm số cột hiển thị, đảm bảo không phát sinh hiện tượng tràn ngang.

### 7.4. Căn chỉnh vi mô: CSS Flexbox Layout

Trong cấu trúc Grid, khối lượng nội dung văn bản không đồng nhất giữa các thẻ sản phẩm (ví dụ độ dài mô tả khác nhau) có thể dẫn đến hiện tượng các nút lệnh kêu gọi hành động (call-to-action) bị xô lệch vị trí, không duy trì được sự đồng nhất về cao độ theo hàng ngang.

Giải pháp kỹ thuật được áp dụng là chuyển đổi cấu trúc nội bộ của từng thẻ sản phẩm thành mô hình Flexbox với trục phân bổ theo chiều dọc (flex-direction: column), kết hợp thuộc tính margin-top: auto để cố định vị trí của thành phần nút lệnh sát biên dưới của thẻ, không phụ thuộc vào độ dài nội dung văn bản phía trên.

```css
/* Thiết lập định dạng Flexbox cho thẻ sản phẩm */
.phenikaa-product-card {
  display: flex;
  flex-direction: column; /* Định hướng phân bổ theo trục dọc */
  height: 100%; /* Kế thừa không gian của ô lưới (Grid) cha */
  background-color: #FFFFFF;
}

/* Áp dụng thuộc tính định vị tự động lên nút lệnh */
.phenikaa-product-card .add-to-cart-button {
  margin-top: auto; /* Phân bổ toàn bộ không gian trống còn lại */
  align-self: center; /* Định vị căn giữa theo trục ngang */
}
```

---

## PHẦN VIII. LẬP TRÌNH HÀNH VI VÀ THAO TÁC DOM

### 8.1. Mô hình hành vi giao diện (UI Psychology)

Theo yêu cầu của dự án, giao diện cần tích hợp tối thiểu hai hiệu ứng tâm lý học hành vi nhằm tác động đến quyết định của người dùng, cụ thể:

a) **Mô hình Bằng chứng xã hội (Social Proof):** dựa trên cơ sở quan sát hành vi cho thấy cá nhân có xu hướng tham chiếu quyết định của số đông trước khi ra quyết định của riêng mình. Thuật toán mô phỏng tần suất người dùng đang truy cập hệ thống (ví dụ hiển thị "Hiện có 24 người đang tham khảo") nhằm thiết lập mức độ tín nhiệm cho dịch vụ được hiển thị.

b) **Mô hình Sức ép giới hạn (FOMO — Fear Of Missing Out):** dựa trên cơ sở hội chứng tâm lý sợ bỏ lỡ cơ hội, kích hoạt quyết định của người dùng thông qua áp lực thời gian. Thuật toán xử lý đồng hồ đếm ngược (countdown) thông báo chu kỳ thời gian giới hạn áp dụng cho hạng mục giá ưu đãi.

### 8.2. Tiêu chuẩn kỹ thuật JavaScript nội tại

Toàn bộ mã JavaScript của dự án phải tuân thủ các yêu cầu kỹ thuật sau:

- Sử dụng giao diện lập trình ứng dụng (API) gốc của JavaScript (Vanilla JS); không sử dụng thư viện hỗ trợ trung gian như jQuery.
- Tích hợp mã kịch bản tại vị trí cuối phần nội dung (trước thẻ đóng `</body>`, tương ứng phân vùng Footer) nhằm tránh hiện tượng chặn kết xuất giao diện (render-blocking).
- Toàn bộ mã tương tác với cấu trúc DOM phải được đặt trong trình lắng nghe sự kiện `DOMContentLoaded`, nhằm đảm bảo cấu trúc HTML đã được tải hoàn thiện trước khi tiến hành thao tác DOM.

Cơ sở kỹ thuật: việc thao tác DOM trước khi cấu trúc HTML hoàn tất tải sẽ dẫn đến lỗi tham chiếu null đối với các phần tử chưa được khởi tạo trong bộ nhớ trình duyệt.

### 8.3. Thuật toán xử lý DOM cho hiệu ứng Bằng chứng xã hội

Quy trình khởi tạo đối tượng HTML động và phân bổ vào hệ thống giao diện được thực hiện theo ba bước kỹ thuật tuần tự:

1. **Định vị tham chiếu:** sử dụng phương thức `document.querySelector()` để tìm kiếm phần tử khối thông tin làm cơ sở neo cấu trúc (ví dụ khối hiển thị giá sản phẩm).
2. **Cấp phát đối tượng:** sử dụng phương thức `document.createElement()` để khởi tạo một phần tử mới trong bộ nhớ (chưa hiển thị trên giao diện) và định cấu hình các thuộc tính hiển thị cho phần tử đó.
3. **Phân bổ giao diện:** sử dụng phương thức `element.insertBefore()` để chèn phần tử vừa khởi tạo vào vị trí phía trước phần tử tham chiếu trong cấu trúc DOM thực tế, qua đó hiển thị phần tử lên giao diện người dùng.

```javascript
// Bước 1: Xác định phần tử tham chiếu
const priceBlock = document.querySelector('.woocommerce-Price-amount');

// Áp dụng kỹ thuật xử lý ngoại lệ trước khi thao tác
if (priceBlock) {
  // Bước 2: Cấp phát phần tử mới trong bộ nhớ
  const notifElement = document.createElement('div');
  notifElement.className = 'social-proof-module';

  // Bước 3: Thao tác chèn phần tử vào hệ thống DOM thực tế
  const parentContainer = priceBlock.parentNode;
  parentContainer.insertBefore(notifElement, priceBlock);
}
```

Việc kiểm tra điều kiện `if (priceBlock)` trước khi thao tác là bắt buộc, nhằm tránh phát sinh lỗi tham chiếu khi phần tử mục tiêu không tồn tại trên một số trang không hiển thị giá sản phẩm.

### 8.4. Logic ngẫu nhiên và lặp chu kỳ

Chức năng mô phỏng số lượng người dùng truy cập (phục vụ hiệu ứng Bằng chứng xã hội) được xây dựng dựa trên hàm sinh số nguyên ngẫu nhiên trong một khoảng giá trị xác định, kết hợp với cơ chế lặp định kỳ `setInterval()` để cập nhật giá trị hiển thị sau mỗi chu kỳ thời gian cố định.

```javascript
const sysMinCount = 12;
const sysMaxCount = 35;

function processViewCount() {
  // Cú pháp sinh tham số nguyên ngẫu nhiên trong khoảng [sysMinCount, sysMaxCount]
  const genCount = Math.floor(Math.random() * (sysMaxCount - sysMinCount + 1)) + sysMinCount;
  // Cập nhật cấu trúc hiển thị
  notifElement.innerHTML = `Hiện có ${genCount} người đang tham khảo.`;
}

processViewCount();
setInterval(processViewCount, 5000); // Lặp chu kỳ 5 giây
```

### 8.5. Thuật toán đếm ngược thời gian (Countdown Timer)

Cơ chế vận hành của bộ đếm ngược gồm ba bước: khai báo lượng thời gian định danh theo đơn vị giây; khởi tạo tiến trình lặp `setInterval()` với chu kỳ 1000 mili-giây (tương đương 1 giây); tại mỗi chu kỳ, thực hiện giảm trừ giá trị thời gian còn lại và quy đổi sang chuỗi hiển thị định dạng phút:giây.

Cơ sở toán học của phép quy đổi dựa trên phép chia lấy phần nguyên (hàm sàn — floor) và phép chia lấy phần dư (modulo):

> Phút = ⌊ Tổng số giây ÷ 60 ⌋
> Giây = Tổng số giây mod 60

Cú pháp JavaScript tương ứng:

```javascript
let evaluateMinutes = Math.floor(timeAllocated / 60);
let evaluateSeconds = timeAllocated % 60;
```

```javascript
const timerContainer = document.getElementById('promo-counter');
if (!timerContainer) return; // Dừng thực thi nếu không tồn tại phần tử mục tiêu

// Quy đổi 15 phút ra đơn vị giây
let allocatedSeconds = 15 * 60;

const countdownEngine = setInterval(function () {
  // Quy đổi mô hình dữ liệu
  let evalMins = Math.floor(allocatedSeconds / 60);
  let evalSecs = allocatedSeconds % 60;

  // Xử lý chuỗi định dạng (bổ sung số 0 phía trước nếu nhỏ hơn 10)
  let formatMins = evalMins < 10 ? '0' + evalMins : evalMins;
  let formatSecs = evalSecs < 10 ? '0' + evalSecs : evalSecs;

  timerContainer.innerHTML = `Ưu đãi trong: ${formatMins}:${formatSecs}`;

  // Cấu trúc điều kiện giới hạn
  if (allocatedSeconds <= 0) {
    clearInterval(countdownEngine);
    timerContainer.innerHTML = "Chương trình kết thúc.";
  } else {
    allocatedSeconds--;
  }
}, 1000); // Nhịp đồng hồ 1000 mili-giây
```

> **Quy tắc kỹ thuật bắt buộc:** khi điều kiện thời gian đạt ngưỡng giới hạn bằng 0, hàm `clearInterval()` phải được gọi để hủy tiến trình lặp, nhằm giải phóng tài nguyên bộ nhớ đã được trình duyệt phân bổ cho tiến trình đó. Việc không gọi `clearInterval()` sẽ khiến tiến trình lặp tiếp tục chạy vô hạn ở chế độ nền, gây lãng phí tài nguyên hệ thống của thiết bị người dùng.

### 8.6. Quy trình kiểm thử (Debugging)

Môi trường thực thi JavaScript phản hồi nghiêm ngặt đối với các biến thể không xác định hoặc các phép gọi hàm không hợp lệ. Sinh viên có trách nhiệm sử dụng công cụ nội tại của trình duyệt (thẻ Console trong DevTools, truy cập bằng phím tắt F12) để xác minh mã nguồn không phát sinh ngoại lệ kỹ thuật trong toàn bộ quá trình vận hành của trang.

> **Quy định đánh giá:** sản phẩm xuất hiện cảnh báo sự cố kỹ thuật (thông báo lỗi màu đỏ) tại trình quản lý Console sẽ bị đánh giá không đạt tiêu chuẩn đối với hạng mục Tương tác Client-side, bất kể mức độ hoàn thiện của giao diện hiển thị.

---

## PHẦN IX. BẢO MẬT, TỐI ƯU VÀ TRIỂN KHAI

### 9.1. Tiêu chuẩn an toàn hệ thống

a) **Tường lửa ứng dụng Web (Web Application Firewall — WAF):** tích hợp nền tảng tường lửa nhằm phân tích luồng dữ liệu mạng đi vào hệ thống, thực hiện định tuyến loại trừ đối với các tham số mang dấu hiệu độc hại, điển hình là kỹ thuật tấn công SQL Injection.

b) **Hạn chế nỗ lực đăng nhập:** thiết lập rào cản kỹ thuật ngăn ngừa hình thức tấn công dò tìm thông tin xác thực (brute-force), thông qua cơ chế tạm thời vô hiệu hóa địa chỉ IP sau một số lượng lần từ chối xác thực được định sẵn.

### 9.2. Kỹ thuật ngụy trang định tuyến quản trị

Đường dẫn truy cập khu vực quản trị mặc định của hệ thống CMS (thông thường có dạng `/wp-admin`) tiềm ẩn nguy cơ bị dò quét và tấn công có chủ đích. Sinh viên được khuyến nghị áp dụng kỹ thuật định tuyến ẩn, thay thế cấu trúc liên kết quản trị mặc định bằng một tham số định danh nội bộ khác.

> **Trách nhiệm khai báo:** trong trường hợp áp dụng kỹ thuật này, nhóm thực hiện dự án có trách nhiệm khai báo chính xác chuỗi đường dẫn quản trị mới tại hồ sơ tài liệu triển khai (Ho_so_Trien_khai), nhằm đảm bảo hội đồng đánh giá chuyên môn có thể truy cập khu vực quản trị khi cần kiểm định.

### 9.3. Tiêu chuẩn cải thiện hiệu năng

a) **Quản lý bộ nhớ đệm (Page Caching):** chuyển đổi mã nguồn xử lý động thành cấu trúc HTML tĩnh được lưu trữ tạm, nhằm cải thiện chỉ số thời gian phản hồi byte đầu tiên (Time To First Byte — TTFB) và hạn chế mức độ khai thác tài nguyên xử lý của máy chủ.

b) **Trì hoãn tải tài nguyên hình ảnh (Lazy Load):** kiểm soát quá trình tải tệp tin hình ảnh, chỉ thực hiện tải khi đối tượng hình ảnh tương ứng nằm trong hoặc gần phạm vi hiển thị của khung nhìn (viewport) hiện tại của người dùng, qua đó giảm tải băng thông mạng cho lần truy cập đầu tiên.

### 9.4. Kiểm định chất lượng bằng Google Lighthouse

Hệ thống hoàn thiện phải được kiểm định bằng công cụ Lighthouse tích hợp sẵn trong trình duyệt Chrome (truy cập qua DevTools, thẻ Lighthouse), với hai nhóm chỉ số trọng yếu cần lưu ý:

- **Hiệu suất vận hành (Performance):** chỉ số tổng hợp phản ánh tốc độ tải và mức độ phản hồi của trang.
- **Khả năng truy cập (Accessibility):** sinh viên cần đặc biệt lưu ý chỉ số độ tương phản màu sắc (color contrast) giữa văn bản và nền; mọi tổ hợp màu cho kết quả tương phản kém theo công cụ đánh giá đều phải được điều chỉnh thay thế trước khi nộp sản phẩm.

### 9.5. Đóng gói khối dữ liệu mã nguồn (Migration)

Quy trình chuẩn bị dữ liệu trước khi di chuyển lên máy chủ đám mây trực tuyến được thực hiện thông qua tiện ích mở rộng All-in-One WP Migration, theo các bước sau:

1. Cài đặt và kích hoạt tiện ích All-in-One WP Migration trên hệ thống CMS cục bộ.
2. Thực thi chức năng Xuất dữ liệu (Export), đóng gói toàn bộ mã nguồn, cơ sở dữ liệu và tài nguyên truyền thông thành một tệp tin định dạng kỹ thuật thống nhất, đuôi mở rộng `.wpress`.
3. Lưu trữ tệp tin `.wpress` nêu trên để sử dụng ở giai đoạn phục hồi dữ liệu trên máy chủ trực tuyến.

### 9.6. Triển khai hạ tầng máy chủ trực tuyến

a) **Thao tác khởi tạo:** thiết lập địa chỉ tên miền thứ cấp (subdomain) trên phân hệ quản trị của nhà cung cấp dịch vụ lưu trữ (hosting); cài đặt một bản CMS ở trạng thái cấu hình trống (chưa có dữ liệu) thông qua công cụ quản trị của máy chủ.

b) **Phục hồi cấu trúc:** sử dụng chức năng Khôi phục (Import) của tiện ích All-in-One WP Migration để đưa tệp tin gói dữ liệu (.wpress) đã chuẩn bị ở Mục 9.5 lên không gian lưu trữ trực tuyến.

Tiện ích sẽ tự động thay thế toàn bộ tham số đường dẫn tĩnh trong dữ liệu (vốn đang tham chiếu đến địa chỉ localhost) sang địa chỉ tên miền trực tuyến hiện hành, đảm bảo toàn bộ liên kết nội bộ của hệ thống hoạt động chính xác sau khi triển khai.

### 9.7. Xử lý phân luồng liên kết sau triển khai (Lỗi 404)

Trường hợp phổ biến phát sinh sau khi triển khai lên máy chủ trực tuyến là hiện tượng trang chủ hiển thị bình thường nhưng các trang chi tiết sản phẩm hoặc bài viết trả về lỗi không tìm thấy nội dung (404 Not Found). Nguyên nhân kỹ thuật của hiện tượng này là do các chỉ thị phân luồng URL (Rewrite Rules) bên trong tệp .htaccess trên máy chủ trực tuyến chưa được khởi tạo tương ứng với cấu hình Permalinks đã thiết lập.

Giải pháp khắc phục được thực hiện theo hai bước:

1. Truy cập trung tâm cài đặt Đường dẫn tĩnh (Settings → Permalinks) trên hệ thống CMS đã triển khai trực tuyến.
2. Thực thi thao tác Lưu thay đổi (Save Changes) hai lần liên tục, không thay đổi giá trị cấu hình.

Cơ sở kỹ thuật: thao tác lưu lại cấu hình ở bước thứ hai buộc lõi ứng dụng CMS phải ghi đè và khởi tạo lại toàn bộ quy tắc phân luồng trong tệp .htaccess trên máy chủ trực tuyến, qua đó cấp phép truy cập chính xác trở lại cho các liên kết chi tiết.

---

## PHẦN X. QUY CHUẨN NGHIỆM THU VÀ BÀN GIAO

### 10.1. Quy cách đóng gói hồ sơ hệ thống

Toàn bộ dữ liệu bàn giao của dự án được yêu cầu cấu trúc thành một tệp nén chung, định dạng ZIP, bao gồm ba cấu phần tài liệu thiết yếu.

**Bảng 6. Cấu phần tài liệu trong hồ sơ bàn giao**

| Danh mục tài liệu | Định dạng | Nội dung đặc tả |
|---|---|---|
| Bao_cao_Chuyen_mon | .pdf | Tài liệu lý giải cấu trúc dữ liệu, kiến trúc lập trình giao diện và logic thuật toán JavaScript của hệ thống |
| Ho_so_Trien_khai | .txt | Khai báo các điểm định tuyến URL (bao gồm đường dẫn quản trị nếu đã ngụy trang theo Mục 9.2), thông tin cấu trúc quản trị hệ thống mạng |
| Du_lieu_Luu_tru | .sql | Bản xuất thông tin cơ sở dữ liệu trực tiếp từ môi trường quản lý cục bộ (chức năng Export của phpMyAdmin) |

Nhóm thực hiện dự án có trách nhiệm đảm bảo tính nhất quán giữa nội dung khai báo trong hồ sơ triển khai và trạng thái thực tế của hệ thống đang vận hành trực tuyến tại thời điểm nghiệm thu.

### 10.2. Cấu trúc trình bày báo cáo chuyên môn

Báo cáo chuyên môn (tệp Bao_cao_Chuyen_mon.pdf) được yêu cầu trình bày theo bốn chương nội dung, cụ thể như sau:

- **Chương 1 — Tổng quan hệ thống:** đặc tả thông tin dự án, mục tiêu giải pháp; trình bày ma trận phân công nhiệm vụ giữa các thành viên trong nhóm thực hiện.
- **Chương 2 — Thiết kế dữ liệu:** diễn giải các thực thể trong cơ sở dữ liệu; thiết lập sơ đồ kiến trúc biểu diễn quan hệ giữa các thực thể; phân tích kỹ thuật mã hóa chuẩn UTF-8 đã áp dụng.
- **Chương 3 — Kiến trúc giao diện:** lý giải cấu trúc CSS Grid và Flexbox đã triển khai; thể hiện tư duy giải quyết vấn đề cấu trúc hiển thị của nhóm thực hiện.
- **Chương 4 — Thuật toán tương tác:** phân tích nội hàm các hàm JavaScript cốt lõi trong chức năng tương tác (xử lý giỏ hàng, thao tác DOM, hiệu ứng tâm lý học hành vi); trình bày kết quả báo cáo đánh giá từ công cụ Lighthouse.

### 10.3. Tiêu chuẩn trình bày văn bản tài liệu

- Sử dụng khối lệnh cơ sở (code snippet) kèm phần lý giải nguyên lý vận hành tương ứng; không sao chép toàn bộ mã nguồn của hệ thống vào báo cáo.
- Hình ảnh minh họa được sử dụng trong báo cáo phải đảm bảo làm nổi bật đúng chức năng chuyên môn được đề cập tại vị trí chèn ảnh.
- Văn phong trình bày cần đảm bảo tính trung lập chuyên ngành học thuật; hạn chế sử dụng đại từ nhân xưng cá nhân hoặc ngôn ngữ đàm thoại trong phần giải thích cấu trúc kỹ thuật.

### 10.4. Quy định về liêm chính học thuật

Môi trường giáo dục công nghệ đặt năng lực sản xuất mã nguồn nguyên bản làm tiêu chí chuẩn mực hàng đầu trong việc đánh giá dự án. Hội đồng chuyên môn áp dụng công cụ phân tích cấu trúc mã (diff tool) để thực hiện việc xác minh tính duy nhất của mã nguồn giữa các nhóm thực hiện dự án trong cùng lớp học phần.

Hai hành vi sau đây được xác định là vi phạm liêm chính học thuật ở mức độ nghiêm trọng:

- Ứng dụng mã nguồn giao diện có sẵn từ nguồn bên ngoài, vi phạm trực tiếp tiêu chí xây dựng cấu trúc chức năng độc lập đã quy định tại Phần II của tài liệu này.
- Trích xuất hoặc sao chép cấu trúc cơ sở dữ liệu, mã nguồn từ nhóm phát triển khác trong cùng lớp học phần.

> **Hậu quả áp dụng:** đối với các trường hợp được xác định vi phạm, đồ án của toàn bộ nhóm liên quan sẽ nhận kết quả đánh giá Không xác nhận năng lực, tương ứng mức điểm 0 (không) cho hạng mục dự án cuối kỳ.

---

## PHỤ LỤC THAM CHIẾU KỸ THUẬT

Phần phụ lục dưới đây tập hợp các bảng tra cứu kỹ thuật nhanh, phục vụ nhóm thực hiện dự án trong quá trình lập trình và kiểm định sản phẩm, không thay thế cho nội dung quy định chính thức tại các Phần I đến Phần X.

### Phụ lục 01. Thuộc tính CSS định dạng (Bảng tra cứu nhanh)

**Bảng 7. Thuộc tính CSS Grid và Flexbox thường dùng**

| Mô hình | Thuộc tính | Chức năng kỹ thuật |
|---|---|---|
| CSS Grid | `display: grid;` | Kích hoạt mô hình hiển thị lưới |
| CSS Grid | `grid-template-columns` | Khai báo cấu trúc số lượng và độ rộng cột |
| CSS Grid | `gap: 20px;` | Thiết lập khoảng cách đồng nhất giữa các phần tử lưới |
| CSS Grid | `repeat(auto-fit, minmax(250px, 1fr))` | Thuật toán nội suy số cột tự động theo không gian khả dụng |
| CSS Flexbox | `display: flex;` | Kích hoạt mô hình hiển thị luồng linh hoạt |
| CSS Flexbox | `flex-direction: column;` | Định hướng phân bổ phần tử theo trục dọc |
| CSS Flexbox | `align-items: center;` | Căn giữa các phần tử theo trục ngang (trục chéo) |
| CSS Flexbox | `margin-top: auto;` | Chiếm dụng toàn bộ không gian trống còn lại, đẩy phần tử về phía biên dưới |

### Phụ lục 02. Phương thức thao tác DOM (JavaScript API)

**Bảng 8. Danh mục phương thức DOM cốt lõi sử dụng trong dự án**

| Phương thức DOM | Chức năng kỹ thuật |
|---|---|
| `document.querySelector()` | Truy xuất phần tử đầu tiên thỏa mãn bộ chọn CSS được tham chiếu |
| `document.createElement()` | Khởi tạo đối tượng phần tử HTML mới, tồn tại trên bộ nhớ, chưa hiển thị trên giao diện |
| `element.insertBefore()` | Chèn một phần tử vào vị trí ngay phía trước phần tử tham chiếu trong cấu trúc DOM |
| `element.innerHTML` | Ghi đè hoặc trích xuất mã HTML nằm trong phạm vi nội bộ của phần tử |
| `element.addEventListener()` | Đăng ký hàm xử lý phản hồi cho một sự kiện xác định phát sinh trên phần tử |
| `setInterval()` / `clearInterval()` | Khởi tạo và hủy bỏ một tiến trình thực thi lặp lại theo chu kỳ thời gian cố định |

### Phụ lục 03. Cấu trúc cơ sở dữ liệu sản phẩm (kiến trúc WordPress/WooCommerce)

Phụ lục này mô phỏng kiến trúc các bảng dữ liệu cốt lõi của phân hệ thương mại điện tử, phục vụ sinh viên trong quá trình lý giải cấu trúc dữ liệu tại Chương 2 của báo cáo chuyên môn (xem Mục 10.2).

**Bảng 9. Vai trò lưu trữ của các bảng dữ liệu cốt lõi**

| Bảng dữ liệu | Vai trò lưu trữ |
|---|---|
| `wp_posts` | Lưu trữ thông tin định danh sản phẩm cốt lõi (tiêu đề, mô tả); cột post_type nhận giá trị "product" đối với các bản ghi sản phẩm |
| `wp_postmeta` | Lưu trữ siêu dữ liệu mở rộng theo cấu trúc khóa — giá trị (key-value), bao gồm giá bán, giá khuyến mãi, cấu hình biến thể |
| `wp_terms` | Lưu trữ cấu trúc phân loại danh mục và thẻ sản phẩm (Taxonomy) |

### Phụ lục 04. Danh mục kiểm định trước nghiệm thu (QA Checklist)

Trước khi tiến hành đóng gói và bàn giao sản phẩm theo quy định tại Mục 10.1, nhóm thực hiện dự án cần tự kiểm định hệ thống theo các hạng mục sau.

**Bảng 10. Danh mục kiểm định kỹ thuật trước nghiệm thu**

| Hạng mục kiểm định | Yêu cầu cụ thể |
|---|---|
| Tính toàn vẹn dữ liệu | Kiểm tra hiển thị ngôn ngữ tiếng Việt có dấu chính xác trên toàn hệ thống; kiểm tra cấu trúc URL theo định dạng Permalinks đã thiết lập tại Mục 5.6 |
| Hiệu năng thiết bị | Không phát sinh thanh cuộn ngang (horizontal scrollbar) trên mọi kích thước khung nhìn được quy định tại Mục 7.2 |
| Kiểm định hành vi | Tab Console của trình duyệt hoàn toàn không phát sinh thông báo lỗi trong suốt quá trình vận hành |
| Đánh giá trọng yếu (Critical Test) | Mô phỏng chu trình kiểm thử đầu cuối: truy cập hệ thống với vai trò người dùng khách (guest), lựa chọn một sản phẩm có cấu trúc biến thể, thực hiện thao tác thêm vào giỏ hàng, kiểm chứng quá trình cập nhật tổng chi phí của hệ thống |

### Phụ lục 05. Bảng danh mục thuật ngữ và từ viết tắt

**Bảng 11. Danh mục thuật ngữ và từ viết tắt sử dụng trong tài liệu**

| Từ viết tắt | Diễn giải |
|---|---|
| API | Application Programming Interface — Giao diện lập trình ứng dụng |
| CMS | Content Management System — Hệ quản trị nội dung |
| CSS | Cascading Style Sheets — Ngôn ngữ định dạng kiểu trình bày |
| DOM | Document Object Model — Mô hình đối tượng tài liệu |
| FOMO | Fear Of Missing Out — Hội chứng sợ bỏ lỡ cơ hội |
| HTML | HyperText Markup Language — Ngôn ngữ đánh dấu siêu văn bản |
| TTFB | Time To First Byte — Thời gian phản hồi byte đầu tiên |
| UI/UX | User Interface / User Experience — Giao diện và trải nghiệm người dùng |
| URL | Uniform Resource Locator — Định danh tài nguyên thống nhất |
| WAF | Web Application Firewall — Tường lửa ứng dụng Web |

---

## THÔNG TIN HỖ TRỢ CHUYÊN MÔN

Hoạt động tiếp nhận và hỗ trợ thông tin chuyên môn liên quan đến nội dung dự án được tổ chức thông qua các phiên giải đáp kiến thức trực tiếp trong giờ lên lớp và phản hồi các vấn đề kỹ thuật phát sinh qua thư điện tử.

- **Giảng viên phụ trách:** TS. Nguyễn Văn Tánh
- **Đơn vị:** Trường Công nghệ thông tin — Đại học Phenikaa
- **Thư điện tử hỗ trợ chuyên môn:** tanh.nguyenvan@phenikaa-uni.edu.vn

**KẾT THÚC TÀI LIỆU**
