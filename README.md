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

## Core Capabilities & Functional Overview / Chức năng Cốt lõi

1. **Structured AI Execution:** Loads the full operating manual in `skills/ai-document-generator/SKILL.md` and bilingual templates in `skills/ai-document-generator/references/templates.md`.
2. **Input Schema Validation:** Validates required context fields (`goal`, `context`, `audience`, `outputFormat`) before execution.
3. **5-Language CLI Tooling (`scripts/`):** Ships ready-to-run utilities in **Python, TypeScript, JavaScript, Shell, and PowerShell**.

### Sample Prompts / Câu lệnh mẫu
- *"Soạn thảo hợp đồng thương mại: Hợp đồng dịch vụ, hợp đồng mua bán hàng hóa, hợp đồng nguyên tắc, phụ lục gia hạn hoặc điều chỉnh đơn giá"*
- *"Tạo chứng từ giao dịch & nội bộ: Báo giá (Quotation), Biên bản nghiệm thu & thanh lý hợp đồng, Giấy ủy quyền, Công văn, Quyết định hành chính"*
- *"Xây dựng bộ hồ sơ năng lực (Company Profile / Hồ sơ dự thầu): Tóm tắt pháp nhân, sơ đồ tổ chức, năng lực nhân sự chủ chốt, danh mục dự án tiêu biểu"*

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

## Multi-Language CLI Runners (`scripts/`)

| Language | File | Sample Commands |
| :--- | :--- | :--- |
| **Python** | `scripts/run_skill.py` | `python scripts/run_skill.py --template input.json` / `--validate input.json` |
| **TypeScript** | `scripts/skill_runner.ts` | `node scripts/skill_runner.ts --validate input.json` |
| **JavaScript** | `scripts/validate_skill.js` | `node scripts/validate_skill.js --template input.json` |
| **Shell (Bash)** | `scripts/quickstart.sh` | `bash scripts/quickstart.sh --info` |
| **PowerShell** | `scripts/Invoke-Skill.ps1` | `pwsh -File scripts/Invoke-Skill.ps1 -Mode Info` |

---

## License / Giấy phép

Released under the **[MIT License](./LICENSE)** - Copyright (c) 2026 Vietnam Enterprise Community Development Co., Ltd. (VBC).
Published by [Vietnam Enterprise Community Development Co., Ltd. (VBC)](https://github.com/vbc-official).
