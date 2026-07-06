> **Ghi chú chuyển đổi:** Tệp PDF nguồn "TANHNV_-_Dự_án_E-Tourism.pdf" (bản xuất có tiêu đề nội bộ *"Dự án E-Tourism - ĐH Phenikaa (Bản Chuyên gia)"*) có nội dung văn bản giống hệt tài liệu slide "Tai_lieu_huong_dan_thuc_hien_du_an_cuoi_ky..." (cùng 66 trang/slide, chỉ khác về độ phân giải hình ảnh xuất). Nội dung Markdown dưới đây được chuyển đổi từ chính tệp PDF này.

# HƯỚNG DẪN THỰC HÀNH VÀ QUY CHUẨN NGHIỆM THU DỰ ÁN CUỐI KỲ (FINAL PROJECT)

**Mô hình:** Hệ thống thông tin Du lịch (Full-stack E-Tourism)

- **Học phần:** CSE703072 - Lập trình ứng dụng web trong du lịch 1
- **Đơn vị:** Trường CNTT - Đại học Phenikaa
- **Giảng viên:** TS. Nguyễn Văn Tánh
- **Thư điện tử:** tanh.nguyenvan@phenikaa-uni.edu.vn

*(66 trang / slide — Trường CNTT - Đại học Phenikaa)*

---

## Slide 2 — Mục tiêu học thuật & khung năng lực

Dự án cuối kỳ được cấu trúc nhằm đánh giá năng lực tổng hợp của sinh viên trong quá trình phát triển ứng dụng Web thương mại điện tử.

- **Năng lực chuyên môn:** Kiểm định kỹ năng thiết kế giao diện (UI/UX), thao tác cơ sở dữ liệu và lập trình hướng sự kiện.
- **Khả năng tổng hợp:** Tích hợp các khối kiến thức cơ sở từ Buổi 1 đến Buổi 15 vào một hệ thống phần mềm thống nhất.
- **Tính ứng dụng:** Hoàn thiện hệ thống E-Tourism đáp ứng các tiêu chuẩn kỹ thuật để triển khai thực tế trên Internet.

**Chuẩn đầu ra Học phần (CĐR):** Nội dung dự án tham chiếu trực tiếp đến các yêu cầu học thuật quy định tại Đề cương chi tiết học phần.

| Mã tham chiếu | Mục 1.12.14.4 |
|---|---|
| Trọng số đánh giá | 60% điểm học phần |
| Hình thức tổ chức | Nhóm (03 - 04 sinh viên) |

---

## Slide 3 — Minh họa sản phẩm mục tiêu (Expected Output)

Hệ thống hoàn thiện yêu cầu đáp ứng đầy đủ cấu trúc của một nền tảng thương mại điện tử hiện đại.

- Giao diện thiết kế đáp ứng (Responsive) trên đa thiết bị (Máy tính để bàn, Máy tính bảng, Điện thoại di động).
- Hiển thị danh sách dịch vụ du lịch với cấu trúc lưới (Grid Layout) đồng nhất.
- Tích hợp các thành phần tương tác động (Nút kêu gọi hành động, Nhãn trạng thái khuyến mãi).

*(Hình minh họa: giao diện một trang thương mại điện tử mẫu — dạng lưới sản phẩm, banner khuyến mãi)*

---

## Slide 4 — Tiêu chuẩn công nghệ cốt lõi

Hệ thống yêu cầu triển khai đồng bộ các nền tảng kỹ thuật cơ sở sau:

| Tầng | Công nghệ | Mô tả |
|---|---|---|
| **Tầng Dữ liệu (Database)** | MySQL / MariaDB | Thiết lập cấu trúc cơ sở dữ liệu quan hệ, phục vụ lưu trữ thông tin sản phẩm và người dùng |
| **Tầng Nghiệp vụ (Backend)** | PHP 8.x + CMS WordPress | Xử lý logic thương mại điện tử |
| **Tầng Giao diện (Frontend)** | HTML5, CSS3, JavaScript nguyên bản (Vanilla JS) | Kết xuất giao diện, xử lý tương tác |

---

## Slide 5 — Quy định hạn chế kỹ thuật

**Cấm sử dụng Thư viện Giao diện (UI Frameworks)**

Học phần yêu cầu sinh viên không sử dụng các khung giao diện có sẵn nhằm đảm bảo quy trình đánh giá năng lực lập trình nguyên bản.

- Nghiêm cấm: Bootstrap, Tailwind CSS, Foundation.
- Nghiêm cấm: Thư viện hỗ trợ thao tác DOM trung gian như jQuery.

**Mục tiêu Học thuật:** Kiểm định năng lực tự xây dựng cấu trúc CSS (Grid, Flexbox) và khả năng thao tác trực tiếp với Cây mô hình đối tượng tài liệu (Document Object Model - DOM). Việc dựa dẫm vào Framework tại giai đoạn cơ sở sẽ làm giảm khả năng tư duy giải quyết vấn đề cấu trúc (Layout logic) của sinh viên.

---

## Slide 6 — Cấu trúc chấm điểm dự án (Rubric)

Dự án chiếm trọng số **60%** tổng điểm học phần. Cơ cấu điểm được phân bổ vào các hạng mục chuyên môn như sau:

