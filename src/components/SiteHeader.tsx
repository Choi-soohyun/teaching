import Link from "next/link";
import { siteConfig } from "@/config/site";
import { Container } from "./ui";

const nav = [
  { href: "/products/course", label: "강의" },
  { href: "/products/ebook", label: "전자책" },
  { href: "/products/live", label: "라이브" },
  { href: "/columns", label: "칼럼" },
  { href: "/about", label: "소개" },
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-30 border-b border-surface bg-white/95 backdrop-blur">
      <Container className="flex h-14 items-center justify-between gap-4 md:h-16">
        <Link href="/" className="text-[19px] font-extrabold tracking-tight text-ink md:text-[21px]">
          {siteConfig.name}
        </Link>
        <nav aria-label="주요 메뉴" className="flex items-center gap-1 overflow-x-auto">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="hidden whitespace-nowrap rounded-lg px-3 py-2 text-[15px] font-medium text-ink-2 hover:bg-surface md:block"
            >
              {item.label}
            </Link>
          ))}
          <Link
            href="/login"
            className="ml-1 whitespace-nowrap rounded-[10px] bg-primary-soft px-3.5 py-2 text-[15px] font-bold text-primary-strong"
          >
            로그인
          </Link>
        </nav>
      </Container>
      {/* 모바일: 가로 스크롤 메뉴 (햄버거 없이 크롤 가능한 링크 유지) */}
      <nav aria-label="모바일 메뉴" className="flex gap-1 overflow-x-auto px-3 pb-2 md:hidden">
        {nav.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="whitespace-nowrap rounded-full px-3 py-1.5 text-[14px] font-medium text-ink-3"
          >
            {item.label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
