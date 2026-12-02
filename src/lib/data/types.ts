export type ProductType = "course" | "ebook" | "live";

export interface Faq {
  question: string;
  answer: string;
}

interface ProductBase {
  slug: string;
  type: ProductType;
  title: string;
  summary: string;
  description: string;
  /** 정가(원) */
  listPrice: number;
  /** 판매가(원) */
  price: number;
  thumbnail: string;
  publishedAt: string;
  updatedAt: string;
  faqs: Faq[];
}

export interface Lesson {
  title: string;
  /** Vimeo 영상 ID */
  vimeoId?: string;
  durationSec: number;
  isPreview: boolean;
}

export interface Section {
  title: string;
  lessons: Lesson[];
}

export interface Course extends ProductBase {
  type: "course";
  accessDays: number;
  /** Vimeo 영상 ID (무료 미리보기). 유료 레슨은 수강권 확인 후에만 렌더링한다. */
  previewVimeoId?: string;
  audience: string[];
  sections: Section[];
}

export interface Ebook extends ProductBase {
  type: "ebook";
  pages: number;
  toc: string[];
}

export interface Live extends ProductBase {
  type: "live";
  startAt: string;
  durationMin: number;
  capacity: number;
  agenda: string[];
}

export type Product = Course | Ebook | Live;

export interface Column {
  slug: string;
  title: string;
  /** AEO/GEO: 본문 첫머리에 보여줄 한 줄 결론 */
  answer: string;
  keyPoints: string[];
  category: string;
  thumbnail?: string;
  /** Markdown 본문 (## 소제목 단위로 목차 생성) */
  body: string;
  sources: { title: string; url: string }[];
  faqs: Faq[];
  relatedProductSlugs: string[];
  publishedAt: string;
  updatedAt: string;
}

export interface Review {
  productSlug: string;
  author: string;
  rating: number;
  body: string;
  createdAt: string;
}
