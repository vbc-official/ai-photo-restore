---
name: ai-photo-restore
description: "Phục chế ảnh cũ bị mờ, trầy xước, ố vàng hoặc mất nét cho gia đình: chẩn đoán hư hại, lên pipeline khôi phục từng bước, giữ nguyên nhận diện khuôn mặt & trang phục lịch sử, chuẩn hóa DPI in ấn."
metadata:
  code: "AI-39"
  title: "AI Photo Restore"
  group: "Dễ lan truyền"
  priority: null
  target_users: "Gia đình"
  menu_categories: ["Design", "Lifestyle"]
  version: "1.0.0"
---

# AI Photo Restore - Phục chế ảnh cũ & kỷ niệm gia đình

> **Language Rule / Quy tắc ngôn ngữ:** Respond in the user's language (English or Vietnamese) or bilingually when requested.

Skill hướng dẫn phân tích mức độ hư hại của ảnh cũ (ảnh gia đình, ảnh thờ, ảnh phim scan, ảnh chụp lại qua kính) và xây dựng quy trình phục chế chuẩn mực. Mục tiêu tối thượng là **giữ nguyên bản sắc khuôn mặt (facial identity)**, thần thái và chi tiết trang phục theo đúng niên đại, tuyệt đối không "AI-hóa" làm biến dạng người thật.

## Khi nào kích hoạt (When to Use)

Kích hoạt skill này khi người dùng:
- Cần phục chế ảnh cũ bị rách, gấp nếp (creases), trầy xước (scratches), mốc ẩm (mold), phai màu (fading) hoặc nhòe chuyển động (motion blur).
- Muốn tô màu tự nhiên (natural colorization) cho ảnh đen trắng hoặc ảnh sepia xưa mà vẫn giữ đúng tông da người Việt và bối cảnh lịch sử.
- Cần xuất bản in khổ lớn (ảnh thờ, khung ảnh gia đình 13×18, 20×30, 30×45 cm) nhưng file gốc có độ phân giải thấp hoặc bị chụp lại từ ảnh giấy.
- Cần viết prompt chi tiết, thông số kiểm soát (control weights, face restoration strength) hoặc checklist hậu kỳ cho các công cụ phục chế ảnh AI.

## Thông tin đầu vào & Khai thác ngữ cảnh (Inputs & Smart Defaults)

Nếu người dùng chưa cung cấp đủ thông tin, hỏi tối đa 3 câu ngắn hoặc áp dụng **Smart Defaults** bên dưới:

| Tham số | Mô tả | Smart Default |
|---|---|---|
| Nguồn ảnh đầu vào | Ảnh scan phẳng, ảnh chụp bằng điện thoại, hay file nén qua Zalo/Messenger | Ảnh chụp lại bằng điện thoại (cần khử méo & lóa sáng trước) |
| Mức độ hư hại chính | Trầy xước, nếp gấp, nấm mốc, phai màu, mất góc hay mờ nét | Hư hại hỗn hợp mức trung bình (xước nhẹ + phai tương phản + mờ nét) |
| Chế độ màu sắc | Giữ đen trắng/sepia nguyên bản hay tô màu tự nhiên | Giữ 2 phiên bản: 1 bản đen trắng sạch + 1 bản tô màu tự nhiên (natural) |
| Mục đích sử dụng | Lưu giữ số (Zalo/album điện thoại) hay in ấn khung ảnh | In ấn khung ảnh gia đình chuẩn **300 DPI** (sRGB / CMYK tùy lab) |
| Bối cảnh niên đại | Thập niên chụp (VD: 1960s, 1980s, 1990s) để chuẩn hóa trang phục & màu | Thập niên 1980-1990 tại Việt Nam (tông màu phim ấm, trang phục giản dị) |

> **Lưu ý an toàn danh tính:** Nếu ảnh có nhiều người hoặc khuôn mặt bị mất quá 60% chi tiết (mất mắt/mũi), luôn đề nghị người dùng cung cấp thêm 1-2 ảnh tham chiếu (reference photos) của cùng nhân vật nếu có.

## Quy trình thực hiện chuẩn (Step-by-Step Workflow)

