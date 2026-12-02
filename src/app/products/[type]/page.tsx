import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProductList, productTypes } from "@/components/ProductList";
import { productTypeLabel, type ProductType } from "@/lib/data";
import { buildMetadata } from "@/lib/seo/metadata";

function parseType(value: string): ProductType | undefined {
  return productTypes.find((t) => t === value);
}

export function generateStaticParams() {
  return productTypes.map((type) => ({ type }));
}

export async function generateMetadata({ params }: PageProps<"/products/[type]">): Promise<Metadata> {
  const type = parseType((await params).type);
  if (!type) return {};
  const label = productTypeLabel[type];
  return buildMetadata({
    title: label,
    description: `${label} 목록이에요. 상세 내용과 자주 묻는 질문을 확인해보세요.`,
    path: `/products/${type}`,
  });
}

export default async function ProductTypePage({ params }: PageProps<"/products/[type]">) {
  const type = parseType((await params).type);
  if (!type) notFound();
  return <ProductList type={type} />;
}
