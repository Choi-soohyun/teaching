import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/config/site";

/** 회원·결제·관리자 영역은 크롤링 차단 (각 페이지에도 noindex 메타를 함께 건다). */
const PRIVATE_PATHS = ["/admin", "/my", "/learn", "/checkout", "/login", "/api"];

/** 공개 영역을 AI 검색에 노출(GEO)하기 위해 명시적으로 허용하는 AI 크롤러 */
const AI_CRAWLERS = [
  "GPTBot",
  "OAI-SearchBot",
  "ChatGPT-User",
  "ClaudeBot",
  "Claude-SearchBot",
  "Claude-User",
  "PerplexityBot",
  "Perplexity-User",
  "Google-Extended",
  "Applebot-Extended",
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", allow: "/", disallow: PRIVATE_PATHS },
      { userAgent: AI_CRAWLERS, allow: "/", disallow: PRIVATE_PATHS },
    ],
    sitemap: absoluteUrl("/sitemap.xml"),
    host: absoluteUrl("/"),
  };
}
