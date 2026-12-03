/**
 * npm run indexnow — after a deploy, tell Bing, Yandex, Seznam and Naver (IndexNow) about every URL in the live sitemap.
 * Google does not use IndexNow: for Google, submit https://vsmgrowth.com/sitemap.xml once in Search Console.
 */
const KEY = 'b80297af1f18e2677b913f272a7764f9';
const HOST = 'vsmgrowth.com';
const res = await fetch(`https://${HOST}/sitemap.xml`);
if (!res.ok) throw new Error(`sitemap.xml returned ${res.status}`);
const urlList = [...(await res.text()).matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1]);
const r = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify({ host: HOST, key: KEY, keyLocation: `https://${HOST}/${KEY}.txt`, urlList }),
});
console.log(`IndexNow: sent ${urlList.length} URLs, response ${r.status} ${r.statusText}`);
