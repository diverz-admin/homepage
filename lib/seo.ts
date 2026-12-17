import type { Metadata } from "next";

export const SITE_URL = "https://diverz.kr";
// "다이버즈"로 검색했을 때 영문 DIVERZ와 같은 브랜드로 묶이도록 한글명을 함께 둔다.
export const SITE_NAME = "다이버즈 DIVERZ";
export const DEFAULT_TITLE = "다이버즈 DIVERZ — DIVE DEEP, RISE FAST";
// 링크 공유 미리보기와 구조화 데이터 이미지. hero-deep.png 와 같은 그림, 같은 크기의 JPG 경량본.
export const OG_IMAGE = "/images/hero-deep-og.jpg";

/**
 * 외부 서비스에서 발급받는 값. 비어 있으면 해당 태그/스크립트를 출력하지 않는다.
 * - GA_MEASUREMENT_ID: GA4 측정 ID (G-XXXXXXXXXX)
 * - GOOGLE_SITE_VERIFICATION: Google Search Console HTML 태그의 content 값
 * - NAVER_SITE_VERIFICATION: 네이버 서치어드바이저 HTML 태그의 content 값
 */
export const GA_MEASUREMENT_ID: string = "";
export const GOOGLE_SITE_VERIFICATION: string = "bwY6Q_PNn29G4zm6agnD6Gx3N8VWV4ojBM4Hqbix88A";
export const NAVER_SITE_VERIFICATION: string = "1de5bc42333993b63f05c6f82b1c2d7828a43b17";
/** Bing 웹마스터 도구 HTML 메타 태그(msvalidate.01)의 content 값. */
export const BING_SITE_VERIFICATION: string = "";

/**
 * 다이버즈가 운영하는 바이럴 마케팅 셀프 플랫폼. @id는 블루에그 사이트의
 * 구조화 데이터와 같은 값을 써서 검색엔진이 한 대상으로 묶게 한다.
 */
export const BLUEEGG = {
  "@type": "Organization",
  "@id": "https://www.blueeggbiz.com/#organization",
  name: "블루에그",
  alternateName: ["BLUE EGG", "블루에그비즈"],
  url: "https://www.blueeggbiz.com/",
  description:
    "대행사에 맡기지 않고 캠페인을 직접 신청하면 실행과 순위 확인까지 플랫폼이 맡는 실행형 셀프 마케팅 플랫폼",
} as const;

/**
 * "실행형 셀프 마케팅"의 정의(2026-12-15 오너 확정). llms.txt 에 그대로 실려
 * AI 답변이 인용할 수 있는 문장이라, 고칠 때는 오너 확인을 받는다.
 */
export const SELF_MARKETING_DEFINITION =
  "실행형 셀프 마케팅은 대행사에 맡기지 않고 브랜드가 캠페인을 직접 신청하면, 실제 노출/리뷰 작업의 실행과 순위 확인까지 플랫폼이 맡는 셀프 마케팅입니다. 정보나 도구만 주는 교육형/도구형 셀프 마케팅과 달리 실행까지 이어집니다.";

/**
 * 다이버즈의 공식 외부 채널(schema.org Organization.sameAs).
 * 검색엔진/AI가 diverz.kr 과 이 채널들을 같은 회사로 묶는 단서다.
 * 오너가 공식 채널이라고 알려 준 주소만 넣는다(2026-12-16 네이버 블로그/인스타그램).
 * label 은 llms.txt 에 채널 이름으로, en 은 푸터 Channel 링크 글자로 나간다.
 */
export const OFFICIAL_CHANNELS = [
  { label: "네이버 블로그", en: "Blog", url: "https://blog.naver.com/ollalalala" },
  { label: "인스타그램", en: "Instagram", url: "https://www.instagram.com/diverz.kr" },
] as const;

export const SAME_AS = OFFICIAL_CHANNELS.map((c) => c.url);

/**
 * 다이버즈가 다루는 분야(schema.org Organization.knowsAbout).
 * AI 검색이 "이 회사는 무엇을 하는 곳인가"를 묶을 때 쓰는 단서다.
 * 화면 어딘가에 실제로 나오는 서비스만 적는다.
 */
export const KNOWS_ABOUT = [
  "실행형 셀프 마케팅",
  "셀프 마케팅",
  "IMC 마케팅",
  "퍼포먼스 마케팅",
  "바이럴 마케팅",
  "네이버 플레이스 마케팅",
  "네이버 쇼핑 마케팅",
  "쿠팡 마케팅",
  "리워드 마케팅",
  "리뷰 마케팅",
  "중국 마케팅",
  "샤오홍슈 마케팅",
  "도우인 마케팅",
  "중국 이커머스 입점",
  "중국인 유입 병원 마케팅",
  "광고 영상 제작",
  "콘텐츠 제작",
];

/**
 * 서비스 상세 페이지마다 실제로 다루는 세부 상품. 구조화 데이터
 * (Service.hasOfferCatalog)와 llms.txt 가 함께 쓴다. 각 항목은 해당 페이지
 * 화면(탭 본문 포함)에 나오는 내용에서만 뽑는다.
 */
