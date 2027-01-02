# -*- coding: utf-8 -*-
"""우리 사이트가 실제로 쓰는 글자만 모은 프리텐다드 한 묶음(2026-12-31 속도 정리, 2027-01-02 둘에서 하나로).

공식 다이나믹 서브셋(92조각)은 글자가 흩어져 있어 한 쪽을 열 때 11~23조각, 평균 410KB를 받았다.
빌드된 쪽들과 코드에 나오는 글자를 한 파일로 묶는다 — 글꼴 파일이 하나 올 때마다 쪽 전체의 글자를 다시 배치해서(느린 휴대폰 0.4초)
둘로 나누면 그만큼 더 멈춘다. 묶음에 없는 새 글자는
원래 조각(public/fonts/pretendard-dynamic/list-1.3.9.css, 화면이 다 뜬 뒤 맨 앞에 끼워 넣는다 — layout.tsx)에서 그대로 온다.
굵기는 우리가 쓰는 400~800만 남긴다(2027-01-02, 모양은 같고 28% 가볍다). @font-face의 범위는 원래 조각과 같은 45~920으로 적어야
브라우저가 둘을 한 벌로 본다.

  npm run build && python -X utf8 scripts/font-core.py <PretendardVariable.ttf 1.3.9>
다시 돌릴 때 = 소식이 많이 쌓여 원래 조각을 받는 쪽이 늘었을 때(1년에 한두 번). 파일 이름에 내용 지문이 붙어 캐시는 저절로 갈린다.
"""
import hashlib, html, io, pathlib, re, sys
from fontTools import subset
from fontTools.ttLib import TTFont
from fontTools.varLib import instancer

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
have = set(TTFont(SRC, lazy=True).getBestCmap())
ascii_ = {chr(i) for i in range(32, 127)}
core = ascii_ | {c for c in set().union(*pages) | {c for c in code if ord(c) > 126} if ord(c) in have}

OUT.mkdir(parents=True, exist_ok=True)
for old in OUT.glob("*.woff2"):
    old.unlink()
css = ["/* scripts/font-core.py가 만든다 — 손으로 고치지 않는다. 글꼴 라이선스 = public/fonts/pretendard-dynamic/list-1.3.9.css 머리(SIL OFL 1.1) */"]
for name, chars in (("core", core),):
    o = subset.Options()
    o.flavor = "woff2"
    o.layout_features += ["tnum", "case"]
    font = subset.load_font(SRC, o)
    s = subset.Subsetter(o)
    s.populate(unicodes=map(ord, chars))
    s.subset(font)
    font = instancer.instantiateVariableFont(font, {"wght": (400, 800)})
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
