/**
 * Schema.org JSON-LD 빌더. 페이지는 여기서 만든 객체를 <JsonLd>로 출력한다.
 * 규칙: 화면에 실제로 보이는 정보만 넣는다 (보이지 않는 후기·평점·가격 금지).
 */
import type {
  BlogPosting,
  Book,
  BreadcrumbList,
  Course,
  EducationEvent,
  FAQPage,
  ItemList,
  Organization,
  Person,
  WebSite,
  WithContext,
} from "schema-dts";
import { absoluteUrl, siteConfig } from "@/config/site";
import type * as T from "@/lib/data/types";
import { hrefFor } from "@/lib/data";

const ORG_ID = absoluteUrl("/#organization");
const PERSON_ID = absoluteUrl("/about#person");

export function organizationLd(): WithContext<Organization> {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": ORG_ID,
    name: siteConfig.name,
    url: siteConfig.url,
    logo: absoluteUrl("/logo.png"),
    founder: { "@id": PERSON_ID },
    sameAs: [...siteConfig.author.sameAs],
  };
}

export function websiteLd(): WithContext<WebSite> {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: siteConfig.name,
    url: siteConfig.url,
    inLanguage: "ko-KR",
    publisher: { "@id": ORG_ID },
  };
}

export function personLd(): WithContext<Person> {
  const a = siteConfig.author;
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": PERSON_ID,
    name: a.name,
    jobTitle: a.jobTitle,
    description: a.description,
    image: absoluteUrl(a.image),
    url: absoluteUrl("/about"),
    knowsAbout: [...a.knowsAbout],
    sameAs: [...a.sameAs],
  };
}

export function breadcrumbLd(items: { name: string; path: string }[]): WithContext<BreadcrumbList> {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function faqLd(faqs: T.Faq[]): WithContext<FAQPage> | null {
  if (faqs.length === 0) return null;
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  };
}

function offer(p: T.Product) {
  return {
    "@type": "Offer" as const,
    price: p.price,
    priceCurrency: "KRW",
    availability: "https://schema.org/InStock" as const,
    url: absoluteUrl(hrefFor(p)),
  };
}

function aggregateRating(reviews: T.Review[]) {
  if (reviews.length === 0) return undefined;
  const avg = reviews.reduce((s, r) => s + r.rating, 0) / reviews.length;
  return {
    "@type": "AggregateRating" as const,
    ratingValue: Math.round(avg * 10) / 10,
    reviewCount: reviews.length,
  };
}

export function courseLd(c: T.Course, reviews: T.Review[]): WithContext<Course> {
  return {
    "@context": "https://schema.org",
    "@type": "Course",
    name: c.title,
    description: c.description,
    url: absoluteUrl(hrefFor(c)),
    image: absoluteUrl(c.thumbnail),
    inLanguage: "ko-KR",
    provider: { "@id": ORG_ID },
    author: { "@id": PERSON_ID },
    offers: offer(c),
    hasCourseInstance: {
      "@type": "CourseInstance",
      courseMode: "Online",
      courseWorkload: `PT${Math.round(totalDurationSec(c) / 60)}M`,
    },
    aggregateRating: aggregateRating(reviews),
    // 유료 강의임을 명시. 유료 본문을 HTML에 숨겨 넣는 페이지가 생기면 hasPart + cssSelector 를 추가한다.
    isAccessibleForFree: false,
  };
}

export function bookLd(e: T.Ebook): WithContext<Book> {
  return {
    "@context": "https://schema.org",
    "@type": "Book",
    name: e.title,
    description: e.description,
    url: absoluteUrl(hrefFor(e)),
    image: absoluteUrl(e.thumbnail),
    bookFormat: "https://schema.org/EBook",
    numberOfPages: e.pages,
    inLanguage: "ko-KR",
    author: { "@id": PERSON_ID },
    publisher: { "@id": ORG_ID },
    offers: offer(e),
  };
}

export function liveEventLd(l: T.Live): WithContext<EducationEvent> {
  const end = new Date(new Date(l.startAt).getTime() + l.durationMin * 60_000).toISOString();
  return {
    "@context": "https://schema.org",
    "@type": "EducationEvent",
    name: l.title,
    description: l.description,
    url: absoluteUrl(hrefFor(l)),
    image: absoluteUrl(l.thumbnail),
    startDate: l.startAt,
    endDate: end,
    eventStatus: "https://schema.org/EventScheduled",
    eventAttendanceMode: "https://schema.org/OnlineEventAttendanceMode",
    location: { "@type": "VirtualLocation", url: absoluteUrl(hrefFor(l)) },
    organizer: { "@id": ORG_ID },
    performer: { "@id": PERSON_ID },
    maximumAttendeeCapacity: l.capacity,
    offers: { ...offer(l), validFrom: l.publishedAt },
  };
}

export function blogPostingLd(c: T.Column): WithContext<BlogPosting> {
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: c.title,
    description: c.answer,
    url: absoluteUrl(`/columns/${c.slug}`),
    image: c.thumbnail ? absoluteUrl(c.thumbnail) : undefined,
    datePublished: c.publishedAt,
    dateModified: c.updatedAt,
    inLanguage: "ko-KR",
    author: { "@id": PERSON_ID },
    publisher: { "@id": ORG_ID },
    articleSection: c.category,
    citation: c.sources.map((s) => s.url),
  };
}

export function itemListLd(products: T.Product[]): WithContext<ItemList> {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    itemListElement: products.map((p, i) => ({
      "@type": "ListItem",
      position: i + 1,
      url: absoluteUrl(hrefFor(p)),
      name: p.title,
    })),
  };
}

export function totalDurationSec(c: T.Course) {
  return c.sections.flatMap((s) => s.lessons).reduce((s, l) => s + l.durationSec, 0);
}
