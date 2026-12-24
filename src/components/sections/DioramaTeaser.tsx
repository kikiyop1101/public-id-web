import Container from "@/components/Container";
import Reveal from "@/components/Reveal";

// 2026-11-27 대표 "모르는 사람이 궁금함을 가지고 누를 수 있게" — 3D 디지털 디오라마(/diorama, 정적 three.js 페이지) 입구.
// 2026-11-30 확장(대표 "스마트스토어랑 쿠팡에 판매하고 있는것을 … 최대한") — 판매 중인 제품 72가지(12-01 지식재산권 현수막·가로등 배너를 더해 74가지), 사람은 실사 3D.
// 그림 = 12-24에 새로 지은 동네를 웹 장면에서 크게 뽑은 것(디지털-디오라마\scripts\town_stills.py). 물음표 점 = 그 카메라로 제품 자리를
// 투영한 위치(%, town_dots.py) — 건물에 가린 자리는 뺐다. 노랑 점 = 제품 지시라 노랑을 쓴다(design.md).
const DOTS = [
  { x: 27.5, y: 52.2, label: "노란발자국" },
  { x: 14.6, y: 50.5, label: "안전놀이표지" },
  { x: 63.4, y: 28.7, label: "포토존" },
  { x: 86.4, y: 45.8, label: "계단 그래픽" },
  { x: 48.0, y: 57.9, label: "웨이파인딩 바닥 안내" },
];
const HREF = "/diorama";

export default function DioramaTeaser() {
  return (
    <section id="diorama" className="cv-defer scroll-mt-24 bg-white">
      <Container className="py-20 sm:py-28">
        <div className="grid items-center gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-14">
          <Reveal>
            <h2 className="break-keep text-3xl font-extrabold leading-[1.2] tracking-tight text-ink sm:text-4xl">
              이 동네엔 우리 제품
              <br />
              74가지가 숨어 있습니다
            </h2>
            <p className="mt-4 max-w-xl break-keep text-lg leading-relaxed text-ink-soft">
              그림에 표시한 건 5곳뿐입니다. 공원·계단·건물 안까지, 나머지 69가지는 어디 있을까요? 동네를 끌어서 돌려 보고, 번호를 누르면
              그 자리로 날아가 무엇인지 보여 드립니다.
            </p>
            <p className="mt-4 break-keep text-sm font-semibold text-ink-soft">
              가입 없이, 휴대폰에서도 열리고 제품은 실제 크기·실제 디자인 그대로입니다.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href={HREF}
                className="inline-flex h-14 items-center justify-center gap-2 whitespace-nowrap rounded-full bg-arch px-7 text-[15px] font-semibold text-white transition duration-300 hover:brightness-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700 focus-visible:ring-offset-2 motion-reduce:transition-none"
              >
                나머지 69가지 찾으러 가기
              </a>
              <span className="text-sm text-ink-soft">1분이면 충분합니다</span>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <a
              href={HREF}
              aria-label="3D 디지털 디오라마 열기 — 숨은 제품 74가지 찾기"
              className="group relative block overflow-hidden rounded-3xl border border-line bg-[#e8ece8] shadow-sm transition duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700 focus-visible:ring-offset-2 motion-reduce:transition-none"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/diorama-3d/img/teaser-1130.webp"
                alt="퍼블릭아이디 세이프타운 3D 디오라마 — 벽돌 학교와 상가, 공원, 사거리가 있는 모형 동네에 우리 제품 74가지가 실제 색으로 놓였다"
                width={1600}
                height={900}
                loading="lazy"
                decoding="async"
                className="block h-auto w-full transition duration-700 group-hover:scale-[1.02] motion-reduce:transition-none"
              />
              {DOTS.map((d) => (
                <span
                  key={d.label}
                  aria-hidden="true"
                  className="pointer-events-none absolute -translate-x-1/2 -translate-y-1/2"
                  style={{ left: `${d.x}%`, top: `${d.y}%` }}
                >
                  <span className="relative grid h-7 w-7 place-items-center rounded-full bg-yellow text-[13px] font-extrabold text-navy shadow-md ring-2 ring-white sm:h-8 sm:w-8">
                    ?
                  </span>
                </span>
              ))}
              <span className="absolute bottom-3 left-3 rounded-full bg-white/95 px-4 py-2 text-sm font-bold text-navy shadow-sm sm:bottom-5 sm:left-5">
                5곳 발견 · 69가지 더 숨어 있어요
              </span>
              <span className="absolute right-3 top-3 rounded-full bg-navy/80 px-3 py-1 font-display text-xs font-semibold text-white sm:right-5 sm:top-5">
                3D · 끌어서 돌려 보기
              </span>
            </a>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
