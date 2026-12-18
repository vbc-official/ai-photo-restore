# AI Photo Restore

> **EN:** Restore blurry, faded, or scratched old photos | **VI:** Phục chế ảnh cũ bị mờ hoặc trầy xước
> **Target Users / Đối tượng:** Families / Gia đình | **Group:** Dễ lan truyền | **Categories:** `Design, Lifestyle`

Restore blurry, faded, or scratched old photos. Phục chế ảnh cũ bị mờ hoặc trầy xước.

---

## When to Use / Khi nào sử dụng

- Cần phục chế ảnh cũ bị rách, gấp nếp (creases), trầy xước (scratches), mốc ẩm (mold), phai màu (fading) hoặc nhòe chuyển động (motion blur).
- Muốn tô màu tự nhiên (natural colorization) cho ảnh đen trắng hoặc ảnh sepia xưa mà vẫn giữ đúng tông da người Việt và bối cảnh lịch sử.
- Cần xuất bản in khổ lớn (ảnh thờ, khung ảnh gia đình 13×18, 20×30, 30×45 cm) nhưng file gốc có độ phân giải thấp hoặc bị chụp lại từ ảnh giấy.
- Cần viết prompt chi tiết, thông số kiểm soát (control weights, face restoration strength) hoặc checklist hậu kỳ cho các công cụ phục chế ảnh AI.

## Workflow / Quy trình thực hiện

1. Bảng xử lý tình huống đặc biệt (Edge-Case Troubleshooting)
2. Nguyên tắc không làm (Guardrails)

## Inside This Skill / Tài liệu bên trong

- [skills/ai-photo-restore/SKILL.md](./skills/ai-photo-restore/SKILL.md) - Operating manual, Smart Defaults, output blueprint, and validation checklist.
- [skills/ai-photo-restore/references/templates.md](./skills/ai-photo-restore/references/templates.md) - Copy-ready English & Vietnamese templates and worked examples.

---

## Installation / Cài đặt

```bash
git clone https://github.com/vbc-official/ai-photo-restore.git
```

### Antigravity (Plugin)
Copy `ai-photo-restore/` into your plugins directory / Chép thư mục `ai-photo-restore/` vào:
- **Windows:** `%USERPROFILE%\.gemini\config\plugins\ai-photo-restore\`
- **macOS / Linux:** `~/.gemini/config/plugins/ai-photo-restore/`

### Antigravity / Gemini CLI / Claude Code / Codex / Cursor (Standalone Skill)
Copy `skills/ai-photo-restore/` into `~/.gemini/config/skills/`, `~/.claude/skills/`, or `.agents/skills/` in your project.

---

## Core Capabilities & Functional Overview / Chức năng Cốt lõi

1. **Structured AI Execution:** Loads the full operating manual in `skills/ai-photo-restore/SKILL.md` and bilingual templates in `skills/ai-photo-restore/references/templates.md`.
2. **Input Schema Validation:** Validates required context fields (`goal`, `context`, `audience`, `outputFormat`) before execution.

### Sample Prompts / Câu lệnh mẫu
- *"Cần phục chế ảnh cũ bị rách, gấp nếp (creases), trầy xước (scratches), mốc ẩm (mold), phai màu (fading) hoặc nhòe chuyển động (motion blur)"*
- *"Muốn tô màu tự nhiên (natural colorization) cho ảnh đen trắng hoặc ảnh sepia xưa mà vẫn giữ đúng tông da người Việt và bối cảnh lịch sử"*
- *"Cần xuất bản in khổ lớn (ảnh thờ, khung ảnh gia đình 13×18, 20×30, 30×45 cm) nhưng file gốc có độ phân giải thấp hoặc bị chụp lại từ ảnh giấy"*

## English Overview & Agent Prompts

- **Summary:** Restore blurry, faded, or scratched old photos
- **Target Audience:** Families
- **Operating Manual:** See [skills/ai-photo-restore/SKILL.md](./skills/ai-photo-restore/SKILL.md) for full English/Vietnamese instructions, smart defaults, and validation checklists.
- **Sample English Prompts:**
- *"Use ai-photo-restore to restore blurry, faded, or scratched old photos."*

---

## License / Giấy phép

Released under the **[MIT License](./LICENSE)** - Copyright (c) 2026 Vietnam Enterprise Community Development Co., Ltd. (VBC).
Published by [Vietnam Enterprise Community Development Co., Ltd. (VBC)](https://github.com/vbc-official).