| Tỷ lệ | Hạng mục Đánh giá | Tiêu chí Kiểm định (Key Metrics) |
|---|---|---|
| 20% | Kiến trúc & Cấu hình | Thiết lập CSDL chuẩn utf8mb4, cấu hình wp-config, triển khai dữ liệu lên máy chủ đám mây |
| 30% | Giao diện UI/UX | Ứng dụng CSS Grid/Flexbox, thiết kế đáp ứng (Responsive) tiêu chuẩn trên 3 điểm ngắt |
| 25% | Nghiệp vụ Hệ thống | Cấu hình WooCommerce, cấu trúc danh mục, dữ liệu sản phẩm chuẩn hóa (bao gồm biến thể) |
| 25% | Tương tác Client-side | Thuật toán JavaScript, thao tác bộ nhớ DOM, môi trường Console không phát sinh ngoại lệ |

---

## Slide 7 — Kế hoạch thực thi kỹ thuật (15 giờ)

Quá trình phát triển phần mềm được cấu trúc thành 05 phiên làm việc chuyên sâu (Sprints). Mỗi phiên kéo dài 03 giờ.

**Phiên 1: Hạ tầng Cơ sở**
- Thiết lập môi trường XAMPP.
- Khởi tạo cơ sở dữ liệu MySQL.
- Cấu hình tệp hệ thống lõi.

**Phiên 2: Nghiệp vụ TMĐT**
- Tích hợp tiện ích WooCommerce.
- Xây dựng hệ thống danh mục.
- Số hóa dữ liệu sản phẩm đa biến thể.

**Phiên 3: Giao diện (UI)**
- Thiết lập bộ khung (Wireframe).
- Triển khai mã CSS Grid.
- Triển khai CSS Flexbox.

---

## Slide 8 — Kế hoạch thực thi kỹ thuật (tiếp theo)

**Phiên 4: Hành vi (Behavior)**
- Xây dựng thuật toán Vanilla JavaScript.
- Thao tác đối tượng HTML DOM.
- Xử lý sự kiện (Event Listeners).
- Kiểm thử lỗi logic trên trình duyệt.

**Phiên 5: Triển khai (Deploy)**
- Đánh giá hiệu năng và khả năng truy cập bằng công cụ Google Lighthouse.
- Đóng gói mã nguồn hệ thống (Export).
- Triển khai dữ liệu lên máy chủ trực tuyến.
- Xử lý lỗi điều hướng 404 sau triển khai.

---

## PHẦN 2: TỔ CHỨC VÀ PHÂN CÔNG NHIỆM VỤ

*Ma trận Trách nhiệm và Danh mục Thao tác Kỹ thuật cá nhân*

### Slide 10 — Cơ cấu tổ chức và phân công chuyên môn

Dự án áp dụng mô hình phân chia theo chức năng. Các thành viên có trách nhiệm đảm bảo tính tích hợp (Integration) của từng phân hệ vào hệ thống chung.

| SV1 | SV2 | SV3 | SV4 |
|---|---|---|---|
| Quản trị Hệ thống & Dữ liệu | Quản trị Nghiệp vụ & Nội dung | Kỹ sư Giao diện Trực quan | Kỹ sư Lập trình Hành vi |

### Slide 11 — Nhiệm vụ: Quản trị Hệ thống (SV1)

- Thiết lập môi trường phần mềm XAMPP, xử lý các xung đột cổng mạng hệ thống (nếu có).
- Khởi tạo cơ sở dữ liệu MySQL, cấu hình tiêu chuẩn bảng mã utf8mb4_unicode_ci.
- Cài đặt lõi mã nguồn CMS, cấu hình tham số kết nối tại tệp tin wp-config.php.
- Cấu hình các tham số môi trường: Timezone (UTC+7), Permalinks (Post name).
- Thực hiện quy trình đóng gói dữ liệu và triển khai lên máy chủ đám mây.
- Xử lý sự cố lỗi điều hướng (404 Error) thông qua cơ chế cấu trúc lại tệp Rewrite Rules.

### Slide 12 — Nhiệm vụ: Quản trị Nghiệp vụ (SV2)

- Tích hợp phân hệ E-commerce, thiết lập chuẩn định dạng tiền tệ VNĐ (không số thập phân).
- Xây dựng cấu trúc danh mục sản phẩm (Taxonomy) phân cấp logic đa tầng.
- Tiến hành số hóa và nhập liệu tối thiểu 06 sản phẩm/dịch vụ hoàn thiện nội dung.
- Cấu hình kỹ thuật đối với sản phẩm có biến thể (Attributes & Variations) cho tối thiểu 02 bản ghi.
- Tối ưu dung lượng tài nguyên hình ảnh, bổ sung thuộc tính văn bản thay thế (alt) phục vụ khả năng truy cập.

### Slide 13 — Nhiệm vụ: Kỹ sư Giao diện (SV3)

