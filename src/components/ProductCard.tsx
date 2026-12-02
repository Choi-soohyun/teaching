import Link from "next/link";
import { hrefFor, productTypeLabel, type Product } from "@/lib/data";
import { discountRate, formatPrice } from "./ui";

export function ProductCard({ product }: { product: Product }) {
  const rate = discountRate(product.listPrice, product.price);
  return (
    <Link href={hrefFor(product)} className="group flex flex-col gap-2.5">
      <div className="aspect-[4/3] overflow-hidden rounded-[var(--radius-card)] bg-surface">
        {/* 썸네일 이미지는 실제 이미지가 생기면 next/image 로 교체 */}
      </div>
      <span className="text-[13px] font-bold text-ink-3">{productTypeLabel[product.type]}</span>
      <h3 className="text-[16px] font-bold leading-snug group-hover:text-primary-strong md:text-[17px]">
        {product.title}
      </h3>
      <p className="flex items-baseline gap-1.5">
        {rate > 0 && <span className="text-[15px] font-bold text-primary-strong">{rate}%</span>}
        <span className="text-[16px] font-bold">{formatPrice(product.price)}</span>
      </p>
    </Link>
  );
}
