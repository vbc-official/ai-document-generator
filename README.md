# AI Document Generator

> **Soạn hợp đồng, báo giá và hồ sơ từ biểu mẫu.** - Dành cho **Nhân viên hành chính** | Phân nhóm: **Ưu tiên #6 (AI PDF & Documents)** | Danh mục: `Popular, Documents, Business`

Soạn hợp đồng, báo giá và hồ sơ từ biểu mẫu.

---

## Khi nào sử dụng (When to Use)

- **Soạn thảo hợp đồng thương mại**: Hợp đồng dịch vụ, hợp đồng mua bán hàng hóa, hợp đồng nguyên tắc, phụ lục gia hạn hoặc điều chỉnh đơn giá.
- **Tạo chứng từ giao dịch & nội bộ**: Báo giá (Quotation), Biên bản nghiệm thu & thanh lý hợp đồng, Giấy ủy quyền, Công văn, Quyết định hành chính.
- **Xây dựng bộ hồ sơ năng lực (Company Profile / Hồ sơ dự thầu)**: Tóm tắt pháp nhân, sơ đồ tổ chức, năng lực nhân sự chủ chốt, danh mục dự án tiêu biểu.
- **Chuẩn hóa biểu mẫu trộn thư (Mail-Merge)**: Chuyển văn bản mẫu có sẵn thành template gắn biến `{{ten_ben_a}}`, `{{mst}}`, `{{ngay_ky}}` kèm bảng ánh xạ dữ liệu Excel/CSV.
- **Rà soát thiếu sót điều khoản**: Kiểm tra một dự thảo hợp đồng xem đã đủ các điều khoản bảo vệ quyền lợi (thanh toán, bảo mật, phạt vi phạm, bất khả kháng) hay chưa.

## Quy trình thực hiện (Workflow)

1. Xác định loại văn bản & Vai trò pháp lý
2. Thu thập dữ liệu & Chuẩn hóa biến `{{placeholder}}`
3. Soạn thảo cấu trúc & Rà soát Checklist điều khoản pháp lý
4. Đóng gói sẵn sàng Mail-Merge & Hướng dẫn hoàn thiện
5. Ma trận biểu mẫu doanh nghiệp phổ biến (Document Matrix)
6. Quy tắc chuẩn hóa số, tiền tệ & Mail-Merge

## Tài liệu bên trong

- [skills/ai-document-generator/SKILL.md](./skills/ai-document-generator/SKILL.md) - Hướng dẫn vận hành, Smart Defaults, cấu trúc đầu ra và Checklist kiểm chứng.
- [skills/ai-document-generator/references/templates.md](./skills/ai-document-generator/references/templates.md) - Biểu mẫu copy-ready & ví dụ thực tế tiếng Việt.

---

## Cài đặt (Installation)

```bash
git clone https://github.com/vbc-official/ai-document-generator.git
```

### Antigravity (dạng Plugin)
Chép thư mục `ai-document-generator/` vào:
- **Windows:** `%USERPROFILE%\.gemini\config\plugins\ai-document-generator\`
- **macOS / Linux:** `~/.gemini/config/plugins/ai-document-generator/`

### Antigravity / Gemini CLI / Claude Code / Codex / Cursor (dạng Skill độc lập)
Chép thư mục `skills/ai-document-generator/` vào thư mục skills tương ứng (`~/.gemini/config/skills/`, `~/.claude/skills/`, hoặc `.agents/skills/` trong dự án).

---

## Giấy phép

Phát hành theo giấy phép **[MIT License](./LICENSE)** - Copyright (c) 2026 Vietnam Enterprise Community Development Co., Ltd. (Cộng đồng Doanh nghiệp Việt Nam).
Thuộc bộ sưu tập [vbc-official/ai-skills](https://github.com/vbc-official/ai-skills).
