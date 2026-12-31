# -*- coding: utf-8 -*-
"""우리 사이트가 실제로 쓰는 글자만 모은 프리텐다드 두 묶음(2026-12-31 속도 정리).

공식 다이나믹 서브셋(92조각)은 글자가 흩어져 있어 한 쪽을 열 때 11~23조각, 평균 410KB를 받았다.
빌드된 쪽들의 글자를 세어 core-1(쪽의 절반 이상에 나오는 글자)·core-2(나머지)로 묶고, pretendard-core.css가
92조각 뒤에 선언돼 같은 글자면 이쪽이 쓰인다. 묶음에 없는 새 글자는 원래 조각에서 그대로 온다.

  npm run build && python -X utf8 scripts/font-core.py <PretendardVariable.ttf 1.3.9>
다시 돌릴 때 = 소식이 많이 쌓여 원래 조각을 받는 쪽이 늘었을 때(1년에 한두 번). 파일 이름에 내용 지문이 붙어 캐시는 저절로 갈린다.
"""
import collections, hashlib, html, io, pathlib, re, sys
from fontTools import subset
from fontTools.ttLib import TTFont

ROOT = pathlib.Path(__file__).resolve().parent.parent
OUT, CSS = ROOT / "public/fonts/pretendard-core", ROOT / "src/app/pretendard-core.css"
SRC = sys.argv[1]

pages = []
for f in (ROOT / ".next/server/app").rglob("*.html"):
    t = re.sub(r"<script\b.*?</script>|<style\b.*?</style>|<!--.*?-->", "", f.read_text(encoding="utf-8"), flags=re.S)
    pages.append(set(html.unescape(re.sub(r"<[^>]+>", "", t[t.find("<body"):]))))
# 눌러야 나오는 글(도우미·게임·진단·오류 안내)과 서버에서 그리는 쪽의 글자 — 주석은 뺀다
code = "".join(re.sub(r"/\*.*?\*/|(?<!:)//[^\n]*", "", f.read_text(encoding="utf-8"), flags=re.S)
               for f in (ROOT / "src").rglob("*") if f.suffix in (".ts", ".tsx"))
count = collections.Counter(c for p in pages for c in p)
have = set(TTFont(SRC, lazy=True).getBestCmap())
ascii_ = {chr(i) for i in range(32, 127)}
core1 = ascii_ | {c for c, n in count.items() if n >= len(pages) / 2 and ord(c) in have}
core2 = {c for c in set(count) | set(re.findall(r"[가-힣]", code)) if ord(c) in have} - core1

OUT.mkdir(parents=True, exist_ok=True)
for old in OUT.glob("*.woff2"):
    old.unlink()
css = ["/* scripts/font-core.py가 만든다 — 손으로 고치지 않는다. 글꼴 라이선스 = pretendard-dynamic.css 머리(SIL OFL 1.1) */"]
for name, chars in (("core-1", core1), ("core-2", core2)):
    o = subset.Options()
    o.flavor = "woff2"
    o.layout_features += ["tnum", "case"]
    font = subset.load_font(SRC, o)
    s = subset.Subsetter(o)
    s.populate(unicodes=map(ord, chars))
    s.subset(font)
    buf = io.BytesIO()
    subset.save_font(font, buf, o)
    file = OUT / f"{name}.{hashlib.md5(buf.getvalue()).hexdigest()[:8]}.woff2"
    file.write_bytes(buf.getvalue())
    runs = []
    for c in sorted(map(ord, chars)):
        if runs and c == runs[-1][1] + 1:
            runs[-1][1] = c
        else:
            runs.append([c, c])
    rng = ",".join(f"U+{a:x}" if a == b else f"U+{a:x}-{b:x}" for a, b in runs)
    css.append(f"@font-face{{font-family:'Pretendard Variable';font-style:normal;font-display:swap;font-weight:45 920;"
               f"src:url(/fonts/pretendard-core/{file.name}) format('woff2-variations');unicode-range:{rng}}}")
    print(name, len(chars), "자", len(buf.getvalue()) // 1024, "KB")
CSS.write_text("\n".join(css) + "\n", encoding="utf-8", newline="\n")
