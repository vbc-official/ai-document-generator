import fs from "node:fs";
import path from "node:path";

export interface AiSkillSpec {
  slug: string;
  title: string;
  description: string;
  prompts: string[];
  requiredFields: string[];
}

export const SKILL_SPEC: AiSkillSpec = {
  "slug": "ai-document-generator",
  "title": "AI Document Generator - Generate contracts, quotes, and forms from templates | Soạn hợp đồng, báo giá và hồ sơ từ biểu mẫu",
  "description": "Generate contracts, quotes, and forms from templates. Soạn hợp đồng, báo giá và hồ sơ từ biểu mẫu. Target: Admin Staff / Nhân viên hành chính.",
  "prompts": [
    "Soạn thảo hợp đồng thương mại: Hợp đồng dịch vụ, hợp đồng mua bán hàng hóa, hợp đồng nguyên tắc, phụ lục gia hạn hoặc điều chỉnh đơn giá",
    "Tạo chứng từ giao dịch & nội bộ: Báo giá (Quotation), Biên bản nghiệm thu & thanh lý hợp đồng, Giấy ủy quyền, Công văn, Quyết định hành chính",
    "Xây dựng bộ hồ sơ năng lực (Company Profile / Hồ sơ dự thầu): Tóm tắt pháp nhân, sơ đồ tổ chức, năng lực nhân sự chủ chốt, danh mục dự án tiêu biểu"
  ],
  "requiredFields": [
    "goal",
    "context",
    "audience",
    "outputFormat"
  ]
};

export function createTemplate(): Record<string, string> {
  const out: Record<string, string> = {};
  for (const f of SKILL_SPEC.requiredFields) out[f] = "";
  return out;
}

export function validateInput(payload: Record<string, unknown>): { slug: string; ready: boolean; missing: string[] } {
  const missing = SKILL_SPEC.requiredFields.filter((f) => {
    const v = payload[f];
    return v === undefined || v === null || String(v).trim() === "";
  });
  return { slug: SKILL_SPEC.slug, ready: missing.length === 0, missing };
}

if (process.argv[1] && process.argv[1].endsWith("skill_runner.ts")) {
  const args = process.argv.slice(2);
  const valIdx = args.indexOf("--validate");
  if (valIdx !== -1 && args[valIdx + 1]) {
    const parsed = JSON.parse(fs.readFileSync(path.resolve(args[valIdx + 1]), "utf8")) as Record<string, unknown>;
    console.log(JSON.stringify(validateInput(parsed), null, 2));
  } else {
    console.log(JSON.stringify({ slug: SKILL_SPEC.slug, title: SKILL_SPEC.title, fields: SKILL_SPEC.requiredFields }, null, 2));
  }
}
