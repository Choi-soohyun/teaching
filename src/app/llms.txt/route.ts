import { absoluteUrl, siteConfig } from "@/config/site";
import { getColumns, getProducts, hrefFor, productTypeLabel } from "@/lib/data";

/**
 * /llms.txt — AI 모델이 사이트를 빠르게 이해하도록 돕는 요약 (https://llmstxt.org 형식).
 * 상품·칼럼이 바뀌면 자동으로 갱신된다.
 */
export async function GET() {
  const [products, columns] = await Promise.all([getProducts(), getColumns()]);
  const a = siteConfig.author;

  const lines = [
    `# ${siteConfig.name}`,
    "",
    `> ${siteConfig.description}`,
    "",
    `${a.name}(${a.jobTitle})가 직접 만든 동영상 강의, 전자책, 라이브 미팅을 판매하는 사이트입니다. ${a.description}`,
    "",
    "## 상품",
    ...products.map((p) => `- [${p.title}](${absoluteUrl(hrefFor(p))}): ${productTypeLabel[p.type]}. ${p.summary}`),
    "",
    "## 칼럼",
    ...columns.map((c) => `- [${c.title}](${absoluteUrl(`/columns/${c.slug}`)}): ${c.answer}`),
    "",
    "## 소개",
    `- [${a.name} 소개](${absoluteUrl("/about")})`,
    `- [환불정책](${absoluteUrl("/refund")})`,
    "",
  ];

  return new Response(lines.join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
