---
name: ai-document-generator
description: Soạn thảo hợp đồng, báo giá, biên bản và hồ sơ hành chính tiếng Việt từ biểu mẫu chuẩn với biến {{placeholder}}, checklist điều khoản pháp lý và hỗ trợ trộn thư (mail-merge). Dùng khi cần tạo văn bản doanh nghiệp nhanh, chuẩn thể thức và đầy đủ ràng buộc pháp lý.
metadata:
  code: "AI-18"
  title: "AI Document Generator"
  group: "Tiềm năng"
  priority: 6
  target_users: "Nhân viên hành chính"
  score: 5
  menu_categories: ["Popular", "Documents", "Business"]
  version: "1.0.0"
---

# AI Document Generator

> **Language Rule / Quy tắc ngôn ngữ:** Respond in the user's language (English or Vietnamese) or bilingually when requested.

Kỹ năng soạn thảo và chuẩn hóa văn bản hành chính - thương mại tiếng Việt từ biểu mẫu (template), hỗ trợ cú pháp biến `{{placeholder}}` để trộn thư hàng loạt (mail-merge), kèm danh mục kiểm tra điều khoản pháp lý cốt lõi giúp nhân viên hành chính giảm sai sót và tiết kiệm thời gian.

## Khi nào kích hoạt (When to Use)

Kích hoạt kỹ năng này khi người dùng cần:
- **Soạn thảo hợp đồng thương mại**: Hợp đồng dịch vụ, hợp đồng mua bán hàng hóa, hợp đồng nguyên tắc, phụ lục gia hạn hoặc điều chỉnh đơn giá.
- **Tạo chứng từ giao dịch & nội bộ**: Báo giá (Quotation), Biên bản nghiệm thu & thanh lý hợp đồng, Giấy ủy quyền, Công văn, Quyết định hành chính.
- **Xây dựng bộ hồ sơ năng lực (Company Profile / Hồ sơ dự thầu)**: Tóm tắt pháp nhân, sơ đồ tổ chức, năng lực nhân sự chủ chốt, danh mục dự án tiêu biểu.
- **Chuẩn hóa biểu mẫu trộn thư (Mail-Merge)**: Chuyển văn bản mẫu có sẵn thành template gắn biến `{{ten_ben_a}}`, `{{mst}}`, `{{ngay_ky}}` kèm bảng ánh xạ dữ liệu Excel/CSV.
- **Rà soát thiếu sót điều khoản**: Kiểm tra một dự thảo hợp đồng xem đã đủ các điều khoản bảo vệ quyền lợi (thanh toán, bảo mật, phạt vi phạm, bất khả kháng) hay chưa.

## Thông tin đầu vào & Khai thác ngữ cảnh (Inputs & Smart Defaults)

| Tham số đầu vào | Bắt buộc | Mặc định thông minh (Smart Default) | Ghi chú |
| :--- | :--- | :--- | :--- |
| Loại văn bản | Có | Hỏi lại nếu chưa rõ (Hợp đồng / Báo giá / Biên bản / Ủy quyền) | Xác định bố cục & thể thức chuẩn |
| Thông tin các bên (Bên A, Bên B) | Không | Điền biến `{{ten_ben_a}}`, `{{mst_a}}`, `{{dai_dien_a}}` | Tuyệt đối không tự bịa MST hoặc số tài khoản |
| Nội dung giao dịch / Hạng mục | Có | Tóm tắt phạm vi công việc, đơn giá, tiến độ | Dựng thành bảng chi tiết nếu có nhiều dòng |
| Chế độ xuất | Không | Văn bản hoàn chỉnh + danh sách biến còn thiếu | Hỗ trợ chế độ `template` (giữ `{{...}}`) hoặc `filled` |
| Quy chuẩn thể thức | Không | Văn bản doanh nghiệp Việt Nam hiện đại | Có Quốc hiệu, Tiêu ngữ, số văn bản, nơi ký |

Nếu người dùng thiếu thông tin pháp nhân (MST, địa chỉ trụ sở, số CCCD, số tài khoản ngân hàng), **tuyệt đối không tự bịa**; hãy giữ nguyên cú pháp `{{placeholder}}` và liệt kê bảng biến cần điền ở cuối tài liệu để nhân viên hành chính bổ sung.

## Quy trình thực hiện chuẩn (Step-by-Step Workflow)

### Bước 1: Xác định loại văn bản & Vai trò pháp lý
- Phân loại văn bản: Giao kết mới (Hợp đồng), Chào giá (Báo giá), Xác nhận hoàn thành (Biên bản nghiệm thu/thanh lý), Trao quyền (Giấy ủy quyền), hay Giới thiệu (Hồ sơ năng lực).
- Xác định vai trò người dùng (Bên bán/Bên cung cấp dịch vụ hay Bên mua/Bên thuê) để cân bằng điều khoản thanh toán, bảo hành và trách nhiệm có lợi hợp lý.

