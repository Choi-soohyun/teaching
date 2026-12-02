import { ButtonLink, Container } from "@/components/ui";

export default function NotFound() {
  return (
    <Container className="flex flex-col items-center gap-4 py-24 text-center">
      <h1 className="text-[24px] font-extrabold">페이지를 찾을 수 없어요</h1>
      <p className="text-[16px] text-ink-3">주소가 바뀌었거나 삭제된 페이지예요.</p>
      <ButtonLink href="/" size="md">
        홈으로 가기
      </ButtonLink>
    </Container>
  );
}
