import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

const base =
  "inline-flex items-center justify-center rounded-[var(--radius-button)] font-bold transition-colors disabled:opacity-50";
const variants = {
  primary: "bg-primary text-white hover:bg-primary-strong",
  secondary: "bg-surface text-ink-2 hover:bg-line",
  soft: "bg-primary-soft text-primary-strong hover:bg-[#d6e8ff]",
};
const sizes = { lg: "h-14 px-7 text-[17px]", md: "h-12 px-5 text-[15px]" };

type Variant = keyof typeof variants;
type Size = keyof typeof sizes;

export function buttonClass(variant: Variant = "primary", size: Size = "lg", extra = "") {
  return `${base} ${variants[variant]} ${sizes[size]} ${extra}`;
}

export function ButtonLink({
  variant,
  size,
  className = "",
  ...props
}: ComponentProps<typeof Link> & { variant?: Variant; size?: Size }) {
  return <Link className={buttonClass(variant, size, className)} {...props} />;
}

export function Container({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-[1140px] px-5 md:px-6 ${className}`}>{children}</div>;
}

export function Badge({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex rounded-lg bg-primary-soft px-2.5 py-1 text-[13px] font-bold text-primary-strong">
      {children}
    </span>
  );
}

export function SectionTitle({ children, id }: { children: ReactNode; id?: string }) {
  return (
    <h2 id={id} className="text-[22px] font-bold tracking-tight md:text-[32px] md:font-extrabold">
      {children}
    </h2>
  );
}

export function formatPrice(won: number) {
  return won > 0 ? `${won.toLocaleString("ko-KR")}원` : "[가격]";
}

export function discountRate(list: number, price: number) {
  return list > price && list > 0 ? Math.round((1 - price / list) * 100) : 0;
}

export function formatDate(iso: string, withTime = false) {
  return new Intl.DateTimeFormat("ko-KR", {
    timeZone: "Asia/Seoul",
    year: "numeric",
    month: "long",
    day: "numeric",
    weekday: withTime ? "short" : undefined,
    hour: withTime ? "2-digit" : undefined,
    minute: withTime ? "2-digit" : undefined,
  }).format(new Date(iso));
}