- Sử dụng công cụ thiết kế để thiết lập bộ khung cấu trúc HTML Trang chủ (DOM Tree).
- Viết mã định dạng ưu tiên thiết bị di động (Mobile-First Design).
- Lập trình mã CSS Grid để tự động hóa lưới sản phẩm hiển thị trên các thiết bị.
- Lập trình mã CSS Flexbox nhằm đồng bộ hóa cấu trúc nội bộ thẻ sản phẩm (Micro-layout).
- Kiểm định và hiệu chỉnh độ tương phản màu sắc đáp ứng tiêu chuẩn từ Lighthouse.

### Slide 14 — Nhiệm vụ: Kỹ sư Hành vi (SV4)

- Cấu trúc mã JavaScript nguyên bản, đảm bảo tập lệnh khởi chạy sau khi tải HTML hoàn thiện.
- Xây dựng thuật toán tạo cấu trúc DOM động trên bộ nhớ và chèn vào giao diện.
- Phát triển logic toán học cho chức năng đếm ngược thời gian và hàm sinh số ngẫu nhiên.
- Quản lý tiến trình xử lý vòng lặp nhằm giải phóng tài nguyên bộ nhớ hệ thống.
- Xử lý ngoại lệ, đảm bảo môi trường kiểm thử (Console) không phát sinh cảnh báo lỗi.

---

## PHẦN 3: KIẾN TRÚC HỆ THỐNG VÀ THIẾT LẬP CƠ SỞ

*Khởi tạo hạ tầng mạng, máy chủ cục bộ và môi trường quản trị*

### Slide 16 — Kiến trúc hệ thống (Three-tier Architecture)

Mô hình kiến trúc ba tầng tiêu chuẩn phân tách rõ ràng các luồng xử lý dữ liệu và giao diện:

- **Tầng Trình diễn (Client):** Trình duyệt tiếp nhận HTML/CSS/JS để kết xuất giao diện và phản hồi người dùng.
- **Tầng Ứng dụng (Server):** Web Server xử lý logic ngôn ngữ PHP, kết nối dữ liệu.
- **Tầng Dữ liệu (Database):** MySQL thực thi truy vấn SQL để lưu trữ và trích xuất.

```
[Client] <--> [Server (Logic Tier)] <--> [Database (Data Tier)]
```

### Slide 17 — Môi trường phát triển cục bộ (XAMPP)

Phần mềm XAMPP cung cấp môi trường giả lập máy chủ phục vụ quá trình phát triển mã nguồn nội bộ.

**Thao tác Kỹ thuật:**
- Khởi động module Apache (Xử lý giao thức HTTP qua cổng mạng mặc định 80/443).
- Khởi động module MySQL (Xử lý truy vấn dữ liệu qua cổng mặc định 3306).
- Mã nguồn phải được lưu trữ đúng quy chuẩn tại: `C:\xampp\htdocs\ten_du_an`.

### Slide 18 — Cấu hình cơ sở dữ liệu MySQL

**Quy trình Khởi tạo:**
1. Truy cập công cụ quản trị phpMyAdmin.
2. Tạo không gian dữ liệu mới. (Tên định danh không chứa ký tự đặc biệt).
3. Tại thuộc tính Đối chiếu (Collation), cấu hình giá trị chuẩn: `utf8mb4_unicode_ci`.

**Cơ sở kỹ thuật:** Chuẩn utf8mb4 đảm bảo cấp phát đầy đủ không gian 4 byte/ký tự, là tiêu chuẩn yêu cầu để lưu trữ dữ liệu văn bản đa ngôn ngữ an toàn.

### Slide 19 — Triển khai hệ quản trị nội dung (CMS)

Dự án sử dụng nền tảng mã nguồn mở WordPress định hình khung ứng dụng lõi.

**Các bước Triển khai:**
1. Tải tệp nén chứa hệ thống mã nguồn nguyên bản.
2. Giải nén cấu trúc thư mục trực tiếp vào vị trí lưu trữ của máy chủ cục bộ (htdocs).
3. Khởi chạy quy trình thiết lập thông qua trình duyệt Web tại địa chỉ `http://localhost/ten_du_an`.

**Phân quyền Hệ thống:** Trong các môi trường triển khai thực tế (như hệ điều hành Linux), quản trị viên cần đảm bảo máy chủ Web được cấp phát quyền Đọc/Ghi đối với các thư mục lưu trữ tài nguyên tĩnh (wp-content/uploads). Điều này đảm bảo các tiến trình tải tệp tin truyền thông hoạt động ổn định.

### Slide 20 — Khai báo thông số kết nối: wp-config.php

Cấu hình tệp tin hệ thống để thiết lập kết nối giữa môi trường xử lý PHP và máy chủ dữ liệu MySQL. Thực hiện đổi tên tệp wp-config-sample.php thành bản chính thức và cập nhật thông số.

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

*Ghi chú: Môi trường XAMPP thiết lập cấu hình cơ bản mặc định không yêu cầu mật khẩu (DB_PASSWORD gán chuỗi rỗng).*

### Slide 21 — Cấu hình môi trường nội tại & bảo mật

**Bảo mật Tệp tin Nguồn:** Vô hiệu hóa trình chỉnh sửa trực tuyến để hạn chế rủi ro can thiệp mã nguồn trái phép.

```php
// Khai báo thuộc tính cấu hình bảo mật
define( 'DISALLOW_FILE_EDIT', true );
```

