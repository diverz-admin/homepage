import type { MetadataRoute } from "next";
import { services, workProjects } from "@/lib/site";

const BASE = "https://diverz.kr";

/**
 * WORK 화면에 나오는 사례 이미지(대표 컷과 모달 장면 컷). 사이트맵의
 * image:image 로 실어 이미지 검색이 사례 페이지와 묶어 찾게 한다.
 */
const workImages = workProjects.flatMap((project) => [
  `${BASE}${project.thumb}`,
  ...project.shots.map((shot) => `${BASE}${shot.src}`),
]);

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "",
    "/who-we-are",
    ...services.map((service) => `/service/${service.slug}`),
    "/work",
    "/recruiting",
    "/contact",
  ];
  return paths.map((path) => ({
    url: `${BASE}${path}`,
    ...(path === "/work" && { images: workImages }),
  }));
}
