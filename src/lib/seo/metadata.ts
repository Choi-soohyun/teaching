import type { Metadata } from "next";
import { absoluteUrl, siteConfig } from "@/config/site";

interface BuildMetadataInput {
  title: string;
  description: string;
  /** 사이트 기준 경로. canonical·OG url에 쓰인다. */
  path: string;
  image?: string;
  type?: "website" | "article";
  publishedTime?: string;
  modifiedTime?: string;
  /** 회원·결제·관리자 페이지는 true */
  noindex?: boolean;
}

/** 모든 페이지의 메타데이터는 이 함수로 만든다 (title/description/canonical/OG/Twitter 일관성). */
export function buildMetadata({
  title,
  description,
  path,
  image = siteConfig.ogImage,
  type = "website",
  publishedTime,
  modifiedTime,
  noindex = false,
}: BuildMetadataInput): Metadata {
  const url = absoluteUrl(path);
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      type,
      url,
      title,
      description,
      siteName: siteConfig.name,
      locale: siteConfig.locale,
      images: [{ url: image, width: 1200, height: 630 }],
      ...(type === "article" ? { publishedTime, modifiedTime } : {}),
    },
    twitter: { card: "summary_large_image", title, description, images: [image] },
    robots: noindex ? { index: false, follow: false } : { index: true, follow: true },
  };
}

/** 회원 영역 layout에서 공통으로 쓰는 noindex 메타 */
export const noindexMetadata: Metadata = {
  robots: { index: false, follow: false },
};