Thực hiện tuần tự 5 bước để tránh hiện tượng "mặt nhựa" hoặc sai lệch chi tiết gốc:

1. **Chẩn đoán hư hại (Damage Diagnosis):**
   - Phân loại lỗi thành 4 nhóm: *Vật lý* (rách, nếp gấp, vết mực, mốc), *Quang học* (out nét, motion blur), *Hóa học/Thời gian* (ố vàng, loang màu, bạc sáng), và *Số hóa* (lóa kính, nén JPEG, moiré khi chụp màn hình/ảnh giấy).
   - Khoanh vùng rủi ro cao: vùng mắt, khóe miệng, nếp nhăn tuổi tác, huy hiệu/họa tiết áo dài hoặc quân phục.
2. **Tiền xử lý & Khử khuyết tật thô (Pre-clean & De-scratch):**
   - Cân chỉnh phối cảnh nếu chụp nghiêng, khử lóa ánh đèn (glare removal) và cân bằng trắng sơ bộ.
   - Chạy **De-scratch / Inpainting** cục bộ lên các vết rách, nếp gấp và đốm mốc; tuyệt đối không chạy làm mịn toàn cục ở bước này để giữ kết cấu hạt phim (film grain) tự nhiên.
   - Nếu ảnh bị mất góc hoặc khuyết áo, chỉ dùng dữ liệu đối xứng hoặc mô tả trang phục cùng thời kỳ để vá, không tự bịa chi tiết lạ.
3. **Khử nhiễu & Phục hồi độ nét khuôn mặt (De-noise & Face Fidelity):**
   - Giảm nhiễu hạt nặng (de-noise) ở mức bảo toàn biên cạnh.
   - Áp dụng **Face Restoration** (như CodeFormer / GFPGAN ở mức trọng số bảo toàn cao, fidelity `0.70-0.85`) để tái tạo mắt, lông mày, sống mũi mà không làm trẻ hóa quá mức hay đổi cấu trúc xương mặt.
   - Với ảnh tập thể nhiều người: phục hồi từng khuôn mặt riêng lẻ rồi ghép lại (mask blending) để tránh AI ưu tiên mặt chính mà làm mờ mặt phụ.
4. **Tô màu tự nhiên theo niên đại (Period-Accurate Colorization):**
   - Chỉ thực hiện khi người dùng chọn bản màu.
   - Khóa tông da người châu Á tự nhiên (warm olive/neutral, tránh da hồng rực hoặc xám bệch), màu áo dài/áo sơ mi/vải kaki đúng thời kỳ, và hậu cảnh dịu mắt (độ bão hòa vừa phải 65-80%).
   - Kiểm tra vùng tiếp giáp tóc-nền và cổ áo-da để tránh màu bị lem (color bleeding).
5. **Nâng cấp độ phân giải & Chuẩn hóa in ấn (Upscale & Print DPI Sizing):**
   - Upscale 2x-4x bằng mô hình bảo toàn chi tiết tự nhiên (thêm nhẹ `1.5%-2%` micro-grain để ảnh không bị trơn láng giả tạo).
   - Quy đổi kích thước pixel theo công thức in chuẩn 300 DPI:
     $$\text{Pixel} = \frac{\text{Kích thước (cm)}}{2.54} \times 300$$
   - Tham chiếu nhanh các khổ ảnh gia đình phổ biến:
     - Khổ `13 × 18 cm`: `1535 × 2126 px`
     - Khổ `20 × 30 cm`: `2362 × 3543 px`
     - Khổ `30 × 45 cm`: `3543 × 5315 px`

### Bảng xử lý tình huống đặc biệt (Edge-Case Troubleshooting)

| Tình huống ảnh gốc | Rủi ro thường gặp | Cách xử lý chuẩn |
|---|---|---|
| Ảnh chụp lại qua khung kính | Lóa sáng (glare) và bóng phản chiếu điện thoại | Khử lóa cục bộ trước, giữ vùng da không bị cháy sáng; tuyệt đối không upscale trực tiếp vùng lóa |
| Ảnh gửi qua Zalo/Messenger | Nén JPEG nặng, vỡ khối (blocking artifacts) | Chạy khử nhiễu nén JPEG (artifact removal) nhẹ trước khi chạy Face Restoration |
| Ảnh tập thể nhiều thế hệ | AI làm nét mặt chính nhưng làm biến dạng mặt nhỏ ở xa | Tách từng khuôn mặt crop riêng, phục hồi ở fidelity `0.75-0.85` rồi ghép hòa trộn biên |
| Ảnh bị mất một phần mắt/mũi | AI tự bịa khuôn mặt người lạ | Yêu cầu 1-2 ảnh tham chiếu khác của cùng nhân vật; nếu không có, báo rõ giới hạn phục chế |

