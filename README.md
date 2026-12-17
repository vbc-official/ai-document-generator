# AI Document Generator

> **EN:** Generate contracts, quotes, and forms from templates | **VI:** Soạn hợp đồng, báo giá và hồ sơ từ biểu mẫu
> **Target Users / Đối tượng:** Admin Staff / Nhân viên hành chính | **Group:** Priority #6 (AI PDF & Documents) | **Categories:** `Popular, Documents, Business`

Generate contracts, quotes, and forms from templates. Soạn hợp đồng, báo giá và hồ sơ từ biểu mẫu.

---

## When to Use / Khi nào sử dụng

- **Soạn thảo hợp đồng thương mại**: Hợp đồng dịch vụ, hợp đồng mua bán hàng hóa, hợp đồng nguyên tắc, phụ lục gia hạn hoặc điều chỉnh đơn giá.
- **Tạo chứng từ giao dịch & nội bộ**: Báo giá (Quotation), Biên bản nghiệm thu & thanh lý hợp đồng, Giấy ủy quyền, Công văn, Quyết định hành chính.
- **Xây dựng bộ hồ sơ năng lực (Company Profile / Hồ sơ dự thầu)**: Tóm tắt pháp nhân, sơ đồ tổ chức, năng lực nhân sự chủ chốt, danh mục dự án tiêu biểu.
- **Chuẩn hóa biểu mẫu trộn thư (Mail-Merge)**: Chuyển văn bản mẫu có sẵn thành template gắn biến `{{ten_ben_a}}`, `{{mst}}`, `{{ngay_ky}}` kèm bảng ánh xạ dữ liệu Excel/CSV.
- **Rà soát thiếu sót điều khoản**: Kiểm tra một dự thảo hợp đồng xem đã đủ các điều khoản bảo vệ quyền lợi (thanh toán, bảo mật, phạt vi phạm, bất khả kháng) hay chưa.

## Workflow / Quy trình thực hiện

1. Xác định loại văn bản & Vai trò pháp lý
2. Thu thập dữ liệu & Chuẩn hóa biến `{{placeholder}}`
3. Soạn thảo cấu trúc & Rà soát Checklist điều khoản pháp lý
4. Đóng gói sẵn sàng Mail-Merge & Hướng dẫn hoàn thiện
5. Ma trận biểu mẫu doanh nghiệp phổ biến (Document Matrix)
6. Quy tắc chuẩn hóa số, tiền tệ & Mail-Merge

## Inside This Skill / Tài liệu bên trong

- [skills/ai-document-generator/SKILL.md](./skills/ai-document-generator/SKILL.md) - Operating manual, Smart Defaults, output blueprint, and validation checklist.
- [skills/ai-document-generator/references/templates.md](./skills/ai-document-generator/references/templates.md) - Copy-ready English & Vietnamese templates and worked examples.

---

## Installation / Cài đặt

```bash
git clone https://github.com/vbc-official/ai-document-generator.git
```

### Antigravity (Plugin)
Copy `ai-document-generator/` into your plugins directory / Chép thư mục `ai-document-generator/` vào:
- **Windows:** `%USERPROFILE%\.gemini\config\plugins\ai-document-generator\`
- **macOS / Linux:** `~/.gemini/config/plugins/ai-document-generator/`

### Antigravity / Gemini CLI / Claude Code / Codex / Cursor (Standalone Skill)
Copy `skills/ai-document-generator/` into `~/.gemini/config/skills/`, `~/.claude/skills/`, or `.agents/skills/` in your project.

---

## License / Giấy phép

Released under the **[MIT License](./LICENSE)** - Copyright (c) 2026 Vietnam Enterprise Community Development Co., Ltd. (VBC).
Published by [Vietnam Enterprise Community Development Co., Ltd. (VBC)](https://github.com/vbc-official).
