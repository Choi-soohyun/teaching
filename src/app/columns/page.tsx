import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { Container, formatDate } from "@/components/ui";
import { getColumns } from "@/lib/data";
import { buildMetadata } from "@/lib/seo/metadata";

export const metadata = buildMetadata({
  title: "칼럼",
  description: "실무에 바로 쓰는 글을 올려요. 궁금한 질문에 결론부터 답합니다.",
  path: "/columns",
});

export default async function ColumnsPage() {
  const columns = await getColumns();
  return (
    <Container className="flex max-w-[760px] flex-col gap-4 py-6 md:py-12">
      <Breadcrumbs items={[{ name: "칼럼", path: "/columns" }]} />
      <h1 className="text-[26px] font-extrabold tracking-tight md:text-[36px]">칼럼</h1>
      <p className="text-[16px] text-ink-3">실무에 바로 쓰는 글을 올려요.</p>
      <ul className="mt-2">
        {columns.map((c) => (
          <li key={c.slug} className="border-b border-surface">
            <Link href={`/columns/${c.slug}`} className="flex flex-col gap-2 py-5">
              <strong className="text-[17px] leading-snug">{c.title}</strong>
              <span className="line-clamp-2 text-[15px] text-ink-3">{c.answer}</span>
              <span className="text-[13px] text-ink-4">
                {c.category} · <time dateTime={c.publishedAt}>{formatDate(c.publishedAt)}</time>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </Container>
  );
}