**Chuẩn hóa Múi giờ (Timezone):** Đồng bộ thời gian hệ thống là yêu cầu kỹ thuật để vận hành chính xác các thuật toán JavaScript phụ thuộc thời gian thực (Countdown).
- Truy cập chức năng Cài đặt (Settings).
- Thiết lập tham số Múi giờ thành: **UTC+7**.

### Slide 22 — Tối ưu cấu trúc liên kết (Permalinks)

**Thao tác Cấu hình:**
1. Truy cập Cài đặt -> Đường dẫn tĩnh.
2. Thay đổi định dạng thành cấu trúc ngữ nghĩa: Tiêu đề bài viết (Post name).
3. Thực thi Lưu thay đổi.

Định dạng chuẩn: `.../tour-ha-noi/`

**Cơ sở Kỹ thuật:** Cấu trúc URL dựa trên tham số định danh mặc định làm giảm khả năng phân tích từ công cụ tìm kiếm. Thao tác lưu cấu hình yêu cầu máy chủ Apache cập nhật các quy tắc ghi đè URL (Rewrite Rules) trong tệp hệ thống .htaccess.

---

## PHẦN 4: NGHIỆP VỤ THƯƠNG MẠI ĐIỆN TỬ

*Số hóa dữ liệu, Cấu trúc danh mục và Quản trị Sản phẩm đa biến thể*

### Slide 24 — Tích hợp phân hệ thương mại điện tử

Triển khai thư viện mở rộng WooCommerce nhằm bổ sung các thành phần xử lý logic thương mại.

**Định dạng Tiền tệ:**
- Đơn vị: Việt Nam Đồng (₫).
- Định dạng tham số thập phân: Thiết lập giá trị bằng 0 để tránh lỗi phân số đối với đơn vị tiền tệ nội địa.

**Cấu trúc Phân cấp (Taxonomy):**
- Danh mục cấp 1: Tour Trong Nước, Tour Quốc Tế.
- Danh mục cấp 2: Tour Phía Bắc, Tour Châu Âu.
- Thẻ phân loại (Tags): Khám phá, Nghỉ dưỡng.

### Slide 25 — Quy chuẩn số hóa dữ liệu sản phẩm

**Cấu trúc Thông tin Yêu cầu:**
- Số lượng: Tối thiểu 06 bản ghi dữ liệu sản phẩm.
- Định dạng nội dung: Mô tả khái quát và Chi tiết lịch trình.
- Tham số định giá: Thiết lập thuộc tính Giá bán chuẩn và Giá khuyến mãi phục vụ thuật toán giao diện sau này.

**Tiêu chuẩn Truyền thông (Media):**
- Hiệu năng: Sinh viên cần thực hiện nén dữ liệu hình ảnh đạt giới hạn dưới 200KB/tệp trước khi lưu trữ.
- Khả năng Truy cập: Mọi đối tượng hình ảnh hiển thị bắt buộc khai báo thuộc tính văn bản thay thế alt.

### Slide 26 — Cấu trúc sản phẩm biến thể (Khái niệm)

Sản phẩm biến thể là cấu trúc dữ liệu cho phép một thực thể sản phẩm sở hữu nhiều thuộc tính với cấu hình định giá độc lập.

**Các lớp Thực thể Dữ liệu:**
1. **Thuộc tính (Attributes):** Các tiêu chí đặc tả (Ví dụ: Hạng phòng với giá trị Tiêu chuẩn | Cao cấp).
2. **Biến thể (Variations):** Thực thể cấu thành từ tổ hợp các thuộc tính, lưu trữ thành dòng dữ liệu riêng.

**Yêu cầu Kỹ thuật:** Hệ thống yêu cầu triển khai thành công tối thiểu **02 sản phẩm có cấu trúc biến thể**. Giá bán của mỗi biến thể phải được thiết lập mức giá trị khác biệt để kiểm định khả năng đồng bộ phía Front-end.

### Slide 27 — Quy trình khởi tạo biến thể dữ liệu

**Trình tự Thao tác Kỹ thuật:**
1. Đổi phân loại thành Sản phẩm có biến thể.
2. Thiết lập Thuộc tính, phân tách giá trị bằng `|`. Kích hoạt tham số *Dùng cho biến thể*.
3. Tại phân hệ cấu hình Biến thể, yêu cầu khởi tạo tự động từ tập Thuộc tính.
4. Thiết lập tham số cấu hình định giá riêng biệt cho từng biến thể.

---

## PHẦN 5: KIẾN TRÚC GIAO DIỆN (UI/UX)

*Wireframe Layout, Mobile-First Design, CSS Grid & Flexbox*

### Slide 29 — Kiến trúc giao diện bộ khung (Layout)

Sử dụng công cụ thiết kế phân vùng để xây dựng cấu trúc bộ khung HTML. Yêu cầu thiết lập trang chủ thành dạng Trang tĩnh (Static Page).

| Header | Hero Section | Content Grid | Footer |
|---|---|---|---|
| Thành phần điều hướng: Biểu tượng, Trình đơn hệ thống | Phân vùng hiển thị trọng tâm: Hình nền và tiêu đề H1 | Cấu trúc phân bổ danh sách đối tượng sản phẩm | Thông tin bổ trợ: Chính sách, bản quyền công ty |

