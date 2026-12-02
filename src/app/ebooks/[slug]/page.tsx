import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { BuyBar } from "@/components/BuyBar";
import { FaqSection } from "@/components/FaqSection";
import { JsonLd } from "@/components/JsonLd";
import { SectionTitle, buttonClass } from "@/components/ui";
import { getEbook, getProducts, hrefFor } from "@/lib/data";
import { bookLd } from "@/lib/seo/jsonld";
import { buildMetadata } from "@/lib/seo/metadata";

export async function generateStaticParams() {
  return (await getProducts("ebook")).map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/ebooks/[slug]">): Promise<Metadata> {
  const ebook = await getEbook((await params).slug);
  if (!ebook) return {};
  return buildMetadata({
    title: ebook.title,
    description: `${ebook.summary} ${ebook.description}`.slice(0, 155),
    path: hrefFor(ebook),
    image: ebook.thumbnail,
  });
}

export default async function EbookPage({ params }: PageProps<"/ebooks/[slug]">) {
  const ebook = await getEbook((await params).slug);
  if (!ebook) notFound();

  return (
    <article className="mx-auto flex w-full max-w-[760px] flex-col pb-32">
      <JsonLd data={bookLd(ebook)} />
      <div className="flex justify-center bg-surface py-8">
        <div className="aspect-[3/4] w-40 rounded-lg bg-line shadow-sm" aria-hidden="true" />
      </div>

      <header className="flex flex-col gap-2.5 px-6 pt-6 pb-6">
        <Breadcrumbs items={[{ name: "전자책", path: "/products/ebook" }, { name: ebook.title, path: hrefFor(ebook) }]} />
        <h1 className="text-[26px] font-extrabold leading-snug tracking-tight md:text-[34px]">{ebook.title}</h1>
        <p className="text-[16px] leading-relaxed text-ink-3">
          {ebook.summary} · PDF {ebook.pages}쪽
        </p>
      </header>

      <section aria-labelledby="toc" className="flex flex-col gap-3 px-6 pb-8">
        <SectionTitle id="toc">목차</SectionTitle>
        <ol className="flex flex-col gap-2.5 text-[16px]">
          {ebook.toc.map((t, i) => (
            <li key={i}>
              {i + 1}. {t}
            </li>
          ))}
        </ol>
      </section>

      <section className="mx-5 flex flex-col gap-3 rounded-[var(--radius-card)] bg-primary-soft p-6">
        <h2 className="text-[18px] font-bold">샘플 먼저 읽어보기</h2>
        <p className="text-[15px] text-ink-2">이메일을 남기면 1장을 무료로 보내드려요.</p>
        {/* 리드 수집(Resend 연동)은 알림 단계에서 연결 */}
        <a href="#" className={buttonClass("primary", "md")}>
          무료 샘플 받기
        </a>
      </section>

      <section aria-labelledby="usage" className="flex flex-col gap-2 px-6 py-8 text-[15px] text-ink-3">
        <SectionTitle id="usage">구매 후 이용 안내</SectionTitle>
        <p>· 결제 후 내 강의실에서 바로 내려받을 수 있어요.</p>
        <p>· 파일에는 구매자 정보가 워터마크로 들어가요.</p>
        <p>· 내려받은 뒤에는 청약철회가 제한돼요.</p>
      </section>

      <div className="px-6">
        <FaqSection faqs={ebook.faqs} />
      </div>

      <BuyBar product={ebook} label="구매하기" />
    </article>
  );
}
