import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { BuyBar } from "@/components/BuyBar";
import { FaqSection } from "@/components/FaqSection";
import { JsonLd } from "@/components/JsonLd";
import { SectionTitle, formatDate } from "@/components/ui";
import { getLive, getProducts, hrefFor } from "@/lib/data";
import { liveEventLd } from "@/lib/seo/jsonld";
import { buildMetadata } from "@/lib/seo/metadata";

export async function generateStaticParams() {
  return (await getProducts("live")).map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/lives/[slug]">): Promise<Metadata> {
  const live = await getLive((await params).slug);
  if (!live) return {};
  return buildMetadata({
    title: live.title,
    description: `${formatDate(live.startAt, true)} 온라인 라이브. ${live.summary}`.slice(0, 155),
    path: hrefFor(live),
    image: live.thumbnail,
  });
}

export default async function LivePage({ params }: PageProps<"/lives/[slug]">) {
  const live = await getLive((await params).slug);
  if (!live) notFound();

  return (
    <article className="mx-auto flex w-full max-w-[760px] flex-col pb-32">
      <JsonLd data={liveEventLd(live)} />
      <header className="flex flex-col gap-2.5 px-6 pt-6 pb-6">
        <Breadcrumbs items={[{ name: "라이브 미팅", path: "/products/live" }, { name: live.title, path: hrefFor(live) }]} />
        <span className="text-[14px] font-medium text-ink-3">라이브 미팅 · Zoom</span>
        <h1 className="text-[26px] font-extrabold leading-snug tracking-tight md:text-[34px]">{live.title}</h1>
        <p className="text-[16px] text-ink-2">
          <time dateTime={live.startAt}>{formatDate(live.startAt, true)}</time> · {live.durationMin}분
        </p>
      </header>

      <section aria-label="신청 현황" className="mx-5 flex flex-col gap-2 rounded-[var(--radius-card)] bg-surface-2 p-5">
        <p className="text-[15px]">
          정원 <strong>{live.capacity}명</strong>
        </p>
        {/* 잔여석·카운트다운은 DB 연동 후 실시간 값으로 표시 */}
      </section>

      <section aria-labelledby="agenda" className="flex flex-col gap-3 px-6 py-8">
        <SectionTitle id="agenda">이런 걸 다뤄요</SectionTitle>
        <p className="text-[16px] leading-relaxed text-ink-2">{live.description}</p>
        <ul className="flex flex-col gap-2 text-[16px]">
          {live.agenda.map((a) => (
            <li key={a}>· {a}</li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="how" className="flex flex-col gap-2 px-6 pb-8 text-[15px] text-ink-3">
        <SectionTitle id="how">참여 방법</SectionTitle>
        <p>1. 결제하면 개인 참가 링크가 이메일·알림톡으로 와요.</p>
        <p>2. 하루 전, 1시간 전에 알림을 보내드려요.</p>
        <p>3. 녹화본은 내 강의실에서 다시 볼 수 있어요.</p>
      </section>

      <div className="px-6">
        <FaqSection faqs={live.faqs} />
      </div>

      <BuyBar product={live} label="자리 예약하기" />
    </article>
  );
}
