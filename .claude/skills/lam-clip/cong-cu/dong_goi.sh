#!/bin/bash
# Gom skill và 3 agent trong .claude/ thành gói cài được. Dùng: dong_goi.sh <thư mục ra>
set -e
goc=$(cd "$(dirname "$0")/../../.." && pwd); ra=$(mkdir -p "$1" && cd "$1" && pwd); g=$ra/lam-clip-3-ai
[ ! -e "$g" ] || { echo "$g đã có, chọn thư mục khác"; exit 1; }
mkdir -p "$g/.claude-plugin" "$g/agents" "$g/skills"
cp "$goc"/agents/{bien-kich,dung-clip,kiem-duyet}.md "$g/agents/"
cp -r "$goc/skills/lam-clip" "$g/skills/"; rm -rf "$g/skills/lam-clip/cong-cu/"{__pycache__,dong_goi.sh}
cat > "$g/.claude-plugin/plugin.json" <<'J'
{"name": "lam-clip-3-ai", "version": "1.0.0", "description": "Dựng clip bằng cách phân công 3 AI: biên kịch, dựng clip, kiểm duyệt."}
J
(cd "$g" && zip -qr ../lam-clip-3-ai.plugin .); echo "$ra/lam-clip-3-ai.plugin"
