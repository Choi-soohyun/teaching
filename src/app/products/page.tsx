import { ProductList } from "@/components/ProductList";
import { buildMetadata } from "@/lib/seo/metadata";

export const metadata = buildMetadata({
  title: "전체 상품",
  description: "동영상 강의, 전자책, 라이브 미팅 전체 목록이에요. 무료 미리보기와 커리큘럼을 확인해보세요.",
  path: "/products",
});

export default function ProductsPage() {
  return <ProductList />;
}
