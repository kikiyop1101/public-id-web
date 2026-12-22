import Link from "next/link";
import { site } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="cv-auto bg-navy text-white/70 [--cv:2600px] md:[--cv:1000px]">
      {/* 모바일 하단 여백을 넓혀 떠 있는 도우미 버튼이 맨 아래 링크를 가리지 않게 한다 */}
      <div className="mx-auto w-full max-w-[1200px] px-5 pt-16 pb-24 sm:px-8 sm:pb-16">
        {/* 전체 페이지 지도 — 5묶음(2026-08-26: 칩 나열 → 그룹 컬럼 · 2026-11-17: 헤더에서 내린 게임·진단·제보는 '체험·참여' 묶음)
            터치 화면(lg 미만)에선 링크 높이 44px — 16px 줄이 8px 간격으로 붙어 오탭이 났다(2026-09-27 접근성 점검) */}
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-4">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/logo-white.png" alt={site.name} width={480} height={142} loading="lazy" decoding="async" className="h-8 w-auto" />
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-white/70">
              {site.tagline}. AI 업무 시스템 우리회사OS, 디자인 구독,
              친환경 노면표시·안전표지의 시공과 정기 관리를 하는 {site.descriptor}.
            </p>
          </div>

          <nav
            aria-label="전체 페이지"
            className="grid grid-cols-2 gap-8 sm:grid-cols-3 md:col-span-8 lg:grid-cols-5"
          >
            {site.footerGroups.map((g) => (
              <div key={g.label}>
                <h3 className="text-xs font-semibold tracking-normal text-teal-100">
                  {g.label}
                </h3>
                <ul className="mt-2 text-sm lg:mt-4 lg:space-y-2">
                  {g.links.map((n) => (
                    <li key={n.href}>
                      {/* /diorama = 정적 3D 페이지로 넘기는 주소라 미리 불러오기(RSC)가 404를 낸다 — 미리 불러오지 않는다 */}
                      <Link href={n.href} prefetch={n.href === "/diorama" || n.href === "/os/demo" ? false : undefined} className="flex min-h-11 items-center transition hover:text-white lg:inline lg:min-h-0">
                        {n.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        <div className="mt-12 grid gap-10 border-t border-white/10 pt-10 md:grid-cols-12">
          <div className="text-sm md:col-span-5">
            <h3 className="text-xs font-semibold tracking-normal text-teal-100">
              연락처
            </h3>
            <dl className="mt-4 space-y-2">
              <div className="flex gap-3">
                <dt className="w-12 shrink-0 text-white/65">대표</dt>
                <dd>{site.ceo}</dd>
              </div>
              <div className="flex gap-3">
                <dt className="w-12 shrink-0 text-white/65">전화</dt>
                <dd>
                  <a href={`tel:${site.tel}`} className="-my-3 inline-block py-3 transition hover:text-white">{site.tel}</a>
                </dd>
              </div>
              <div className="flex gap-3">
                <dt className="w-12 shrink-0 text-white/65">메일</dt>
                <dd>
                  <a href={`mailto:${site.email}`} className="-my-3 inline-block py-3 transition hover:text-white">{site.email}</a>
                </dd>
              </div>
              {/* 주소는 아래 법정 표기 한 곳에만(2026-12-04 — 같은 주소가 두 번 나왔다) */}
            </dl>
          </div>

          <div className="text-sm md:col-span-4">
            <h3 className="text-xs font-semibold tracking-normal text-teal-100">
              스토어 · 채널
            </h3>
            <ul className="mt-2 lg:mt-4 lg:space-y-2">
              {site.stores.map((s) => (
                <li key={s.label}>
                  {/* 사이트 안 주소(/os 등)는 새 창 없이 같은 탭으로 */}
                  {s.href.startsWith("/") ? (
                    <Link href={s.href} className="flex min-h-11 items-center transition hover:text-white lg:inline lg:min-h-0">
                      {s.label}
                    </Link>
                  ) : (
                    <a
                      href={s.href}
                      className="flex min-h-11 items-center transition hover:text-white lg:inline lg:min-h-0"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {s.label}
                    </a>
                  )}
                </li>
              ))}
              <li>
                <a
                  href={site.blog}
                  className="flex min-h-11 items-center transition hover:text-white lg:inline lg:min-h-0"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  네이버 블로그
                </a>
              </li>
              <li>
                <a
                  href={site.kakao}
                  className="flex min-h-11 items-center transition hover:text-white lg:inline lg:min-h-0"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  카카오톡 채널
                </a>
              </li>
            </ul>
          </div>

          <div className="text-sm md:col-span-3">
            <h3 className="text-xs font-semibold tracking-normal text-teal-100">
              패밀리 사이트
            </h3>
            <ul className="mt-2 lg:mt-4 lg:space-y-2">
              <li>
                <a
                  href={site.boim}
                  className="flex min-h-11 items-center transition hover:text-white lg:inline lg:min-h-0"
                  target="_blank"
                  rel="noopener"
                >
                  보임(BOIM) · AI 에이전트용 업체 찾기
                </a>
              </li>
              <li>
                <a
                  href={site.designShare}
                  className="flex min-h-11 items-center transition hover:text-white lg:inline lg:min-h-0"
                  target="_blank"
                  rel="noopener"
                >
                  디자인 시안 · 레퍼런스
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 space-y-1 border-t border-white/10 pt-8 text-xs text-white/70">
          <p>
            {site.legalName} · 대표 {site.ceo} · 사업자등록번호 {site.bizRegNo} ·
            통신판매업 {site.mailOrderNo}
          </p>
          <p className="whitespace-pre-line">
            ({site.zip}) {site.address}
          </p>
          <p>
            전화 {site.tel} · 팩스 {site.fax} · 메일 {site.email}
          </p>
          <p className="pt-2 text-white/55">
            © {new Date().getFullYear()} {site.legalName}. All rights reserved. ·{" "}
            <Link href="/privacy" className="hover:text-white">
              개인정보처리방침
            </Link>
            {" · "}
            <Link href="/terms" className="hover:text-white">
              이용약관
            </Link>
            {" · "}
            <Link href="/terms#refund" className="hover:text-white">
              환불정책
            </Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
