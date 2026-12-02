import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { BuyBar } from "@/components/BuyBar";
import { FaqSection } from "@/components/FaqSection";
import { JsonLd } from "@/components/JsonLd";
import { VimeoPreview } from "@/components/VimeoPreview";
import { SectionTitle } from "@/components/ui";
import { siteConfig } from "@/config/site";
import { getCourse, getProducts, getReviews, hrefFor } from "@/lib/data";
import { courseLd, totalDurationSec } from "@/lib/seo/jsonld";
import { buildMetadata } from "@/lib/seo/metadata";

export async function generateStaticParams() {
  return (await getProducts("course")).map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/courses/[slug]">): Promise<Metadata> {
  const course = await getCourse((await params).slug);
  if (!course) return {};
  return buildMetadata({
    title: course.title,
    description: `${course.summary} ${course.description}`.slice(0, 155),
    path: hrefFor(course),
    image: course.thumbnail,
  });
}

function mmss(sec: number) {
  return `${Math.floor(sec / 60)}:${String(sec % 60).padStart(2, "0")}`;
}

export default async function CoursePage({ params }: PageProps<"/courses/[slug]">) {
  const course = await getCourse((await params).slug);
  if (!course) notFound();
  const reviews = await getReviews(course.slug);
  const lessonCount = course.sections.reduce((n, s) => n + s.lessons.length, 0);
  const hours = Math.round((totalDurationSec(course) / 3600) * 10) / 10;

  return (
    <article className="mx-auto flex w-full max-w-[760px] flex-col pb-32">
      <JsonLd data={courseLd(course, reviews)} />
      <div className="px-5 pt-4">
        <VimeoPreview vimeoId={course.previewVimeoId} title={course.title} />
      </div>

      <header className="flex flex-col gap-2.5 px-6 pt-6 pb-5">
        <Breadcrumbs items={[{ name: "동영상 강의", path: "/products/course" }, { name: course.title, path: hrefFor(course) }]} />
        <h1 className="text-[26px] font-extrabold leading-snug tracking-tight md:text-[34px]">{course.title}</h1>
        <p className="text-[16px] leading-relaxed text-ink-3">{course.summary}</p>
      </header>

      <dl className="mx-5 grid grid-cols-3 rounded-[var(--radius-card)] bg-surface-2 py-4 text-center">
        <div className="flex flex-col gap-1">
          <dt className="order-2 text-[13px] text-ink-3">후기</dt>
          <dd className="text-[18px] font-bold">{reviews.length}개</dd>
        </div>
        <div className="flex flex-col gap-1 border-x border-line">
          <dt className="order-2 text-[13px] text-ink-3">{hours}시간</dt>
          <dd className="text-[18px] font-bold">{lessonCount}강</dd>
        </div>
        <div className="flex flex-col gap-1">
          <dt className="order-2 text-[13px] text-ink-3">수강 기간</dt>
          <dd className="text-[18px] font-bold">{course.accessDays}일</dd>
        </div>
      </dl>

      <section aria-labelledby="audience" className="flex flex-col gap-3.5 px-6 py-8">
        <SectionTitle id="audience">이런 분께 추천해요</SectionTitle>
        <p className="text-[16px] leading-relaxed text-ink-2">{course.description}</p>
        <ul className="flex flex-col gap-3">
          {course.audience.map((a) => (
            <li key={a} className="flex gap-3 text-[16px]">
              <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#2272EB" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12l5 5 9-10" />
              </svg>
              {a}
            </li>
          ))}
        </ul>
      </section>

      <div className="h-3 bg-surface" />

      <section aria-labelledby="curriculum" className="flex flex-col gap-2 px-6 py-8">
        <SectionTitle id="curriculum">커리큘럼</SectionTitle>
        <ol className="mt-2 flex flex-col gap-2">
          {course.sections.map((s, si) => (
            <li key={si}>
              <details open={si === 0} className="rounded-2xl bg-surface-2 px-4.5 py-1">
                <summary className="flex cursor-pointer list-none justify-between py-3.5 text-[16px] font-bold">
                  <span>
                    {si + 1}. {s.title}
                  </span>
                  <span className="text-[14px] font-normal text-ink-3">{s.lessons.length}강</span>
                </summary>
                <ol className="flex flex-col gap-3 pb-4">
                  {s.lessons.map((l, li) => (
                    <li key={li} className="flex justify-between text-[15px]">
                      <span>
                        {si + 1}-{li + 1} {l.title}
                      </span>
                      {l.isPreview ? (
                        <span className="text-[13px] font-bold text-primary-strong">미리보기</span>
                      ) : (
                        <span className="text-ink-3">{mmss(l.durationSec)}</span>
                      )}
                    </li>
                  ))}
                </ol>
              </details>
            </li>
          ))}
        </ol>
      </section>

      <div className="h-3 bg-surface" />

      <section aria-label="강사 소개" className="flex items-center gap-4 px-6 py-8">
        <div className="h-16 w-16 shrink-0 rounded-full bg-line" />
        <div className="flex flex-col gap-1">
          <span className="text-[13px] text-ink-3">강사</span>
          <strong className="text-[18px]">{siteConfig.author.name}</strong>
          <Link href="/about" className="text-[14px] text-ink-3">
            {siteConfig.author.description} ›
          </Link>
        </div>
      </section>

      <div className="h-3 bg-surface" />

      <div className="px-6 py-8">
        <FaqSection faqs={course.faqs} />
      </div>

      <BuyBar product={course} label="수강 신청하기" />
    </article>
  );
}