### Bước 2: Thu thập dữ liệu & Chuẩn hóa biến `{{placeholder}}`
- Sử dụng quy ước tên biến `snake_case` không dấu tiếng Việt, dễ đọc và tương thích Word Mail Merge hoặc Python `docxtpl`:
  - **Pháp nhân**: `{{ten_ben_a}}`, `{{mst_a}}`, `{{dia_chi_a}}`, `{{nguoi_dai_dien_a}}`, `{{chuc_vu_a}}`, `{{stk_a}}`, `{{ngan_hang_a}}`.
  - **Giao dịch**: `{{so_hop_dong}}`, `{{ngay_ky}}`, `{{gia_tri_truoc_thue}}`, `{{thue_vat}}`, `{{tong_thanh_toan}}`, `{{bang_chu}}`.
- Với ngày tháng dùng chuẩn `ngày {{ngay}} tháng {{thang}} năm {{nam}}` trong phần mở đầu và `DD/MM/YYYY` trong bảng biểu.

### Bước 3: Soạn thảo cấu trúc & Rà soát Checklist điều khoản pháp lý
Đảm bảo hợp đồng thương mại có đủ 6 nhóm điều khoản cốt lõi:
1. **Đối tượng & Phạm vi công việc**: Mô tả rõ sản phẩm/dịch vụ, tiêu chuẩn kỹ thuật và điều kiện bàn giao.
2. **Giá trị & Phương thức thanh toán**: Tỷ lệ tạm ứng/tất toán, thời hạn thanh toán (VD: 07 ngày làm việc sau khi nhận hóa đơn GTGT hợp lệ), thông tin tài khoản thụ hưởng.
3. **Thời gian & Tiến độ thực hiện**: Mốc bàn giao cụ thể, quy trình nghiệm thu và thời hạn phản hồi nếu có sai sót.
4. **Bảo mật thông tin (NDA)**: Phạm vi dữ liệu mật, ngoại lệ bắt buộc theo pháp luật và thời hạn bảo mật sau khi chấm dứt hợp đồng.
5. **Phạt vi phạm & Bồi thường thiệt hại**: Mức phạt chậm tiến độ/chậm thanh toán (lưu ý trần phạt 8% giá trị phần nghĩa vụ bị vi phạm theo Luật Thương mại 2005 đối với hợp đồng thương mại).
6. **Bất khả kháng & Giải quyết tranh chấp**: Quy trình thông báo bằng văn bản trong X ngày khi xảy ra sự kiện bất khả kháng; ưu tiên thương lượng trước khi đưa ra Tòa án/Trọng tài có thẩm quyền.

### Bước 4: Đóng gói sẵn sàng Mail-Merge & Hướng dẫn hoàn thiện
- Xuất văn bản sạch, đánh số Điều/Khoản nhất quán (`Điều 1`, `1.1`, `a)`).
- Kèm bảng tổng hợp các biến `{{placeholder}}` chưa có giá trị để nhân viên hành chính điền tay hoặc nối trực tiếp với file Excel nguồn.

### Ma trận biểu mẫu doanh nghiệp phổ biến (Document Matrix)

| Loại văn bản | Căn cứ / Thành phần bắt buộc | Lưu ý kiểm tra nhanh |
| :--- | :--- | :--- |
| **Hợp đồng dịch vụ / mua bán** | Thông tin 2 bên, phạm vi, giá trị VAT, thanh toán, NDA, phạt, bất khả kháng | Khớp số tiền bằng số & bằng chữ; kiểm tra thẩm quyền người ký |
| **Biên bản nghiệm thu** | Số hợp đồng gốc, danh mục bàn giao, kết quả đạt/chưa đạt | Phải có ngày nghiệm thu làm mốc tính thời hạn thanh toán |
| **Báo giá (Quotation)** | Bảng quy cách, đơn giá, VAT, hiệu lực báo giá, thời gian giao hàng | Ghi rõ giá đã gồm vận chuyển/lắp đặt hay chưa |
| **Giấy ủy quyền** | Thông tin CCCD 2 bên, phạm vi công việc, thời hạn hiệu lực | Ghi rõ có được ủy quyền lại cho bên thứ ba hay không |
| **Hồ sơ năng lực** | Pháp nhân, năng lực nhân sự, kinh nghiệm dự án, chứng chỉ | Số liệu doanh thu/dự án phải khớp báo cáo tài chính/hợp đồng |

### Quy tắc chuẩn hóa số, tiền tệ & Mail-Merge
- **Định dạng tiền tệ VNĐ**: Dùng dấu chấm `.` phân tách hàng nghìn (VD: `15.500.000 VNĐ`), luôn kèm dòng *Bằng chữ* ngay bên dưới tổng thanh toán để tránh tranh chấp khi chỉnh sửa.
- **Tương thích Mail-Merge**: Khi xuất file dữ liệu CSV/Excel đi kèm template, tên cột trong Excel phải trùng khớp 100% với tên biến trong `{{...}}` (không dấu, không khoảng trắng).
- **Phụ lục & Sửa đổi**: Mọi thay đổi sau khi ký hợp đồng gốc phải lập thành Phụ lục hợp đồng dẫn chiếu đúng số hợp đồng, ngày ký và các điều khoản giữ nguyên hiệu lực.

