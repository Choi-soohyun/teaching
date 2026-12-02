import type { Product } from "@/lib/data";
import { buttonClass, discountRate, formatPrice } from "./ui";
import Link from "next/link";

/** 상품 상세 하단 고정 구매 바 (모바일) / 우측 정렬 (데스크톱) */
export function BuyBar({ product, label }: { product: Product; label: string }) {
  const rate = discountRate(product.listPrice, product.price);
  return (
    <div className="fixed inset-x-0 bottom-0 z-20 border-t border-surface bg-white">
      <div className="mx-auto flex max-w-[760px] items-center gap-4 px-5 pt-3 pb-[max(1.25rem,env(safe-area-inset-bottom))]">
        <div className="flex flex-col">
          {rate > 0 && <s className="text-[13px] text-ink-4">{formatPrice(product.listPrice)}</s>}
          <p className="flex items-baseline gap-1.5">
            {rate > 0 && <span className="text-[15px] font-bold text-primary-strong">{rate}%</span>}
            <strong className="text-[20px]">{formatPrice(product.price)}</strong>
          </p>
        </div>
        <Link href={`/checkout/${product.slug}`} className={buttonClass("primary", "lg", "flex-1")} rel="nofollow">
          {label}
        </Link>
      </div>
    </div>
  );
}
