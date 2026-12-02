import { LegalPage } from "@/components/LegalPage";
import { buildMetadata } from "@/lib/seo/metadata";

export const metadata = buildMetadata({
  title: "이용약관",
  description: "이용약관 안내",
  path: "/terms",
});

export default function Page() {
  return (
    <LegalPage title="이용약관">
      <p>[이용약관 전문을 넣어주세요.]</p>
    </LegalPage>
  );
}