### Slide 30 — Kỹ thuật thiết kế đáp ứng (Responsive)

Phương pháp luận **Mobile-First**: Cấu trúc CSS được thiết lập ưu tiên thiết bị di động, sau đó mở rộng thông qua Media Queries.

**Điểm ngắt CSS (Breakpoints):**
- Tablet: `min-width: 768px`.
- Desktop: `min-width: 1024px`.

**Lỗi Kỹ thuật Nghiêm trọng:** Quy chuẩn đánh giá lỗi hiển thị thanh cuộn ngang (Horizontal Scrollbar) là lỗi vi phạm nghiêm trọng nguyên lý thiết kế đáp ứng. Nguyên nhân thường do thiết lập kích thước tĩnh vượt quá giới hạn Viewport thiết bị.

### Slide 31 — Cấu trúc vĩ mô: CSS Grid Layout

Sử dụng thuộc tính CSS Grid nhằm thay thế cấu trúc khối cơ bản, thiết lập hiển thị đáp ứng tự động hóa.

- Mobile: Hiển thị 01 phân vùng.
- Tablet: Hiển thị 02 phân vùng.
- Desktop: Hiển thị 3-4 phân vùng.

Hàm `repeat(auto-fit, minmax)` tính toán và điều hướng phần tử không gian (khác với `auto-fill`, `auto-fit` sẽ mở rộng các cột để lấp đầy không gian trống).

### Slide 32 — Mã nguồn CSS Grid Layout

```css
/* Thiết lập định dạng cho Khối chứa (Grid Container) */
.phenikaa-product-container {
  display: grid;
  /* Thuật toán tự nội suy hệ thống lưới dựa trên không gian */
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  /* Thiết lập khoảng cách đồng nhất giữa các ô phần tử */
  gap: 30px;
  padding: 15px;
  box-sizing: border-box;
}
```

### Slide 33 — Căn chỉnh vi mô: CSS Flexbox Layout

**Phân tích Vấn đề:** Trong hệ thống Grid, khối lượng nội dung văn bản chênh lệch dẫn đến việc các nút lệnh (Call-to-action) bị xô lệch vị trí, không duy trì được sự đồng nhất cao độ theo hàng ngang.

**Giải pháp Kỹ thuật:** Chuyển đổi từng phân vùng thẻ sản phẩm thành cấu trúc Flexbox với trục phân bổ dọc. Sử dụng thuộc tính `margin-top: auto` để định vị thành phần nút lệnh cố định sát vùng biên dưới của thẻ.

### Slide 34 — Mã nguồn CSS Flexbox Alignment

```css
/* Thiết lập định dạng Flexbox cho Thẻ sản phẩm */
.phenikaa-product-card {
  display: flex;
  flex-direction: column; /* Định hướng phân bổ trục dọc */
  height: 100%; /* Kế thừa không gian của Grid cha */
  background-color: #FFFFFF;
}

/* Áp dụng thuộc tính định vị tự động lên Nút lệnh */
.phenikaa-product-card .add-to-cart-button {
  margin-top: auto; /* Phân bổ tự động không gian trống */
  align-self: center; /* Định vị căn giữa theo trục ngang */
}
```

---

## PHẦN 6: LẬP TRÌNH HÀNH VI & THAO TÁC DOM

*JavaScript nguyên bản và Thuật toán Tương tác Máy khách*

### Slide 36 — Mô hình hành vi giao diện (UI Psychology)

**Mô hình Bằng chứng Xã hội:** Nghiên cứu chỉ ra cá nhân có xu hướng tham chiếu quyết định số đông. Thuật toán mô phỏng tần suất người dùng đang truy cập hệ thống nhằm thiết lập tín nhiệm cho dịch vụ.

**Mô hình Sức ép Giới hạn (FOMO):** Hội chứng giới hạn kích hoạt quyết định thông qua áp lực thời gian. Thuật toán xử lý đồng hồ đếm ngược thông báo chu kỳ thời gian giới hạn cho hạng mục định giá ưu đãi.

### Slide 37 — Tiêu chuẩn kỹ thuật JavaScript nội tại

**Yêu cầu Triển khai:**
- Sử dụng API gốc (Vanilla JS), không sử dụng thư viện hỗ trợ như jQuery.
- Tích hợp mã kịch bản tại phân vùng Footer nhằm tránh hiện tượng Render-blocking.

**Thời điểm Gọi hàm:** Mã tương tác bắt buộc bao bọc trong sự kiện `DOMContentLoaded` để đảm bảo cấu trúc HTML hoàn thiện trước khi tiến hành thao tác DOM.

### Slide 38 — Thuật toán Bằng chứng Xã hội: Xử lý DOM

Quy trình tự động hóa việc khởi tạo đối tượng HTML động và phân bổ vào hệ thống.

