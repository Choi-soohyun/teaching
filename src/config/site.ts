/**
 * 사이트 전역 설정. 브랜드·저자·사업자 정보는 여기 한 곳에서만 바꾼다.
 * [대괄호] 값은 실제 정보로 교체해야 한다.
 */
export const siteConfig = {
  name: "[브랜드]",
  description: "[누구에게 어떤 결과를 주는지 한 문장으로 쓴 사이트 설명]",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  locale: "ko_KR",
  ogImage: "/og-default.png",

  /** 저자(=판매자) 엔티티. E-E-A-T·GEO용 Person 스키마에 그대로 쓰인다. */
  author: {
    name: "[이름]",
    jobTitle: "[직함]",
    description: "[한 줄 소개]",
    image: "/author.jpg",
    knowsAbout: ["[전문 분야 1]", "[전문 분야 2]"],
    sameAs: [
      // "https://www.youtube.com/@...",
      // "https://www.instagram.com/...",
      // "https://www.linkedin.com/in/...",
    ] as string[],
  },

  /** 전자상거래법상 푸터 표시 의무 정보 */
  business: {
    companyName: "[상호]",
    ceo: "[대표자]",
    registrationNumber: "[사업자등록번호]",
    mailOrderNumber: "[통신판매업 신고번호]",
    address: "[사업장 주소]",
    email: "[고객센터 이메일]",
    phone: "[고객센터 전화]",
  },
} as const;

export function absoluteUrl(path = "/") {
  return new URL(path, siteConfig.url).toString();
}
