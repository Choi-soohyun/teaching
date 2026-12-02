/**
 * 샘플 데이터. 화면·SEO 동작 확인용이며 실제 상품·글로 교체해야 한다.
 * DB 연동 후에는 src/lib/data/index.ts 의 함수가 Supabase를 읽도록 바꾸고 이 파일은 시드용으로만 쓴다.
 */
import type { Column, Course, Ebook, Live, Review } from "./types";

const commonFaqs = [
  {
    question: "환불은 어떻게 하나요?",
    answer: "[환불 규정을 한두 문장으로 적어주세요. 예: 결제 후 N일 이내, 수강 이력이 없으면 전액 환불돼요.]",
  },
];

export const courses: Course[] = [
  {
    slug: "sample-course",
    type: "course",
    title: "[강의 제목]",
    summary: "[이 강의를 마치면 할 수 있게 되는 것]",
    description: "[강의 소개 2~3문장]",
    listPrice: 0,
    price: 0,
    thumbnail: "/placeholder.svg",
    publishedAt: "2026-12-01",
    updatedAt: "2026-12-01",
    accessDays: 365,
    audience: ["[대상 1]", "[대상 2]", "[대상 3]"],
    sections: [
      {
        title: "[섹션명]",
        lessons: [
          { title: "[레슨명]", durationSec: 600, isPreview: true },
          { title: "[레슨명]", durationSec: 720, isPreview: false },
        ],
      },
      {
        title: "[섹션명]",
        lessons: [{ title: "[레슨명]", durationSec: 900, isPreview: false }],
      },
    ],
    faqs: [
      { question: "수강 기간은 얼마나 되나요?", answer: "결제일로부터 365일 동안 무제한으로 볼 수 있어요." },
      { question: "모바일로도 볼 수 있나요?", answer: "네, 휴대폰·태블릿·PC 어디서든 볼 수 있어요." },
      ...commonFaqs,
    ],
  },
];

export const ebooks: Ebook[] = [
  {
    slug: "sample-ebook",
    type: "ebook",
    title: "[전자책 제목]",
    summary: "[한 줄 요약]",
    description: "[전자책 소개 2~3문장]",
    listPrice: 0,
    price: 0,
    thumbnail: "/placeholder.svg",
    publishedAt: "2026-12-01",
    updatedAt: "2026-12-01",
    pages: 100,
    toc: ["[챕터명]", "[챕터명]", "[챕터명]"],
    faqs: [
      { question: "어떤 형식인가요?", answer: "PDF 파일로 제공되며 구매 후 내 강의실에서 바로 내려받을 수 있어요." },
      ...commonFaqs,
    ],
  },
];

export const lives: Live[] = [
  {
    slug: "sample-live",
    type: "live",
    title: "[라이브 주제]",
    summary: "[라이브에서 다룰 내용 한 줄]",
    description: "[라이브 소개 2~3문장]",
    listPrice: 0,
    price: 0,
    thumbnail: "/placeholder.svg",
    publishedAt: "2026-12-01",
    updatedAt: "2026-12-01",
    startAt: "2027-01-15T20:00:00+09:00",
    durationMin: 90,
    capacity: 100,
    agenda: ["[다룰 내용 1]", "[다룰 내용 2]", "[Q&A]"],
    faqs: [
      { question: "어떻게 참여하나요?", answer: "결제하면 개인 참가 링크를 이메일과 알림톡으로 보내드려요." },
      { question: "다시 볼 수 있나요?", answer: "녹화본을 내 강의실에서 일정 기간 다시 볼 수 있어요." },
      ...commonFaqs,
    ],
  },
];

export const columns: Column[] = [
  {
    slug: "sample-column",
    title: "[~하려면 어떻게 해야 하나요?]",
    answer: "[질문에 대한 한두 문장짜리 결론. AI 검색이 그대로 인용할 수 있게 쓴다.]",
    keyPoints: ["[핵심 1]", "[핵심 2]", "[핵심 3]"],
    category: "[카테고리]",
    body: [
      "## [첫 번째 질문형 소제목]",
      "",
      "[본문 문단]",
      "",
      "## [두 번째 소제목]",
      "",
      "[본문 문단]",
    ].join("\n"),
    sources: [{ title: "[출처 이름]", url: "https://example.com" }],
    faqs: [{ question: "[자주 묻는 질문]", answer: "[답변]" }],
    relatedProductSlugs: ["sample-course"],
    publishedAt: "2026-12-01",
    updatedAt: "2026-12-01",
  },
];

/** 실제 후기만 넣는다. 가짜 후기·평점은 검색엔진 정책 위반이다. */
export const reviews: Review[] = [];