### Nguyên tắc không làm (Guardrails)

- Không dùng các bộ lọc làm mịn da quá đà (beauty filter) khiến người cao tuổi mất đi nếp nhăn đặc trưng.
- Không tự ý thay đổi kiểu tóc, trang phục lịch sử (áo dài truyền thống, quân phục, áo bà ba) sang trang phục hiện đại.
- Không phóng đại độ phân giải vượt quá 4x trong một lần chạy nếu ảnh gốc quá nhỏ (`< 300 px`); nên chia làm 2 nhịp (2x + chỉnh nét + 2x) để tránh tạo chi tiết giả.
- Luôn giữ lại bản gốc chưa tô màu (đen trắng/sepia sạch) để gia đình đối chiếu và lưu giữ giá trị tư liệu.

## Cấu trúc đầu ra (Output Deliverable Blueprint)

Mỗi lần phản hồi cho người dùng phải trình bày rõ 4 phần:
1. **Phiếu chẩn đoán hư hại:** Bảng tóm tắt tình trạng ảnh (lỗi chính, vùng cần bảo vệ danh tính, mức độ khả thi).
2. **Pipeline phục chế đề xuất:** Lộ trình từng bước cụ thể cho ca ảnh đó (kèm thông số gợi ý: fidelity weight, upscale factor, color saturation).
3. **Bộ Prompt & Hướng dẫn thực thi:** Prompt tiếng Anh chuẩn để chạy trên công cụ AI (kèm Negative Prompt chống biến dạng mặt) + hướng dẫn hậu kỳ thủ công nếu cần vá vùng rách lớn.
4. **Thông số xuất file & In ấn:** Bảng kích thước pixel mục tiêu theo khổ in mong muốn (PNG không nén để lưu trữ lâu dài + JPG chất lượng 95% hệ màu sRGB để gửi lab in).

## Tiêu chuẩn chất lượng & Kiểm chứng (Validation Checklist)

Trước khi bàn giao phương án hoặc kết quả phục chế, kiểm tra đầy đủ các tiêu chí sau và đối chiếu mẫu tại [references/templates.md](./references/templates.md):

- [ ] **Bảo toàn danh tính (Face Identity Lock):** So sánh A/B với ảnh gốc ở độ thu phóng 100% - khoảng cách mắt, dáng mũi, khuôn miệng, nốt ruồi và nếp nhăn đặc trưng không bị thay đổi.
- [ ] **Không "nhựa hóa" bề mặt:** Da mặt và vải vóc vẫn còn độ hạt tự nhiên, không bị mịn lì như sáp hay quá sắc nét giả tạo (over-sharpened halo).
- [ ] **Đúng trang phục & bối cảnh lịch sử:** Không tự ý thêm chi tiết hiện đại (cúc áo, kính mắt, đồng hồ) hoặc làm sai màu trang phục truyền thống.
- [ ] **Sạch vết hư hại:** Không còn vết xước cắt ngang mặt, đốm mốc hoặc vệt loang màu ở viền tóc.
- [ ] **Đạt chuẩn in ấn:** Độ phân giải đầu ra đạt đúng số pixel tương ứng 300 DPI cho khổ khung ảnh gia đình yêu cầu.
- [ ] **Lưu trữ đủ 2 định dạng:** Đã bàn giao cả bản PNG không nén (lưu giữ lâu dài) và bản JPG 95% hệ màu sRGB (sẵn sàng gửi tiệm in ảnh).
- [ ] **Kiểm tra màu trên màn hình trung tính:** Tông da người Việt ấm tự nhiên, không bị ám xanh hoặc hồng rực khi xem trên điện thoại.