1. **Định vị Tham chiếu:** Sử dụng `querySelector()` tìm kiếm khối thông tin làm cơ sở neo cấu trúc.
2. **Cấp phát Đối tượng:** Sử dụng `createElement()` khởi tạo phần tử tĩnh trong bộ nhớ và định cấu hình hiển thị.
3. **Phân bổ Giao diện:** Áp dụng `insertBefore()` đưa phần tử nội trú trực tiếp vào hệ thống DOM vật lý.

### Slide 39 — Mã nguồn khởi tạo và chèn cấu trúc HTML

```javascript
// Xác định phần tử tham chiếu
const priceBlock = document.querySelector('.woocommerce-Price-amount');

// Áp dụng kỹ thuật xử lý ngoại lệ
if (priceBlock) {
  // Cấp phát phần tử phân vùng mới
  const notifElement = document.createElement('div');
  notifElement.className = 'social-proof-module';
  notifElement.style.color = '#B91C1C';

  // Thao tác chèn phần tử vào hệ thống
  const parentContainer = priceBlock.parentNode;
  parentContainer.insertBefore(notifElement, priceBlock);
}
```

### Slide 40 — Mã nguồn logic ngẫu nhiên & lặp chu kỳ

```javascript
const sysMinCount = 12;
const sysMaxCount = 35;

function processViewCount() {
  // Cú pháp sinh tham số nguyên ngẫu nhiên
  const genCount = Math.floor(Math.random() * (sysMaxCount - sysMinCount + 1)) + sysMinCount;
  // Cập nhật cấu trúc hiển thị
  notifElement.innerHTML = `Hiện có ${genCount} người đang tham khảo.`;
}

processViewCount();
setInterval(processViewCount, 5000); // Lặp chu kỳ 5 giây
```

### Slide 41 — Thuật toán đếm ngược (Countdown Timer)

**Cơ chế Vận hành:**
1. Khai báo lượng thời gian định danh (Giây).
2. Khởi tạo tiến trình lặp `setInterval()` với chu kỳ 1000ms.
3. Giảm trừ giá trị thời gian và quy đổi chuỗi hiển thị.

**Quy tắc Cắt vòng lặp:** Khi điều kiện thời gian đạt ngưỡng giới hạn bằng 0, yêu cầu bắt buộc thực thi hàm `clearInterval()` nhằm giải phóng tài nguyên phân bổ.

### Slide 42 — Toán học quy đổi tham số thời gian

Cơ sở toán học được thiết lập dựa trên phép chia lấy phần nguyên (Floor) và phần dư (Modulo).

> Phút = ⌊ Tổng_Số_Giây ÷ 60 ⌋
> Giây = Tổng_Số_Giây mod 60

Cú pháp Ngôn ngữ JavaScript:
```javascript
let evaluateMinutes = Math.floor(timeAllocated / 60);
let evaluateSeconds = timeAllocated % 60;
```

### Slide 43 — Mã nguồn đếm ngược (Khởi tạo cấu trúc)

```javascript
const timerContainer = document.getElementById('promo-counter');
if (!timerContainer) return; // Thiết lập số liệu đầu vào

// Quy đổi 15 phút ra đơn vị giây
let allocatedSeconds = 15 * 60;

// Khởi tạo vòng lặp chu kỳ định danh
const countdownEngine = setInterval(function() {
  // ... Phần mã xử lý toán học bên trong chu kỳ ...
}, 1000); // Nhịp đồng hồ 1000ms
```

### Slide 44 — Mã nguồn đếm ngược (Tính toán vòng lặp)

```javascript
// Quy đổi mô hình dữ liệu
let evalMins = Math.floor(allocatedSeconds / 60);
let evalSecs = allocatedSeconds % 60;

// Xử lý chuỗi thông tin định dạng (Thêm số 0)
let formatMins = evalMins < 10 ? '0' + evalMins : evalMins;
let formatSecs = evalSecs < 10 ? '0' + evalSecs : evalSecs;

timerContainer.innerHTML = `Ưu đãi trong: ${formatMins}:${formatSecs}`;

// Cấu trúc Điều kiện giới hạn
if (allocatedSeconds <= 0) {
  clearInterval(countdownEngine);
  timerContainer.innerHTML = "Chương trình kết thúc.";
} else {
  allocatedSeconds--;
}
```

### Slide 45 — Quy trình kiểm thử (Debugging)

Môi trường JavaScript phản hồi nghiêm ngặt đối với các biến thể không xác định. Sử dụng công cụ nội tại của trình duyệt (Thẻ Console) để xác minh không phát sinh ngoại lệ kỹ thuật.

> Sản phẩm xuất hiện cảnh báo sự cố kỹ thuật (Màu đỏ) trong trình quản lý Console bị đánh giá không đạt tiêu chuẩn.

---

## PHẦN 7: BẢO MẬT, TỐI ƯU VÀ TRIỂN KHAI

*Áp dụng Tiêu chuẩn Công nghiệp Môi trường Mạng*

### Slide 47 — Tiêu chuẩn kỹ thuật: An toàn hệ thống

**Tường lửa Ứng dụng Web (WAF):** Tích hợp nền tảng Tường lửa nhằm phân tích luồng dữ liệu mạng, định tuyến loại trừ đối với tham số độc hại như SQL Injection.

