import { site } from "@/lib/site";
import { STORE_HOSTS } from "@/lib/store-link";

// 따로 된 정적 쪽(견적시스템 써 보기 /os/demo · 해부도 3장 · AI 노트 3장 · 디오라마 · 디자인 문서)의 방문과 누름을 GA4에 남긴다(2026-12-23).
// 이 쪽들은 layout.tsx(SiteAnalytics)를 거치지 않아 하나도 안 남았다. 쪽마다 <script defer src="/track.js"></script> 한 줄만 둔다.
//   page_view = 방문   lead_tel · lead_kakao · lead_os · lead_store = 상담·구매 누름(본 사이트와 같은 이름)   demo_click = 그 밖의 단추·메뉴(what = 단추 이름)
//   lead_* 는 본 사이트와 한자리에서 읽게 버셀에도 보낸다(2026-12-31) — 방문 세기는 끄고(disableAutoTrack) 누름만.
// 써 보기에서 손님이 적은 글자(거래처·현장 이름)는 보내지 않는다 — 단추는 정해진 이름(data-act)만, 링크는 메뉴 이름까지만 읽는다.
export const dynamic = "force-static";

const GA_ID = process.env.NEXT_PUBLIC_GA_ID;

const JS = GA_ID
  ? `(function(){
window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}
gtag("js",new Date());gtag("config","${GA_ID}",{anonymize_ip:true,page_location:location.origin+location.pathname+location.search});
window.va=window.va||function(){(window.vaq=window.vaq||[]).push(arguments)};
function add(src){var s=document.createElement("script");s.async=true;s.src=src;s.dataset.disableAutoTrack="1";document.head.appendChild(s)}
function load(){setTimeout(function(){add("https://www.googletagmanager.com/gtag/js?id=${GA_ID}");add("/_vercel/insights/script.js")},1500)}
document.readyState==="complete"?load():addEventListener("load",load);
document.addEventListener("click",function(e){
var t=e.target.closest&&e.target.closest("a[href],[data-act],button");if(!t)return;
var name="demo_click",what=t.dataset.act||"";
if(t.tagName==="A"){
var msg=t.pathname==="/contact"?new URLSearchParams(t.search).get("msg")||"":"";
if(t.protocol==="tel:")name="lead_tel";
else if(t.href.indexOf("${site.kakao}")===0)name="lead_kakao";
else if(msg.indexOf("[우리회사OS")===0)name="lead_os";
else if(${JSON.stringify(STORE_HOSTS)}.indexOf(t.hostname)>=0)name="lead_store";
what=what||(t.pathname===location.pathname?t.hash.split("/")[0]:name==="lead_store"?t.hostname+t.pathname:t.pathname);
}
if(!what)what=t.id||t.getAttribute("aria-controls")||t.className||"button";
gtag("event",name,{path:location.pathname,what:String(what).slice(0,60)});
if(name!=="demo_click"){var u="";try{var k=JSON.parse(localStorage.getItem("pi_utm")||"{}");if(Date.now()-(k.at||0)<2592e6)u=k.v||""}catch(_){}
window.va("event",{name:name,data:{path:location.pathname,utm:u||"(none)",item:String(what).slice(0,60)}})}
},true);
})();`
  : "";

export function GET() {
  return new Response(JS, { headers: { "Content-Type": "text/javascript; charset=utf-8", "Cache-Control": "public, max-age=3600" } });
}
