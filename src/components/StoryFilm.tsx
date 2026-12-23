"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { track } from "@vercel/analytics";
import { STORY_FILM } from "@/lib/story-film";

// 회사 이야기 애니메이션(83초) — 2026-12-21 대표 "홈페이지에 잘 배치해서 넣어줘. 근데 이야기했듯이 무겁지 않게".
// LiteYouTube와 같은 방식: 누르기 전에는 표지 그림 한 장만 받고, 영상 주소는 누른 순간에만 붙인다(preload none + src 없음).
// <video>를 미리 두고 누른 그 자리에서 play()를 부른다 — 누른 뒤 새로 그리면 아이폰이 소리 있는 재생을 막는다.
export default function StoryFilm({ place, sizes }: { place: string; sizes: string }) {
  const video = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);

  const play = () => {
    const v = video.current;
    if (!v) return;
    v.src = STORY_FILM.src;
    v.play().catch(() => {}); // 막히면 재생 막대가 보이니 거기서 누른다
    v.focus();
    setPlaying(true);
    track("video_play", { id: "company-story", place });
  };

  return (
    <figure className="m-0">
      <div className="group relative aspect-video overflow-hidden rounded-2xl bg-navy">
        <video
          ref={video}
          controls={playing}
          playsInline
          preload="none"
          tabIndex={playing ? 0 : -1}
          aria-label={STORY_FILM.title}
          className="absolute inset-0 h-full w-full"
        />
        {!playing && (
          <button
            type="button"
            onClick={play}
            aria-label={`재생: ${STORY_FILM.title}(${STORY_FILM.seconds}초)`}
            className="absolute inset-0 block h-full w-full focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-inset focus-visible:ring-teal"
          >
            <Image
              src={STORY_FILM.poster}
              alt=""
              fill
              sizes={sizes}
              className="object-cover transition duration-500 group-hover:scale-[1.02] motion-reduce:transition-none"
            />
            <span
              aria-hidden
              className="absolute bottom-4 right-4 flex h-14 w-14 items-center justify-center rounded-full bg-white/95 text-teal-700 transition group-hover:bg-white motion-reduce:transition-none sm:bottom-5 sm:right-5 sm:h-16 sm:w-16"
            >
              <svg viewBox="0 0 24 24" className="ml-0.5 h-7 w-7" fill="currentColor">
                <path d="M8 5v14l11-7z" />
              </svg>
            </span>
          </button>
        )}
      </div>
      <figcaption className="mt-3 break-keep text-[13px] leading-relaxed text-ink-soft">
        그림과 내레이션은 AI로 만들었습니다. 앨범 속 사진은 퍼블릭아이디의 실제 시공 현장입니다.
      </figcaption>
    </figure>
  );
}
