# Templates & Worked Example — AI Photo Restore

Tài liệu cung cấp 2 mẫu chuẩn (copy-ready) và 1 ví dụ thực tế tiếng Việt để triển khai phục chế ảnh cũ cho gia đình.

---

## Template 1: Phiếu Chẩn Đoán & Pipeline Phục Chế (Diagnosis & Pipeline Sheet)

```markdown
### PHIẾU CHẨN ĐOÁN & PIPELINE PHỤC CHẾ ẢNH CŨ
- **Mã ảnh / Mô tả:** [VD: Ảnh chân dung ông bà năm 1978, khổ giấy 10x15 cm]
- **Nguồn số hóa:** [Scan 600 DPI / Chụp lại bằng điện thoại]
- **Tình trạng hư hại:**
  - Vật lý: [Trầy xước / Nếp gấp / Rách góc / Đốm mốc]
  - Quang học & Màu: [Mờ nét / Out focus / Ố vàng / Mất chi tiết vùng tối]
- **Vùng khóa danh tính (Identity Lock Zones):** [Đôi mắt, khóe miệng, mái tóc, cổ áo]
- **Pipeline đề xuất:**
  1. Pre-clean: [Cắt cúp, cân thẳng, khử lóa kính]
  2. De-scratch / Inpaint: [Xóa vết gấp và mốc quanh nền, giữ nguyên chi tiết mặt]
  3. Face Fidelity: [CodeFormer fidelity = 0.78 | Giữ nếp nhăn tự nhiên]
  4. Colorization: [Có / Không — Bảng màu: da ấm tự nhiên, nền trầm 70% saturation]
  5. Upscale & Print: [Upscale 4x -> Xuất khổ 20x30 cm @ 300 DPI (2362x3543 px)]
```

---

## Template 2: Bộ Prompt Phục Chế & Tô Màu Chuẩn Danh Tính

```text
[RESTORE PROMPT]
Restore and repair this vintage family photograph while strictly preserving the exact facial identity, bone structure, expression, eye shape, and age characteristics of the person(s). Remove all physical scratches, fold creases, dust spots, mold stains, and motion blur. Recover natural skin texture with subtle pores and realistic film grain, avoiding plastic or overly smooth AI skin. Keep period-accurate clothing details and hairstyle faithful to the original image. Balanced contrast, natural lighting, crisp sharp focus on the eyes.

[COLORIZATION ADD-ON — Chỉ thêm khi người dùng yêu cầu lên màu]
Apply subtle, historically accurate natural colorization: realistic warm Vietnamese skin tones, muted natural fabric colors, soft desaturated vintage background, gentle daylight balance without oversaturation.

[NEGATIVE PROMPT]
altered face, different person, beautified, plastic skin, airbrushed, waxy texture, modern clothing, deformed eyes, asymmetrical pupils, extra teeth, oversaturated colors, HDR glow, cartoon, painting, oil-paint smudges.
```

---

## Ví Dụ Thực Tế (Worked Vietnamese Example)

**Tình huống:** Anh Minh gửi ảnh chụp lại bằng điện thoại từ tấm ảnh đen trắng của bà nội chụp khoảng năm 1975. Ảnh bị 1 vết gấp ngang trán, nhiều chấm mốc trắng ở áo bà ba, hơi nhòe do chụp lại bằng tay và bị lóa nhẹ ở góc phải. Gia đình muốn phục chế để in khung ảnh **20×30 cm** đặt ở phòng khách.

### 1. Chẩn đoán nhanh
- **Lỗi chính:** Lóa sáng góc phải (chụp qua kính), 1 nếp gấp ngang trán, mốc đốm ở phần áo, mất nét nhẹ toàn khung.
- **Vùng cần bảo vệ:** Ánh mắt hiền, nốt ruồi nhỏ bên má trái và kiểu tóc búi thấp.
- **Mục tiêu đầu ra:** Khổ 20×30 cm @ 300 DPI = **2362 × 3543 px** (lưu bản PNG không nén + bản JPG in lab).

### 2. Pipeline thực thi đề xuất
1. **Tiền xử lý:** Căn thẳng khung hình, dùng công cụ khử lóa (glare removal) ở góc phải và tăng nhẹ tương phản vùng tối.
2. **Xóa xước & mốc:** Khoanh vùng vết gấp ngang trán và các đốm mốc trên áo bà ba để inpaint cục bộ; tránh quét qua vùng mắt và nốt ruồi má trái.
3. **Phục hồi nét mặt:** Chạy khử nhiễu nhẹ, sau đó phục hồi khuôn mặt với trọng số bảo toàn cao (`fidelity = 0.80`) để giữ đúng nét bà năm 1975, không làm trẻ hóa sai lệch.
4. **Lên màu tự nhiên (tùy chọn kèm 1 bản đen trắng gốc):**
   - Tông da: Vàng ấm tự nhiên, giữ sắc độ trung thực.
   - Áo bà ba: Màu nâu gụ hoặc xanh lam nhạt dịu mắt (bão hòa 70%), nền tường xám kem nhẹ.
5. **Xuất file in:** Upscale 4x, thêm `2%` fine film grain để bề mặt trông như ảnh rọi thật, crop đúng tỷ lệ 2:3 (`2362 × 3543 px`, 300 DPI, hệ màu sRGB).

### 3. Checklist nghiệm thu gửi anh Minh
- Kiểm tra zoom 100%: Nốt ruồi má trái và ánh mắt giữ nguyên như ảnh giấy gốc.
- In thử khổ nhỏ 10×15 cm kiểm tra tông da trước khi đặt in khổ 20×30 cm.