**Hạn chế Nỗ lực Đăng nhập:** Thiết lập rào cản ngăn ngừa hình thức tấn công dò tìm (Brute-force). Cấu hình vô hiệu hóa địa chỉ IP sau số lượng lần từ chối xác thực định sẵn.

### Slide 48 — Kỹ thuật ngụy trang định tuyến quản trị

Đường dẫn truy cập quản trị mặc định của hệ thống CMS tiềm ẩn nguy cơ bảo mật. Áp dụng định tuyến ẩn nhằm thay thế cấu trúc liên kết chuẩn thành tham số nội bộ.

**Trách nhiệm Khai báo:** Sinh viên phải khai báo chính xác chuỗi đường dẫn quản trị định tuyến mới tại hồ sơ tệp thông tin đi kèm, đảm bảo công tác đánh giá chuyên môn hệ thống.

### Slide 49 — Tiêu chuẩn cải thiện hiệu năng

**Quản lý Bộ nhớ Đệm (Page Caching):** Chuyển đổi mã nguồn chức năng thành cấu trúc HTML tĩnh, cải thiện tốc độ phản hồi đối tượng (TTFB), hạn chế khai thác tài nguyên máy chủ.

**Trì hoãn Truyền thông (Lazy Load):** Kiểm soát tải tệp tin hình ảnh chỉ khi thông tin nằm trong phạm vi hiển thị màn hình người dùng, nhằm giảm tải băng thông hệ thống mạng.

### Slide 50 — Kiểm định chất lượng với Lighthouse

Hệ thống yêu cầu báo cáo chỉ số đo lường đáp ứng tiêu chuẩn từ công cụ kiểm định trình duyệt.

- Hiệu suất vận hành đạt chỉ số ngưỡng.
- **Khả năng truy cập (Accessibility):** Lưu ý độ tương phản màu sắc. Giá trị tương phản kém bắt buộc thay thế.

### Slide 51 — Đóng gói khối dữ liệu mã nguồn (Migration)

Thực thi quy trình chuẩn bị dữ liệu di chuyển lên máy chủ đám mây trực tuyến.

- Triển khai tính năng Export của tiện ích All-in-One WP Migration.
- Dữ liệu nén dưới định dạng kỹ thuật thống nhất (`.wpress`).

### Slide 52 — Triển khai hạ tầng máy chủ trực tuyến

**Thao tác Khởi tạo:** Thiết lập địa chỉ tên miền thứ cấp (Subdomain) trên phân vùng quản trị máy chủ mạng. Cài đặt môi trường hệ quản trị phiên bản cấu hình trống thông qua ứng dụng máy chủ.

**Phục hồi Cấu trúc:** Sử dụng phương thức Khôi phục (Import) và đưa tệp tin gói dữ liệu lên không gian lưu trữ. Hệ thống tự động thay thế tham số chuỗi dẫn tĩnh sang tên miền trực tuyến hiện hành.

### Slide 53 — Xử lý phân luồng liên kết sau triển khai

**Lỗi Điều hướng (404 Error):** Mã nguồn máy chủ đám mây không kết xuất dữ liệu chi tiết của nội dung do các chỉ thị phân luồng bên trong tệp .htaccess chưa khởi tạo.

**Giải pháp Khắc phục:**
1. Truy cập trung tâm cài đặt Đường dẫn tĩnh.
2. **Thực thi thao tác Lưu tùy chọn 02 lần liên tục.**

Lõi ứng dụng thiết lập các quy tắc phân luồng thay thế cấu hình cũ, cấp phép truy cập liên kết.

---

## PHẦN 8: QUY CHUẨN NGHIỆM THU VÀ BÀN GIAO

*Tiêu chuẩn Đóng gói Cấu trúc Hồ sơ Hệ thống*

### Slide 55 — Quy cách đóng gói hồ sơ hệ thống

Dữ liệu bàn giao cấu trúc thành một tệp nén chung định dạng ZIP, bao gồm các cấu phần tài liệu thiết yếu.

| Danh mục Tài liệu | Định dạng | Phân tích Nội dung Đặc tả |
|---|---|---|
| Bao_cao_Chuyen_mon | .pdf | Tài liệu lý giải cấu trúc dữ liệu, kiến trúc lập trình giao diện và logic thuật toán JS |
| Ho_so_Trien_khai | .txt | Khai báo các điểm định tuyến URL, thông tin cấu trúc quản trị hệ thống mạng |
| Du_lieu_Luu_tru | .sql | Bản xuất thông tin hệ thống trực tiếp từ môi trường quản lý cục bộ |

### Slide 56 — Cấu trúc trình bày báo cáo (Chương 1 & 2)

**Chương 1: Tổng quan Hệ thống**
- Đặc tả thông tin dự án, mục tiêu giải pháp.
- Trình bày ma trận phân công nhiệm vụ thành viên.

**Chương 2: Thiết kế Dữ liệu**
- Diễn giải các thực thể trong cơ sở dữ liệu. Thiết lập sơ đồ kiến trúc biểu diễn quan hệ.
- Phân tích kỹ thuật mã hóa chuẩn UTF-8.

### Slide 57 — Cấu trúc trình bày báo cáo (Chương 3 & 4)

