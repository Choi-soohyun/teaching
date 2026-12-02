import { Breadcrumbs } from "@/components/Breadcrumbs";
import { JsonLd } from "@/components/JsonLd";
import { Container, SectionTitle } from "@/components/ui";
import { siteConfig } from "@/config/site";
import { personLd } from "@/lib/seo/jsonld";
import { buildMetadata } from "@/lib/seo/metadata";

const a = siteConfig.author;

export const metadata = buildMetadata({
  title: `${a.name} 소개`,
  description: `${a.name} · ${a.jobTitle}. ${a.description}`,
  path: "/about",
});

export default function AboutPage() {
  return (
    <Container className="flex max-w-[720px] flex-col gap-10 py-6 md:py-12">
      {/* ProfilePage + Person: 저자 엔티티를 검색엔진·AI에 명확히 알린다 (E-E-A-T, GEO) */}
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ProfilePage",
          mainEntity: personLd(),
        }}
      />
      <Breadcrumbs items={[{ name: "소개", path: "/about" }]} />

      <header className="flex flex-col items-center gap-3 text-center">
        <div className="h-28 w-28 rounded-full bg-line" aria-hidden="true" />
        <h1 className="text-[26px] font-extrabold">{a.name}</h1>
        <p className="text-[16px] text-ink-3">
          {a.jobTitle} · {a.description}
        </p>
        {a.sameAs.length > 0 && (
          <ul className="flex gap-3">
            {a.sameAs.map((url) => (
              <li key={url}>
                <a href={url} rel="me noopener" className="text-[14px] text-primary-strong underline">
                  {new URL(url).hostname.replace("www.", "")}
                </a>
              </li>
            ))}
          </ul>
        )}
      </header>

      <section aria-labelledby="career" className="flex flex-col gap-3">
        <SectionTitle id="career">경력</SectionTitle>
        <ul className="flex flex-col gap-2 text-[16px] text-ink-2">
          <li>[연도] [회사 / 직함]</li>
          <li>[연도] [회사 / 직함]</li>
          <li>[연도] [수상 · 출간 · 언론 소개]</li>
        </ul>
      </section>

      <section aria-labelledby="why" className="flex flex-col gap-3">
        <SectionTitle id="why">왜 이 강의를 만들었나요?</SectionTitle>
        <p className="text-[16px] leading-relaxed text-ink-2">[직접 경험에서 나온 이야기를 적어주세요. 구체적인 경험이 신뢰도를 높여요.]</p>
      </section>
    </Container>
  );
}
