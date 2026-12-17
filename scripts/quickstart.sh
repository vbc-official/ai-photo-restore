#!/usr/bin/env bash
set -euo pipefail

SKILL_SLUG="ai-photo-restore"
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

case "${1:---info}" in
  --info)
    printf 'Skill: %s\n' "${SKILL_SLUG}"
  printf '%s\n' "1. Cần phục chế ảnh cũ bị rách, gấp nếp (creases), trầy xước (scratches), mốc ẩm (mold), phai màu (fading) hoặc nhòe chuyển động (motion blur)"
  printf '%s\n' "2. Muốn tô màu tự nhiên (natural colorization) cho ảnh đen trắng hoặc ảnh sepia xưa mà vẫn giữ đúng tông da người Việt và bối cảnh lịch sử"
  printf '%s\n' "3. Cần xuất bản in khổ lớn (ảnh thờ, khung ảnh gia đình 13×18, 20×30, 30×45 cm) nhưng file gốc có độ phân giải thấp hoặc bị chụp lại từ ảnh giấy"
    ;;
  --template)
    python "${SCRIPT_DIR}/run_skill.py" --template "${2:-input-template.json}"
    ;;
  --validate)
    python "${SCRIPT_DIR}/run_skill.py" --validate "${2:?Missing JSON file}"
    ;;
  *)
    echo "Usage: bash scripts/quickstart.sh [--info | --template FILE | --validate FILE]"
    exit 1
    ;;
esac
