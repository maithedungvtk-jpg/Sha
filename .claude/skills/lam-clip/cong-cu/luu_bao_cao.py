#!/usr/bin/env python3
"""Lưu nguyên văn báo cáo kiểm duyệt từ nhật ký agent vào tệp đánh giá.
Dùng: luu_bao_cao.py <agentId> <tệp-ra.md> <vòng>"""
import json, os, sys
from pathlib import Path


def tim_bao_cao(tep):
    bao_cao = ''
    for dong in tep.open(encoding='utf-8'):
        try:
            m = json.loads(dong).get('message') or {}
        except (ValueError, AttributeError):
            continue
        noi_dung = m.get('content')
        if m.get('role') != 'assistant' or not isinstance(noi_dung, list):
            continue
        for b in noi_dung:
            if b.get('type') == 'text':
                chu = [b.get('text', '')]
            elif b.get('type') == 'tool_use':
                chu = [x for x in b.get('input', {}).values() if isinstance(x, str)]
            else:
                continue
            for t in chu:
                if 'KẾT LUẬN' in t:
                    bao_cao = t
    return bao_cao


def main():
    if len(sys.argv) != 4:
        sys.exit(__doc__)
    ma, ra, vong = sys.argv[1], Path(sys.argv[2]), sys.argv[3]
    goc = Path(os.environ.get('CLAUDE_CONFIG_DIR', Path.home() / '.claude')) / 'projects'
    tep = sorted(goc.rglob(f'*{ma}*.jsonl'))
    if not tep:
        sys.exit(f'Không thấy nhật ký của agent {ma} trong {goc}')
    bao_cao = tim_bao_cao(tep[0])
    if not bao_cao:
        sys.exit('Agent này chưa có báo cáo nào chứa "KẾT LUẬN"')
    tieu_de = f'# Vòng {vong}\n'
    if ra.exists() and tieu_de in ra.read_text(encoding='utf-8'):
        sys.exit(f'{ra} đã có vòng {vong}, không ghi thêm')
    with ra.open('a', encoding='utf-8') as f:
        f.write(f'{tieu_de}\n{bao_cao.strip()}\n\n')
    print(f'Đã lưu vòng {vong}: {len(bao_cao)} ký tự vào {ra}')


if __name__ == '__main__':
    main()
