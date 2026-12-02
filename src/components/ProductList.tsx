import Link from "next/link";
import { Breadcrumbs } from "./Breadcrumbs";
import { JsonLd } from "./JsonLd";
import { ProductCard } from "./ProductCard";
import { Container } from "./ui";
import { getProducts, productTypeLabel, type ProductType } from "@/lib/data";
import { itemListLd } from "@/lib/seo/jsonld";

export const productTypes: ProductType[] = ["course", "ebook", "live"];

/** 상품 목록. 유형별 목록은 /products/[type] 정적 경로로 만들어 캐시·색인에 유리하게 한다. */
export async function ProductList({ type }: { type?: ProductType }) {
  const products = await getProducts(type);
  const label = type ? productTypeLabel[type] : "전체 상품";
  const tabs = [{ href: "/products", label: "전체", active: !type }].concat(
    productTypes.map((t) => ({ href: `/products/${t}`, label: productTypeLabel[t], active: t === type })),
  );
  const crumbs = [{ name: "전체 상품", path: "/products" }];
  if (type) crumbs.push({ name: label, path: `/products/${type}` });

  return (
    <Container className="flex flex-col gap-6 py-6 md:py-12">
      <JsonLd data={itemListLd(products)} />
      <Breadcrumbs items={crumbs} />
      <h1 className="text-[26px] font-extrabold tracking-tight md:text-[36px]">{label}</h1>
      <nav aria-label="상품 유형" className="flex gap-2 overflow-x-auto">
        {tabs.map((t) => (
          <Link
            key={t.href}
            href={t.href}
            aria-current={t.active ? "page" : undefined}
            className={`h-10 whitespace-nowrap rounded-full px-4 text-[15px] leading-10 ${
              t.active ? "bg-ink font-bold text-white" : "bg-surface font-medium text-ink-2"
            }`}
          >
            {t.label}
          </Link>
        ))}
      </nav>
      <p className="text-[14px] text-ink-3">{products.length}개 상품</p>
      <div className="grid grid-cols-2 gap-x-3 gap-y-8 md:grid-cols-3 md:gap-6">
        {products.map((p) => (
          <ProductCard key={p.slug} product={p} />
        ))}
      </div>
    </Container>
  );
}
