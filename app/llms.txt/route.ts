import { company, services, stats } from "@/lib/site";
import { BLUEEGG, SITE_DESCRIPTION, SITE_NAME, SITE_URL } from "@/lib/seo";

// 빌드할 때 한 번 만들어 정적 파일처럼 내보낸다.
export const dynamic = "force-static";

/**
 * llms.txt — ChatGPT/Perplexity 같은 AI 검색이 회사와 서비스를 한 번에
 * 읽어 가도록 요약해 둔 마크다운(https://llmstxt.org).
 *
 * 문구는 전부 lib/site.ts · lib/seo.ts 에서 가져온다. 서비스 설명을 고치면
 * 여기도 함께 바뀌므로 이 파일을 따로 손볼 일은 없다.
 */
const otherPages = [
  { path: "/who-we-are", title: "WHO WE ARE", description: "회사 소개와 일하는 방식" },
  { path: "/work", title: "WORK", description: "함께한 브랜드와 프로젝트" },
  { path: "/recruiting", title: "RECRUITING", description: "채용" },
  { path: "/contact", title: "CONTACT", description: "프로젝트 문의" },
];

const statLine = stats
  .map((stat) => `${stat.label} ${stat.value.toLocaleString("ko-KR")}${stat.suffix}`)
  .join(", ");

const body = `# ${SITE_NAME}

> ${SITE_DESCRIPTION}

## 회사 정보

- 법인명: ${company.name} (${company.nameEn})
- 대표이사: ${company.ceo}
- 사업자등록번호: ${company.bizNumber}
- 주소: ${company.addressFull}
- 이메일: ${company.email}
- 슬로건: ${company.slogan.join(", ")}
- 실적: ${statLine}
- 운영 플랫폼: ${BLUEEGG.name}(${BLUEEGG.url}), 다이버즈가 운영하는 바이럴 셀프 마케팅 플랫폼

## 서비스

${services
  .map((service) => `- [${service.name}](${SITE_URL}/service/${service.slug}): ${service.summary}`)
  .join("\n")}

## 페이지

${otherPages
  .map((page) => `- [${page.title}](${SITE_URL}${page.path}): ${page.description}`)
  .join("\n")}
`;

export function GET() {
  return new Response(body, {
    headers: { "Content-Type": "text/markdown; charset=utf-8" },
  });
}
