# Mẫu & Ví dụ thực tế: AI Document Generator

Tài liệu này chứa các biểu mẫu chuẩn hóa biến `{{placeholder}}` sẵn sàng dùng cho Mail-Merge và một ví dụ soạn thảo hoàn chỉnh bằng tiếng Việt.

---

## Mẫu 1: Khung Hợp đồng Dịch vụ chuẩn (Sẵn sàng Mail-Merge)

```markdown
CỘNG HÒA XÃ HỘI CHỦ NGHĨA VIỆT NAM
Độc lập - Tự do - Hạnh phúc
---
**HỢP ĐỒNG CUNG CẤP DỊCH VỤ**
Số: `{{so_hop_dong}}`

Hôm nay, ngày {{ngay}} tháng {{thang}} năm {{nam}}, tại {{dia_diem_ky}}, chúng tôi gồm:
- **BÊN SỬ DỤNG DỊCH VỤ (BÊN A)**: {{ten_ben_a}}
  - Mã số thuế: {{mst_a}} | Địa chỉ: {{dia_chi_a}}
  - Đại diện: {{nguoi_dai_dien_a}} - Chức vụ: {{chuc_vu_a}}
- **BÊN CUNG CẤP DỊCH VỤ (BÊN B)**: {{ten_ben_b}}
  - Mã số thuế: {{mst_b}} | Địa chỉ: {{dia_chi_b}}
  - Đại diện: {{nguoi_dai_dien_b}} - Chức vụ: {{chuc_vu_b}}
  - Tài khoản: {{stk_b}} tại {{ngan_hang_b}}

**Điều 1. Nội dung & Phạm vi dịch vụ**: {{mo_ta_dich_vu}} thực hiện từ {{ngay_bat_dau}} đến {{ngay_ket_thuc}}.
**Điều 2. Giá trị & Thanh toán**: Tổng giá trị (đã gồm VAT {{thue_vat}}%): **{{tong_thanh_toan}} VNĐ** (*Bằng chữ: {{bang_chu}}*). Thanh toán {{ty_le_tam_ung}}% khi ký và {{ty_le_tat_toan}}% trong vòng 07 ngày làm việc sau khi có Biên bản nghiệm thu & Hóa đơn GTGT.
**Điều 3. Bảo mật thông tin**: Hai bên cam kết bảo mật toàn bộ tài liệu, dữ liệu và đơn giá trong suốt thời hạn hợp đồng và 02 năm sau khi chấm dứt.
**Điều 4. Phạt vi phạm & Bất khả kháng**: Phạt chậm tiến độ/chậm thanh toán 0,05%/ngày trên phần nghĩa vụ chậm (tối đa 8% giá trị phần vi phạm). Trường hợp bất khả kháng phải thông báo bằng văn bản trong vòng 05 ngày làm việc.
**Điều 5. Hiệu lực**: Hợp đồng lập thành 02 bản gốc có giá trị pháp lý như nhau, mỗi bên giữ 01 bản.

**ĐẠI DIỆN BÊN A** *(Ký, ghi rõ họ tên, đóng dấu)* | **ĐẠI DIỆN BÊN B** *(Ký, ghi rõ họ tên, đóng dấu)*
```

---

## Mẫu 2: Biên bản Nghiệm thu & Giấy Ủy quyền (Rút gọn)

```markdown
### A. BIÊN BẢN NGHIỆM THU HOÀN THÀNH DỊCH VỤ
- **Số**: `{{so_bien_ban}}` | **Căn cứ Hợp đồng số**: `{{so_hop_dong}}` ngày `{{ngay_ky_hd}}`
- **Kết quả kiểm tra**: Bên B đã bàn giao đủ hạng mục `{{hang_muc_ban_giao}}` đúng chất lượng và tiến độ.
- **Giá trị nghiệm thu**: {{gia_tri_nghiem_thu}} VNĐ. Hai bên thống nhất làm cơ sở xuất hóa đơn và thanh toán.

### B. GIẤY ỦY QUYỀN (Nộp hồ sơ / Ký nhận chứng từ)
- **Người ủy quyền**: {{ho_ten_uy_quyen}}, Chức vụ: {{chuc_vu}}, CCCD số: {{cccd_uy_quyen}}.
- **Người được ủy quyền**: {{ho_ten_nhan_uy_quyen}}, Chức vụ: {{chuc_vu_nhan}}, CCCD số: {{cccd_nhan}}.
- **Phạm vi & Thời hạn**: Thay mặt thực hiện {{pham_vi_uy_quyen}} từ ngày {{tu_ngay}} đến ngày {{den_ngay}} (không được ủy quyền lại cho bên thứ ba).
```

---

## Ví dụ thực tế (Worked Vietnamese Example)

**Yêu cầu người dùng**: *"Soạn giúp tôi Báo giá dịch vụ thiết kế & in ấn bộ nhận diện văn phòng cho Công ty TNHH Minh Anh (MST: 0312345678), gồm 500 danh thiếp (450.000đ) và 200 bìa hồ sơ (2.400.000đ), VAT 8%, hiệu lực báo giá 15 ngày."*

**Đầu ra chuẩn theo kỹ năng `ai-document-generator`**:

> **CÔNG TY {{ten_cong_ty_gui}}** - **BẢNG BÁO GIÁ DỊCH VỤ** (`Số: BG-2026-001`)
> - **Kính gửi**: Công ty TNHH Minh Anh (MST: `0312345678`)
> - **Người liên hệ**: `{{nguoi_lien_he_khach}}` | **Ngày báo giá**: `{{ngay_bao_gia}}`
>
> | STT | Hạng mục | Quy cách / Mô tả | ĐVT | SL | Đơn giá (VNĐ) | Thành tiền (VNĐ) |
> | :---: | :--- | :--- | :---: | :---: | :---: | :---: |
> | 1 | In danh thiếp | Giấy C300, cán mờ 2 mặt | Hộp (500 cái) | 1 | 450.000 | 450.000 |
> | 2 | In bìa hồ sơ (Folder) | Giấy C300, bế tai cài | Cái | 200 | 12.000 | 2.400.000 |
> | | **Cộng tiền hàng** | | | | | **2.850.000** |
> | | **Thuế GTGT (8%)** | | | | | **228.000** |
> | | **Tổng thanh toán** | *Hai triệu không trăm bảy mươi tám nghìn...* -> **Ba triệu không trăm bảy mươi tám nghìn đồng** | | | | **3.078.000** |
>
> **Điều kiện thương mại**:
> 1. **Hiệu lực báo giá**: 15 ngày kể từ ngày phát hành.
> 2. **Thời gian giao hàng**: 05 ngày làm việc kể từ ngày duyệt file thiết kế và tạm ứng 50%.
> 3. **Biến còn thiếu cần điền trước khi gửi**: `{{ten_cong_ty_gui}}`, `{{nguoi_lien_he_khach}}`, `{{ngay_bao_gia}}`.
