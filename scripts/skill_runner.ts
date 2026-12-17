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
  "slug": "ai-photo-restore",
  "title": "AI Photo Restore - Restore blurry, faded, or scratched old photos | Phục chế ảnh cũ bị mờ hoặc trầy xước",
  "description": "Restore blurry, faded, or scratched old photos. Phục chế ảnh cũ bị mờ hoặc trầy xước. Target: Families / Gia đình.",
  "prompts": [
    "Cần phục chế ảnh cũ bị rách, gấp nếp (creases), trầy xước (scratches), mốc ẩm (mold), phai màu (fading) hoặc nhòe chuyển động (motion blur)",
    "Muốn tô màu tự nhiên (natural colorization) cho ảnh đen trắng hoặc ảnh sepia xưa mà vẫn giữ đúng tông da người Việt và bối cảnh lịch sử",
    "Cần xuất bản in khổ lớn (ảnh thờ, khung ảnh gia đình 13×18, 20×30, 30×45 cm) nhưng file gốc có độ phân giải thấp hoặc bị chụp lại từ ảnh giấy"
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
