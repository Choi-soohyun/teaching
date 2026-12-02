import { LegalPage } from "@/components/LegalPage";
import { buildMetadata } from "@/lib/seo/metadata";

export const metadata = buildMetadata({
  title: "환불정책",
  description: "환불정책 안내",
  path: "/refund",
});

export default function Page() {
  return (
    <LegalPage title="환불정책">
      <p>[환불 규정을 넣어주세요. 디지털콘텐츠는 수강 시작·다운로드 후 청약철회가 제한될 수 있음을 결제 전에 고지해야 해요(전자상거래법 제17조 제2항).]</p>
    </LegalPage>
  );
}
