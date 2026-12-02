import Link from "next/link";
import { siteConfig } from "@/config/site";
import { Container } from "./ui";

export function SiteFooter() {
  const b = siteConfig.business;
  return (
    <footer className="mt-auto bg-surface-2 py-10 text-[13px] leading-6 text-ink-3">
      <Container className="flex flex-col gap-3">
        <nav aria-label="약관" className="flex flex-wrap gap-x-5 gap-y-1 font-bold text-ink-2">
          <Link href="/terms">이용약관</Link>
          <Link href="/privacy">개인정보처리방침</Link>
          <Link href="/refund">환불정책</Link>
        </nav>
        <p>
          상호 {b.companyName} · 대표 {b.ceo} · 사업자등록번호 {b.registrationNumber}
          <br />
          통신판매업 신고 {b.mailOrderNumber} · {b.address}
          <br />
          고객센터 {b.email} · {b.phone}
        </p>
        <p>© {siteConfig.name}</p>
      </Container>
    </footer>
  );
}
