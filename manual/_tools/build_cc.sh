#!/bin/bash
# 매뉴얼 전체 재생성: 캡처 → WebP → HTML → PDF → 좁은 화면 점검   usage: bash build_cc.sh <repoDir> <rawDir> [--nocap]
# 환경: MM_PW(playwright 경로) · NODE(node.exe) — 53 대지분석 build_sa.sh 와 같은 방식
set -e; REPO="$(cd "$1" && pwd -W)"; RAW="$2"; mkdir -p "$RAW"; RAW="$(cd "$RAW" && pwd -W)"; cd "$(dirname "$0")"; M="$REPO/manual"; mkdir -p "$M/images"
NODE="${NODE:-node}"
if [ "$3" != "--nocap" ]; then "$NODE" capture_cc.js "$REPO" "$RAW" > "$RAW/_log.json"; fi
python -X utf8 - "$RAW" "$M" <<'PY'
import sys,glob,os,shutil
from PIL import Image
raw,M=sys.argv[1],sys.argv[2]
for f in glob.glob(M+'/images/s*.webp'): os.remove(f)
for f in sorted(glob.glob(raw+'/s*.png')):
    Image.open(f).convert('RGB').save(M+'/images/'+os.path.basename(f)[:-4]+'.webp',quality=82,method=6)
shutil.copy(raw+'/_marks.json',M+'/images/_marks.json'); shutil.copy(raw+'/_example.json',M+'/_tools/_example.json')
PY
MANUAL_DIR="$M" python -X utf8 gen_manual_cc.py
"$NODE" pdf_lu.js "$M" 개략공사비_사용자매뉴얼_Ver-6.1.pdf "개략공사비 사용자 매뉴얼 Ver-6.1"
"$NODE" audit_responsive.js "$M/index.html" > "$RAW/_audit.json"
echo build ok
