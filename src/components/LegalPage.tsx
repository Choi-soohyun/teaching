import { Container } from "./ui";

/** 약관류 페이지 공통 틀. 실제 문구는 법률 검토를 거친 내용으로 채운다. */
export function LegalPage({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <Container className="flex max-w-[720px] flex-col gap-6 py-8 md:py-12">
      <h1 className="text-[26px] font-extrabold">{title}</h1>
      <div className="flex flex-col gap-4 text-[15px] leading-relaxed text-ink-2">{children}</div>
    </Container>
  );
}
