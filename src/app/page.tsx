import Link from "next/link";
import { ProductCard } from "@/components/ProductCard";
import { Badge, ButtonLink, Container, SectionTitle, formatDate } from "@/components/ui";
import { siteConfig } from "@/config/site";
import { getColumns, getProducts, getReviews, productTypeLabel, type ProductType } from "@/lib/data";
import { buildMetadata } from "@/lib/seo/metadata";

export const metadata = buildMetadata({
  title: siteConfig.name,
  description: siteConfig.description,
  path: "/",
});

const categories: { type: ProductType; desc: string }[] = [
  { type: "course", desc: "언제 어디서든 내 속도로" },
  { type: "ebook", desc: "핵심만 담은 실전 가이드" },
  { type: "live", desc: "실시간으로 묻고 답해요" },
];

export default async function HomePage() {
  const [products, columns, reviews] = await Promise.all([getProducts(), getColumns(), getReviews()]);

  return (
    <>
      <Container className="flex flex-col items-center gap-10 py-10 md:flex-row md:gap-14 md:py-24">
        <div className="flex flex-1 flex-col gap-4 md:gap-5">
          <div>
            <Badge>신규 강의 오픈</Badge>
          </div>
          <h1 className="text-[28px] font-extrabold leading-[1.38] tracking-tight md:text-[48px] md:leading-[1.3]">
            [핵심 가치 제안을
            <br />
            두 줄로 담아보세요]
          </h1>
          <p className="text-[16px] leading-relaxed text-ink-3 md:text-[19px]">{siteConfig.description}</p>
          <div className="mt-2 flex flex-wrap gap-3">
            <ButtonLink href="/products/course">대표 강의 보기</ButtonLink>
            <ButtonLink href="#lead" variant="secondary">
              무료 자료 받기
            </ButtonLink>
          </div>
        </div>
        <div className="aspect-video w-full flex-1 rounded-[24px] bg-surface md:aspect-[4/3] md:rounded-[32px]" />
      </Container>

      <section className="bg-surface-2 py-12 md:py-22">
        <Container className="flex flex-col gap-6 md:gap-8">
          <SectionTitle>무엇을 배워볼까요?</SectionTitle>
          <div className="grid gap-3 md:grid-cols-3 md:gap-5">
            {categories.map((c) => (
              <Link
                key={c.type}
                href={`/products/${c.type}`}
                className="flex items-center gap-4 rounded-[var(--radius-card)] bg-white p-5 md:flex-col md:items-start md:p-8"
              >
                <span className="flex h-13 w-13 items-center justify-center rounded-2xl bg-primary-soft text-[22px] font-bold text-primary-strong md:h-14 md:w-14">
                  {productTypeLabel[c.type].slice(0, 1)}
                </span>
                <span className="flex flex-col gap-1">
                  <strong className="text-[17px] md:text-[22px]">{productTypeLabel[c.type]}</strong>
                  <span className="text-[14px] text-ink-3 md:text-[16px]">{c.desc}</span>
                </span>
              </Link>
            ))}
          </div>
        </Container>
      </section>

      <Container className="flex flex-col gap-6 py-12 md:gap-8 md:py-22">
        <SectionTitle>지금 판매 중</SectionTitle>
        <div className="grid grid-cols-2 gap-x-3 gap-y-8 md:grid-cols-3 md:gap-6">
          {products.map((p) => (
            <ProductCard key={p.slug} product={p} />
          ))}
        </div>
      </Container>

      {reviews.length > 0 && (
        <Container className="flex flex-col gap-6 pb-12 md:pb-22">
          <SectionTitle>먼저 들은 분들의 이야기</SectionTitle>
          <div className="grid gap-4 md:grid-cols-3">
            {reviews.slice(0, 3).map((r) => (
              <figure key={r.author + r.createdAt} className="flex flex-col gap-3 rounded-[var(--radius-card)] bg-surface-2 p-6">
                <span aria-label={`별점 ${r.rating}점`} className="tracking-widest text-primary">
                  {"★".repeat(r.rating)}
                </span>
                <blockquote className="text-[16px] leading-relaxed">{r.body}</blockquote>
                <figcaption className="text-[13px] text-ink-4">{r.author}</figcaption>
              </figure>
            ))}
          </div>
        </Container>
      )}

      <Container className="flex flex-col gap-4 pb-12 md:pb-22">
        <div className="flex items-center justify-between">
          <SectionTitle>칼럼</SectionTitle>
          <Link href="/columns" className="py-2 text-[15px] font-medium text-ink-3">
            전체보기
          </Link>
        </div>
        <ul className="grid gap-2 md:grid-cols-3 md:gap-6">
          {columns.slice(0, 3).map((c) => (
            <li key={c.slug}>
              <Link href={`/columns/${c.slug}`} className="flex flex-col gap-1.5 py-3">
                <strong className="text-[16px] leading-snug md:text-[18px]">{c.title}</strong>
                <span className="text-[13px] text-ink-4">
                  {c.category} · <time dateTime={c.publishedAt}>{formatDate(c.publishedAt)}</time>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </Container>

      <Container className="pb-14 md:pb-22">
        <section
          id="lead"
          aria-labelledby="lead-title"
          className="flex flex-col gap-6 rounded-[24px] bg-primary-soft p-6 md:flex-row md:items-end md:justify-between md:rounded-[32px] md:p-12"
        >
          <div className="flex flex-col gap-2">
            <h2 id="lead-title" className="text-[19px] font-bold md:text-[28px] md:font-extrabold">
              무료 자료부터 받아보세요
            </h2>
            <p className="text-[15px] text-ink-2 md:text-[17px]">[전자책 샘플 / 미리보기 강의]를 메일로 보내드려요</p>
          </div>
          {/* 이메일 구독 처리(Resend)는 알림 단계에서 연결한다 */}
          <form className="flex flex-col gap-2 md:flex-row md:items-end" action="#">
            <label className="flex flex-col gap-1.5 text-[13px] font-medium text-ink-2">
              이메일
              <input
                type="email"
                name="email"
                required
                placeholder="name@example.com"
                className="h-13 rounded-[14px] bg-white px-4 text-[16px] md:h-14 md:w-72"
              />
            </label>
            <button type="submit" className="h-14 rounded-[var(--radius-button)] bg-primary px-7 text-[17px] font-bold text-white">
              무료로 받기
            </button>
          </form>
        </section>
      </Container>
    </>
  );
}