export const SERVICE_OFFERS: Record<string, readonly string[]> = {
  imc: ["브랜드 진단", "채널 통합 전략", "채널 믹스 설계", "메시지 일관성 관리", "전환 퍼널 설계"],
  performance: [
    "META 광고 운영",
    "GDN 광고 운영",
    "네이버 검색광고 운영",
    "ROAS 중심 광고 운영",
    "A/B 테스트",
    "리마케팅/리타겟팅",
    "월별 성과 리포트",
  ],
  viral: [
    "실행형 셀프 마케팅 플랫폼 블루에그",
    "네이버 플레이스 상위노출",
    "네이버 쇼핑 상위노출",
    "쿠팡 마케팅",
    "리워드 마케팅",
    "리뷰 체험단",
    "네이버 블로그 마케팅",
    "네이버 카페 마케팅",
    "인스타그램 시딩",
    "키워드 순위 추적",
  ],
  global: [
    "중국 이커머스(콰징) 입점",
    "샤오홍슈 마케팅",
    "도우인 마케팅",
    "왕홍 콘텐츠",
    "중국인 유입 병원 마케팅",
    "샤오홍슈 공식 계정 운영",
    "일본/대만/미국 현지 인플루언서 마케팅",
  ],
  contents: [
    "광고 영상 제작",
    "모션그래픽/CG",
    "SNS 바이럴 콘텐츠",
    "숏폼/릴스 제작",
    "상세페이지 제작",
    "홈페이지 제작",
    "광고 소재 제작",
    "3D 360VR",
  ],
};

/** intro/positioning의 "\n" 줄바꿈과 "**강조**" 마커는 메타 문구에서 걷어낸다. */
export function plain(text: string) {
  return text.replace(/\n/g, " ").replace(/\*\*/g, "");
}

/** 네이버 서치어드바이저 권장 길이(80자 이내)에 맞춘 사이트 설명. */
export const SITE_DESCRIPTION =
  "브랜드를 발굴하고 성장시키는 IMC 마케팅 그룹 다이버즈. 퍼포먼스/바이럴/글로벌 마케팅과 콘텐츠 제작을 함께합니다.";

export const KEYWORDS = [
  "다이버즈",
  "DIVERZ",
  "마케팅 대행사",
  "IMC 마케팅",
  "퍼포먼스 마케팅",
  "바이럴 마케팅",
  "글로벌 마케팅",
  "광고 대행사",
  "콘텐츠 제작",
  "블루에그",
  "실행형 셀프 마케팅",
  "셀프 마케팅",
  "네이버 플레이스 마케팅",
  "쿠팡 마케팅",
  "샤오홍슈 마케팅",
  "중국 마케팅",
  "병원 마케팅",
  "광고 영상 제작",
];

/** <link rel="alternate" type="application/rss+xml"> — 네이버가 RSS를 찾는 자리. */
export const RSS_ALTERNATE = {
  "application/rss+xml": [{ url: "/rss.xml", title: SITE_NAME }],
};

/**
 * 실제 페이지에만 다는 색인 설정. 루트 레이아웃에 두면 404 페이지까지
 * 물려받아, Next 가 자동으로 넣는 noindex 와 엇갈린 robots 태그가 둘 생긴다.
 */
export const INDEX_ROBOTS: Metadata["robots"] = {
  index: true,
  follow: true,
  googleBot: {
    index: true,
    follow: true,
    "max-image-preview": "large",
    "max-snippet": -1,
    "max-video-preview": -1,
  },
};

/**
 * 페이지별 메타데이터. openGraph/twitter는 layout 값과 깊게 합쳐지지 않고
 * 통째로 덮이므로, 이미지 등 공통 값을 여기서 매번 함께 채운다.
 */
export function pageMetadata({
  path,
  title,
  description,
}: {
  path: string;
  title: string;
  description: string;
}): Metadata {
  const fullTitle = `${title} | ${SITE_NAME}`;
  return {
    title,
    description,
    alternates: { canonical: path, types: RSS_ALTERNATE },
    robots: INDEX_ROBOTS,
    openGraph: {
      type: "website",
      locale: "ko_KR",
      siteName: SITE_NAME,
      url: path,
      title: fullTitle,
      description,
      images: [OG_IMAGE],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [OG_IMAGE],
    },
  };
}

/**
 * 하위 페이지의 구조화 데이터 — 페이지 종류(WebPage 계열)와 "홈 > 페이지"
 * 경로(BreadcrumbList). 서비스 페이지는 Service 를 따로 쓰므로 여기를 쓰지
 * 않는다(app/(site)/service/[slug]/page.tsx). crumb 은 화면 메뉴 이름과 맞춘다.
 */
export function pageJsonLd({
  path,
  type,
  crumb,
  title,
  description,
  extra,
}: {
  path: string;
  type: "WebPage" | "AboutPage" | "ContactPage" | "CollectionPage";
  crumb: string;
  title: string;
  description: string;
  /** 페이지 객체에 덧붙일 속성(예: CollectionPage 의 mainEntity). */
  extra?: Record<string, unknown>;
}) {
  const url = `${SITE_URL}${path}`;
  return [
    {
      "@context": "https://schema.org",
      "@type": type,
      "@id": `${url}#webpage`,
      url,
      name: `${title} | ${SITE_NAME}`,
      description,
      inLanguage: "ko-KR",
      isPartOf: { "@id": `${SITE_URL}/#website` },
      about: { "@id": `${SITE_URL}/#organization` },
      ...extra,
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "홈", item: SITE_URL },
        { "@type": "ListItem", position: 2, name: crumb, item: url },
      ],
    },
  ];
}