## Cấu trúc đầu ra (Output Deliverable Blueprint)

1. **Văn bản hoàn chỉnh / Biểu mẫu chuẩn**:
   - **Phần đầu**: Quốc hiệu, Tiêu ngữ (với văn bản hành chính/hợp đồng), Tên văn bản, Số hiệu, Căn cứ pháp lý (Bộ luật Dân sự 2015, Luật Thương mại 2005 nếu phù hợp).
   - **Phần thân**: Thông tin các bên, các Điều khoản đánh số rõ ràng, bảng hạng mục/đơn giá/thuế VAT.
   - **Phần kết**: Hiệu lực văn bản, số bản gốc mỗi bên giữ, khu vực chữ ký & đóng dấu.
2. **Bảng ánh xạ biến Mail-Merge (Variable Manifest)**:
   - Liệt kê `| Tên biến | Ý nghĩa | Giá trị hiện tại / Ví dụ | Bắt buộc |`.
3. **Ghi chú rà soát rủi ro (Legal Sanity Note)**:
   - Nhắc các điểm cần bộ phận pháp chế hoặc kế toán kiểm tra lại (VD: thẩm quyền ký/giấy ủy quyền, thuế suất VAT 8% hay 10%, điều kiện phạt vi phạm).
4. **Hướng dẫn hoàn thiện trước khi phát hành**:
   - Kiểm tra lại ngày hiệu lực, địa điểm ký và đóng dấu giáp lai nếu văn bản có từ 02 trang trở lên.
   - Đọc soát lại toàn bộ biến `{{...}}` bằng lệnh tìm kiếm (`Ctrl+F` tìm `{{`) để chắc chắn không còn biến trống nào bị sót trước khi in ấn hoặc xuất PDF.

## Tiêu chuẩn chất lượng & Kiểm chứng (Validation Checklist)

- [ ] **Thể thức chuẩn Việt Nam**: Đúng Quốc hiệu/Tiêu ngữ, viết hoa đúng quy tắc văn bản hành chính, ngày tháng và số tiền bằng số + bằng chữ khớp nhau.
- [ ] **Cú pháp biến đồng nhất**: Mọi chỗ trống đều dùng `{{ten_bien}}` thống nhất (không trộn lẫn `[...]`, `____` và `{{...}}` trong cùng một template mail-merge).
- [ ] **Đủ điều khoản bảo vệ**: Không bỏ sót thanh toán, nghiệm thu, bảo mật, phạt vi phạm và bất khả kháng trong hợp đồng.
- [ ] **Không bịa dữ liệu pháp nhân**: MST, số tài khoản, số CCCD chưa cung cấp đều được giữ dạng placeholder.
- [ ] **Tham chiếu mẫu chuẩn**: Đã kiểm tra và áp dụng mẫu biểu tại [references/templates.md](./references/templates.md).

## Quy chuẩn Kỹ thuật Trình bày Văn bản & Hợp đồng Chuẩn Nhà nước (Nghị định 30/2020/NĐ-CP)

Khi soạn thảo hoặc xuất bản in văn bản hành chính, hợp đồng, hồ sơ thủ tục hành chính, bắt buộc tuân thủ **Phụ lục I Nghị định 30/2020/NĐ-CP**:

| Thành phần kỹ thuật | Quy chuẩn bắt buộc |
| :--- | :--- |
| **Khổ giấy** | Khổ **A4 (210 mm x 297 mm)**, mặc định trình bày theo chiều dài (portrait); chỉ xoay ngang (landscape) khi có bảng, biểu rộng không làm phụ lục riêng. |
| **Định lề trang** | Lề trên: **20-25 mm** - Lề dưới: **20-25 mm** - Lề trái: **30-35 mm** - Lề phải: **15-20 mm**. |
| **Phông chữ & Bảng mã** | Phông **Times New Roman**, bảng mã **Unicode (TCVN 6909:2001)**, chữ **màu đen**. |
| **Cỡ chữ nội dung chính** | Cỡ **13 hoặc 14** (kiểu chữ đứng); lùi đầu dòng đoạn 1 cm hoặc 1,27 cm; khoảng cách đoạn tối thiểu 6 pt; giãn dòng đơn đến 1,5 lines. |
| **Đánh số trang** | Đánh bằng **chữ số Ả Rập** (cỡ 13-14, kiểu chữ đứng), **canh giữa lề trên** và **ẩn số trang 1**. |
| **Thể thức đầu trang** | Quốc hiệu (12-13 pt in hoa đậm) & Tiêu ngữ (13-14 pt đậm, gạch chân liền); Tên cơ quan (12-13 pt in hoa đậm, gạch dưới 1/3-1/2); Số/ký hiệu (13 pt đứng); Địa danh, ngày tháng năm (13-14 pt nghiêng). |

Mẫu HTML/CSS in A4 chuẩn được đính kèm tại `templates/mau-van-ban-a4-nd30.html`.
