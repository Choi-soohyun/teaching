import { LegalPage } from "@/components/LegalPage";
import { buildMetadata } from "@/lib/seo/metadata";

export const metadata = buildMetadata({
  title: "개인정보처리방침",
  description: "개인정보처리방침 안내",
  path: "/privacy",
});

export default function Page() {
  return (
    <LegalPage title="개인정보처리방침">
      <p>[개인정보처리방침 전문을 넣어주세요. 수집 항목, 이용 목적, 보관 기간, 위탁(결제·알림·영상) 업체를 반드시 포함해요.]</p>
    </LegalPage>
  );
}
