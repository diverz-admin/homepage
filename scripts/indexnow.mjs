/**
 * 배포한 페이지를 IndexNow(Bing, 네이버, Yandex 등이 함께 쓰는 수집 알림)에 알린다.
 *
 *   npm run indexnow            # sitemap 의 모든 URL + /llms.txt
 *   npm run indexnow -- /work   # 고른 경로만
 *
 * 배포가 끝난 뒤(실제 사이트에 새 버전이 뜬 뒤) 실행한다. 먼저 보내면
 * 검색엔진이 옛 페이지를 다시 가져간다.
 *
 * 키는 공개 값이다 — 검색엔진이 https://diverz.kr/<키>.txt 를 읽어 이 사이트의
 * 주인이 보낸 요청인지 확인한다(public/<키>.txt). 키를 바꾸면 그 파일도 같이 바꾼다.
 */
const SITE = "https://diverz.kr";
const KEY = "81cb1cfde40c6fd040a71c76497b17b7";

async function sitemapUrls() {
  const res = await fetch(`${SITE}/sitemap.xml`);
  if (!res.ok) throw new Error(`sitemap.xml ${res.status}`);
  const xml = await res.text();
  return [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].trim());
}

const paths = process.argv.slice(2);
const urlList = paths.length
  ? paths.map((p) => new URL(p, SITE).href)
  : [...(await sitemapUrls()), `${SITE}/llms.txt`];

const res = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST",
  headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify({
    host: new URL(SITE).host,
    key: KEY,
    keyLocation: `${SITE}/${KEY}.txt`,
    urlList,
  }),
});

// 200/202 가 정상이다. 202 는 "받았고, 키 확인은 나중에 한다"는 뜻이다.
console.log(`IndexNow ${res.status} ${res.statusText} — URL ${urlList.length}개`);
for (const u of urlList) console.log(`  ${u}`);
if (!res.ok) {
  console.error(await res.text());
  process.exit(1);
}
