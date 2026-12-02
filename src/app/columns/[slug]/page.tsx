import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { FaqSection } from "@/components/FaqSection";
import { JsonLd } from "@/components/JsonLd";
import { ProductCard } from "@/components/ProductCard";
import { formatDate } from "@/components/ui";
import { siteConfig } from "@/config/site";
import { getColumn, getColumns, getProductBySlug } from "@/lib/data";
import { blogPostingLd } from "@/lib/seo/jsonld";
import { buildMetadata } from "@/lib/seo/metadata";

export async function generateStaticParams() {
  return (await getColumns()).map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: PageProps<"/columns/[slug]">): Promise<Metadata> {
  const column = await getColumn((await params).slug);
  if (!column) return {};
  return buildMetadata({
    title: column.title,
    description: column.answer.slice(0, 155),
    path: `/columns/${column.slug}`,
    image: column.thumbnail,
    type: "article",
    publishedTime: column.publishedAt,
    modifiedTime: column.updatedAt,
  });
}

/**
 * 본문 렌더러: "## 소제목"과 문단만 지원하는 최소 구현.
 * 관리자 에디터(Tiptap) 연동 시 저장된 HTML을 정제(sanitize)해서 렌더링하도록 교체한다.
 */
function parseBody(body: string) {
  return body
    .split(/\n{2,}/)
    .map((block) => block.trim())
    .filter(Boolean)
    .map((block, i) =>
      block.startsWith("## ")
        ? { kind: "h2" as const, text: block.slice(3), id: `s${i}` }
        : { kind: "p" as const, text: block, id: `p${i}` },
    );
}

export default async function ColumnPage({ params }: PageProps<"/columns/[slug]">) {
  const column = await getColumn((await params).slug);
  if (!column) notFound();
  const blocks = parseBody(column.body);
  const headings = blocks.filter((b) => b.kind === "h2");
  const related = (await Promise.all(column.relatedProductSlugs.map(getProductBySlug))).filter((p) => p !== null);

  return (
    <article className="mx-auto flex w-full max-w-[720px] flex-col gap-6 px-5 py-6 md:py-12">
      <JsonLd data={blogPostingLd(column)} />
      <Breadcrumbs items={[{ name: "칼럼", path: "/columns" }, { name: column.title, path: `/columns/${column.slug}` }]} />

      <header className="flex flex-col gap-3">
        <h1 className="text-[26px] font-extrabold leading-snug tracking-tight md:text-[36px]">{column.title}</h1>
        <p className="text-[13px] text-ink-4">
          <Link href="/about" rel="author" className="font-bold text-ink-3">
            {siteConfig.author.name}
          </Link>{" "}
          · 작성 <time dateTime={column.publishedAt}>{formatDate(column.publishedAt)}</time>
          {column.updatedAt !== column.publishedAt && (
            <>
              {" "}
              · 수정 <time dateTime={column.updatedAt}>{formatDate(column.updatedAt)}</time>
            </>
          )}
        </p>
      </header>

      {/* AEO/GEO: 결론 먼저. AI 검색이 가장 먼저 인용하는 영역 */}
      <section aria-label="요약" className="flex flex-col gap-3 rounded-[var(--radius-card)] bg-surface p-5 md:p-6">
        <p className="text-[17px] font-bold leading-relaxed">{column.answer}</p>
        <ul className="flex flex-col gap-1.5 text-[15px] text-ink-2">
          {column.keyPoints.map((k) => (
            <li key={k}>· {k}</li>
          ))}
        </ul>
      </section>

      {headings.length > 1 && (
        <nav aria-label="목차" className="flex flex-col gap-2 rounded-2xl border border-line p-5 text-[15px]">
          <strong>목차</strong>
          {headings.map((h) => (
            <a key={h.id} href={`#${h.id}`} className="text-ink-2 hover:text-primary-strong">
              {h.text}
            </a>
          ))}
        </nav>
      )}

      <div className="flex flex-col gap-4 text-[17px] leading-[1.8] text-ink-2">
        {blocks.map((b) =>
          b.kind === "h2" ? (
            <h2 key={b.id} id={b.id} className="mt-6 scroll-mt-24 text-[21px] font-bold leading-snug text-ink md:text-[24px]">
              {b.text}
            </h2>
          ) : (
            <p key={b.id}>{b.text}</p>
          ),
        )}
      </div>

      {column.sources.length > 0 && (
        <section aria-label="출처" className="flex flex-col gap-1.5 text-[14px] text-ink-3">
          <strong className="text-ink-2">출처</strong>
          {column.sources.map((s) => (
            <a key={s.url} href={s.url} rel="noopener" className="underline underline-offset-2">
              {s.title}
            </a>
          ))}
        </section>
      )}

      <FaqSection faqs={column.faqs} />

      {related.length > 0 && (
        <section aria-labelledby="related" className="flex flex-col gap-4 rounded-[var(--radius-card)] bg-surface-2 p-5 md:p-6">
          <h2 id="related" className="text-[18px] font-bold">
            이 주제를 더 깊게 배우고 싶다면
          </h2>
          <div className="grid grid-cols-2 gap-4">
            {related.map((p) => (
              <ProductCard key={p.slug} product={p} />
            ))}
          </div>
        </section>
      )}
    </article>
  );
}
