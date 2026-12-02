import type { Faq } from "@/lib/data/types";
import { faqLd } from "@/lib/seo/jsonld";
import { JsonLd } from "./JsonLd";
import { SectionTitle } from "./ui";

/**
 * FAQ 아코디언 + FAQPage JSON-LD.
 * <details>를 써서 JS 없이 동작하고, 답변이 HTML에 그대로 있어 크롤러·AI가 읽을 수 있다.
 */
export function FaqSection({ faqs, title = "자주 묻는 질문" }: { faqs: Faq[]; title?: string }) {
  if (faqs.length === 0) return null;
  return (
    <section aria-labelledby="faq" className="flex flex-col">
      <JsonLd data={faqLd(faqs)} />
      <SectionTitle id="faq">{title}</SectionTitle>
      <div className="mt-3">
        {faqs.map((f, i) => (
          <details key={f.question} open={i === 0} className="group border-b border-surface py-1">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 text-[16px] font-bold">
              <span>Q. {f.question}</span>
              <svg
                aria-hidden="true"
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#6B7684"
                strokeWidth="2"
                strokeLinecap="round"
                className="shrink-0 transition-transform group-open:rotate-180"
              >
                <path d="M6 9l6 6 6-6" />
              </svg>
            </summary>
            <p className="pb-4 text-[15px] leading-relaxed text-ink-3">{f.answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