**Chương 3: Kiến trúc Giao diện**
- Lý giải cấu trúc CSS Grid và Flexbox.
- Thể hiện tư duy giải quyết vấn đề cấu trúc hiển thị.

**Chương 4: Thuật toán Tương tác**
- Phân tích nội hàm mã JavaScript trong chức năng Tương tác.
- Trình bày báo cáo đánh giá công cụ Lighthouse.

### Slide 58 — Tiêu chuẩn trình bày văn bản tài liệu

**Quy cách Định dạng:**
- Sử dụng khối lệnh cơ sở (Code Snippet) và trình bày lý giải nguyên lý vận hành; không sao chép toàn bộ mã nguồn.
- Hình ảnh minh họa đảm bảo làm nổi bật chức năng chuyên môn đề cập.

**Văn phong Học thuật:** Ngôn ngữ báo cáo cần đảm bảo tính trung lập chuyên ngành. Hạn chế sử dụng đại từ nhân xưng cá nhân hoặc ngôn ngữ đàm thoại trong giải thích cấu trúc kỹ thuật.

### Slide 59 — Quy định về liêm chính học thuật

Môi trường giáo dục công nghệ đánh giá năng lực sản xuất nguyên bản là tiêu chí chuẩn mực. Công cụ phân tích cấu trúc mã (Diff Tool) được áp dụng nhằm thực thi việc xác minh tính duy nhất của mã nguồn.

**Hành vi Vi phạm Chuyên môn:**
- Ứng dụng mã nguồn giao diện có sẵn, vi phạm tiêu chí xây dựng cấu trúc chức năng độc lập.
- Trích xuất cấu trúc cơ sở dữ liệu từ nhóm phát triển khác.

> **Hậu quả:** Đánh giá Không xác nhận năng lực (Điểm 0) đối với đồ án toàn nhóm.

---

## PHẦN 9: PHỤ LỤC THAM CHIẾU KỸ THUẬT

*Tài liệu tra cứu cấu trúc, mã lệnh và quy trình kiểm định nội bộ*

### Slide 61 — Phụ lục 01: Thuộc tính CSS định dạng (Cheat Sheet)

**Cấu trúc CSS Grid**
- `display: grid;` Kích hoạt lưới.
- `grid-template-columns` Cấu trúc dọc.
- `gap: 20px;` Khoảng cách phần tử.
- `repeat(auto-fit, minmax(250px, 1fr))` Thuật toán nội suy.

**Cấu trúc CSS Flexbox**
- `display: flex;` Kích hoạt luồng.
- `flex-direction: column;` Trục dọc.
- `align-items: center;` Căn giữa.
- `margin-top: auto;` Chiếm không gian trống.

### Slide 62 — Phụ lục 02: Phương thức thao tác DOM (JS API)

| Phương thức DOM | Chức năng Kỹ thuật |
|---|---|
| `document.querySelector()` | Truy xuất phần tử thỏa mãn bộ chọn CSS tham chiếu |
| `document.createElement()` | Khởi tạo đối tượng phần tử HTML động trên bộ nhớ |
| `element.insertBefore()` | Chèn phần tử vào vị trí phía trước phần tử tham chiếu |
| `element.innerHTML` | Ghi đè hoặc trích xuất mã HTML cục bộ |

### Slide 63 — Phụ lục 03: Cấu trúc cơ sở dữ liệu sản phẩm

Mô phỏng kiến trúc các bảng lưu trữ cốt lõi phân hệ thương mại điện tử:

**Bảng wp_posts** — Lưu trữ thông tin định danh sản phẩm cốt lõi (Tiêu đề, Mô tả). Cột post_type nhận giá trị `product`.

**Bảng wp_postmeta** — Lưu trữ siêu dữ liệu mở rộng dạng Key-Value (Giá bán, Biến thể).

**Bảng wp_terms** — Hệ thống lưu trữ cấu trúc phân loại danh mục sản phẩm.

### Slide 64 — Phụ lục 04: Danh mục kiểm định (QA Checklist)

- ☑ **Tính toàn vẹn Dữ liệu:** Kiểm tra hiển thị ngôn ngữ, cấu trúc URL.
- ☑ **Hiệu năng Thiết bị:** Không phát sinh thanh cuộn ngang.
- ☑ **Kiểm định Hành vi:** Tab Console hoàn toàn trống rỗng.

**Đánh giá Trọng yếu (Critical Test):** Mô phỏng chu trình kiểm thử đầu cuối: Thực hiện truy cập với tư cách người dùng khách, lựa chọn sản phẩm đa biến thể, thao tác thêm vào giỏ hàng và kiểm chứng quá trình cập nhật tổng chi phí hệ thống.

---

## Slide 65 — Tổng kết và giải đáp

Hoạt động tiếp nhận và hỗ trợ thông tin chuyên môn.

Phiên giải đáp kiến thức trực tiếp và phản hồi các vấn đề kỹ thuật phát sinh.

Thông tin yêu cầu hỗ trợ chuyên môn tiếp nhận tại: **tanh.nguyenvan@phenikaa-uni.edu.vn**

## Slide 66 — Kết thúc tài liệu

*Trường CNTT - Đại học Phenikaa*
