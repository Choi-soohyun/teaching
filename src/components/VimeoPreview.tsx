"use client";

import { useState } from "react";

/**
 * Vimeo 미리보기 (지연 로드).
 * 처음엔 가벼운 버튼만 그리고, 누르면 iframe을 넣는다 → LCP·INP 보호.
 * 유료 레슨 플레이어는 이 컴포넌트를 쓰지 않고, 수강권 확인 후 별도 플레이어에서 렌더링한다.
 */
export function VimeoPreview({ vimeoId, title }: { vimeoId?: string; title: string }) {
  const [playing, setPlaying] = useState(false);

  if (playing && vimeoId) {
    return (
      <div className="relative aspect-video overflow-hidden rounded-[24px] bg-ink">
        <iframe
          src={`https://player.vimeo.com/video/${vimeoId}?autoplay=1&dnt=1`}
          title={`${title} 미리보기`}
          allow="autoplay; fullscreen; picture-in-picture"
          allowFullScreen
          className="absolute inset-0 h-full w-full"
        />
      </div>
    );
  }

  return (
    <button
      type="button"
      onClick={() => setPlaying(true)}
      disabled={!vimeoId}
      aria-label={`${title} 미리보기 재생`}
      className="relative flex aspect-video w-full items-center justify-center rounded-[24px] bg-ink"
    >
      <span className="flex h-16 w-16 items-center justify-center rounded-full bg-white/20">
        <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="#fff">
          <path d="M8 5v14l11-7z" />
        </svg>
      </span>
      <span className="absolute bottom-3.5 left-4 rounded-md bg-black/40 px-2 py-1 text-[13px] font-bold text-white">
        {vimeoId ? "무료 미리보기" : "미리보기 준비 중"}
      </span>
    </button>
  );
}
