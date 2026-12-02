/**
 * 데이터 접근 계층. 페이지는 이 함수들만 사용한다.
 * 지금은 샘플 데이터를 읽고, DB 연동 단계에서 내부 구현만 Supabase(Drizzle) 조회로 바꾼다.
 */
import { columns, courses, ebooks, lives, reviews } from "./sample";
import type { Product, ProductType } from "./types";

export * from "./types";

export const productPath: Record<ProductType, string> = {
  course: "/courses",
  ebook: "/ebooks",
  live: "/lives",
};

export const productTypeLabel: Record<ProductType, string> = {
  course: "동영상 강의",
  ebook: "전자책",
  live: "라이브 미팅",
};

export function hrefFor(product: Pick<Product, "type" | "slug">) {
  return `${productPath[product.type]}/${product.slug}`;
}

export async function getProducts(type?: ProductType): Promise<Product[]> {
  const all: Product[] = [...courses, ...ebooks, ...lives];
  return type ? all.filter((p) => p.type === type) : all;
}

export async function getCourse(slug: string) {
  return courses.find((c) => c.slug === slug) ?? null;
}
export async function getEbook(slug: string) {
  return ebooks.find((e) => e.slug === slug) ?? null;
}
export async function getLive(slug: string) {
  return lives.find((l) => l.slug === slug) ?? null;
}

export async function getProductBySlug(slug: string) {
  return (await getProducts()).find((p) => p.slug === slug) ?? null;
}

export async function getColumns() {
  return [...columns].sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
}
export async function getColumn(slug: string) {
  return columns.find((c) => c.slug === slug) ?? null;
}

export async function getReviews(productSlug?: string) {
  return productSlug ? reviews.filter((r) => r.productSlug === productSlug) : reviews;
}
