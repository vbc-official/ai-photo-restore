# AI Photo Restore (`AI-39`)

> **Phục chế ảnh cũ bị mờ hoặc trầy xước.** — Dành cho **Gia đình** | Phân nhóm: **Dễ lan truyền** | Danh mục: `Design, Lifestyle`

Phục chế ảnh cũ bị mờ hoặc trầy xước.

---

## Khi nào sử dụng (When to Use)

- Cần phục chế ảnh cũ bị rách, gấp nếp (creases), trầy xước (scratches), mốc ẩm (mold), phai màu (fading) hoặc nhòe chuyển động (motion blur).
- Muốn tô màu tự nhiên (natural colorization) cho ảnh đen trắng hoặc ảnh sepia xưa mà vẫn giữ đúng tông da người Việt và bối cảnh lịch sử.
- Cần xuất bản in khổ lớn (ảnh thờ, khung ảnh gia đình 13×18, 20×30, 30×45 cm) nhưng file gốc có độ phân giải thấp hoặc bị chụp lại từ ảnh giấy.
- Cần viết prompt chi tiết, thông số kiểm soát (control weights, face restoration strength) hoặc checklist hậu kỳ cho các công cụ phục chế ảnh AI.

## Quy trình thực hiện (Workflow)

1. **Chẩn đoán hư hại (Damage Diagnosis):**
2. **Tiền xử lý & Khử khuyết tật thô (Pre-clean & De-scratch):**
3. **Khử nhiễu & Phục hồi độ nét khuôn mặt (De-noise & Face Fidelity):**
4. **Tô màu tự nhiên theo niên đại (Period-Accurate Colorization):**
5. **Nâng cấp độ phân giải & Chuẩn hóa in ấn (Upscale & Print DPI Sizing):**

## Tài liệu bên trong

- [skills/ai-photo-restore/SKILL.md](./skills/ai-photo-restore/SKILL.md) — Hướng dẫn vận hành, Smart Defaults, cấu trúc đầu ra và Checklist kiểm chứng.
- [skills/ai-photo-restore/references/templates.md](./skills/ai-photo-restore/references/templates.md) — Biểu mẫu copy-ready & ví dụ thực tế tiếng Việt.

---

## Cài đặt (Installation)

```bash
git clone https://github.com/vbc-official/ai-photo-restore.git
```

### Antigravity (dạng Plugin)
Chép thư mục `ai-photo-restore/` vào:
- **Windows:** `%USERPROFILE%\.gemini\config\plugins\ai-photo-restore\`
- **macOS / Linux:** `~/.gemini/config/plugins/ai-photo-restore/`

### Antigravity / Gemini CLI / Claude Code / Codex / Cursor (dạng Skill độc lập)
Chép thư mục `skills/ai-photo-restore/` vào thư mục skills tương ứng (`~/.gemini/config/skills/`, `~/.claude/skills/`, hoặc `.agents/skills/` trong dự án).

---

## Giấy phép

Phát hành theo giấy phép **[MIT License](./LICENSE)** — Copyright (c) 2026 Vietnam Enterprise Community Development Co., Ltd. (Cộng đồng Doanh nghiệp Việt Nam).
Thuộc bộ sưu tập [vbc-official/ai-skills](https://github.com/vbc-official/ai-skills).
