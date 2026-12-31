"use client";

import Link from "next/link";
import Image from "next/image";
import dynamic from "next/dynamic";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/cn";
import { site } from "@/lib/site";

// 열기 전엔 null만 그리는 컴포넌트(검색 색인 8KB 포함)라 모든 페이지 첫 번들에서 뺀다(2026-09-28)
const SearchDialog = dynamic(() => import("@/components/SearchDialog"), { ssr: false });

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  // 홈 첫 화면(밤의 광장, [data-over="dark"]) 위에 있는 동안은 바탕이 비치고 글이 희다(2026-12-31). 메뉴를 열면 흰 머리로 돌아온다.
  // 버셀이 홈을 10분마다 다시 구울 때는 주소를 "/index"로 준다 — "/"만 보면 다시 구운 판의 머리가 흰 바탕으로 나갔다(2026-12-31, 배포 직후엔 멀쩡해 못 봤다).
  const path = usePathname();
  const home = path === "/" || path === "/index";
  const [past, setPast] = useState(false);
  const [open, setOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  // 모바일 메뉴 링크는 처음 열 때 그린다(2026-11-04 성능 H3). 닫힌 서랍은 invisible(=화면 안 영역)이라
  // 그 안의 <Link> 20여 개가 매 페이지 첫 로드에 전부 프리페치됐다(휴대폰 RSC 요청 ~45건·JS 청크 ~15개).
  // 데스크톱 nav(display:none → 관측 안 됨)가 같은 링크를 HTML에 그대로 두므로 크롤러가 보는 링크는 같다.
  const [menuMounted, setMenuMounted] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const menuBtnRef = useRef<HTMLButtonElement>(null);
  const searchOpenRef = useRef(false);
  useEffect(() => {
    searchOpenRef.current = searchOpen;
  }, [searchOpen]);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 8);
      const dark = document.querySelector('[data-over="dark"]');
      setPast(!!dark && dark.getBoundingClientRect().bottom < 69);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [home]);

  // 검색 단축키 — Ctrl/Cmd+K, 그리고 입력 필드 밖에서의 '/'
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const inField =
        e.target instanceof HTMLElement &&
        (e.target.tagName === "INPUT" ||
          e.target.tagName === "TEXTAREA" ||
          e.target.isContentEditable);
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearchOpen((v) => !v);
      } else if (e.key === "/" && !inField) {
        e.preventDefault();
        setSearchOpen(true);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    // 메뉴가 열린 동안 우측 하단 도우미 버튼을 숨긴다(globals.css body[data-menu="open"]) — 메뉴 줄을 덮지 않게
    if (open) document.body.dataset.menu = "open";
    else delete document.body.dataset.menu;
    // 열린 메뉴는 화면 전체를 덮는다 — Tab이 뒤 본문(가려진 곳)으로 새면 포커스가 안 보인다(WCAG 2.4.11).
    // 헤더(로고·검색·닫기·메뉴 항목) 안에서만 돌게 묶고, Esc로 닫으면 햄버거로 포커스를 돌려준다(2026-11-04 키보드 점검)
    const onKey = (e: KeyboardEvent) => {
      if (searchOpenRef.current) return; // 검색창이 위에 떠 있으면 Esc·Tab은 검색창 몫
      if (e.key === "Escape") {
        setOpen(false);
        menuBtnRef.current?.focus();
        return;
      }
      if (e.key !== "Tab" || !headerRef.current) return;
      const items = [
        ...headerRef.current.querySelectorAll<HTMLElement>("a[href], button:not([disabled]), input"),
      ].filter((el) => el.offsetParent !== null); // 화면에 보이는 것만(데스크톱 전용 버튼 제외)
      if (items.length === 0) return;
      const first = items[0];
      const last = items[items.length - 1];
      const inside = headerRef.current.contains(document.activeElement);
      if (e.shiftKey && (document.activeElement === first || !inside)) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && (document.activeElement === last || !inside)) {
        e.preventDefault();
        first.focus();
      }
    };
    if (open) window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      delete document.body.dataset.menu;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const over = home && !past && !open;

  return (
    <header
      ref={headerRef}
      className={cn(
        "sticky top-0 z-50 transition-all duration-300 print:static",
        over
          ? "border-b border-transparent bg-transparent text-white"
          : scrolled
          ? "border-b border-line bg-white shadow-sm"
          : "border-b border-transparent bg-white",
      )}
    >
      <div className="h-1 w-full bg-arch" />
      <div className="mx-auto flex h-16 w-full max-w-[1200px] items-center justify-between px-5 sm:px-8">
        <Link
          href="/"
          aria-label={site.name}
          className="flex min-h-11 shrink-0 items-center"
          onClick={() => setOpen(false)}
        >
          {/* 2026-11-04 성능(H3): 원본 PNG(480px·27KB) → 최적화 WebP(표시 폭 ~102px에 맞춘 srcset, 휴대폰 ~10KB). 모든 페이지 공통 */}
          <Image src={over ? "/logo-white.png" : "/logo.png"} alt={site.name} width={480} height={142} sizes="102px" loading="eager" fetchPriority="high" className="h-7 w-auto sm:h-[30px]" />
        </Link>

        <nav aria-label="주 메뉴" className="hidden items-center gap-9 lg:flex">
          {site.nav.map((n) => (
            <div key={n.href} className="group relative">
              <Link
                href={n.href}
                className={cn(
                  "link-underline text-[15px] transition-colors",
                  // 주종목(12-05 맨 앞 칸) — 오른쪽 버튼을 없앤 대신 글자색으로 구분한다
                  over
                    ? n.href === "/os" ? "font-semibold text-[#d8e64a] hover:text-white" : "font-medium text-white/90 hover:text-white"
                    : n.href === "/os" ? "font-semibold text-teal-700 hover:text-teal" : "font-medium text-ink-soft hover:text-ink",
                )}
              >
                {n.label}
              </Link>
              {/* 드롭다운 — 모르면 못 찾던 하위 페이지 노출(대표 지적 08-26). pt-2가 호버 다리 역할 */}
              <div className="invisible absolute left-1/2 top-full -translate-x-1/2 pt-2 opacity-0 transition-all duration-150 group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
                <div className="min-w-[176px] rounded-2xl border border-line bg-white p-2 shadow-lg">
                  {n.children.map((c) => (
                    <Link
                      key={c.href}
                      href={c.href}
                      prefetch={c.href === "/diorama" || c.href === "/os/demo" ? false : undefined}
                      className="block whitespace-nowrap rounded-lg px-3 py-2 text-sm text-ink-soft transition-colors hover:bg-cloud hover:text-ink"
                    >
                      {c.label}
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </nav>

        <div className="hidden items-center gap-2 lg:flex print:hidden">
          <button
            type="button"
            onClick={() => setSearchOpen(true)}
            aria-label="사이트 검색 (Ctrl+K)"
            title="검색 (Ctrl+K)"
            className={cn("inline-flex h-10 w-10 items-center justify-center rounded-full transition", over ? "text-white hover:bg-white/15" : "text-ink-soft hover:bg-cloud hover:text-ink")}
          >
            <svg aria-hidden viewBox="0 0 20 20" className="h-[18px] w-[18px]" fill="none" stroke="currentColor" strokeWidth="1.8">
              <circle cx="9" cy="9" r="6" />
              <path d="m13.5 13.5 3.5 3.5" strokeLinecap="round" />
            </svg>
          </button>
          {/* 2026-11-17 버튼 4개 → 2개(design.md §7 nav-bar "주 액션 navy + 보조 1개"). 첫 화면에서 누를 것이 9개(헤더 4·히어로 2·질문창·칩·도우미)라
              어느 것도 주 행동으로 읽히지 않았다. 3D 월드 = 푸터·/about 맨 아래 링크(12-04 헤더에서 내림), 견적 = 제품 메뉴 끝·히어로 칩·도우미, 상담·견적 문의 = 이 버튼 하나. */}
          {/* 2026-12-05 주종목 우리회사OS는 메뉴 맨 앞 칸으로 옮겼다(대표 "응") — 여기 있던 버튼은 같은 길이 둘이 되어 없앰 */}
          <Link
            href="/contact"
            className={cn("inline-flex h-10 items-center justify-center rounded-full px-5 text-sm font-semibold transition", over ? "bg-white text-navy hover:bg-teal-100" : "bg-navy text-white hover:bg-teal")}
          >
            상담·견적
          </Link>
        </div>

        <div className="flex items-center gap-1 lg:hidden print:hidden">
        {/* 2026-12-23 데스크톱에만 있던 '상담·견적'을 휴대폰 머리에도 — 보이는 높이 36px, 누르는 높이 44px */}
        <Link href="/contact" onClick={() => setOpen(false)} className="group flex h-11 items-center">
          <span className={cn("inline-flex h-9 items-center whitespace-nowrap rounded-full px-3.5 text-[13px] font-semibold transition", over ? "bg-white text-navy" : "bg-teal-700 text-white group-hover:bg-teal")}>
            상담·견적
          </span>
        </Link>
        <button
          type="button"
          onClick={() => setSearchOpen(true)}
          aria-label="사이트 검색"
          className={cn("flex h-11 w-11 items-center justify-center", over ? "text-white" : "text-ink-soft")}
        >
          <svg aria-hidden viewBox="0 0 20 20" className="h-[18px] w-[18px]" fill="none" stroke="currentColor" strokeWidth="1.8">
            <circle cx="9" cy="9" r="6" />
            <path d="m13.5 13.5 3.5 3.5" strokeLinecap="round" />
          </svg>
        </button>
        <button
          ref={menuBtnRef}
          type="button"
          onClick={() => {
            setMenuMounted(true);
            setOpen((v) => !v);
          }}
          aria-label={open ? "메뉴 닫기" : "메뉴 열기"}
          aria-expanded={open}
          className="relative z-50 flex h-11 w-11 items-center justify-center lg:hidden"
        >
          <div className="flex flex-col gap-[5px]">
            <span
              className={cn(
                "block h-0.5 w-6 transition-transform",
                over ? "bg-white" : "bg-ink",
                open && "translate-y-[7px] rotate-45",
              )}
            />
            <span
              className={cn(
                "block h-0.5 w-6 transition-opacity",
                over ? "bg-white" : "bg-ink",
                open && "opacity-0",
              )}
            />
            <span
              className={cn(
                "block h-0.5 w-6 transition-transform",
                over ? "bg-white" : "bg-ink",
                open && "-translate-y-[7px] -rotate-45",
              )}
            />
          </div>
        </button>
        </div>
      </div>

      {/* Mobile drawer — `invisible` keeps the closed menu out of the tab order */}
      <div
        aria-hidden={!open}
        className={cn(
          "fixed inset-x-0 top-[68px] z-40 border-t border-line bg-white transition-all duration-300 lg:hidden",
          open
            ? "visible pointer-events-auto translate-y-0 opacity-100"
            : "invisible pointer-events-none -translate-y-2 opacity-0",
        )}
      >
        {menuMounted && (
        <nav aria-label="모바일 메뉴" className="flex max-h-[calc(100dvh-68px)] flex-col gap-1 overflow-y-auto overscroll-contain px-5 py-4 pb-8">
          {/* 2026-12-04 주종목·상담 버튼을 서랍 맨 위로 — 메뉴 20여 줄 맨 끝에 있어 휴대폰에서 안 보였다.
              shrink-0: 서랍(flex-col·max-h)이 화면보다 길면 두 버튼이 48px → 24px로 눌렸다(12-04 검수 실측) */}
          <Link
            href="/contact"
            onClick={() => setOpen(false)}
            className="mb-2 inline-flex h-12 shrink-0 items-center justify-center rounded-full bg-navy px-5 font-semibold text-white"
          >
            상담·견적 문의
          </Link>
          {site.nav.map((n) => (
            <div key={n.href}>
              <Link
                href={n.href}
                onClick={() => setOpen(false)}
                className={cn(
                  "flex items-center rounded-xl px-3 py-3 text-base hover:bg-cloud",
                  n.href === "/os" ? "font-bold text-teal-700" : "font-medium text-ink",
                )}
              >
                {n.href === "/os" ? "우리회사OS (AI 업무 시스템)" : n.label}
              </Link>
              <div className="grid grid-cols-2 gap-x-1 pb-1 pl-3">
                {n.children.map((c) => (
                  <Link
                    key={c.href}
                    href={c.href}
                    prefetch={c.href === "/diorama" || c.href === "/os/demo" ? false : undefined}
                    onClick={() => setOpen(false)}
                    className="flex min-h-11 items-center break-keep rounded-lg px-3 py-2 text-sm text-ink-soft hover:bg-cloud hover:text-ink"
                  >
                    {c.label}
                  </Link>
                ))}
              </div>
            </div>
          ))}
          <div className="mt-2 grid shrink-0 grid-cols-2 gap-2 border-t border-line pt-4">
            <a href={`tel:${site.tel}`} className="flex min-h-14 flex-col items-center justify-center rounded-xl border border-line text-ink">
              <span className="text-sm font-semibold">전화</span>
              <span className="font-display text-[13px] text-ink-soft">{site.tel}</span>
            </a>
            <a href={site.kakao} target="_blank" rel="noopener noreferrer" className="flex min-h-14 flex-col items-center justify-center rounded-xl border border-line text-ink">
              <span className="text-sm font-semibold">카카오톡</span>
              <span className="text-[13px] text-ink-soft">채널에서 상담</span>
            </a>
          </div>
        </nav>
        )}
      </div>

      <SearchDialog open={searchOpen} onClose={() => setSearchOpen(false)} />
    </header>
  );
}
