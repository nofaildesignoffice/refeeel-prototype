lucide.createIcons();

/* ══════════ 디자인 샘플용 썸네일 (2026-10-06) ══════════
   comel.com 코킷 목록에 실려 있는 썸네일 주소를 그대로 가리킨다 — 내려받아 저장소에 넣지 않았다.
   카드 안에 'CO:KIT 88' 처럼 번호가 적혀 있으면 그 번호의 실제 썸네일을 쓴다.
   그래야 홈·찾기·인사이트에서 같은 코킷이 늘 같은 그림으로 나온다. 번호가 없는 칸은 순서대로 돌려 쓴다.
   ⚠ 샘플이다. 실구현에서는 CMS 가 주는 주소로 바꾼다 —
     지금 주소 대부분은 핀터레스트(i.pinimg.com)에 있어서 언제든 끊길 수 있다. */
const SAMPLE_KIT_IMG = {
  3:"https://i.pinimg.com/736x/31/ed/26/31ed26dfdf5ffb86fc868386be657ab9.jpg",
  5:"https://i.pinimg.com/736x/41/2f/ec/412fec8f59b4818d37cf2e102652f97a.jpg",
  7:"https://i.pinimg.com/736x/2e/d9/9d/2ed99dc29c2fd039430c700b55701ee7.jpg",
  8:"https://i.pinimg.com/1200x/a9/ea/28/a9ea288db45f3db48d4264c546c12b8e.jpg",
  9:"https://i.pinimg.com/1200x/a9/ea/28/a9ea288db45f3db48d4264c546c12b8e.jpg",
  11:"https://i.pinimg.com/1200x/03/18/d1/0318d1fdbe3a58238885cab875d4de58.jpg",
  12:"https://i.pinimg.com/736x/14/04/d0/1404d03edd86aa108c28ff34e1490701.jpg",
  15:"https://i.pinimg.com/736x/c9/b4/73/c9b473dadfb1e9e891cb5fd932cfa346.jpg",
  17:"https://i.pinimg.com/1200x/a9/ea/28/a9ea288db45f3db48d4264c546c12b8e.jpg",
  20:"https://i.pinimg.com/736x/2e/d9/9d/2ed99dc29c2fd039430c700b55701ee7.jpg",
  22:"https://i.pinimg.com/1200x/50/da/48/50da48b3f1ddc40a86eb14c13d6bc40c.jpg",
  24:"https://i.pinimg.com/1200x/ac/8f/58/ac8f580ea6b2decb5fb1dcba9231a5e7.jpg",
  26:"https://i.pinimg.com/736x/e8/02/1c/e8021ce3c988bee82fdc6c20fad58ba9.jpg",
  28:"https://i.pinimg.com/736x/c9/b4/73/c9b473dadfb1e9e891cb5fd932cfa346.jpg",
  30:"https://cdn.imweb.me/upload/S202505026d116fc085279/dfddaa28861a0.png",
  34:"https://cdn.imweb.me/upload/S202505026d116fc085279/a8c5777bff471.jpg",
  38:"https://i.pinimg.com/736x/fa/8b/6e/fa8b6ec860f3019f506d6587dc3d2e19.jpg",
  40:"https://i.pinimg.com/1200x/23/d1/eb/23d1eb29c8c8ec9679c1ac9c452e3859.jpg",
  41:"https://i.pinimg.com/736x/6e/9d/35/6e9d35d0024b1c97f40a6c370ef3fc9e.jpg",
  45:"https://i.pinimg.com/736x/65/5f/f4/655ff468d0735c2fe2be9b639b99b813.jpg",
  46:"https://i.pinimg.com/736x/1b/37/bf/1b37bf1ebdcb75a318fa6a95dbbbb28c.jpg",
  49:"https://i.pinimg.com/736x/fc/a0/b7/fca0b79bceee4fb74aef91034795a7e3.jpg",
  51:"https://i.pinimg.com/736x/f5/06/c1/f506c138e2ab79983d8fcf95935ece3f.jpg",
  53:"https://i.pinimg.com/1200x/28/19/41/2819415779b68e1a4271825bea384b44.jpg",
  55:"https://i.pinimg.com/736x/50/31/d5/5031d54813b16c2f4f5c2440aa5d0bba.jpg",
  57:"https://pub-587f756dff384f5b8d19d7a1d0b1acdb.r2.dev/Gemini_Generated_Image_nc6yd5nc6yd5nc6y.png",
  59:"https://i.pinimg.com/736x/1d/d2/32/1dd232169ae2da817e6febac7949ec21.jpg",
  60:"https://i.pinimg.com/736x/41/72/e1/4172e16b93f800701c2eac557bc9d80b.jpg",
  61:"https://i.pinimg.com/736x/0f/b5/b2/0fb5b29f30d7326c98a8228782a427b7.jpg",
  62:"https://i.pinimg.com/736x/79/f4/bc/79f4bc51ee69406040dcc1a02971bc01.jpg",
  66:"https://i.pinimg.com/1200x/27/12/59/2712590ca5b0eddcedc6b72715dbdabf.jpg",
  68:"https://i.pinimg.com/736x/0a/5e/85/0a5e852e30090fee9c89e64f97e4b6c0.jpg",
  69:"https://i.pinimg.com/474x/16/c5/00/16c500b934c6e541a2ca0de668cb807a.jpg",
  76:"https://i.pinimg.com/1200x/62/1f/37/621f37eaa9b3643e57612bef17e3f847.jpg",
  79:"https://i.pinimg.com/1200x/bf/00/fb/bf00fb48a723dd8443ccfacb19aa46dd.jpg",
  80:"https://i.pinimg.com/736x/db/af/45/dbaf450a2c568ef8aec1b3ec3b21c86d.jpg",
  81:"https://i.pinimg.com/736x/41/72/e1/4172e16b93f800701c2eac557bc9d80b.jpg",
  82:"https://i.pinimg.com/736x/06/15/d3/0615d33999bb9da439bb8c0f3303137a.jpg",
  84:"https://i.pinimg.com/1200x/16/bb/b6/16bbb665d650073936dba90969cc6183.jpg",
  87:"https://pub-df7c5d3e703845768a1b37d329b42e95.r2.dev/rekit087/hero.jpg",
  88:"https://pub-df7c5d3e703845768a1b37d329b42e95.r2.dev/rekit088/hero.jpg",
  89:"https://pub-df7c5d3e703845768a1b37d329b42e95.r2.dev/rekit089/hero.jpg"
};
const SAMPLE_IMG_SEQ = Object.keys(SAMPLE_KIT_IMG).map(k => SAMPLE_KIT_IMG[k]);

function fillSampleImages(){
  let k = 0;
    /* .login-img 는 뺀다 — 거기엔 CSS 로 건 유리 사진이 있고, 여기서 덮으면 지워진다 */
  document.querySelectorAll(".img-ph,.ex-thumb,.hs-img,.q-bg").forEach(el => {
    /* 카드 번호를 찾아 올라간다. 네 단계면 카드 바깥으로 새지 않고 카드 안은 다 훑는다 */
    let num = null, node = el;
    for(let up = 0; up < 4 && node && !num; up++){
      node = node.parentElement;
      const m = node && (node.textContent || "").match(/CO:KIT\s*0*(\d+)/);
      if(m) num = +m[1];
    }
    const url = (num && SAMPLE_KIT_IMG[num]) || SAMPLE_IMG_SEQ[k++ % SAMPLE_IMG_SEQ.length];
    el.style.backgroundImage = 'url("' + url + '")';
    el.classList.add("has-img");
  });
}
fillSampleImages();

/* 밑줄 문장은 한 장씩 저절로 넘어간다(리건, 2026-11-08).
   손으로 잡고 있는 동안에는 멈춘다 — 읽는 중에 끌려가면 거슬린다.
   데스크톱에서는 석 장이 나란히 서므로(overflow:visible) 아무것도 하지 않는다.
   움직임을 줄이기로 한 기기에서는 저절로 넘기지 않는다 — 넘기는 건 사용자 몫으로 둔다. */
document.querySelectorAll("[data-qauto]").forEach(track => {
  const dots = track.parentElement.querySelectorAll(".q-dot");
  const calm = matchMedia("(prefers-reduced-motion: reduce)");
  let timer = null, held = false;
  /* 켜지기 전의 화면은 폭이 0 이라 나눔셈이 NaN 이 된다 — 그러면 첫 점이 안 켜진다 */
  const at = () => track.clientWidth ? Math.round(track.scrollLeft / track.clientWidth) : 0;
  const mark = () => dots.forEach((d,n) => d.classList.toggle("on", n === at()));
  const next = () => {
    if(held || getComputedStyle(track).overflowX !== "auto") return;
    track.scrollTo({left: track.clientWidth * ((at() + 1) % track.children.length), behavior:"smooth"});
  };
  /* 저절로 넘기지 않는다(리건, 2026-11-17) — 앱과 모바일 웹에서는 손으로만 넘긴다.
     데스크탑 웹은 석 장이 나란히 서서 원래도 넘길 일이 없었다. 점과 미는 것은 그대로 둔다. */
  const start = () => { clearInterval(timer); };
  track.addEventListener("scroll", mark, {passive:true});
  track.addEventListener("pointerdown", () => { held = true; clearInterval(timer); });
  addEventListener("pointerup", () => { if(held){ held = false; start(); } });
  dots.forEach(d => d.addEventListener("click", e => {
    e.stopPropagation();
    track.scrollTo({left: track.clientWidth * Number(d.dataset.q), behavior:"smooth"});
    start();
  }));
  calm.addEventListener("change", start);
  mark(); start();
});

/* ══════════ 리퀴드 글래스 — 흐림 말고 굴절 (2026-10-06) ══════════
   흐리기만 한 반투명 판은 유리가 아니라 간유리다. 진짜 유리가 유리로 보이는 이유는
   가장자리에서 뒤에 있는 것을 '꺾기' 때문이다(굴절). 그래서 세 가지를 쌓는다.

   ⓐ 변위 지도 — 가운데는 #808080(=안 민다), 테두리로 갈수록 R(가로)·G(세로)가 강해지는 그림.
      안쪽에 둥근 사각형을 #808080 로 흐리게 덮어서 '가운데는 그대로, 테두리만 꺾임'을 만든다.
   ⓑ feDisplacementMap — 그 지도대로 배경 픽셀을 민다. R·G·B 를 조금씩 다른 세기로 세 번 밀어
      screen 으로 겹치면 테두리에 색이 갈라진다. 그게 유리의 색수차다.
   ⓒ 테두리 빛 — 안쪽 그림자로 한 바퀴. 위가 가장 밝다.

   지도는 요소 크기에 맞춰 그려야 해서 크기가 바뀔 때마다 다시 만든다(ResizeObserver).
   ⚠ backdrop-filter 안의 url() 은 크로미움 계열만 된다. 사파리·파이어폭스는 아래 fallback 으로
     흐림+채도만 남는다 — 그래서 CSS 쪽 기본값을 '그것만으로도 쓸 만하게' 잡아 뒀다.
   참고: github.com/nikdelvin/liquid-glass, blog.logrocket.com 의 CSS/SVG 리퀴드 글래스 해설 */
const LG_OK = (() => {
  const d = document.createElement("div");
  d.style.cssText = "backdrop-filter:url(#x)";
  return d.style.backdropFilter.indexOf("url(") === 0;
})();

function lgMap(w, h, r, depth){
  return "data:image/svg+xml;utf8," + encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="' + w + '" height="' + h + '" viewBox="0 0 ' + w + ' ' + h + '">' +
    '<style>.mix{mix-blend-mode:screen}</style><defs>' +
    '<linearGradient id="Y" x1="0" x2="0" y1="' + Math.ceil(r / h * 15) + '%" y2="' + Math.floor(100 - r / h * 15) + '%">' +
      '<stop offset="0%" stop-color="#0F0"/><stop offset="100%" stop-color="#000"/></linearGradient>' +
    '<linearGradient id="X" x1="' + Math.ceil(r / w * 15) + '%" x2="' + Math.floor(100 - r / w * 15) + '%" y1="0" y2="0">' +
      '<stop offset="0%" stop-color="#F00"/><stop offset="100%" stop-color="#000"/></linearGradient>' +
    '</defs>' +
    '<rect width="' + w + '" height="' + h + '" fill="#808080"/>' +
    '<g filter="blur(2px)">' +
      '<rect width="' + w + '" height="' + h + '" fill="#000080"/>' +
      '<rect width="' + w + '" height="' + h + '" fill="url(#Y)" class="mix"/>' +
      '<rect width="' + w + '" height="' + h + '" fill="url(#X)" class="mix"/>' +
      '<rect x="' + depth + '" y="' + depth + '" width="' + (w - 2 * depth) + '" height="' + (h - 2 * depth) +
        '" rx="' + r + '" ry="' + r + '" fill="#808080" filter="blur(' + depth + 'px)"/>' +
    '</g></svg>');
}

/* R·G·B 를 서로 다른 세기로 밀고 screen 으로 합친다 — 테두리에서 색이 갈라지는 게 색수차다 */
function lgFilter(w, h, r, depth, strength, ca){
  const map = lgMap(w, h, r, depth);
  const pass = (scale, mat, res) =>
    '<feDisplacementMap in="SourceGraphic" in2="m" scale="' + scale +
      '" xChannelSelector="R" yChannelSelector="G"/>' +
    '<feColorMatrix type="matrix" values="' + mat + '" result="' + res + '"/>';
  return "data:image/svg+xml;utf8," + encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="' + w + '" height="' + h + '">' +
    '<defs><filter id="d" color-interpolation-filters="sRGB">' +
      '<feImage x="0" y="0" width="' + w + '" height="' + h + '" href="' + map + '" result="m"/>' +
      pass(strength + ca * 2, "1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0", "R") +
      pass(strength + ca,     "0 0 0 0 0  0 1 0 0 0  0 0 0 0 0  0 0 0 1 0", "G") +
      pass(strength,          "0 0 0 0 0  0 0 0 0 0  0 0 1 0 0  0 0 0 1 0", "B") +
      '<feBlend in="R" in2="G" mode="screen"/><feBlend in2="B" mode="screen"/>' +
    '</filter></defs></svg>') + "#d";
}

const LG_SPEC = [
  [".wnav-pill", {depth: 5, strength: 42, ca: 3, blur: 4, bright: 1.06, sat: 1.7}],
  [".wnav-ic",   {depth: 5, strength: 34, ca: 2, blur: 4, bright: 1.06, sat: 1.7}]
];

function lgPaint(el, o){
  const w = Math.round(el.offsetWidth), h = Math.round(el.offsetHeight);
  if(!w || !h){ el.classList.remove("lg-on"); return; }
  const cs = parseFloat(getComputedStyle(el).borderRadius) || 0;
  const r = Math.min(cs, Math.min(w, h) / 2);
  el.style.backdropFilter = el.style.webkitBackdropFilter =
    "blur(" + (o.blur / 2) + "px) url('" + lgFilter(w, h, r, o.depth, o.strength, o.ca) +
    "') blur(" + o.blur + "px) brightness(" + o.bright + ") saturate(" + o.sat + ")";
  el.classList.add("lg-on");
}

function lgInit(){
  if(!LG_OK) return;                      /* 사파리·파이어폭스는 CSS 기본값 그대로 둔다 */
  LG_SPEC.forEach(([sel, o]) => {
    document.querySelectorAll(sel).forEach(el => {
      lgPaint(el, o);
      if(window.ResizeObserver) new ResizeObserver(() => lgPaint(el, o)).observe(el);
    });
  });
}
lgInit();

/* ══════════ GNB 로고 색 — 밑에 깔린 사진을 보고 뒤집는다 (2026-10-06) ══════════
   밝기는 캔버스로 잰다. 다만 다른 도메인 이미지는 CORS 때문에 픽셀을 읽을 수 없다(tainted canvas) —
   지금 썸네일 대부분이 핀터레스트라 거기서는 못 읽는다. 못 읽으면 '어둡다'로 보고 흰 로고로 간다.
   사진이 중간보다 밝은 경우가 드물고, 흰 로고에는 그림자가 깔려 있어서 밝은 사진에서도 읽히기 때문이다.
   썸네일을 자체 CDN(CORS 허용)으로 옮기면 이 측정이 그냥 동작하기 시작한다. */
const _navLum = {};
function imgLum(url, cb){
  if(url in _navLum){ cb(_navLum[url]); return; }
  const im = new Image();
  im.crossOrigin = "anonymous";
  im.onload = () => {
    try{
      const c = document.createElement("canvas"); c.width = 8; c.height = 8;
      const x = c.getContext("2d");
      /* 사진 전체가 아니라 로고가 놓이는 왼쪽 위만 본다 —
         전체 평균을 내면 하늘만 밝은 사진에서 엉뚱한 답이 나온다 */
      x.drawImage(im, 0, 0, im.naturalWidth / 2, im.naturalHeight / 3, 0, 0, 8, 8);
      const d = x.getImageData(0, 0, 8, 8).data;
      let s = 0;
      for(let i = 0; i < d.length; i += 4) s += 0.2126*d[i] + 0.7152*d[i+1] + 0.0722*d[i+2];
      _navLum[url] = s / (d.length / 4) / 255;
    }catch(e){ _navLum[url] = null; }      /* CORS 로 막힘 — 모른다 */
    cb(_navLum[url]);
  };
  im.onerror = () => { _navLum[url] = null; cb(null); };
  im.src = url;
}

function navInk(){
  const nav = document.querySelector(".wnav"), logo = nav && nav.querySelector(".wnav-logo");
  if(!logo || !logo.offsetParent) return;            /* 좁은 화면에서는 위 네비가 없다 */
  const sc = document.querySelector(".screen.active");
  const hero = sc && sc.querySelector(".hero-slider");
  /* 로고 아래쪽보다 히어로 밑변이 더 아래에 있으면 아직 사진 위다 */
  const over = !!hero && hero.getBoundingClientRect().bottom > logo.getBoundingClientRect().bottom;
  nav.classList.toggle("on-media", over);
  if(!over){ nav.classList.remove("media-light"); return; }

  const tr = document.getElementById("hs-track");
  const k = tr && tr.clientWidth ? Math.round(tr.scrollLeft / tr.clientWidth) : 0;
  const img = tr && tr.children[k] && tr.children[k].querySelector(".hs-img");
  const m = img && (img.style.backgroundImage || "").match(/url\(["']?(.+?)["']?\)/);
  if(!m){ nav.classList.remove("media-light"); return; }
  imgLum(m[1], L => nav.classList.toggle("media-light", L !== null && L > 0.62));
}

/* 스크롤은 화면 안쪽 .scroll 이 굴린다 — capture 로 받아야 전부 잡힌다 */
let _navRaf = 0;
function navInkSoon(){
  if(_navRaf) return;
  _navRaf = requestAnimationFrame(() => { _navRaf = 0; navInk(); });
}
document.addEventListener("scroll", navInkSoon, true);
window.addEventListener("resize", navInkSoon);
navInkSoon();

/* ?clean 파라미터: 리뷰용 점프바를 숨기고 실제 앱처럼 보기 */
if(new URLSearchParams(location.search).has("clean")) document.body.classList.add("clean");

const TABS =["scr-home","scr-search","scr-chat","scr-library","scr-my"];
/* 아직 로그인하지 않은 사람이 보는 화면들 */
const PRE_AUTH = ["scr-login","scr-agree","scr-ob1","scr-ob2","scr-ob3","scr-ob4","scr-ob5","scr-ob6"];
/* 하위 화면 → 위 네비에서 켜져야 할 메뉴 */
const NAV_HOME = {
  "scr-chatstart":"scr-chat", "scr-chatroom":"scr-chat",
  "scr-notekit":"scr-library", "scr-reader":"scr-library",
  "scr-settings":"scr-my", "scr-notiset":"scr-my", "scr-lang":"scr-my",
  "scr-legal":"scr-my", "scr-doc":"scr-my", "scr-help":"scr-my",
  "scr-ask":"scr-my", "scr-ask-done":"scr-my", "scr-account":"scr-my",
  "scr-read":"scr-my", "scr-interest":"scr-my", "scr-leave":"scr-my", "scr-orders":"scr-my",
  "scr-sub":"scr-my", "scr-pay":"scr-my", "scr-unsub":"scr-my", "scr-unsub-done":"scr-my",
  "scr-series":"scr-search",
  /* 상품 랜딩은 멤버십에서 들어온다. 나머지 셋도 만들면 여기 같이 적는다 */
  "scr-lp-class":"scr-price"
};
let stack = [];
let current = "scr-login";

function isWide(){ return window.matchMedia("(min-width:1024px)").matches; }

/* ══════════ 브랜딩 클래스 랜딩 ══════════
   원본에 있던 세 가지 움직임만 가져왔다. 부모 창 높이 알림(postMessage)은 뺐다 —
   그건 아임웹에 끼워 넣으려고 있던 것이고 여기서는 화면이 곧 우리 것이다. */

/* 스크롤을 따라 한 덩이씩 떠오른다. 한 번 보이면 더는 지켜보지 않는다 */
let lpRevealIO = null;
function lpReveal(){
  const items = document.querySelectorAll("#scr-lp-class .sec, #scr-lp-class .lp-stk");
  if(!items.length) return;
  if(!lpRevealIO){
    lpRevealIO = new IntersectionObserver(es=>{
      es.forEach(e=>{ if(e.isIntersecting){ e.target.classList.add("lp-on"); lpRevealIO.unobserve(e.target); } });
    }, {threshold:0.08, rootMargin:"0px 0px -40px 0px"});
  }
  items.forEach(el=>{ if(!el.classList.contains("lp-on")) lpRevealIO.observe(el); });
}

/* 숫자가 0 에서 제 값까지 올라간다 */
let lpCountIO = null;
function lpCount(){
  const nums = document.querySelectorAll("#scr-lp-class .lp-num[data-count]");
  if(!nums.length) return;
  if(!lpCountIO){
    lpCountIO = new IntersectionObserver(es=>{
      es.forEach(e=>{
        if(!e.isIntersecting) return;
        const el = e.target; lpCountIO.unobserve(el);
        const target = parseInt(el.dataset.count, 10);
        const suffix = el.dataset.suffix || "";
        const dur = 1100; let start = null;
        function step(ts){
          if(!start) start = ts;
          const p = Math.min((ts - start) / dur, 1);
          const cur = Math.round(target * (1 - Math.pow(1 - p, 3)));
          el.innerHTML = cur.toLocaleString("en-US") + '<span class="u">' + suffix + '</span>';
          if(p < 1) requestAnimationFrame(step);
        }
        requestAnimationFrame(step);
      });
    }, {threshold:0.4});
  }
  nums.forEach(n=>{ if(!n.dataset.lpDone){ n.dataset.lpDone = "1"; lpCountIO.observe(n); } });
}

/* 몇 개에 답할 수 있나 — 세어서 말을 바꾼다 */
function lpCheckUpdate(){
  const box = document.getElementById("lpCheck");
  const res = document.getElementById("lpCheckRes");
  if(!box || !res) return;
  const c = box.querySelectorAll(".lp-cq.on").length;
  let msg;
  if(c === 0)      msg = '체크해보세요. <b>0개</b> 선택됨.';
  else if(c <= 1)  msg = '<b>' + c + '개</b>. 막히는 게 많다면, 그게 바로 이 클래스가 채우는 자리예요.';
  else if(c <= 3)  msg = '<b>' + c + '개</b>. 방향은 잡혀가고 있어요. 나머지 빈칸이 전환을 가르는 차이예요.';
  else             msg = '<b>4개</b> 전부 체크하셨네요. 이미 기준이 있는 분이에요. 이 클래스로 더 날카롭게 다듬을 수 있어요.';
  res.innerHTML = msg;
}


/* 두 갈래 전환의 잉크도 같은 방식으로 옮긴다 */
function moveSegInk(seg){
  const ink = seg.querySelector(".seg-ink");
  const on = seg.querySelector("button.on");
  if(!ink) return;
  if(!on){ ink.style.opacity = 0; return; }
  if(!on.offsetWidth) return;          /* 아직 안 보이면 재지 않는다 */
  ink.style.opacity = 1;
  ink.style.width = on.offsetWidth + "px";
  ink.style.transform = "translateX(" + on.offsetLeft + "px)";
}
function moveAllSegInk(){ document.querySelectorAll(".seg").forEach(moveSegInk); }

/* 잉크를 지금 켜진 버튼 위로 옮긴다.
   버튼의 실제 위치·폭을 읽어서 옮기므로 글자 길이가 달라도 알아서 맞는다. */
function movePillInk(){
  const nav = document.querySelector(".wnav-pill");
  const ink = document.getElementById("pill-ink");
  if(!nav || !ink) return;
  const on = nav.querySelector("button.on");
  if(!on){ ink.style.opacity = 0; return; }   /* 어느 메뉴에도 없는 화면이면 숨긴다 */
  if(!on.offsetWidth) return;                 /* 네비가 아직 안 보이면 재지 않고 물러난다 */
  ink.style.opacity = 1;
  ink.style.width = on.offsetWidth + "px";
  ink.style.transform = "translateX(" + on.offsetLeft + "px)";
}

/* 데스크톱에서 가운데 창으로 뜨는 화면들 */
const MODAL_SCREENS = ["scr-interest","scr-settings","scr-notiset","scr-lang","scr-legal","scr-doc","scr-help","scr-ask","scr-ask-done","scr-account","scr-read","scr-leave","scr-orders","scr-sub","scr-pay","scr-unsub","scr-unsub-done"];

/* ── 하단 탭바의 물방울(리건, 2026-11-08) ──
   켜진 탭은 브랜드색 원이고, 바의 윗선이 그 원을 떠받치듯 솔는다.
   탭을 바꾸면 ① 원이 바 속으로 가라쥚아 골이 되고 ② 골이 목표 탭까지 흘러간 뒤
   ③ 거기서 다시 솔는다. 원이 뜨 채로 미끄러지지 않는 것이 이 모션의 핵심이다.
   ⚠ 탭바는 화면마다 하나씩 따로 있다. 탭을 누르면 화면이 먼저 바뀜 ‘새 화면의 탭바’가
     보이므로, 애니메이션은 새 탭바 위에서 ‘직전 자리 → 누른 자리’로 돌린다. */
const NAVGOO = (function(){
  /* ── 하단 탭바의 물방울(리건, 2026-11-08 · 모양은 2026-11-09 에 바뀌었다) ──
     켜진 탭은 브랜드색 원이고, 그 원이 들어앉을 만큼 바가 곡선으로 파인다. 원과 바는 떨어져 있다.
     탭을 바꾸면 ① 원이 가라앉아 파임이 얕아지고 ② 그 얕은 파임이 목표 탭까지 흘러간 뒤
     ③ 거기서 다시 솟는다. 원이 떠 있는 채로 미끄러지지 않는 것이 이 모션의 핵심이다.
     ⚠ 탭바는 화면마다 하나씩 따로 있다. 탭을 누르면 화면이 먼저 바뀌어 '새 화면의 탭바'가
       보이므로, 애니메이션은 새 탭바 위에서 '직전 자리 → 누른 자리'로 돌린다. */
  const LIFT = 48;      /* SVG·유리가 바 윗선 위로 더 뻗는 높이 (CSS 의 top:-48px 과 같아야 한다) */
  const R    = 30;      /* 원 반지름 — 아이콘과 메뉴명이 함께 들어가야 해서 크다 */
  const GAP  = 6;       /* 원과 바 사이의 틈 — 둘이 붙지 않고 떨어져 보이게 한다 */
  const UP   = 14;      /* 솟았을 때 원 중심 — 윗선보다 아래다(리건, 2026-11-09).
                           키울수록 원이 내려앉고 파임도 그만큼 깊어진다(깊이 = UP + Q).
                           4 → 14 (리건, 2026-11-17 — "더 아랫쪽으로 더 깊게, 더 파여 있게").
                           원이 윗선 위로 솔는 몴은 26px → 16px, 파임은 40px → 50px 이다.
                           ⚠ 이 값을 옮기면 CSS 의 .bottomnav.goo .nav-item.on 의 translateY 도
                              같은 몴만큼 같이 옮겨야 한다 — 아이콘과 이름이 원 가운데에 앉는다. */
  const DOWN = 24;      /* 가라앉았을 때 원 중심 (바 속) — 늘 UP 보다 깊어야 가라앉는 것이 보인다 */
  const FR   = 22;      /* 파인 자리의 어깨가 윗선으로 돌아오는 호의 반지름 */
  const RISE = R - UP + 4;  /* 켜진 원이 바 윗선 위로 솟는 높이 + 숨 쉴 자리 */
  const TRAV = 0.35;    /* 흐르는 동안 남겨 두는 파임의 깊이 비율 */
  const DUR  = 460;     /* 전환 하나 — 참고 영상이 0.43초다 */
  const A = 0.26, B = 0.62;   /* 가라앉기 → 흐르기 → 솟기 */
  const NS = "http://www.w3.org/2000/svg";
  const calm = matchMedia("(prefers-reduced-motion: reduce)");

  const Q  = R + GAP;                                                 /* 파인 자리의 반지름 */
  const DX = Math.sqrt((FR + Q) * (FR + Q) - (FR - UP) * (FR - UP));  /* 파임이 윗선으로 돌아오는 자리 */
  const TX = DX * Q / (Q + FR);                                       /* 두 호가 맞닿는 자리 */
  /* 윗선의 생김새 — 가운데는 원을 띄워 두른 오목한 호이고, 바깥은 윗선으로 되돌아가는 볼록한 어깨다.
     두 호는 접선이 같은 자리에서 만나 이어지므로 꺾임이 없다. 그래서 파인 자리가 깎아 낸 홈이
     아니라 흘러내린 자국으로 보인다.
     값은 파인 쪽이 양수다. amt 를 곱해 깊이를 조절한다 — 1 이면 다 파이고, 작을수록 얕다. */
  const prof = u => {
    u = Math.abs(u);
    if(u >= DX) return 0;
    if(u >= TX) return FR - Math.sqrt(Math.max(0, FR * FR - (u - DX) * (u - DX)));
    return UP + Math.sqrt(Math.max(0, Q * Q - u * u));
  };
  const easeIn   = t => t * t;
  const easeOut  = t => 1 - Math.pow(1 - t, 3);
  const easeBoth = t => t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

  let seq = 0;
  const made = new WeakMap();
  function of(nav){
    if(made.has(nav)) return made.get(nav);
    const items = Array.prototype.slice.call(nav.querySelectorAll(".nav-item"));
    if(!items.length) return null;
    const id   = "nav-clip-" + (seq++);
    const skin = document.createElement("div");
    const svg  = document.createElementNS(NS, "svg");
    const defs = document.createElementNS(NS, "defs");
    const clip = document.createElementNS(NS, "clipPath");
    const cutp = document.createElementNS(NS, "path");
    const fill = document.createElementNS(NS, "path");
    const line = document.createElementNS(NS, "path");
    const blob = document.createElementNS(NS, "circle");
    skin.className = "nav-glass";
    skin.style.clipPath = skin.style.webkitClipPath = "url(#" + id + ")";
    clip.setAttribute("id", id);
    clip.appendChild(cutp); defs.appendChild(clip);
    svg.setAttribute("class", "nav-goo");
    svg.setAttribute("aria-hidden", "true");
    fill.setAttribute("class", "nv-fill");
    line.setAttribute("class", "nv-line");
    blob.setAttribute("class", "nv-blob");
    svg.appendChild(defs); svg.appendChild(fill); svg.appendChild(line); svg.appendChild(blob);
    nav.insertBefore(svg, nav.firstChild);
    nav.insertBefore(skin, nav.firstChild);

    let W = 0, H = 0, raf = 0;
    /* 화면이 숨어 있으면 폭이 0 이다 — 그때는 .goo 를 떼어 CSS 기본 탭바로 두어야
       바탕 없는 탭바가 보이지 않는다(데스크톱 웹은 탭바 자체를 감춘다).
       탭바가 떠 있으므로 그만큼 스크롤 아래를 비워 둔다 — 마지막 줄이 탭바에 가리지 않게. */
    function measure(){
      const w = nav.clientWidth, h = nav.offsetHeight;
      const ok = w > 0 && h > 0;
      nav.classList.toggle("goo", ok);
      if(ok && (w !== W || h !== H)){
        W = w; H = h;
        svg.setAttribute("viewBox", "0 0 " + W + " " + (H + LIFT));
        const scr = nav.parentElement;
        if(scr){
          /* 마지막으로 놓인 것이 스크롤이면 그 안에 여백을 줌다 — 내용이 유리 밑으로 흘러가야
             바탕이 비치는 게 보인다. 입력창처럼 고정된 것이 마지막이면 화면 아래를 비워
             그것이 탭바 위에 서게 한다 — 안 그러면 둘이 겹쳐 버린다(낛타AI 화면). */
          const flow = Array.prototype.filter.call(scr.children,
            c => c !== nav && getComputedStyle(c).position !== "absolute");
          const tail = flow[flow.length - 1];
          const roomy = tail && tail.classList.contains("scroll");
          /* 고정된 것이 마지막이면 탭바 높이만으로는 모자란다 — 켜진 원이 탭바 위로 RISE 만큼
             솟아 있어서 그만큼 더 비워야 입력창이 원에 덮이지 않는다(코덱스, 2026-11-09). */
          scr.style.paddingBottom = roomy ? "" : (H + RISE) + "px";
          scr.querySelectorAll(":scope > .scroll").forEach(s =>
            s.style.paddingBottom = roomy ? (H + RISE) + "px" : "");
        }
      }
      return ok;
    }
    const mid = i => items[i].offsetLeft + items[i].offsetWidth / 2;
    function draw(cx, amt, cy, sc){
      const x0 = Math.max(0, cx - DX), x1 = Math.min(W, cx + DX);
      let c = "";
      for(let x = x0; x < x1; x += 2)
        c += "L" + x.toFixed(1) + "," + (LIFT + amt * prof(x - cx)).toFixed(2);
      c += "L" + x1.toFixed(1) + "," + (LIFT + amt * prof(x1 - cx)).toFixed(2);
      const d = "M0," + LIFT + c + "L" + W + "," + LIFT +
                "L" + W + "," + (H + LIFT) + "L0," + (H + LIFT) + "Z";
      fill.setAttribute("d", d);
      cutp.setAttribute("d", d);
      line.setAttribute("d", "M0," + LIFT + c + "L" + W + "," + LIFT);
      blob.setAttribute("cx", cx.toFixed(1));
      blob.setAttribute("cy", (LIFT + cy).toFixed(1));
      blob.setAttribute("r",  Math.max(0, R * sc).toFixed(2));
    }
    const mark = i => items.forEach((b, k) => b.classList.toggle("on", k === i));
    function rest(i){
      cancelAnimationFrame(raf);
      if(!measure()) return;
      mark(i);
      draw(mid(i), 1, UP, 1);
    }
    function run(from, to){
      if(!measure()) return;
      if(calm.matches || from < 0 || from === to || from >= items.length){ rest(to); return; }
      cancelAnimationFrame(raf);
      const x0 = mid(from), x1 = mid(to), t0 = performance.now();
      let lit = false;
      mark(-1);                       /* 흐르는 동안엔 어느 칸도 켜지 않는다 */
      raf = requestAnimationFrame(function step(now){
        const p = Math.min(1, (now - t0) / DUR);
        let cx, amt, cy, sc = 0;
        if(p < A){                                   /* ① 가라앉는다 */
          const e = easeIn(p / A);
          cx = x0; amt = 1 - (1 - TRAV) * e;
          cy = UP + (DOWN - UP) * e;
        }else if(p < B){                             /* ② 얕은 파임이 흘러간다 */
          const e = easeBoth((p - A) / (B - A));
          cx = x0 + (x1 - x0) * e; amt = TRAV; cy = DOWN;
        }else{                                       /* ③ 다시 솟는다 */
          const e = easeOut((p - B) / (1 - B));
          cx = x1; amt = TRAV + (1 - TRAV) * e;
          cy = DOWN + (UP - DOWN) * e;
          if(!lit){ lit = true; mark(to); }          /* 여기서 아이콘과 이름이 따라 올라온다 */
        }
        /* 원 크기는 따로 매기지 않고 파임에서 끌어낸다 — 그래야 솟는 동안에도 원이 바에
           걸치지 않고 가장자리 틈(GAP)이 그대로 남는다(코덱스, 2026-11-09).
           원 아래끝(cy + R·sc)이 파임 바닥(amt·(UP+Q))보다 GAP 만큼 늘 위에 있게 푼 식이다. */
        sc = Math.max(0, Math.min(1, (amt * (UP + Q) - GAP - cy) / R));
        draw(cx, amt, cy, sc);
        if(p < 1) raf = requestAnimationFrame(step); else rest(to);
      });
    }
    /* 어느 탭에도 안 속한 화면(웹의 요금제)에서도 바탕과 아래 여백은 있어야 한다.
       amt 를 0 으로 주면 파임 없이 곧은 바가 되고, 원은 반지름 0 이라 안 보인다(코덱스, 2026-11-09). */
    function flat(){
      cancelAnimationFrame(raf);
      if(!measure()) return;
      draw(W / 2, 0, UP, 0);
    }
    const g = { rest, run, flat, items };
    made.set(nav, g);
    return g;
  }

  let last = -1, lastId = "";          /* 직전에 켜져 있던 칸과 그 화면 */
  function sync(id, animate){
    const scr = document.getElementById(id);
    const nav = scr && scr.querySelector(".bottomnav");
    if(!nav) return;                   /* 탭바가 없는 화면은 그냥 둔다 — 리더·로그인 따위 */
    const g = of(nav); if(!g) return;
    let i = g.items.findIndex(b => b.dataset.tab === id);
    if(i < 0) i = g.items.findIndex(b => b.classList.contains("on"));
    if(i < 0){ g.flat(); return; }     /* 어느 칸에도 안 속한 화면(웹의 요금제 따위) */
    lastId = id;
    if(animate) g.run(last, i); else g.rest(i);
    last = i;
  }
  let rz;
  addEventListener("resize", () => {   /* 폭이 바뀌면 다시 재야 한다 */
    clearTimeout(rz);
    rz = setTimeout(() => { if(lastId) sync(lastId, false); }, 120);
  });
  return { sync };
})();
/* 화면이 바뀌면 탭바도 따라간다 — show() 를 고치지 않고 감싼다. */
const _showNavGoo = show;
show = function(id){ _showNavGoo(id); NAVGOO.sync(id, true); };

/* ── 화면 전환 ──
   show() 를 한 번 더 감싸 나가는 화면과 들어오는 화면이 같이 움직이게 한다.
   어느 쪽으로 갔는지는 show() 혼자서는 알 수 없다 — tab/go/back 이 미리 적어 둔다. */
const SCRMOVE = (function(){
  const nav0 = document.querySelector(".bottomnav");
  const TABS = nav0 ? Array.prototype.slice.call(nav0.querySelectorAll(".nav-item"))
                            .map(b => b.dataset.tab) : [];
  const calm = matchMedia("(prefers-reduced-motion: reduce)");
  let want = "fade", timer = 0;
  function lateral(fromId, toId){
    const a = TABS.indexOf(fromId), b = TABS.indexOf(toId);
    if(a < 0 || b < 0 || a === b) return "fade";
    return b > a ? "next" : "prev";
  }
  return {
    set(d){ want = d; },
    play(prev, id){
      const d = want; want = "fade";
      if(calm.matches) return;
      const next = document.getElementById(id);
      if(!prev || !next || prev === next) return;
      /* 앞선 전환이 아직 안 끝났으면 먼저 치운다 — 안 그러면 나가는 화면이 여러 장 남고,
         돌아왔을 때 한 화면이 .active 와 .scr-out 을 같이 달게 된다(코덱스, 2026-11-09). */
      document.querySelectorAll(".screen.scr-out").forEach(s => s.classList.remove("scr-out"));
      /* 탭바가 감춰져 있으면 데스크톱 배치다 — 그쪽은 좌우로 밀지 않는다.
         폭으로 가리지 않는 이유는 앱 프로토타입을 넓은 창에서 열어도 탭바가 그대로이기 때문이다. */
      const wide = nav0 && getComputedStyle(nav0).display === "none";
      document.body.setAttribute("data-nav", wide ? "wide" : (d === "tab" ? lateral(prev.id, id) : d));
      prev.classList.add("scr-out");
      clearTimeout(timer);
      timer = setTimeout(() => prev.classList.remove("scr-out"), 520);
      if(window.SMOOTH) SMOOTH.stop();   /* 굴러가던 관성은 화면이 바뀌면 멈춘다 */
    }
  };
})();
const _showMove = show;
show = function(id){
  const prev = document.querySelector(".screen.active");
  _showMove(id);
  SCRMOVE.play(prev, id);
};
const _tabMove = tab, _goMove = go, _backMove = back;
tab  = function(id){ SCRMOVE.set("tab");  _tabMove(id); };
go   = function(id){ SCRMOVE.set("push"); _goMove(id); };
back = function(){   SCRMOVE.set("pop");  _backMove(); };

/* ── 스크롤을 부드럽게 굴린다(관성 스크롤 · 스크롤 하이재킹) ──
   리건이 보여 준 SmoothScroll.js 의 방식을 그대로 옮겼다(2026-11-09). 라이브러리를 불러오지는
   않는다 — 프로토타입은 파일 하나로 열려야 하고, 그 라이브러리는 창(window) 하나만 굴린다.
   우리는 화면마다 따로 있는 .scroll 안쪽을 굴려야 해서 같은 알고리즘만 옮겨 적었다.
   ① 휠 한 칸을 '갈 거리'로 큐에 넣고, 매 프레임 그 거리의 일부씩 꺼내 더한다.
   ② 거리를 꺼내는 곡선이 pulse 다 — 앞은 가속, 뒤는 길게 감속한다. 그래서 휠을 멈춰도 미끄러진다.
      1000ms 중 250ms 에 38%, 500ms 에 79%, 750ms 에 94% 를 간다. 꼬리가 길어 구르는 느낌이 난다.
   ③ 빠르게 연달아 굴리면 칸이 겹쳐 쌓이고, 간격이 짧으면 가속까지 붙는다(최대 3배).
   ⚠ 트랙패드와 손가락은 건드리지 않는다 — 이미 관성이 있어 가로채면 되레 뻑뻑해진다.
      한 칸이 50px 미만이면 트랙패드로 본다(touchpadSupport:false 와 같은 뜻).
   ⚠ 끝에 닿았는데 더 밀면 가로채지 않는다 — 바깥 스크롤로 넘겨야 한다.
   ⚠ 밖에서 scrollTop 을 바꾸면(화면이 바뀔 때처럼) 곧바로 손을 뗀다. 안 그러면 되돌아간다.
   ⚠ 칸 넘김(scroll-snap)이 걸린 곳은 비켜 간다 — 리더가 그렇다. 둘이 서로 잡아당긴다. */
(function(){
  if(matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  if(matchMedia("(hover: none)").matches) return;      /* 손가락만 있는 기기는 그대로 둔다 */
  const O = {time:1000, step:100, accDelta:50, accMax:3, pulseScale:4, arrow:50, pad:50};

  let norm = 0;
  const pulse1 = x => {
    x *= O.pulseScale;
    if(x < 1) return x - (1 - Math.exp(-x));          /* 앞 — 가속 */
    const s = Math.exp(-1);
    return s + (1 - Math.exp(-(x - 1))) * (1 - s);    /* 뒤 — 길게 감속 */
  };
  const pulse = x => {
    if(x >= 1) return 1;
    if(x <= 0) return 0;
    if(!norm) norm = 1 / pulse1(1);                   /* 끝이 꼭 1 이 되게 맞춘다 */
    return pulse1(x) * norm;
  };
  let lastAt = 0;
  function accel(d){
    const now = Date.now(), gap = now - lastAt; lastAt = now;
    if(gap < O.accDelta){
      const f = Math.min(O.accMax, (1 + 50 / Math.max(1, gap)) / 2);
      if(f > 1) d *= f;
    }
    return d;
  }

  const made = new Map();
  function get(el){
    let r = made.get(el);
    if(r) return r;
    const que = [];
    let raf = 0, mine = -1, hard = false;
    /* ⚠ 웹에는 html{scroll-behavior:smooth} 가 걸려 있다. 그냥 scrollTop 에 넣으면 브라우저가
       또 한 번 부드럽게 굴리려 들어 우리 루프와 서로 잡아당겨 멈춰 버린다.
       behavior:"instant" 로 그 규칙을 비켜 가고, 그래도 안 들으면 인라인으로 꺼 둔다. */
    const put = v => {
      if(!hard){
        try{ el.scrollTo({top:v, behavior:"instant"}); }catch(e){ hard = true; }
        if(!hard && Math.abs(el.scrollTop - v) <= 2) return;
        hard = true;
      }
      el.style.scrollBehavior = "auto";
      el.scrollTop = v;
    };
    function step(){
      if(mine >= 0 && Math.abs(el.scrollTop - mine) > 2){ que.length = 0; raf = 0; mine = -1; return; }
      const now = Date.now();
      let dy = 0;
      for(let i = 0; i < que.length; i++){
        const it = que[i];
        const t = Math.min(1, (now - it.at) / O.time);
        const y = Math.round(it.d * pulse(t) - it.done);
        dy += y; it.done += y;
        if(t >= 1){ que.splice(i, 1); i--; }
      }
      if(dy) put(el.scrollTop + dy);
      mine = el.scrollTop;
      if(que.length) raf = requestAnimationFrame(step);
      else { raf = 0; mine = -1; }
    }
    r = {
      el,
      /* 그 방향으로 더 갈 자리가 남았는가 — 큐에 쌓인 것까지 쳐서 본다 */
      room(d){
        const max = el.scrollHeight - el.clientHeight;
        if(max <= 1) return false;
        let aim = el.scrollTop;
        for(const it of que) aim += it.d - it.done;
        return d > 0 ? aim < max - 1 : aim > 1;
      },
      push(d){
        que.push({d:d, done:0, at:Date.now()});
        if(!raf) raf = requestAnimationFrame(step);
      },
      /* 화면이 바뀌면 굴러가던 것을 버린다 — scrollTop 이 0 근처에서 0 으로 되돌아가면
         '밖에서 건드렸다'를 알아채지 못해 남은 큐가 다시 굴러간다(코덱스, 2026-11-09). */
      stop(){ que.length = 0; cancelAnimationFrame(raf); raf = 0; mine = -1; }
    };
    made.set(el, r);
    return r;
  }

  function bind(listen, el){
    const R = get(el);
    listen.addEventListener("wheel", e => {
      if(e.defaultPrevented || e.ctrlKey || e.deltaMode !== 0) return;
      if(Math.abs(e.deltaY) <= Math.abs(e.deltaX)) return;
      if(Math.abs(e.deltaY) < O.pad) return;           /* 트랙패드 — 그대로 둔다 */
      if(!R.room(e.deltaY)) return;                    /* 끝이다 — 바깥으로 넘긴다 */
      e.preventDefault();
      R.push(accel(e.deltaY / 100 * O.step));
    }, {passive:false});
  }
  document.querySelectorAll(".scroll").forEach(el => {
    if(getComputedStyle(el).scrollSnapType !== "none") return;
    bind(el, el);
  });
  const page = document.scrollingElement || document.documentElement;
  bind(window, page);

  /* 키보드도 같은 곡선으로 굴린다(keyboardSupport · arrowScroll 50).
     글을 쓰는 중이거나 다른 손잡이가 이미 가져간 키는 건드리지 않는다. */
  function pick(){
    const scr = document.querySelector(".screen.active");
    if(scr){
      /* 첫 .scroll 이 아니라 '지금 보이는' .scroll 을 고른다 — 검색은 검색하기·둘러보기가
         같은 화면 안에 둘 다 있고 하나는 숨어 있다(코덱스, 2026-11-09). */
      for(const s of scr.querySelectorAll(".scroll")){
        if(!s.offsetParent) continue;
        if(getComputedStyle(s).overflowY !== "auto") continue;
        if(s.scrollHeight - s.clientHeight > 1) return get(s);
      }
    }
    return page.scrollHeight - page.clientHeight > 1 ? get(page) : null;
  }
  window.SMOOTH = { stop(){ made.forEach(r => r.stop()); } };
  addEventListener("keydown", e => {
    if(e.defaultPrevented || e.ctrlKey || e.metaKey || e.altKey) return;
    const t = e.target;
    if(t && (/^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName) || t.isContentEditable)) return;
    /* 스페이스는 누를 것 위에서는 그 자리의 몫이다 — 가로채면 버튼이 안 눌린다 */
    if(e.key === " " && t && t.closest("button,a,[role=button],[tabindex]")) return;
    const R = pick(); if(!R) return;
    const page1 = Math.max(80, R.el.clientHeight - 48);
    let d = 0;
    if(e.key === "ArrowDown") d = O.arrow;
    else if(e.key === "ArrowUp") d = -O.arrow;
    else if(e.key === "PageDown") d = page1;
    else if(e.key === "PageUp") d = -page1;
    else if(e.key === " ") d = e.shiftKey ? -page1 : page1;
    else if(e.key === "End") d = R.el.scrollHeight;
    else if(e.key === "Home") d = -R.el.scrollHeight;
    else return;
    if(!R.room(d)) return;
    e.preventDefault();
    R.push(d);
  });
})();
function show(id){
  /* 관심사·설정은 보던 화면을 두고 그 위에 창으로 뜬다 */
  if(isWide() && MODAL_SCREENS.indexOf(id) >= 0){
    MODAL_SCREENS.forEach(m=>{ const e = document.getElementById(m); if(e) e.classList.remove("active"); });
    const el = document.getElementById(id); if(!el) return;
    el.classList.add("active");
    const sc = el.querySelector(".scroll"); if(sc) sc.scrollTop = 0;
    document.body.classList.add("modal-open");
    current = id;
    return;
  }
  document.body.classList.remove("modal-open");
  /* 알림만 화면을 갈아치우지 않고 종 아래 창으로 뜬다 */
  if(isWide() && id === "scr-noti"){
    document.getElementById("scr-noti").classList.add("active");
    document.body.classList.add("noti-open");
    return;
  }
  document.querySelectorAll(".screen").forEach(s=>s.classList.remove("active"));
  const el = document.getElementById(id);
  if(!el) return;
  el.classList.add("active");
  const sc = el.querySelector(".scroll"); if(sc) sc.scrollTop = 0;
  document.querySelectorAll(".sheet-wrap.on").forEach(s=>s.classList.remove("on"));
  requestAnimationFrame(navInk);          /* 화면이 바뀌면 로고 밑에 깔린 것도 바뀐다 */
  if(id === "scr-chatstart") resetChatStart();
  if(id === "scr-viewer"){ closeTip(); requestAnimationFrame(vSync); }
  if(id === "scr-done") confetti();
  if(id === "scr-reader"){ const tr = document.getElementById("rd-track");
    if(tr){ tr.scrollTop = 0; tr.querySelectorAll(".rd-card").forEach((c,k)=>c.classList.toggle("in", k===0)); rdSync(); } }
  current = id;
  document.querySelectorAll("#jumpbar button").forEach(b=>{
    b.classList.toggle("on", b.dataset.jump === id);
  });
  /* 위 네비도 아래 탭바와 같은 곳을 가리킨다 */
  /* 하위 화면에서도 원래 속한 메뉴가 켜져 있어야 한다.
     대화 중인데 아무 메뉴도 안 켜져 있으면 내가 어디에 있는지 알 길이 없다. */
  document.querySelectorAll(".wnav-pill button").forEach(b=>{
    b.classList.toggle("on", b.dataset.tab === (NAV_HOME[id] || id));
  });
  /* ⚠ 쟉크는 반드시 pre-auth 를 떼어낸 뒤에 율긴다.
     네비가 숨겨 있는 동안에 재면 버튼 폭이 0 이라
     쟉크가 폭 0 으로 깔리고, 그 위에 흰 글씨만 남아 글자가 사라진다. */
  /* 로그인·약관·온보딩에서는 네비와 푸터를 감춘다 */
  document.body.classList.toggle("pre-auth", PRE_AUTH.indexOf(id) >= 0);
  /* 코킷을 펴면 사이트 껍데기를 걷는다 */
  document.body.classList.toggle("reading", id === "scr-viewer");
  /* 낙타AI 는 방이라 푸터가 없다 */
  document.body.classList.toggle("chatting",
    id === "scr-chat" || id === "scr-chatstart" || id === "scr-chatroom");
  movePillInk();
  moveAllSegInk();
  if(id === "scr-lp-class") requestAnimationFrame(()=>{ lpReveal(); lpCount(); });
  window.scrollTo(0, 0);
}

/* 대화 시작 화면은 들어올 때마다 처음 상태로 되돌린다.
   시연 중 "이 중에 없어요"를 한 번 누르면 다음에 들어와도 계속 펼쳐져 있는 걸 막는다. */
function resetChatStart(){
  const f = document.getElementById("nk-follow"); if(!f) return;
  f.classList.remove("on");
  document.querySelectorAll("[data-optnone]").forEach(o=>o.style.display="");
  document.getElementById("nk-ci").classList.remove("focus");
  const a = document.querySelector("#scr-chatstart .chat-area"); if(a) a.scrollTop = 0;
}

function go(id){ if(id===current) return; stack.push(current); show(id); }
function tab(id){ stack = []; show(id); }
function back(){
  const prev = stack.pop();
  /* 창 안에서 창 밖으로 나가는 뒤로가기는 곧 창을 닫는 일이다 */
  if(isWide() && document.body.classList.contains("modal-open") && MODAL_SCREENS.indexOf(prev) < 0){
    document.body.classList.remove("modal-open");
    show(prev || "scr-my");
    return;
  }
  show(prev || "scr-home");
}



/* ── 화면 이동 목록을 접었다 펴기 ──
   넓은 화면에서만 접힌다. 좁은 화면에서는 .jumpwrap 이 display:contents 라
   껍데기가 없는 것처럼 지나가고, 목록은 원래 자리에 그대로 깔린다.
   ⚠ 껍데기는 여기서 만든다. 마크업을 건드리지 않으려는 것이다. */
function setupJumpbar(){
  const bar = document.getElementById("jumpbar");
  if(!bar || document.getElementById("jumpwrap")) return;

  const wrap = document.createElement("div");
  wrap.className = "jumpwrap";
  wrap.id = "jumpwrap";
  bar.parentNode.insertBefore(wrap, bar);
  wrap.appendChild(bar);

  const btn = document.createElement("button");
  btn.className = "jumptoggle";
  btn.type = "button";
  btn.innerHTML = '<i data-lucide="layout-grid"></i>화면 이동';
  /* column-reverse 라 먼저 넣은 것이 아래에 선다 */
  wrap.insertBefore(btn, bar);
  if(window.lucide) lucide.createIcons();

  btn.addEventListener("click", e=>{
    e.stopPropagation();
    wrap.classList.toggle("open");
  });
  /* 화면을 하나 고르면 닫는다. 열어 둔 채로 두면 고른 화면을 가린다 */
  bar.addEventListener("click", e=>{
    if(e.target.closest("[data-jump]")) wrap.classList.remove("open");
  });
  /* 밖을 누르거나 Esc 를 눌러도 닫는다 */
  document.addEventListener("click", e=>{
    if(!wrap.contains(e.target)) wrap.classList.remove("open");
  });
  document.addEventListener("keydown", e=>{
    if(e.key === "Escape") wrap.classList.remove("open");
  });
}

/* ── 마우스로도 밀 수 있게 ──
   손가락이 없는 자리에서는 가로 목록을 스크롤바로만 넘길 수 있었다.
   데스크톱 브라우저에서 살펴보기 편하도록 마우스로도 끌 수 있게 한다(리건, 2026-08-23).
   ⚠ 끌다 놓았을 때 카드가 열리면 안 된다. 4px 넘게 움직였으면 그 클릭은 삼킨다.
      삼키는 자리는 캡처 단계다 — 아래로 내려가기 전에 잡아야 카드가 못 받는다. */
function dragScroll(el){
  if(el.dataset.drag) return;
  el.dataset.drag = "1";
  let down = false, sx = 0, sl = 0, moved = 0;

  el.addEventListener("mousedown", e=>{
    if(e.button !== 0) return;
    /* 격자로 서 있으면 끌 것이 없다 — 받으면 카드 누름만 취소된다(코덱스, 2026-11-09) */
    if(getComputedStyle(el).display === "grid") return;
    down = true; sx = e.clientX; sl = el.scrollLeft; moved = 0;
  });
  window.addEventListener("mousemove", e=>{
    if(!down) return;
    const dx = e.clientX - sx;
    if(moved <= 4 && Math.abs(dx) > 4) el.classList.add("dragging");
    if(Math.abs(dx) > moved) moved = Math.abs(dx);
    if(moved > 4){ el.scrollLeft = sl - dx; e.preventDefault(); }
  });
  window.addEventListener("mouseup", ()=>{
    if(!down) return;
    down = false;
    el.classList.remove("dragging");
    /* 아래 click 이 먼저 지나간 뒤에 지운다. 안 그러면 다음 클릭까지 삼킨다 */
    setTimeout(()=>{ moved = 0; }, 0);
  });
  el.addEventListener("click", e=>{
    if(moved > 4){ e.stopPropagation(); e.preventDefault(); }
  }, true);
}

function startDragScroll(){
  document.querySelectorAll(".hscroll,.hs-track,.pc-track,.tagbar,.jumpbar,.new-grid")
    .forEach(dragScroll);
}

/* ── 카드 슬라이더 ──
   data-auto 를 단 가로 목록을 한 방향으로 계속 도는 슬라이더로 만든다.

   ① 사본을 한 벌 뒤에 붙인다. 마지막 장을 지나면 티 안 나게 처음으로 돌려놓기 위해서다.
      이게 없으면 끝에서 여섯 칸을 되감는 장면이 보인다 — 그건 슬라이더가 아니다.
      되돌리는 순간에는 애니메이션을 끈다. 눈에 걸리면 그 자리가 이음매로 읽힌다.
   ② 좌우 화살표를 붙인다. 저절로 넘어가더라도 손으로 넘길 수 있어야 한다.
      마크업은 건드리지 않고 여기서 감싸개와 함께 만든다.
   ③ 손이 닿으면 멈춘다. 읽는 중에 글이 움직이면 도움이 아니라 방해다.
      마우스가 얹혀 있는 동안 계속 멈추고, 떼면 한 박자 쉬었다 다시 간다.
   ④ 숨은 화면에서는 돌지 않는다. 다른 탭에 가 있는 동안 흘러가 버리면
      돌아왔을 때 보던 자리가 사라져 있다.
   ⑤ 원본 한 벌이 화면보다 좁으면 아예 켜지 않는다. 옮길 자리가 없는데 움직이면
      덜컥거리기만 한다.
   ⑥ 움직임을 줄여 달라고 해 둔 기기에서는 저절로 넘어가지 않는다. 화살표는 남긴다. */
const AUTO_MS = 3800;

function makeSlider(el){
  if(el.dataset.slider) return;
  const n = el.children.length;
  if(!n) return;
  el.dataset.slider = "1";

  /* ① 사본 한 벌 */
  Array.from(el.children).forEach(c=>{
    const d = c.cloneNode(true);
    d.dataset.clone = "1";
    d.setAttribute("aria-hidden", "true");
    el.appendChild(d);
  });

  /* ② 감싸개와 화살표 */
  const wrap = document.createElement("div");
  wrap.className = "slider";
  el.parentNode.insertBefore(wrap, el);
  wrap.appendChild(el);
  wrap.insertAdjacentHTML("beforeend",
    '<button class="sl-arr sl-prev" aria-label="이전" data-slide="-1"><i data-lucide="chevron-left"></i></button>' +
    '<button class="sl-arr sl-next" aria-label="다음" data-slide="1"><i data-lucide="chevron-right"></i></button>');
  if(window.lucide) lucide.createIcons();

  let hold = 0;                                   /* 이 시각까지는 쉰다 */
  let idx  = 0;                                   /* 지금 몇 번째 칸에 서 있나 */
  const rest = ms => hold = Date.now() + ms;

  /* ⚠ 칸 너비는 소수점까지 재야 한다. offsetWidth 는 정수로 반올림돼서
        calc((100% - 60px)/4) 같은 값이면 칸마다 조금씩 어긋나고, 그 오차가 쌓인다. */
  const stepW = ()=>{
    const first = el.children[0];
    const gap = parseFloat(getComputedStyle(el).columnGap) || 0;
    return first.getBoundingClientRect().width + gap;
  };

  /* 애니메이션 없이 제자리를 옮긴다 — 이음매를 감추는 일 */
  function jump(x){
    const keep = el.style.scrollBehavior;
    el.style.scrollBehavior = "auto";
    el.scrollLeft = x;
    void el.offsetHeight;
    el.style.scrollBehavior = keep;
  }

  /* ⚠ scrollLeft 에 한 칸씩 더하지 않는다. 더하면 오차가 쌓여 칸이 밀린다.
        몇 번째 칸인지를 세고 그 자리로 곧장 보낸다 — 늘 정확히 한 칸이다.
     ⚠ 되돌리는 것은 움직이기 전에 한다. 사본 첫 장과 원본 첫 장은 같은 그림이라
        그 사이에 자리를 옮겨 놓아도 눈에 걸리지 않는다. */
  function slide(dir){
    const step = stepW();
    if(idx >= n){ idx -= n; jump(step * idx); }              /* 사본 구간에 있었다면 */
    if(dir < 0 && idx === 0){ idx = n; jump(step * n); }      /* 왼쪽 끝에서 뒤로 */
    idx += dir;
    el.scrollTo({left: step * idx, behavior:"smooth"});
  }

  /* 손으로 민 뒤에는 실제로 어디 서 있는지 다시 센다 */
  let syncT = null;
  const sync = ()=>{
    const step = stepW();
    if(step > 0) idx = Math.round(el.scrollLeft / step);
  };
  const syncSoon = ()=>{ clearTimeout(syncT); syncT = setTimeout(sync, 420); };

  wrap.querySelectorAll("[data-slide]").forEach(b=>{
    b.addEventListener("click", e=>{
      e.stopPropagation();
      rest(6000);
      slide(Number(b.dataset.slide));
    });
  });

  /* ③ 손이 닿는 동안 */
  el.addEventListener("mouseenter", ()=> rest(6e5));
  el.addEventListener("mouseleave", ()=> rest(AUTO_MS));
  el.addEventListener("touchstart", ()=> rest(6e5), {passive:true});
  el.addEventListener("touchend",   ()=>{ rest(6000); syncSoon(); }, {passive:true});
  el.addEventListener("wheel",      ()=>{ rest(6000); syncSoon(); }, {passive:true});
  el.addEventListener("mouseup",    ()=>{ rest(6000); syncSoon(); });

  /* 창 폭이 바뀌면 칸 너비도 바뀐다. 서 있던 칸 그대로 다시 앉힌다 */
  window.addEventListener("resize", ()=>{
    if(!el.offsetParent) return;
    jump(stepW() * idx);
  });

  if(window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  setInterval(()=>{
    /* 모바일 폭에서는 저절로 넘기지 않는다(리건, 2026-11-17).
       앱과 같아야 한다 — 거기서는 손으로만 넘긴다.
       폭은 언제든 바뀜 수 있으니 돌 때마다 다시 본다. */
    if(window.matchMedia("(max-width:1023px)").matches) return;
    if(Date.now() < hold) return;
    if(!el.offsetParent) return;                  /* ④ 숨은 화면 */
    if(stepW() * n <= el.clientWidth) return;     /* ⑤ 넘칠 것이 없다 */
    slide(1);
  }, AUTO_MS);
}

function startAutoSlides(){
  document.querySelectorAll("[data-auto]").forEach(el=>{
    /* 두 칸 격자로 서 있는 목록은 슬라이더로 만들지 않는다.
       어느 폭에서 격자인지는 CSS 가 정한다 — 여기서는 그 결과만 읽는다. */
    if(el.hasAttribute("data-grid2") && getComputedStyle(el).display === "grid") return;
    makeSlider(el);
  });
}

// 히어로 슬라이더
const hsTrack = document.getElementById("hs-track");
const hsDots = document.querySelectorAll(".hs-dot");
if(hsTrack){
  hsTrack.addEventListener("scroll", ()=>{
    const i = Math.round(hsTrack.scrollLeft / hsTrack.clientWidth);
    hsDots.forEach((d,n)=>d.classList.toggle("on", n===i));
  }, {passive:true});
  hsDots.forEach(d=>d.addEventListener("click", ()=>{
    hsTrack.scrollTo({left: hsTrack.clientWidth * Number(d.dataset.hs), behavior:"smooth"});
  }));
}

/* 검색탭 세그먼트 전환 — 둘러보기에서는 고정 검색바를 숨긴다 */
/* 인사이트 탭 모드 — 검색탭의 sseg 와 같은 꼴이지만 스코프가 달라 따로 둔다 */
function lseg(key){
  document.querySelectorAll("[data-lseg]").forEach(b=>b.classList.toggle("on", b.dataset.lseg===key));
  document.querySelectorAll(".lseg-view").forEach(v=>v.classList.toggle("on", v.id==="lseg-"+key));
  /* 전환 뒤에는 새 목록의 처음부터 본다(리건, 2026-11-08).
     두 갈래가 한 스크롤을 나눠 쓰게 되면서 되돌릴 자리가 뷰가 아니라 그 스크롤이 됐다.
     데스크톱 웹은 문서가 스크롤하니(.scroll{overflow:visible}) 전환 띠가 화면 맨 위에
     오는 만큼만 올린다 — 더 올리면 방금 누른 버튼이 시야에서 사라진다. */
  const sc = document.querySelector("#scr-library .ins-scroll");
  if(sc){
    sc.scrollTop = 0;
    /* 띠가 이미 붙어 있으면 그 rect 는 붙은 자리(top:72px)를 가리켜 제자리를 알 수 없다.
       그래서 sticky 가 아닌 바로 앞 형제(지표)의 아래끝을 띠의 제자리로 쓴다. */
    const head = sc.querySelector(".ins-stat");
    if(head && getComputedStyle(sc).overflowY !== "auto"){
      const top = head.getBoundingClientRect().bottom + window.scrollY - 72;
      if(window.scrollY > top) window.scrollTo(0, top);
    }
  }
}
/* 검색·홈 화면의 상단바 — 내리면 내용과 함께 사라지고, 올리면 돌아온다(리건, 2026-11-09).
   스크롤한 만큼 1:1 로 밀어 올린다. '같이 사라지는' 느낌은 톡 숨는 것보다 이쪽이다.
   넓은 화면에서는 상단바가 display:none 이라 높이가 0 이다 — 그때는 아무것도 하지 않는다. */
(function(){
  ["scr-search", "scr-home", "scr-library", "scr-my"].forEach(hide);
  function hide(id){
  const sec = document.getElementById(id);
  const sc = sec && sec.querySelector(":scope > .scroll");
  /* 내 코킷의 머리는 .topbar 가 아니라 .gnb 다(2026-11-10) */
  const bar = sec && sec.querySelector(":scope > .topbar, :scope > .gnb");
  if(!sc || !bar) return;
  let off = 0, last = sc.scrollTop, queued = false;
  const read = () => {
    queued = false;
    const H = bar.offsetHeight;
    /* 떠 있지 않은 머리는 밀 수 없다 — 넓은 화면의 내 코킷은 머리가 제자리에 있는
       큰 제목이라 손대지 않는다(2026-11-10). 상단바는 거기서 아예 display:none 이라
       높이가 0 이다. 둘 중 하나라도 걸리면 치운 적도 없게 되돌린다. */
    if(!H || getComputedStyle(bar).position !== "absolute"){
      if(off){ off = 0; sec.style.setProperty("--tb-off", "0px"); }
      last = sc.scrollTop; return;
    }
    const y = Math.max(0, sc.scrollTop);
    off = Math.max(0, Math.min(H, off + (y - last)));
    last = y;
    if(y <= 0) off = 0;                      /* 맨 위에서는 늘 보인다 */
    sec.style.setProperty("--tb-off", off + "px");
  };
  sc.addEventListener("scroll", () => {
    if(!queued){ queued = true; requestAnimationFrame(read); }
  }, {passive:true});
  }
})();

/* 낙타AI 첫 화면의 입력칸 — 쓴 말을 들고 대화방으로 간다(리건, 2026-11-10).
   비어 있으면 예전처럼 말 거는 화면으로 보낸다. 눌리기 전에 data-go 만 바꿔 두면
   원래 있던 화면 전환이 그대로 받아 준다 — 전환을 두 벌 만들지 않는다. */
(function(){
  const box = document.getElementById("nk-home-ci");
  const send = document.getElementById("nk-home-send");
  if(!box || !send) return;
  const aim = () => {
    const say = box.value.trim();
    send.dataset.go = say ? "scr-chatroom" : "scr-chatstart";
    const first = say && document.querySelector("#scr-chatroom .bubble.user");
    if(first) first.textContent = say;
  };
  send.addEventListener("click", aim, true);   /* 화면 전환보다 먼저 읽는다 */
  box.addEventListener("keydown", e => {
    if(e.key === "Enter"){ e.preventDefault(); send.click(); }
  });
})();

/* ── 낙타AI 첫 화면의 코어 장면 · 세 번째 판(리건, 2026-11-17) ──
   기획에서 준 참고 영상과 같게 만든다. 지난 판은 하늘·빛·바닥을 캔버스로 그렸다가 반려됐다.
   이번에는 환경을 다시 영상(ins-r10, 2560×1440, 6초 반복)에 맡기고,
   캔버스는 영상에 없는 세 가지만 그린다 — 양옆의 산, 코어, 떠 있는 돌.
   그 밖의 자리는 전부 투명하다. 하늘·빛기둥·바닥·잔 알갱이는 그리지 않는다.
   예외가 하나 있다. 세로로 긴 화면에서 영상의 양옆이 잘려 나간 만큼만 옆 하늘을 어둡게 덮는다(옆 어둠).
   이것은 캔버스가 아니라 영상과 캔버스 사이의 .nk-stage::before 에 깐다. 아래 '옆 어둠' 대목에 적었다.
   예외가 하나 더 있다. 넓은 화면에서는 영상 양옆에 남는 자리를 캔버스가 그려서 채운다. 아래 '옆 바닥' 대목에 적었다.

   들어가는 마크업은 이렇다.
     <div class="nk-stage" aria-hidden="true">
       <video class="ins-vid" autoplay muted loop playsinline preload="auto" poster="../assets/ins/ins-r10.jpg">
         <source src="../assets/ins/ins-r10.mp4" type="video/mp4">
       </video>
       <video class="ins-vid ins-vid-b" muted loop playsinline preload="auto">
         <source src="../assets/ins/ins-r10.mp4" type="video/mp4">
       </video>
       <canvas class="ins-scene"></canvas>
     </div>
   영상이 두 장인 까닭은 아래 '영상 두 장 번갈아 띄우기'에 적었다. 되감기를 없애려는 것이다.

   자리 잡기: 영상은 CSS 가 cover 로 놓는다. 여기서 같은 계산을 해서
   영상 속 빛기둥이 모이는 점에 코어를 그린다. 화면 비율마다 따로 정한 구도는 없다.
   영상이 한 장이니 구도도 하나고, 화면에 맞추는 일은 cover 가 한다.

   그리는 순서는 뒤에서 앞이다.
   산(구워 둔 그림) → 산 밑동의 안개 → 먼 돌 → 코어의 빛 → 코어 알갱이 → 뜨거운 속 → 가까운 돌.

   움직임에는 되풀이되는 시계를 쓰지 않는다. 지난 판은 3.4초짜리 시계 하나에 사인을 얹어서
   기계가 숨 쉬는 것처럼 보였다. 이번에는 주기가 없는 잡음(noise)을 여러 빠르기로 겹쳐 쓴다.

   ⚠ 손잡이는 없다. 배경이라 손을 받으면 그 위에서 화면이 안 밀린다.
   ⚠ 합성은 normal(source-over)만 쓴다.
   ⚠ 색은 흰색과 회색뿐이다. 참고 영상에 라임이 없어서 라임 점을 뺐다. */
(function(){
  const stage = document.querySelector("#scr-chat .nk-stage");
  if(!stage) return;
  const cvs = stage.querySelector(".ins-scene");
  if(!cvs) return;
  /* ── 영상 두 장 번갈아 띄우기 (리건, 2026-11-18) ──
     영상 한 장을 loop 로 돌리면 끝에서 처음으로 되감을 때마다 깜빡인다. 두 가지가 겹친다.
     ① 그림 — 첫 장은 혼자 압축된다(IDR). 다른 장은 앞 장을 보고 압축돼서 오차가 서로 닮는데
        첫 장만 따로 논다. 그래서 되감는 자리에서 바뀌는 양이 보통의 세 배가 된다.
        품질을 올려도(crf 23→18) 줄지 않았다. 상수 양자화(qp 16)로 0.60 에서 0.36 까지만 줄었다.
     ② 시간 — 크롬이 되감을 때 20~40ms 더 걸리고 장을 하나 건너뛸 때가 있다.
        requestVideoFrameCallback 으로 재 보니 되감은 자리마다 나왔다. 압축으로는 못 잡는다.
     둘 다 '되감기' 자체에서 나온다. 그래서 보이는 영상은 되감지 않게 한다.
     같은 파일을 두 장 띄우고 번갈아 쓴다. 쉬는 쪽은 멈춰서 0 초에 세워 둔다.
     보이는 쪽이 끝에 닿기 전에 쉬는 쪽을 틀고, 0.6초 동안 녹여 바꾸고, 지나간 쪽을
     멈춰서 0 으로 돌린다. 보이는 영상이 되감는 일이 없다.

     겹치는 동안 두 그림은 1초치 어긋나 있다. 이 영상은 바닥 자갈이 고정이고 안개만
     천천히 흘러서, 그 차이가 평균 1.6단계다(255 중). 0.6초에 걸쳐 서서히 메워지므로
     한 장에 0.11단계씩이다. 보통 한 장 넘어갈 때(0.11)와 같은 크기다.
     어긋남은 0.6초를 넘기면 더 벌어지지 않는다(0.58초 1.72 · 1.0초 1.57 · 1.25초 1.66, 실측).
     그래서 미리 트는 시간은 넉넉히 잡았다.

     ⚠ 포개는 순서가 중요하다. 아래 영상은 늘 불투명하게 두고 위 영상의 투명도만 0↔1 로 움직인다.
       둘 다 반투명하게 하면 가운데쯤에서 뒤 바탕색이 25% 비쳐 화면이 한 번 어두워진다.
     ⚠ 바꿔 넣는 일은 rAF 가 아니라 타이머로 돈다. 창이 뒤로 가면 크롬이 rAF 를 초당 한 번까지
       늦추는데(실측), 그러면 바꿀 때를 놓쳐서 되감겨 버린다. 녹이는 일은 CSS transition 에
       맡긴다. 합성기가 맡아서 rAF 가 늦어도 매끄럽다.
     ⚠ 그래도 놓치면(화면 밖에 오래 있다 오면) loop 가 제 일을 한다. left 가 크게 나오는 걸로
       알아차려서 처음부터 다시 한다. */
  const vidA = stage.querySelector(".ins-vid");
  const vidB = stage.querySelector(".ins-vid-b");
  let vid = vidA;    /* 지금 보이는 쪽. 아래 '빛기둥 자국 덮기' 가 여기서 떠 간다 */
  const V_FADE = 0.60;    /* 녹여 바꾸는 데 걸리는 시간(초) */
  const V_LEAD = 1.00;    /* 쉬는 쪽을 미리 틀어 두는 시간(초) */
  const V_GO   = 0.74;    /* 남은 시간이 여기까지 오면 녹이기 시작한다. 끝나고도 0.14초 남는다 */
  let vStep = 0, vTimer = 0;
  if(vidB) vidB.style.transition = "opacity " + V_FADE + "s linear";
  function vhand(){
    if(!vidA || !vidB) return;
    const live = vid, idle = (vid === vidA ? vidB : vidA);
    const d = live.duration;
    if(!d || !isFinite(d) || d < 1) return;
    const left = d - live.currentTime;
    if(vStep === 0){
      if(left <= V_LEAD){
        vStep = 1;
        try{ idle.currentTime = 0; }catch(e){}
        const p = idle.play(); if(p && p.catch) p.catch(function(){});
      }
    }else if(vStep === 1){
      if(left > V_LEAD + 1){          /* 때를 놓쳤다. 되돌리고 다음 바퀴를 기다린다 */
        idle.pause(); try{ idle.currentTime = 0; }catch(e){}
        vStep = 0;
      }else if(left <= V_GO && idle.readyState >= 2){
        vStep = 2;
        vidB.style.opacity = (idle === vidB) ? "1" : "0";
        setTimeout(function(){
          live.pause(); try{ live.currentTime = 0; }catch(e){}
          vid = idle; vStep = 0;
        }, V_FADE * 1000 + 40);
      }
    }
  }
  const ctx = cvs.getContext("2d");
  if(!ctx) return;
  const host = stage.closest ? stage.closest("#scr-chat") : document.getElementById("scr-chat");
  const TAU = 6.283185307;
  /* 움직임을 줄여 달라고 설정한 사람에게는 한 장만 그리고 멈춘다 */
  const reduce = !!(window.matchMedia &&
                    window.matchMedia("(prefers-reduced-motion: reduce)").matches);

  /* 난수는 씨앗을 정해 둔다 — 열 때마다, 웹과 앱에서 같은 장면이 나온다.
     씨앗 숫자를 바꾸면 알갱이·돌·산의 모양이 전부 바뀐다. */
  let seed = 20261117;
  function rnd(){
    seed = (seed + 0x6D2B79F5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  }
  function gauss(){ return (rnd() + rnd() + rnd() - 1.5) / 0.5; }
  function lerp(a, b, t){ return a + (b - a) * t; }
  function clamp(v, a, b){ return v < a ? a : v > b ? b : v; }
  function smooth(t){ t = t < 0 ? 0 : t > 1 ? 1 : t; return t * t * (3 - 2 * t); }

  /* ── 잡음 ──
     h1 은 정수 하나를 0~1 로 바꾼다. vn 은 그 값을 정수 자리마다 놓고 사이를 부드럽게 잇는다.
     사인과 달리 되풀이되지 않는다. s 는 줄 번호다 — 번호가 다르면 전혀 다른 곡선이 나온다.
     nz 는 빠르기가 다른 두 겹을 더해 -1~1 로 돌려준다. 2.17 배는 첫 겹과 박자가 맞지 않게 고른 수다. */
  function h1(n){
    n = Math.imul(n ^ (n >>> 16), 0x7feb352d);
    n = Math.imul(n ^ (n >>> 15), 0x846ca68b);
    return ((n ^ (n >>> 16)) >>> 0) / 4294967296;
  }
  function vn(x, s){
    const i = Math.floor(x), f = x - i, k = (i * 1013 + s * 7919) | 0;
    const a = h1(k), b = h1((k + 1013) | 0);
    return a + (b - a) * f * f * (3 - 2 * f);
  }
  function nz(x, s){ return (vn(x, s) + 0.5 * vn(x * 2.17 + 5.3, s + 1)) * 1.3333 - 1; }

  /* ════════ 코어 ════════
     참고 영상의 코어는 고르게 뿌린 공이 아니다. 한쪽으로 쏠린 구름이다.
     그래서 알갱이를 네 무리로 나눈다.
       0 가닥   — 가운데를 휘감는 나선 가닥 여섯 줄 위를 흐른다(50%)
       1 속살   — 가운데에 몰린 덩이(34%)
       2 낱알   — 덩이 밖으로 멀리 흩어진 점(9%)
       3 떨어지는 것 — 덩이에서 튕겨 나가 사라지고, 다시 안에서 생긴다(7%)
     6000 개를 만들어 두고, 코어가 화면에 크게 그려질수록 앞에서부터 많이 꺼내 쓴다.
     무리를 무작위로 섞어 두었기 때문에 몇 개를 꺼내든 무리의 비율은 같다. */
  const N_ARM = 6;
  const ARM = [];
  for(let j = 0; j < N_ARM; j++){
    ARM.push({th: j / N_ARM * TAU + (rnd() - 0.5) * 0.9,   /* 가닥이 시작하는 각도 */
              w: 1.7 + rnd() * 1.9,                        /* 끝까지 가며 감기는 각도(라디안). 모두 같은 쪽으로 감긴다 */
              q: 0.50 + rnd() * 0.50,                      /* 가닥이 놓인 면이 기운 정도. 1 이면 정면, 작을수록 누웠다 */
              al: rnd() * 3.1416,                          /* 기운 방향 */
              r0: 0.07 + rnd() * 0.10,                     /* 가닥의 안쪽 끝(코어 반지름의 배수) */
              r1: 0.86 + rnd() * 0.30});                   /* 바깥쪽 끝. 가닥마다 길이가 달라 덩이가 찌그러진다 */
  }
  const ARMS = ARM.map(() => ({th: 0, w: 0, q: 1, ca: 1, sa: 0, r0: 0, r1: 1, b: 1}));
  const N_CORE = 6000;
  const CORE = [];
  for(let i = 0; i < N_CORE; i++){
    const c = rnd(), k = c < 0.50 ? 0 : c < 0.84 ? 1 : c < 0.93 ? 2 : 3;
    /* 크기(지름, 코어 반지름이 80px 일 때의 px).
       열 중 일곱은 1px 안팎의 점, 둘은 1~2px, 나머지가 눈에 띄는 밝은 점이다.
       가장 큰 것도 3px 을 조금 넘는다. 더 키우면 또렷한 점이 아니라 흐린 원반으로 보인다(확인함). */
    const z = rnd();
    let sz = z < 0.70 ? 0.60 + rnd() * 0.60 : z < 0.93 ? 1.1 + rnd() * 0.8
           : z < 0.985 ? 1.7 + rnd() * 0.8 : 2.4 + rnd() * 0.8;
    const p = {k: k, sz: sz, al: 0.50 + rnd() * 0.50,
               sd: 1000 + i,                     /* 이 알갱이만의 잡음 줄 번호 */
               tf: 0.35 + rnd() * 1.3,           /* 반짝이는 빠르기 */
               /* 스물다섯 중 하나는 가끔 확 밝아진다. 빠르기가 저마다 달라 박자가 안 맞는다 */
               fl: rnd() < 0.04, ff: 0.18 + rnd() * 0.5,
               j: 0, s0: 0, rate: 0, off: 0, jr: 0, r: 0, ang: 0, spd: 0, wa: 0, T: 1, ph: 0};
    if(k === 0){
      p.j = (rnd() * N_ARM) | 0;
      p.s0 = rnd();
      /* 가닥을 따라 흐르는 빠르기. 한 번 끝까지 가는 데 25~80초다.
         다섯 중 하나는 거꾸로(안쪽으로) 흐른다 — 모두 한쪽으로만 가면 분수처럼 보인다 */
      p.rate = (rnd() < 0.2 ? -1 : 1) * (0.0125 + rnd() * 0.0275);
      p.off = gauss();                 /* 가닥 옆으로 비킨 정도 */
      p.jr = gauss() * 0.03;
    } else if(k === 1){
      p.r = Math.pow(rnd(), 0.9) * 0.96;   /* 0.5 제곱이면 고르게 퍼진다. 0.9 제곱이라 가운데가 조금 더 짙다 */
      p.ang = rnd() * TAU;
      p.al *= 0.9;
    } else if(k === 2){
      p.r = 0.95 + 0.70 * Math.pow(rnd(), 1.8);  /* 반지름의 0.95~1.65배 거리. 가까운 쪽에 더 많다 */
      p.ang = rnd() * TAU;
      p.spd = (rnd() < 0.5 ? -1 : 1) * (0.006 + rnd() * 0.02);
      p.wa = 0.04 + rnd() * 0.10;
      p.sz *= 1.15;
    } else {
      p.T = 7 + rnd() * 12;            /* 한 번 튕겨 나갔다 사라지는 데 걸리는 초. 7~19초로 제각각이다 */
      p.ph = rnd();
    }
    CORE.push(p);
  }

  /* ── 미리 구워 두는 그림들 ──
     점마다 번짐을 계산하면 느리다. 번진 동그라미를 한 번 구워 두고 도장처럼 찍는다. */
  function sprite(rgb, stops, n){
    const c = document.createElement("canvas");
    c.width = c.height = n;
    const cc = c.getContext("2d");
    const g = cc.createRadialGradient(n / 2, n / 2, 0, n / 2, n / 2, n / 2);
    for(let i = 0; i < stops.length; i += 2)
      g.addColorStop(stops[i], "rgba(" + rgb + "," + stops[i + 1] + ")");
    cc.fillStyle = g; cc.fillRect(0, 0, n, n);
    return c;
  }
  /* 알갱이 도장 — 속이 꽉 차고 가장자리만 살짝 번진다. 참고 영상의 점은 또렷하다 */
  const SP_DOT = sprite("255,255,255", [0, 1, 0.38, 1, 0.62, 0.34, 1, 0], 32);
  /* 넓은 빛. 가운데가 밝고 멀리까지 옅게 퍼진다.
     푸른 기를 걷었다(238,243,250 → 242,246,232). 화면 전체가 차가운 회색으로만 보였다 */
  const SP_GLOW = sprite("242,246,232", [0, 1, 0.10, 0.72, 0.25, 0.40, 0.45, 0.17, 0.70, 0.05, 1, 0], 256);
  /* 코어의 라임 후광(리건, 2026-11-17). 흰 빛보다 넓게, 아주 옅게 둘러친다.
     알갱이는 흰색 그대로 두고 둘레만 물들인다 — 알갱이까지 칠하면 코어가 노랗게 뜬다 */
  const SP_LIME = sprite("205,231,92", [0, 0.62, 0.18, 0.40, 0.42, 0.17, 0.72, 0.04, 1, 0], 256);
  /* 뜨거운 속. 거의 하얗게 날아간 자리인데, 순백(255,255,255)에서 파랑만 조금 뺐다(리건, 2026-11-17).
     순백이면 핵만 흑백으로 남아 둘레의 형광빛과 따로 논다.
     파랑을 다 빼면 누런색이 된다. 226 까지만 내려서 흰빛에 형광 기만 돌게 했다 */
  const SP_HOT = sprite("248,255,226", [0, 1, 0.30, 1, 0.55, 0.50, 0.80, 0.12, 1, 0], 128);
  /* 핵의 형광빛(리건, 2026-11-17). "형광빛을 코어의 핵에 넣고 은은하게 퍼지게."
     2장으로 나눴다. SP_NUC 는 핵 가까이에만 진하게 찍고, SP_NUCW 는 그 바깥으로 아주 옅게 번진다.
     처음에는 1장을 넓게(1.15R) 찍었는데 알갱이 구름 전체가 고르게 물들어서
     핵에서 빛이 나는 것이 아니라 누런 공으로 보였다(확인함). 형광은 좁고 진해야 난다.
     색은 브랜드 라임(223,240,0)보다 초록 쪽으로 밀고 파랑을 74~150 남겼다.
     228,255,120 처럼 빨강과 초록이 비슷하면 빛으로 퍼졌을 때 노랑(겨자색)으로 읽힌다(확인함).
     반대로 186,252,96 까지 밀면 라임이 아니라 네온 초록이 된다(확인함). 그 사이인 202,254,100 에서 멈췄다.
     SP_NUC 는 자리마다 색이 달라서 sprite() 로는 못 굽는다. sprite() 는 한 가지 색만 받는다 */
  const SP_NUCW = sprite("184,248,80", [0, 1, 0.30, 0.80, 0.60, 0.36, 0.85, 0.08, 1, 0], 128);
  const SP_NUC = (function(){
    const n = 256, c = document.createElement("canvas");
    c.width = c.height = n;
    const cc = c.getContext("2d");
    const g = cc.createRadialGradient(n / 2, n / 2, 0, n / 2, n / 2, n / 2);
    g.addColorStop(0, "rgba(248,255,226,1)");
    g.addColorStop(0.13, "rgba(222,255,150,0.86)");
    g.addColorStop(0.30, "rgba(202,254,100,0.54)");
    g.addColorStop(0.52, "rgba(186,248,80,0.22)");
    g.addColorStop(0.78, "rgba(178,246,74,0.06)");
    g.addColorStop(1, "rgba(178,246,74,0)");
    cc.fillStyle = g; cc.fillRect(0, 0, n, n);
    return c;
  })();
  /* 산 밑동의 안개. 색은 영상의 지평선 안개(대략 124,129,136)에 맞췄다 */
  const SP_FOG = sprite("124,129,136", [0, 1, 0.30, 0.62, 0.60, 0.22, 1, 0], 128);

  /* ════════ 돌 ════════
     참고 영상의 돌은 빛을 받아 밝고, 울퉁불퉁하게 깨진 덩어리이며, 천천히 구른다.
     작은 다면체를 진짜로 돌려서 그리고, 면마다 빛을 얼마나 받는지 계산해 칠한다.
     지난 판은 팔면체·쌍뿔·상자를 조금 찌그러뜨린 것이라 도형 견본처럼 보였다. 그래서 이렇게 바꿨다.
       1) 바탕은 정이십면체다. 큰 돌은 한 번 더 쪼갠 것(꼭짓점 42, 면 80)을 써서 윤곽의 모서리가 잘다.
          작은 돌은 쪼개지 않은 것(꼭짓점 12, 면 20)을 쓴다 — 몇 px 짜리에서는 차이가 안 보인다.
       2) 꼭짓점마다 다른 양으로 밀고 당긴다. 혹 다섯 개를 아무 방향에나 붙이고 낱낱이 또 흔든다.
       3) 아무 축으로나 늘이거나 누른다. 셋 중 하나는 납작한 판, 넷 중 하나는 길쭉한 조각, 나머지는 덩이다.
       4) 아무 방향의 평면으로 서너 번 잘라 낸다. 잘린 자리가 깨진 돌의 평평한 면과 날 선 모서리가 된다.
     면마다 밝기를 조금씩 다르게 타고나게 하고(al), 팬 자리의 면은 더 어둡게 한다.
     빛 계산에는 면의 방향과 돌 한가운데에서 본 방향을 6:4 로 섞어 쓴다 —
     면의 방향만 쓰면 밝기가 계단처럼 딱딱 끊긴다.

     이 다면체는 이제 작은 돌에만 쓴다(리건, 2026-11-18. "파편도 진짜 돌처럼").
     큰 돌(반지름 3.2px 이상)은 아래 '큰 돌' 대목에서 미리 구운 그림으로 그린다.
     면 80장에 회색을 한 가지씩 칠한 것은 윤곽은 돌인데 겉이 종이접기처럼 보였다. */
  function unit(){
    let x = gauss(), y = gauss(), z = gauss();
    const l = Math.hypot(x, y, z) || 1;
    return [x / l, y / l, z / l];
  }
  function makeShape(sub){
    const g = 1.618034;
    const V = [[-1,g,0],[1,g,0],[-1,-g,0],[1,-g,0],[0,-1,g],[0,1,g],[0,-1,-g],[0,1,-g],[g,0,-1],[g,0,1],[-g,0,-1],[-g,0,1]];
    let F = [[0,11,5],[0,5,1],[0,1,7],[0,7,10],[0,10,11],[1,5,9],[5,11,4],[11,10,2],[10,7,6],[7,1,8],
             [3,9,4],[3,4,2],[3,2,6],[3,6,8],[3,8,9],[4,9,5],[2,4,11],[6,2,10],[8,6,7],[9,8,1]];
    let i;
    for(const v of V){ const l = Math.hypot(v[0], v[1], v[2]); v[0] /= l; v[1] /= l; v[2] /= l; }
    if(sub){
      const mid = {}, F2 = [];
      const m = (a, b) => {
        const k = a < b ? a * 64 + b : b * 64 + a;
        if(mid[k] === undefined){
          const q = [V[a][0] + V[b][0], V[a][1] + V[b][1], V[a][2] + V[b][2]], l = Math.hypot(q[0], q[1], q[2]);
          V.push([q[0] / l, q[1] / l, q[2] / l]); mid[k] = V.length - 1;
        }
        return mid[k];
      };
      for(const f of F){
        const a = m(f[0], f[1]), b = m(f[1], f[2]), c = m(f[2], f[0]);
        F2.push([f[0], a, c], [f[1], b, a], [f[2], c, b], [a, b, c]);
      }
      F = F2;
    }
    /* 2) 혹과 흔들기 */
    const lobes = [];
    for(i = 0; i < 5; i++){ const u = unit(); u.push((rnd() - 0.35) * 0.75); lobes.push(u); }
    const jit = sub ? 0.17 : 0.26;
    for(const v of V){
      let r = 1 + (rnd() - 0.5) * 2 * jit;
      for(const l of lobes){ const d = v[0] * l[0] + v[1] * l[1] + v[2] * l[2]; if(d > 0) r += l[3] * d * d; }
      if(r < 0.42) r = 0.42;
      v[0] *= r; v[1] *= r; v[2] *= r;
    }
    /* 3) 늘이기와 누르기 */
    const kind = rnd();
    const st = [[unit(), kind < 0.33 ? 0.34 + rnd() * 0.20 : kind < 0.58 ? 1.6 + rnd() * 0.7 : 0.8 + rnd() * 0.4],
                [unit(), 0.60 + rnd() * 0.40]];
    for(const s of st) for(const v of V){
      const d = (v[0] * s[0][0] + v[1] * s[0][1] + v[2] * s[0][2]) * (s[1] - 1);
      v[0] += d * s[0][0]; v[1] += d * s[0][1]; v[2] += d * s[0][2];
    }
    /* 4) 평면으로 잘라 내기. 그 방향으로 가장 튀어나온 곳의 50~85% 자리에서 자른다 */
    const nCut = 3 + ((rnd() * 3) | 0);
    for(i = 0; i < nCut; i++){
      const n = unit();
      let ext = 0;
      for(const v of V) ext = Math.max(ext, v[0] * n[0] + v[1] * n[1] + v[2] * n[2]);
      const lim = ext * (0.50 + rnd() * 0.35);
      for(const v of V){
        const e = v[0] * n[0] + v[1] * n[1] + v[2] * n[2] - lim;
        if(e > 0){ v[0] -= e * n[0]; v[1] -= e * n[1]; v[2] -= e * n[2]; }
      }
    }
    /* 한가운데로 옮기고 가장 먼 꼭짓점이 1 이 되게 줄인다 */
    let mx = 0, my = 0, mz = 0, far = 0;
    for(const v of V){ mx += v[0]; my += v[1]; mz += v[2]; }
    mx /= V.length; my /= V.length; mz /= V.length;
    for(const v of V){ v[0] -= mx; v[1] -= my; v[2] -= mz; far = Math.max(far, Math.hypot(v[0], v[1], v[2])); }
    for(const v of V){ v[0] /= far; v[1] /= far; v[2] /= far; }
    /* 면마다 적어 두는 값 열 개: 바깥 방향(3) · 빛 계산용 방향(3) · 한가운데(3) · 타고난 밝기(1).
       잘려서 넓이가 없어진 면은 버린다 */
    const FI = [], D = [];
    for(const f of F){
      const a = V[f[0]], b = V[f[1]], c = V[f[2]];
      let nx = (b[1] - a[1]) * (c[2] - a[2]) - (b[2] - a[2]) * (c[1] - a[1]);
      let ny = (b[2] - a[2]) * (c[0] - a[0]) - (b[0] - a[0]) * (c[2] - a[2]);
      let nz2 = (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]);
      const l = Math.hypot(nx, ny, nz2);
      if(l < 0.0004) continue;
      nx /= l; ny /= l; nz2 /= l;
      const qx = (a[0] + b[0] + c[0]) / 3, qy = (a[1] + b[1] + c[1]) / 3, qz = (a[2] + b[2] + c[2]) / 3;
      const ql = Math.hypot(qx, qy, qz) || 1;
      if(nx * qx + ny * qy + nz2 * qz < 0){ nx = -nx; ny = -ny; nz2 = -nz2; }
      let sx = 0.6 * nx + 0.4 * qx / ql, sy = 0.6 * ny + 0.4 * qy / ql, sz = 0.6 * nz2 + 0.4 * qz / ql;
      const sl = Math.hypot(sx, sy, sz) || 1;
      FI.push(f);
      D.push(nx, ny, nz2, sx / sl, sy / sl, sz / sl, qx, qy, qz,
             (0.74 + rnd() * 0.34) * (0.66 + 0.34 * Math.min(1, ql / 0.6)));
    }
    return {V: V, F: FI, D: D};
  }
  const SHAPE_HI = [], SHAPE_LO = [];
  for(let i = 0; i < 16; i++) SHAPE_HI.push(makeShape(true));
  for(let i = 0; i < 20; i++) SHAPE_LO.push(makeShape(false));
  /* 흐린 돌에 까는 번진 덩이 셋(어두운 것·중간·밝은 것). 멀거나 빠른 돌은 초점이 나가 보여야 한다.
     캔버스의 흐림 효과(filter)는 느리고 사파리에서 안 되므로, 번진 도장을 깔고 그 위에 면을 옅게 그린다 */
  const SP_SOFT = ["100,105,112", "152,158,166", "206,211,218"].map(c => sprite(c, [0, 1, 0.42, 0.86, 0.72, 0.32, 1, 0], 48));

  /* 돌 260 개. 자리는 화면이 아니라 영상을 기준으로 잡는다(u 가로, v 세로, 0~1).
     영상이 cover 로 잘리면 돌도 같이 잘린다 — 그래서 어느 화면에서나 구도가 같다.
     z 는 깊이다. 0 이 가장 멀고 1 이 가장 가깝다. 가까울수록 크고 빨리 움직인다.
     - 열 중 넷 반은 빛기둥 둘레(가운데)에 모으고 나머지는 고르게 뿌린다.
     - 열한 개 중 하나는 큰 돌이다. 큰 돌은 가까운 쪽(z 0.55 이상)에만 둔다.
     - 돌은 바닥 근처(v0)에서 서서히 나타나 위로 떠오르고, 화면 위로 나가면 다시 아래에서 생긴다.
       열 중 일곱은 지평선(0.66) 위에서, 셋만 그 아래에서 생긴다. 그래서 바닥 쪽은 돌이 성기다. */
  const N_ROCK = 260;
  const ROCK = [];
  for(let i = 0; i < N_ROCK; i++){
    const big = rnd() < 0.09;
    const z = big ? 0.55 + rnd() * 0.45 : Math.pow(rnd(), 1.4);
    let ax = gauss(), ay = gauss(), az = gauss();
    const al = Math.hypot(ax, ay, az) || 1;
    const u = rnd() < 0.45 ? 0.5 + gauss() * 0.13 : rnd() * 1.04 - 0.02;
    ROCK.push({pick: rnd(), z: z, big: big,
      /* 반지름(px, 영상 폭이 700px 로 그려질 때). 대부분 1~2.5px 이고 큰 돌만 4~7.6px 다.
         여기에 깊이에 따라 0.55~1.5 배가 곱해진다 */
      rad: big ? 4.0 + rnd() * 3.6 : clamp(1.5 * Math.exp(gauss() * 0.5), 0.7, 3.4),
      u: u, side: u < 0.5 ? -1 : 1,
      v0: rnd() < 0.70 ? 0.50 + rnd() * 0.16 : 0.66 + rnd() * 0.14,
      sp: 0.0035 + rnd() * 0.0075,           /* 떠오르는 빠르기(1초에 영상 높이의 몇 배) */
      ph: rnd(), sway: 0.006 + rnd() * 0.014, sd: i,
      ax: ax / al, ay: ay / al, az: az / al,     /* 구르는 축. 돌마다 다르다 */
      rs: (rnd() < 0.5 ? -1 : 1) * (0.12 + rnd() * 0.55) * (big ? 0.6 : 1),   /* 구르는 빠르기(라디안/초) */
      rp: rnd() * TAU,
      shH: SHAPE_HI[(rnd() * SHAPE_HI.length) | 0], shL: SHAPE_LO[(rnd() * SHAPE_LO.length) | 0]});
  }
  /* 큰 돌로 그려질 때 쓸 구운 그림의 번호(0~5). rnd를 더 부르면 뒤에 만드는 것들이 다 바뀌므로 돌의 번호에서 뽑는다 */
  for(const d of ROCK) d.st = (h1(d.sd * 7 + 31) * 6) | 0;
  ROCK.sort((a, b) => a.z - b.z);          /* 먼 것부터 그린다. 깊이는 바뀌지 않으니 한 번만 줄 세운다 */
  let ROCK_MID = 0;                        /* 여기까지가 코어보다 뒤에 있는 돌이다 */
  while(ROCK_MID < N_ROCK && ROCK[ROCK_MID].z < 0.5) ROCK_MID++;
  /* 회색 64 단. 면을 칠할 때마다 색 글자를 새로 만들지 않으려고 미리 적어 둔다.
     영상이 푸른 기가 도는 회색(빨강보다 파랑이 9쯤 높다)이라 돌도 같게 맞췄다 */
  const PAL = [];
  for(let i = 0; i < 64; i++){
    const g = i * 4 + 2;
    PAL.push("rgb(" + Math.max(0, g - 4) + "," + g + "," + Math.min(255, g + 5) + ")");
  }
  const PX = new Float32Array(42), PY = new Float32Array(42);
  const FZ = new Float32Array(80), FO = new Uint8Array(80);     /* 보이는 면의 깊이와 그리는 차례 */

  /* ── 산과 큰 돌을 구울 때 쓰는 잡음 ──
     위의 vn은 줄 하나짜리라 면이나 덩어리에는 못 쓴다. 여기 것은 2차원(vn2)과 3차원(vn3)이다.
     난수 65536개를 표에 적어 두고 꺼내 쓴다. 굽는 동안 수백만 번 부르므로 그때마다 h1 을 돌리면 느리다.
     mkRnd는 rnd와 같은 식의 난수를 씨앗만 따로 받아 만든다.
     새로 넣은 것들이 rnd를 한 번이라도 더 부르면 그 뒤에 만드는 돌의 자리, 능선, 안개, 바닥 자갈이 전부 바뀐다.
     그래서 새 모양은 모두 mkRnd로 만든다. */
  const NTAB = new Float32Array(65536);
  for(let i = 0; i < 65536; i++) NTAB[i] = h1(i + 911);
  function vn2(x, y){
    const ix = Math.floor(x), iy = Math.floor(y);
    let fx = x - ix, fy = y - iy;
    fx = fx * fx * (3 - 2 * fx); fy = fy * fy * (3 - 2 * fy);
    const a = (iy & 255) << 8, b = ((iy + 1) & 255) << 8, i0 = ix & 255, i1 = (ix + 1) & 255;
    const p = NTAB[a | i0], q = NTAB[b | i0];
    const t = p + (NTAB[a | i1] - p) * fx;
    return t + (q + (NTAB[b | i1] - q) * fx - t) * fy;
  }
  function vn3(x, y, z){
    const ix = Math.floor(x), iy = Math.floor(y), iz = Math.floor(z);
    let fx = x - ix, fy = y - iy, fz = z - iz;
    fx = fx * fx * (3 - 2 * fx); fy = fy * fy * (3 - 2 * fy); fz = fz * fz * (3 - 2 * fz);
    const n = ix + iy * 57 + iz * 131;
    const a = NTAB[n & 65535], c = NTAB[(n + 57) & 65535], e = NTAB[(n + 131) & 65535], g = NTAB[(n + 188) & 65535];
    const p = a + (NTAB[(n + 1) & 65535] - a) * fx, q = c + (NTAB[(n + 58) & 65535] - c) * fx;
    const r = e + (NTAB[(n + 132) & 65535] - e) * fx, s = g + (NTAB[(n + 189) & 65535] - g) * fx;
    const u = p + (q - p) * fy, v = r + (s - r) * fy;
    return u + (v - u) * fz;
  }
  function mkRnd(sd){
    return function(){
      sd = (sd + 0x6D2B79F5) | 0;
      let t = Math.imul(sd ^ (sd >>> 15), 1 | sd);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  /* ════════ 큰 돌 ════════ (리건, 2026-11-18. "파편도 진짜 돌처럼")
     참고 영상의 돌을 확대해 보면 돌로 읽히는 까닭이 4가지다.
       1) 빛을 받는 쪽은 거의 하얗게 날아가고 반대쪽은 하늘만큼 어둡다. 그 사이가 계단이 아니라 서서히 넘어간다.
       2) 겉에 얼룩과 어두운 점이 있다. 한 면이 한 가지 색이 아니다.
       3) 윤곽이 볼록하기만 하지 않다. 떨어져 나간 자리가 옴폭하다.
       4) 테두리가 칼로 자른 듯하지 않고 조금 풀려 있다.
     면 80장짜리 다면체로는 1)과 2)가 안 된다. 면을 1280장으로 늘려 매 장 그리면 되지만 그럴 예산이 없다.
     그래서 큰 돌은 미리 굽는다. 모양 6벌을 만들고, 한 벌마다 한 바퀴 도는 모습을 64장 그려 띠 하나에 늘어놓는다.
     매 장에는 그 가운데 1장을 골라 찍기만 한다.

     빛은 돌의 자리마다 방향이 달라서 그림에 구워 넣을 수 없다. 그래서 1장을 3겹으로 나눠 굽는다.
       바탕 : 빛을 안 받은 어두운 돌
       옆빛 : 오른쪽에서 온 빛이 닿는 자리만 밝고, 나머지는 투명하다
       윗빛 : 위에서 온 빛이 닿는 자리만 밝고, 나머지는 투명하다
     바탕을 찍고 그 위에 옆빛과 윗빛을 빛의 방향만큼의 진하기로 덧찍는다.
     돌은 늘 위쪽에서 빛을 받으므로 아랫빛은 필요 없다. 빛기둥 오른쪽에 있는 돌은 그림을 좌우로 뒤집어 찍는다.
     그래서 왼빛도 필요 없다. 뒤집으면 모양도 달라 보여서 6벌이 12벌 구실을 한다.

     해 보지 않고 접은 방법들(따져 보기만 했다).
       - 다면체 위에 돌 무늬 그림을 덮기: 무늬가 돌을 따라 돌지 않고 화면에 붙어 있게 된다.
       - 겉의 얼룩을 점마다 잡음으로 계산하기: 굽는 시간이 몇 배로 는다. 꼭짓점 642개에 밝기를 적어 두고
         면 안에서 이었다. 돌이 20px 안팎이라 그걸로 충분하다.
     해 보고 고친 것.
       - 처음에는 지금 각도의 1장만 골라 찍었다. 한 칸이 5.6도라 안 보일 줄 알았는데, 움직이는 상태로 재 보니
         넘어가는 순간이 초침처럼 끊겼다(확인함). 이웃한 2장을 섞어서 풀었다. 섞는 법은 rocks에 적었다.
         장 수를 96장으로 늘리는 쪽은 메모리가 1.5배가 되고, 그래도 끊기는 간격만 좁아질 뿐이라 고르지 않았다.
       - 처음에는 평면으로 4~7번 잘랐는데 감자처럼 둥글었다. 6~9번으로 늘리고 더 깊이 자르니 깨진 돌이 됐다(확인함).
       - 어두운 점을 진하게 넣었더니 운석 구덩이가 팬 달처럼 보였다(확인함). 진하기를 줄였다.

     띠 하나는 2560×120 이고 6벌이면 7MB쯤이다.
     한 벌 굽는 데 10ms 안팎이 걸려서(실측) 16장씩 24번에 나눠 굽는다. 언제 굽는지는 아래 '미리 굽기'에 적었다. */
  const RS_N = 6, RS_K = 64, RS_S = 40, RS_R = 18.5;
  const RS = [];                           /* 구운 띠. 가로로 64장, 세로로 바탕·옆빛·윗빛 */
  let rsN = 0;                             /* 지금까지 구운 벌의 수 */
  /* 앞 장과 뒤 장을 섞는 자리. 40×40 칸이 가로세로 8칸씩 64칸 있는 캔버스 2개다.
     큰 돌마다 한 칸을 받아 RSX에 앞 장을, RSY에 뒤 장을 합쳐 둔다(rocks). 돌 한 무더기를 다 돌고 나면 rsFlush가
     RSY의 칸을 넘어간 만큼의 진하기로 RSX의 같은 칸에 덮고, RSX의 칸을 화면에 찍는다.
     처음에는 40×40 캔버스 2개를 돌마다 지우고 다시 썼다. 그러면 돌 하나에 캔버스에서 캔버스로 옮기는 일이 2번 생기는데,
     브라우저가 그때마다 그림을 통째로 넘겨받느라 1440×900 에서 한 장이 1.2ms 늘었다(실측, 5.5 → 6.7ms).
     칸을 나눠 한꺼번에 하면 무더기마다 넘겨받는 일이 2번뿐이다.
     대신 큰 돌은 같은 무더기의 작은 돌보다 늘 위에 찍힌다. 큰 돌은 가까운 돌이라 원래도 거의 마지막에 찍혔다 */
  const RS_C = 8;
  const RSX = document.createElement("canvas"), RSY = document.createElement("canvas");
  RSX.width = RSX.height = RSY.width = RSY.height = RS_S * RS_C;
  const rsx = RSX.getContext("2d"), rsy = RSY.getContext("2d");
  const RQ = new Float32Array(RS_C * RS_C * 6);   /* 칸마다: 자리 x·y, 배율, 좌우 뒤집기, 진하기, 뒤 장으로 넘어간 정도 */
  let rqN = 0;
  function rsFlush(){
    const S = RS_S;
    let i, q;
    for(i = 0; i < rqN; i++){
      const qx = (i % RS_C) * S, qy = ((i / RS_C) | 0) * S;
      rsx.globalAlpha = RQ[i * 6 + 5];
      rsx.drawImage(RSY, qx, qy, S, S, qx, qy, S, S);
    }
    for(i = 0; i < rqN; i++){
      q = i * 6;
      ctx.globalAlpha = RQ[q + 4];
      ctx.setTransform(RQ[q + 3] * RQ[q + 2], 0, 0, RQ[q + 2], RQ[q], RQ[q + 1]);
      ctx.drawImage(RSX, (i % RS_C) * S, ((i / RS_C) | 0) * S, S, S, -S / 2, -S / 2, S, S);
    }
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    rsx.globalAlpha = rsy.globalAlpha = 1;
    rsx.clearRect(0, 0, S * RS_C, S * RS_C);
    rsy.clearRect(0, 0, S * RS_C, S * RS_C);
    rqN = 0;
  }
  /* 고운 모양 만들기. 정이십면체를 세 번 쪼갠다(꼭짓점 642, 면 1280).
     makeShape와 같은 순서로 밀고 당기고 늘이고 자르되, 2가지를 더한다.
       - 옴폭 파내기: 돌 밖에 공을 하나 두고, 그 공 안에 들어온 꼭짓점을 공의 겉으로 밀어낸다.
         조개껍데기처럼 떨어져 나간 자리가 된다. 평면으로 자르기만 하면 돌이 볼록하기만 하다.
       - 자른 뒤에 잔 굴곡을 얹는다. 잘린 면이 유리처럼 평평하면 보석으로 보인다. */
  function makeFine(si){
    const rr = mkRnd(54001 + si * 7919);
    const gs = () => (rr() + rr() + rr() - 1.5) / 0.5;
    const un = () => { const x = gs(), y = gs(), z = gs(), l = Math.hypot(x, y, z) || 1; return [x / l, y / l, z / l]; };
    const g = 1.618034;
    const V = [[-1,g,0],[1,g,0],[-1,-g,0],[1,-g,0],[0,-1,g],[0,1,g],[0,-1,-g],[0,1,-g],[g,0,-1],[g,0,1],[-g,0,-1],[-g,0,1]];
    let F = [[0,11,5],[0,5,1],[0,1,7],[0,7,10],[0,10,11],[1,5,9],[5,11,4],[11,10,2],[10,7,6],[7,1,8],
             [3,9,4],[3,4,2],[3,2,6],[3,6,8],[3,8,9],[4,9,5],[2,4,11],[6,2,10],[8,6,7],[9,8,1]];
    let i, k;
    for(const v of V){ const l = Math.hypot(v[0], v[1], v[2]); v[0] /= l; v[1] /= l; v[2] /= l; }
    for(k = 0; k < 3; k++){
      const mid = {}, F2 = [];
      const m = (a, b) => {
        const key = a < b ? a * 1024 + b : b * 1024 + a;
        if(mid[key] === undefined){
          const q = [V[a][0] + V[b][0], V[a][1] + V[b][1], V[a][2] + V[b][2]], l = Math.hypot(q[0], q[1], q[2]);
          V.push([q[0] / l, q[1] / l, q[2] / l]); mid[key] = V.length - 1;
        }
        return mid[key];
      };
      for(const f of F){
        const a = m(f[0], f[1]), b = m(f[1], f[2]), c = m(f[2], f[0]);
        F2.push([f[0], a, c], [f[1], b, a], [f[2], c, b], [a, b, c]);
      }
      F = F2;
    }
    const o0 = rr() * 40, o1 = rr() * 40, o2 = rr() * 40;
    /* 혹과 큰 굴곡 */
    const lobes = [];
    for(i = 0; i < 5; i++){ const u = un(); u.push((rr() - 0.35) * 0.75); lobes.push(u); }
    for(const v of V){
      let r = 1 + 0.40 * (vn3(v[0] * 1.5 + o0, v[1] * 1.5 + o1, v[2] * 1.5 + o2) - 0.5);
      for(const l of lobes){ const d = v[0] * l[0] + v[1] * l[1] + v[2] * l[2]; if(d > 0) r += l[3] * d * d; }
      if(r < 0.45) r = 0.45;
      v[0] *= r; v[1] *= r; v[2] *= r;
    }
    /* 늘이기와 누르기 */
    const kind = rr();
    const st = [[un(), kind < 0.33 ? 0.42 + rr() * 0.20 : kind < 0.58 ? 1.5 + rr() * 0.6 : 0.8 + rr() * 0.4],
                [un(), 0.62 + rr() * 0.38]];
    for(const s of st) for(const v of V){
      const d = (v[0] * s[0][0] + v[1] * s[0][1] + v[2] * s[0][2]) * (s[1] - 1);
      v[0] += d * s[0][0]; v[1] += d * s[0][1]; v[2] += d * s[0][2];
    }
    /* 평면으로 잘라 내기 */
    const nCut = 6 + ((rr() * 4) | 0);
    for(i = 0; i < nCut; i++){
      const n = un();
      let ext = 0;
      for(const v of V) ext = Math.max(ext, v[0] * n[0] + v[1] * n[1] + v[2] * n[2]);
      const lim = ext * (0.42 + rr() * 0.36);
      for(const v of V){
        const e = v[0] * n[0] + v[1] * n[1] + v[2] * n[2] - lim;
        if(e > 0){ v[0] -= e * n[0]; v[1] -= e * n[1]; v[2] -= e * n[2]; }
      }
    }
    /* 옴폭 파내기 */
    const nScoop = 1 + ((rr() * 2) | 0);
    for(i = 0; i < nScoop; i++){
      const n = un(), rad = 0.42 + rr() * 0.30;
      let ext = 0;
      for(const v of V) ext = Math.max(ext, v[0] * n[0] + v[1] * n[1] + v[2] * n[2]);
      const cc = ext + rad * 0.50, cxs = n[0] * cc, cys = n[1] * cc, czs = n[2] * cc;
      for(const v of V){
        const dx = v[0] - cxs, dy = v[1] - cys, dz = v[2] - czs, d = Math.hypot(dx, dy, dz);
        if(d < rad && d > 0.0001){ const q = rad / d; v[0] = cxs + dx * q; v[1] = cys + dy * q; v[2] = czs + dz * q; }
      }
    }
    /* 잔 굴곡 */
    for(const v of V){
      const f = 1 + 0.16 * (vn3(v[0] * 3.1 + o1, v[1] * 3.1 + o2, v[2] * 3.1 + o0) - 0.5)
                  + 0.09 * (vn3(v[0] * 7.3 + o2, v[1] * 7.3 + o0, v[2] * 7.3 + o1) - 0.5);
      v[0] *= f; v[1] *= f; v[2] *= f;
    }
    let mx = 0, my = 0, mz = 0, far = 0;
    for(const v of V){ mx += v[0]; my += v[1]; mz += v[2]; }
    mx /= V.length; my /= V.length; mz /= V.length;
    for(const v of V){ v[0] -= mx; v[1] -= my; v[2] -= mz; far = Math.max(far, Math.hypot(v[0], v[1], v[2])); }
    const nv = V.length, nf = F.length;
    const P = new Float32Array(nv * 3), A = new Float32Array(nv), VN = new Float32Array(nv * 3);
    const FI = new Uint16Array(nf * 3), FN = new Float32Array(nf * 3);
    /* 꼭짓점마다 타고난 밝기. 넓은 얼룩 위에 잔 얼룩을 얹고, 군데군데 어두운 점과 가는 금을 넣는다.
       한가운데에 가까운 꼭짓점(팬 자리)은 더 어둡다. 빛이 덜 드는 자리다 */
    for(i = 0; i < nv; i++){
      const v = V[i], x = v[0] / far, y = v[1] / far, z = v[2] / far;
      P[i * 3] = x; P[i * 3 + 1] = y; P[i * 3 + 2] = z;
      let a = 0.84 + 0.40 * (vn3(x * 2.6 + o2, y * 2.6 + o0, z * 2.6 + o1) - 0.5)
                   + 0.26 * (vn3(x * 6.5 + o0, y * 6.5 + o1, z * 6.5 + o2) - 0.5);
      const sp = vn3(x * 11 + o1, y * 11 + o0, z * 11 + o2);
      if(sp > 0.72) a *= 1 - 0.9 * (sp - 0.72);
      const cr = Math.abs(vn3(x * 2.1 + o0 + 9, y * 2.1 + o2, z * 2.1 + o1) - 0.5);
      if(cr < 0.028) a *= 0.60 + 0.40 * cr / 0.028;
      a *= 0.72 + 0.28 * Math.min(1, Math.hypot(x, y, z) / 0.62);
      A[i] = clamp(a, 0.34, 1.12);
    }
    for(i = 0; i < nf; i++){
      const f = F[i], a = f[0] * 3, b = f[1] * 3, c = f[2] * 3;
      const nx = (P[b + 1] - P[a + 1]) * (P[c + 2] - P[a + 2]) - (P[b + 2] - P[a + 2]) * (P[c + 1] - P[a + 1]);
      const ny = (P[b + 2] - P[a + 2]) * (P[c] - P[a]) - (P[b] - P[a]) * (P[c + 2] - P[a + 2]);
      const nz2 = (P[b] - P[a]) * (P[c + 1] - P[a + 1]) - (P[b + 1] - P[a + 1]) * (P[c] - P[a]);
      /* 꼭짓점의 방향은 둘레 면들의 방향을 넓이만큼 쳐서 더한 것이다 */
      for(k = 0; k < 3; k++){ VN[f[k] * 3] += nx; VN[f[k] * 3 + 1] += ny; VN[f[k] * 3 + 2] += nz2; }
      const l = Math.hypot(nx, ny, nz2) || 1;
      FI[i * 3] = f[0]; FI[i * 3 + 1] = f[1]; FI[i * 3 + 2] = f[2];
      FN[i * 3] = nx / l; FN[i * 3 + 1] = ny / l; FN[i * 3 + 2] = nz2 / l;
    }
    for(i = 0; i < nv; i++){
      const l = Math.hypot(VN[i * 3], VN[i * 3 + 1], VN[i * 3 + 2]) || 1;
      VN[i * 3] /= l; VN[i * 3 + 1] /= l; VN[i * 3 + 2] /= l;
    }
    /* 도는 축. 화면에 누운 축이 많게 한다. 화면을 뚫고 나오는 축이면 돌이 구르지 않고 바람개비처럼 돈다 */
    const th = rr() * TAU, tz = gs() * 0.38, tl = Math.hypot(1, tz);
    return {P: P, A: A, VN: VN, F: FI, FN: FN, ax: Math.cos(th) / tl, ay: Math.sin(th) / tl, az: tz / tl};
  }
  /* 한 벌 굽기. 가로세로 2배로 그린 다음 4점을 1점으로 모은다. 그래야 테두리가 계단지지 않는다.
     면마다 깊이를 견줘서 가장 앞의 것만 남긴다. 옴폭한 자리에서는 앞의 면이 뒤의 면을 가린다.
     밝기는 면의 방향으로 계산한 값과 꼭짓점의 방향으로 계산한 값을 62:38 로 섞는다.
     면의 방향만 쓰면 깨진 모서리는 살지만 둥근 자리까지 각이 진다. */
  const RS_N2 = RS_S * RS_S * 4;
  const RSB = {SX: null, job: null};       /* 굽는 동안 쓰는 자리. 처음 구울 때 한 번 만들어 6벌이 같이 쓴다 */
  function bakeRock(nFr){
    const S = RS_S, N = S * 2, RR = RS_R * 2, half = N / 2, IW = RS_K * S;
    if(!RSB.SX){
      for(const k of ["SX", "SY", "SZ", "VX", "VU", "VM"]) RSB[k] = new Float32Array(642);
      for(const k of ["bZ", "bA", "bX", "bU", "bM"]) RSB[k] = new Float32Array(RS_N2);
    }
    if(!RSB.job){
      const cv = document.createElement("canvas");
      cv.width = IW; cv.height = 3 * S;
      const cc = cv.getContext("2d");
      RSB.job = {sh: makeFine(rsN), cv: cv, cc: cc, img: cc.createImageData(IW, 3 * S), fr: 0};
    }
    const job = RSB.job, sh = job.sh, P = sh.P, A = sh.A, VN = sh.VN, F = sh.F, FN = sh.FN, px = job.img.data;
    const nv = A.length, nf = F.length / 3;
    const SX = RSB.SX, SY = RSB.SY, SZ = RSB.SZ, VX = RSB.VX, VU = RSB.VU, VM = RSB.VM;
    const bZ = RSB.bZ, bA = RSB.bA, bX = RSB.bX, bU = RSB.bU, bM = RSB.bM;
    /* 구울 때의 빛 2개. 정확히 옆과 위가 아니라 보는 사람 쪽으로 조금(0.24) 당겼다.
       똑바로 옆에서 비추면 돌의 절반만 밝고, 보는 쪽 면은 하나도 안 밝아서 겉의 얼룩이 안 보인다 */
    const LZ = 0.2334, LS = 0.9724;
    const ax = sh.ax, ay = sh.ay, az = sh.az;
    for(let fr = job.fr, end = Math.min(RS_K, fr + nFr); fr < end; fr++){
      const an = fr / RS_K * TAU, co = Math.cos(an), si2 = Math.sin(an), t1 = 1 - co;
      const m00 = co + ax * ax * t1, m01 = ax * ay * t1 - az * si2, m02 = ax * az * t1 + ay * si2;
      const m10 = ay * ax * t1 + az * si2, m11 = co + ay * ay * t1, m12 = ay * az * t1 - ax * si2;
      const m20 = az * ax * t1 - ay * si2, m21 = az * ay * t1 + ax * si2, m22 = co + az * az * t1;
      let i, o;
      for(i = 0; i < nv; i++){
        o = i * 3;
        SX[i] = half + RR * (m00 * P[o] + m01 * P[o + 1] + m02 * P[o + 2]);
        SY[i] = half + RR * (m10 * P[o] + m11 * P[o + 1] + m12 * P[o + 2]);
        SZ[i] = m20 * P[o] + m21 * P[o + 1] + m22 * P[o + 2];
        const nx = m00 * VN[o] + m01 * VN[o + 1] + m02 * VN[o + 2];
        const ny = m10 * VN[o] + m11 * VN[o + 1] + m12 * VN[o + 2];
        const nz2 = m20 * VN[o] + m21 * VN[o + 1] + m22 * VN[o + 2];
        VX[i] = Math.max(0, nx * LS + nz2 * LZ);
        VU[i] = Math.max(0, -ny * LS + nz2 * LZ);
        VM[i] = 0.64 + 0.36 * Math.max(0, -ny);
      }
      bZ.fill(-9);
      for(i = 0; i < nf; i++){
        o = i * 3;
        const fz = m20 * FN[o] + m21 * FN[o + 1] + m22 * FN[o + 2];
        if(fz <= 0) continue;
        const fx = m00 * FN[o] + m01 * FN[o + 1] + m02 * FN[o + 2];
        const fy = m10 * FN[o] + m11 * FN[o + 1] + m12 * FN[o + 2];
        const qX = 0.62 * Math.max(0, fx * LS + fz * LZ), qU = 0.62 * Math.max(0, -fy * LS + fz * LZ);
        const qM = 0.62 * (0.64 + 0.36 * Math.max(0, -fy));
        const i0 = F[o], i1 = F[o + 1], i2 = F[o + 2];
        const x0 = SX[i0], y0 = SY[i0], x1 = SX[i1], y1 = SY[i1], x2 = SX[i2], y2 = SY[i2];
        const area = (x1 - x0) * (y2 - y0) - (x2 - x0) * (y1 - y0);
        if(area > -0.000001 && area < 0.000001) continue;
        const inv = 1 / area;
        /* 점의 한가운데(+0.5)가 세모 안에 들 수 있는 칸만 본다. 한 칸씩 넉넉히 잡으면 굽는 시간이 3배 가까이 든다(실측) */
        const xa = Math.max(0, Math.ceil(Math.min(x0, x1, x2) - 0.51)), xb = Math.min(N - 1, Math.floor(Math.max(x0, x1, x2) - 0.49));
        const ya = Math.max(0, Math.ceil(Math.min(y0, y1, y2) - 0.51)), yb = Math.min(N - 1, Math.floor(Math.max(y0, y1, y2) - 0.49));
        for(let yy = ya; yy <= yb; yy++){
          const py = yy + 0.5;
          for(let xx = xa; xx <= xb; xx++){
            const pxx = xx + 0.5;
            const w0 = ((x1 - pxx) * (y2 - py) - (x2 - pxx) * (y1 - py)) * inv;
            if(w0 < -0.002) continue;
            const w1 = ((x2 - pxx) * (y0 - py) - (x0 - pxx) * (y2 - py)) * inv;
            if(w1 < -0.002) continue;
            const w2 = 1 - w0 - w1;
            if(w2 < -0.002) continue;
            const z = w0 * SZ[i0] + w1 * SZ[i1] + w2 * SZ[i2], q = yy * N + xx;
            if(z <= bZ[q]) continue;
            bZ[q] = z;
            bA[q] = w0 * A[i0] + w1 * A[i1] + w2 * A[i2];
            bX[q] = qX + 0.38 * (w0 * VX[i0] + w1 * VX[i1] + w2 * VX[i2]);
            bU[q] = qU + 0.38 * (w0 * VU[i0] + w1 * VU[i1] + w2 * VU[i2]);
            bM[q] = qM + 0.38 * (w0 * VM[i0] + w1 * VM[i1] + w2 * VM[i2]);
          }
        }
      }
      /* 4점을 1점으로 모아 3겹에 적는다.
         바탕은 회색 40~100 이다. 영상의 어두운 하늘(15~40)보다는 밝아서 그늘진 쪽도 돌의 윤곽이 남는다.
         빛 2겹의 색은 거의 흰색이고(타고난 밝기에 따라 150~255), 빛을 받는 만큼만 불투명하다 */
      for(let y = 0; y < S; y++) for(let x = 0; x < S; x++){
        let n = 0, sb = 0, sx = 0, su = 0, cx2 = 0, cu = 0;
        for(let k = 0; k < 4; k++){
          const q = (y * 2 + (k >> 1)) * N + x * 2 + (k & 1);
          if(bZ[q] < -5) continue;
          const a = bA[q], lc = Math.min(255, 150 + 104 * a);
          n++; sb += 96 * a * bM[q];
          sx += bX[q]; cx2 += bX[q] * lc;
          su += bU[q]; cu += bU[q] * lc;
        }
        if(!n) continue;
        let p = (y * IW + fr * S + x) * 4, v = sb / n;
        px[p] = v - 4; px[p + 1] = v; px[p + 2] = v + 5; px[p + 3] = n * 63.75;
        if(sx > 0.004){
          p += S * IW * 4; v = cx2 / sx;
          px[p] = v - 3; px[p + 1] = v; px[p + 2] = v + 4; px[p + 3] = Math.min(255, sx * 63.75 * 1.08);
          p -= S * IW * 4;
        }
        if(su > 0.004){
          p += 2 * S * IW * 4; v = cu / su;
          px[p] = v - 3; px[p + 1] = v; px[p + 2] = v + 4; px[p + 3] = Math.min(255, su * 63.75 * 1.08);
        }
      }
    }
    job.fr += nFr;
    if(job.fr >= RS_K){ job.cc.putImageData(job.img, 0, 0); RS[rsN++] = job.cv; RSB.job = null; }
  }

  /* ── 미리 굽기 ── (리건, 2026-11-18)
     처음에는 장면이 처음 그려질 때부터 구웠다. 그러면 낙타AI에 들어온 뒤 0.4초 동안 큰 돌이 다면체로 그려지다가
     구운 그림으로 바뀌는데, 둘의 모양이 달라서 들어오자마자 돌이 바뀌는 것이 보인다.
     그래서 스크립트가 실행되면 바로 굽기 시작한다. 낙타AI는 탭바에서 눌러야 들어오는 화면이라
     그 전에 다 구워져 있는 것이 보통이다. 산의 땅 모양 4개도 이어서 만들어 둔다.
     브라우저가 한가할 때(requestIdleCallback) 한 토막씩 하고, 그것이 없는 사파리에서는 16ms마다 한다.
     한 토막이 길어야 수십 ms라서 다른 화면을 쓰는 데 걸리지 않는다.
     페이지를 열자마자 낙타AI로 들어와서 아직 덜 구워졌으면, 전처럼 frame과 bakeMtn이 이어서 굽는다.
     굽는 자리(RSB.job, rsN)를 같이 쓰므로 둘이 번갈아 불러도 겹치지 않는다. */
  (function(){
    const idle = f => window.requestIdleCallback ? window.requestIdleCallback(f, {timeout: 300}) : setTimeout(f, 16);
    function step(){
      if(rsN < RS_N) bakeRock(16);
      else {
        const mi = MASS.findIndex(m => !m.H);
        if(mi < 0) return;
        makeTerrain(MASS[mi], mi);
      }
      idle(step);
    }
    idle(step);
  })();

  /* ════════ 산 ════════
     참고 영상에는 화면 양옆 지평선에 검은 바위산이 있는데 ins-r10 영상에는 없다. 그래서 그린다.
     한쪽에 두 겹씩 넷이다. 가장자리의 가깝고 검은 산과, 그 뒤의 흐리고 옅은 산.
     땅이라 움직이지 않는다. 크기가 바뀔 때만 한 번 구워 두고 매 장 그대로 붙인다.
     능선(윤곽)은 아래 makeRidge가 만들고, 그 안쪽의 겉은 '산의 땅 모양' 대목에서 만든다.

     peak  : 가장 높은 곳의 높이(화면 높이의 배수). 8~14% 범위 안에서 골랐다.
             세로로 긴 화면에서는 여기에 1.45 배까지 곱한다(tallK). 폰에서는 12~17% 가 된다.
     reach : 가장자리에서 안쪽으로 뻗는 길이(화면 폭의 배수). 0.333 을 넘기지 않는다 —
             넘기면 가운데 3분의 1 에 있는 빛기둥과 코어를 가린다.
     pw    : 안쪽으로 낮아지는 모양. 크면 가장자리에서 가파르게 떨어지고, 작으면 높이가 오래 간다.
     뒤 산의 pw 를 작게 둬서, 앞 산이 낮아진 자리 너머로 뒤 산이 보인다. */
  const MASS = [
    {side: -1, far: true,  peak: 0.092, reach: 0.333, pw: 0.85},
    {side:  1, far: true,  peak: 0.100, reach: 0.330, pw: 0.95},
    {side: -1, far: false, peak: 0.118, reach: 0.300, pw: 1.60},
    {side:  1, far: false, peak: 0.082, reach: 0.225, pw: 1.75}
  ];
  /* 능선 만들기. 점을 손으로 찍지 않고 씨앗 난수로 만든다.
     가장자리(0)에서 안쪽 끝(1)까지 96 칸으로 나누되 칸의 폭을 조금씩 흔든다.
     높이 = 안쪽으로 낮아지는 틀 × (0.62 + 0.76 × 여섯 겹 잡음).
     여섯 겹은 3·6·12·24·48·96 마디짜리다. 앞의 넷은 세기가 절반씩 줄고(봉우리와 어깨),
     뒤의 둘(0.08, 0.045)이 윤곽을 잘게 깨서 모래 언덕이 아니라 바위로 보이게 한다.
     이 둘을 더 키우면 폰처럼 산이 좁게 그려질 때 능선이 톱날이나 풀잎처럼 선다(확인함).
     잡음은 마디 사이를 곧은 줄로 잇는다. 여기에 깊게 팬 자리를 서너 군데 넣고, 꼭짓점마다 조금씩 더 깎는다.
     마지막 10% 에서 높이를 0 으로 끌어내려 지평선에 닿게 하고,
     가장 높은 점이 정확히 1 이 되도록 전체를 맞춘다. */
  function linNoise(tab, x){
    const i = Math.floor(x), f = x - i;
    return tab[i % tab.length] + (tab[(i + 1) % tab.length] - tab[i % tab.length]) * f;
  }
  function makeRidge(m){
    const n = 96, tabs = [], amps = [1, 0.5, 0.25, 0.14, 0.08, 0.045], notch = [], xs = [], hs = [];
    let o, i, c, r;
    for(o = 0; o < 6; o++){
      const t = [];
      for(i = 0; i < (3 << o) + 2; i++) t.push(rnd());
      tabs.push(t);
    }
    const nn = 3 + ((rnd() * 3) | 0);
    for(i = 0; i < nn; i++)
      notch.push({c: 0.08 + rnd() * 0.78, w: 0.012 + rnd() * 0.030, d: 0.15 + rnd() * 0.30});
    let top = 0;
    for(i = 0; i <= n; i++){
      const x = i === 0 ? 0 : i === n ? 1 : clamp((i + (rnd() - 0.5) * 0.7) / n, 0, 1);
      let f = 0, sum = 0;
      for(o = 0; o < 6; o++){ f += amps[o] * linNoise(tabs[o], x * (3 << o)); sum += amps[o]; }
      let h = Math.pow(1 - x, m.pw) * (0.62 + 0.76 * f / sum) * (1 - 0.03 * rnd());
      for(const k of notch) h *= 1 - k.d * Math.max(0, 1 - Math.abs(x - k.c) / k.w);
      h *= smooth((1 - x) / 0.10);
      xs.push(x); hs.push(h);
      if(h > top) top = h;
    }
    for(i = 0; i <= n; i++) hs[i] /= top;
    /* 전에는 여기서 능선 아래를 세모 면 66장으로 나누는 그물을 만들었고, 그러느라 rnd를 191번 불렀다.
       그물은 이제 안 쓴다(아래 '산의 땅 모양'). 하지만 부르는 횟수가 달라지면 뒤에 만드는
       다음 산의 능선, 밑동 안개, 바닥 자갈이 전부 다른 모양이 된다. 그래서 191번을 그냥 버린다. */
    for(i = 0; i < 191; i++) rnd();
    m.xs = xs; m.hs = hs;
  }
  for(const m of MASS) makeRidge(m);
  /* 산 밑동의 안개 덩이. 산은 가만히 있고 이것만 아주 천천히 옆으로 밀린다 */
  const PUFF = [];
  for(let i = 0; i < 8; i++){
    PUFF.push({side: i % 2 ? 1 : -1, x: 0.02 + rnd() * 0.27, dy: -0.030 + rnd() * 0.024,
               rx: 0.075 + rnd() * 0.06, ry: 0.020 + rnd() * 0.016,
               a: 0.12 + rnd() * 0.10, sd: 300 + i * 3});
  }

  /* ── 크기 재기와 자리 잡기 ──
     해상도 배율은 2 까지만 쓴다. 그리고 캔버스 점의 수가 260만을 넘지 않게 더 낮춘다.
     1920×1000 을 2 배로 그리면 폰의 다섯 배를 칠해야 해서 느려진다.

     자리는 재서 정한 값이다. 바꾸지 않는다.
       영상 원본 1208×1510 을 cover 로 놓았을 때
       코어 한가운데 = 영상 폭의 50%, 영상 높이의 35.3%   (빛기둥이 모이는 점)
       코어 반지름   = 영상 폭의 11.43%
       지평선        = 영상 높이의 66%                    (이 아래가 바닥이다)
     확인용: 420×877 이면 코어 (210, 310) 반지름 80 지평선 579.
             1440×830 이면 코어 (720, 150) 반지름 165 지평선 703. */
  const VW = 2560, VH = 1440, K_CY = 0.353, K_R = 0.1143, K_HZ = 0.66;   /* 영상 크기. 16:9 로 바뀌었다(2026-11-18) */
  let cw = 0, ch = 0, dpr = 1;            /* 캔버스의 CSS 크기와 배율 */
  let bw = 0, bh = 0;                     /* 캔버스 점 단위 크기 */
  let vL = 0, vT = 0, vW = 0, vH = 0;     /* 영상이 그려진 상자(캔버스 점 단위) */
  let cx = 0, cy = 0, R = 0, hy = 0;      /* 코어 한가운데·반지름·지평선(캔버스 점 단위) */
  let Rcss = 0, dwCss = 0, topCss = 0, dhCss = 0, dirty = true;
  /* 옆이 잘린 정도. 영상 폭 가운데 화면 밖으로 나간 몫이다(0~1).
     1440×830 은 0(하나도 안 잘림), 768×1024 는 0.06, 360×640 은 0.30, 420×877 은 0.40 이다 */
  let crop = 0, cropN = 0, tallK = 1;
  let rL = 0, rW = 0;                     /* 돌이 떠다니는 상자(캔버스 점 단위) */
  let sideL = null, sideR = null;         /* 양옆을 가장자리로 갈수록 어둡게 하는 덧칠 */
  function size(){
    const w = cvs.clientWidth, h = cvs.clientHeight;
    if(!w || !h) return false;
    const d = Math.max(0.75, Math.min(2, window.devicePixelRatio || 1, Math.sqrt(2600000 / (w * h))));
    const pw = Math.round(w * d), ph = Math.round(h * d);
    if(w === cw && h === ch && pw === bw && ph === bh) return true;
    cw = w; ch = h; dpr = d; bw = pw; bh = ph;
    cvs.width = pw; cvs.height = ph;
    /* cover 다(리건, 2026-11-18). 영상이 16:9 가 되면서 넓은 화면도 영상이 혼자 채운다.
       전에는 세로에만 맞춰서 넓은 화면에 양옆이 남았고 그 자리를 캔버스가 이었다.
       장면을 재는 자(sceneW)는 영상 폭이 아니라 영상 높이의 0.8 배다.
       전 영상이 1208×1510 이라 폭이 높이의 0.8 배였고, 돌 크기·옆 어둠·잘린 정도가
       모두 그 값에 맞춰져 있다. 영상이 넓어졌다고 이 자를 영상 폭으로 바꾸면
       폰에서 돌이 두 배로 커진다(0.8 → 1.78). */
    const s = Math.max(w / VW, h / VH), dw = VW * s, dh = VH * s;
    const left = (w - dw) * 0.5, top = (h - dh) * 0.5;
    const sceneW = 0.8 * dh;
    const cyC = top + K_CY * dh, rC = K_R * sceneW;
    vL = left * d; vT = top * d; vW = dw * d; vH = dh * d;
    cx = (left + 0.5 * dw) * d; cy = cyC * d; R = rC * d; hy = (top + K_HZ * dh) * d;
    Rcss = rC; dwCss = sceneW; topCss = top; dhCss = dh; dirty = true;
    /* 늘린 양옆이 평평한 판처럼 보이지 않게 가장자리로 갈수록 어둡게 덮는다 */
    sideL = sideR = null;
    if(vL > 0.5){
      sideL = ctx.createLinearGradient(0, 0, vL, 0);
      sideR = ctx.createLinearGradient(pw, 0, vL + vW, 0);
      for(const g of [sideL, sideR]){
        g.addColorStop(0, "rgba(6,8,11,0.62)");
        g.addColorStop(0.45, "rgba(6,8,11,0.30)");
        g.addColorStop(0.80, "rgba(6,8,11,0.09)");
        g.addColorStop(1, "rgba(6,8,11,0)");
      }
    }
    crop = Math.max(0, 1 - w / sceneW); cropN = Math.min(1, crop / 0.4);
    /* 돌이 떠다니는 상자. 영상 상자가 아니라 장면 폭(sceneW)으로 정한다.
       16:9 영상 상자는 폰에서 화면보다 네 배 넓다. 거기에 고루 뿌리면
       화면 안에 보이는 돌이 전의 절반이 된다 */
    rW = Math.max(sceneW * d, bw); rL = (bw - rW) * 0.5;
    /* 산 크기는 어디서나 같다. 영상이 늘 세로에 맞춰지므로 세계를 재는 자가 하나뿐이고,
       화면 비율로 산만 따로 키우면 넓은 화면에서 다른 세계가 된다.
       1.45 는 폰에서 쓰던 값이다 — 폰에서 보던 산 크기를 그대로 넓은 화면으로 옮긴다 */
    tallK = 1.45;
    shadeCss();
    /* 코어가 차지한 자리를 화면 쪽에 알려 준다. 글자를 그 아래에 놓는 데 쓴다 */
    if(host){
      host.style.setProperty("--nk-core-cy", cyC.toFixed(1) + "px");
      host.style.setProperty("--nk-core-r", rC.toFixed(1) + "px");
      /* 지평선 자리. 바닥에 입히는 라임이 여기서부터 시작한다 */
      host.style.setProperty("--nk-hz", (top + K_HZ * dh).toFixed(1) + "px");
      placeHero(cyC, rC);
    }
    return true;
  }

  /* ── 머리 글자 자리 ──
     글자는 코어 아래 24px 에서 시작한다. 코어 자리는 장면(.nk-stage) 기준인데
     글자는 스크롤러 안에 있어서, 그 사이에 낀 상단바와 안쪽 여백만큼 빼야 한다.
     그 값을 CSS 에 손으로 적어 두었더니 틀렸다. 앱에서는 상단바 52 뿐 아니라
     스크롤러 여백 52 와 .sec 여백 20 이 더 있어서, 빼야 할 값이 68 이 아니라 124 였다.
     그래서 글자가 61px 아래에 있었다(실측).
     이제 적지 않고 잰다. 여백을 0 으로 두고 한 번 재서, 모자란 만큼만 채운다.
     화면 크기가 바뀔 때만 재므로 매 장 드는 값이 없고, 좁은 화면과 넓은 화면이 같은 길을 쓴다. */
  function placeHero(cyC, rC){
    const hero = host && host.querySelector(".nk-hero");
    if(!hero) return;
    hero.style.paddingTop = "0px";
    const dy = hero.getBoundingClientRect().top - stage.getBoundingClientRect().top;
    hero.style.paddingTop = Math.max(0, cyC + rC + 24 - dy).toFixed(1) + "px";
  }

  /* ── 옆 어둠 ──
     세로로 긴 화면에서는 cover 가 높이에 맞춰지면서 영상의 양옆이 잘려 나간다.
     420×877 이면 영상 폭의 가운데 60% 만 보이는데, 그 자리는 빛기둥의 밝은 부분이다.
     그래서 화면 위쪽 전체가 옅은 회색이 되고 코어가 묻힌다(확인함).
     참고 영상은 양옆 하늘이 거의 검고 빛기둥만 밝다. 잘려 나간 그 어둠을 여기서 되돌려 놓는다.
     "코어·돌·산만 그린다"는 규칙의 단 하나뿐인 예외이고, 옆이 잘린 것을 되돌리는 데만 쓴다.

     캔버스에 칠하지 않는다. 영상과 캔버스 사이에 낀 .nk-stage::before 의 배경으로 깐다.
     움직이지 않는 그림이라 브라우저가 한 번 만들어 두고 다시 쓰므로 매 장 드는 값이 없다.
     캔버스에 칠했을 때는 폰에서 한 장 그리는 시간이 10ms 넘게 늘었다(실측).
     여기서는 그 배경과 마스크에 쓸 글자 두 줄을 만들어 .nk-stage 에 적어 주기만 한다.

     진하기는 화면 크기가 아니라 잘린 정도(crop)로 정한다. 잘린 몫의 2.1 배, 최대 0.86.
       1440×830 → 0(깔지 않는다) · 768×1024 → 0.13 · 360×640 → 0.62 · 420×877 → 0.84
     가로(배경): 빛기둥 자리(가운데에서 영상 폭의 9% 안쪽)는 건드리지 않고, 거기서 화면 가장자리까지 짙어진다.
     세로(마스크): 코어 아래(한가운데 + 반지름의 0.8배)부터 옅어져서 산마루 높이에서 끝난다.
           밝은 바닥과 지평선 안개에는 닿지 않고, 산 뒤의 하늘은 그대로 두어 산이 하늘보다 어둡게 남는다.
     곡선은 일곱 마디로 끊어 적는다. 마디 사이는 브라우저가 곧게 잇는다. */
  let shadeA = 0, shadeOff = false;
  function shadeCss(){
    shadeA = clamp(2.1 * crop, 0, 0.86);
    const w0 = 0.065 * dwCss, w1 = cw * 0.5;   /* 0.09 → 0.065 (빛기둥 좁히기, 리건 2026-11-17) */
    const top = topCss;
    const y1 = top + K_CY * dhCss + 0.8 * Rcss;
    const y2 = top + K_HZ * dhCss - 0.10 * ch * tallK;
    if(shadeOff || shadeA < 0.02 || w1 - w0 < 2 || y2 < 2){
      shadeA = 0;
      stage.style.setProperty("--nk-shade", "none");
      stage.style.setProperty("--nk-shade-mask", "none");
      return;
    }
    const L = [], Rr = [], M = ["#000 0px"];
    for(let i = 0; i <= 6; i++){
      const t = i / 6, a = (shadeA * Math.pow(smooth(1 - t), 0.7)).toFixed(3);
      const x = (t * (w1 - w0)).toFixed(1);
      L.push("rgba(8,10,13," + a + ") " + x + "px");
      Rr.unshift("rgba(8,10,13," + a + ") calc(100% - " + x + "px)");
    }
    for(let i = 0; i <= 6; i++){
      const t = i / 6;
      M.push("rgba(0,0,0," + (1 - smooth(t)).toFixed(3) + ") " + (y2 > y1 ? y1 + t * (y2 - y1) : y2).toFixed(1) + "px");
    }
    stage.style.setProperty("--nk-shade", "linear-gradient(90deg," + L.concat(Rr).join(",") + ")");
    stage.style.setProperty("--nk-shade-mask", "linear-gradient(180deg," + M.join(",") + ")");
  }

  /* ── 산 굽기 ──
     산마다: 몸통 → 면 → 검은 틈 → 능선의 밝은 테.
     몸통은 뒤의 하늘보다 확실히 어둡다. 가까운 산은 거의 검정, 먼 산은 공기에 묻힌 어두운 회색이다.
     면은 밝기를 세 단으로만 나눈다 — 빛 받는 면, 반쯤 받는 면, 안 받는 면(몸통 색 그대로).
     부드럽게 이으면 종이를 오려 세운 것처럼 보인다(확인함). 단이 딱딱 끊겨야 바위 면으로 보인다.
     밑동은 안개 색을 덧칠하지 않고 몸통을 아래로 갈수록 투명하게 뺀다.
     그러면 영상에 원래 있는 안개가 그대로 비쳐서 이음매가 생길 수 없다.
     투명해지는 구간은 산 높이의 아래 절반이고, 지평선에서 완전히 사라진다. 안쪽 끝은 높이가 그보다 낮으니
     통째로 옅어져서, 두 산이 가운데에서 만나지 않고 안개 속으로 사라진다. */
  /* ── 빛기둥의 압축 자국 덮기 ──
     영상의 빛기둥은 바탕이 매끈해서 h.264 가 남긴 네모난 얼룩과 띠가 그대로 드러난다.
     대비를 올려 보면 코어 둘레에 16점짜리 네모가 격자로 보인다(확인함). 기획이 "뭐가 덮여 있다"고 한 것이 이것이다.
     영상을 다시 뽑아도 이미 박힌 자국이라 지워지지 않는다. 그래서 그 자리만 덮는다.
     잘게 줄였다가 다시 늘인다. 줄이는 동안 잔 무늬가 평균으로 뭉개져서 네모가 사라진다.
     절반 조금 넘게만 덮어 원래 결은 남긴다. 가장자리는 둥글게 옅어지게 해서
     덮은 자리가 네모로 드러나지 않게 한다. */
  const BL = document.createElement("canvas"), blc = BL.getContext("2d");
  const BLW = 80, BLH = 100;
  BL.width = BLW; BL.height = BLH;
  if(blc) blc.imageSmoothingQuality = "high";
  /* 옅어지는 모양은 가로와 세로를 따로 곱한다.
     둥근 하나로 잡았더니 아래 모서리 쪽에서 투명도가 0 이 되기 전에 판이 끝나서
     가로줄이 보였다(확인함). 가로는 양 끝에서, 세로는 아래에서 0 이 된다.
     위쪽은 화면 꼭대기라 그 위에 아무것도 없으니 끊어도 보이지 않는다. */
  const BL_MX = blc && blc.createLinearGradient(0, 0, BLW, 0);
  const BL_MY = blc && blc.createLinearGradient(0, 0, 0, BLH);
  if(BL_MX){
    BL_MX.addColorStop(0, "rgba(0,0,0,0)");
    BL_MX.addColorStop(0.12, "rgba(0,0,0,0.55)");
    BL_MX.addColorStop(0.26, "rgba(0,0,0,1)");
    BL_MX.addColorStop(0.74, "rgba(0,0,0,1)");
    BL_MX.addColorStop(0.88, "rgba(0,0,0,0.55)");
    BL_MX.addColorStop(1, "rgba(0,0,0,0)");
    BL_MY.addColorStop(0, "rgba(0,0,0,1)");
    BL_MY.addColorStop(0.58, "rgba(0,0,0,1)");
    BL_MY.addColorStop(0.80, "rgba(0,0,0,0.52)");
    BL_MY.addColorStop(1, "rgba(0,0,0,0)");
  }
  function deblock(){
    if(!blc || !BL_MX || !vid || vid.readyState < 2 || R < 4) return;
    const rw = 5.8 * R, rh = (cy + 2.2 * R) - vT;
    if(rw < 8 || rh < 8) return;
    const x0 = cx - 2.9 * R;
    let sx = (x0 - vL) / vW * VW, sw = rw / vW * VW;
    const sy = 0, sh = Math.min(VH, rh / vH * VH);
    if(sx < 0){ sw += sx; sx = 0; }
    if(sx + sw > VW) sw = VW - sx;
    if(sw < 2 || sh < 2) return;
    blc.setTransform(1, 0, 0, 1, 0, 0);
    blc.globalCompositeOperation = "source-over";
    blc.globalAlpha = 1;
    blc.clearRect(0, 0, BLW, BLH);
    blc.drawImage(vid, sx, sy, sw, sh, 0, 0, BLW, BLH);
    blc.globalCompositeOperation = "destination-in";
    blc.fillStyle = BL_MX; blc.fillRect(0, 0, BLW, BLH);
    blc.fillStyle = BL_MY; blc.fillRect(0, 0, BLW, BLH);
    blc.globalCompositeOperation = "source-over";
    ctx.globalAlpha = 0.62;
    ctx.drawImage(BL, 0, 0, BLW, BLH, x0, vT, rw, rh);
    ctx.globalAlpha = 1;
  }

  /* ── 깔대기 굽기 ──
     참고 영상의 빛기둥은 거의 일자다. 맨 위 163, 코어 바로 위 146 — 11% 밖에 안 떨어진다(실측).
     기획이 준 레퍼런스는 맨 위가 가장 밝고 가로로 가장 넓으며, 내려올수록 어두워지고 좁아진다.
     그래서 위에는 흰빛을 더하고 아래에서는 덜어낸다. 한 장에 둘 다 담는다 —
     더하는 자리는 흰 점, 덜어내는 자리는 검은 점이라 겹치지 않는다.
     좁아 보이는 것은 폭을 줄여서가 아니라 어두워져서다. 빛은 어두워지면 가늘어 보인다.
     화면 크기가 바뀔 때만 굽고, 그릴 때는 한 번 찍기만 한다.
     판은 작게(192×224) 굽고 늘려서 찍는다. 화면 크기 그대로 줄 단위로 구웠더니
     줄마다 진하기가 계단처럼 끊겨서 가로 띠가 보였다(확인함).
     작게 구워 늘리면 브라우저가 가로세로를 같이 섞어 줘서 끊기는 자리가 없다. */
  const FN = document.createElement("canvas"), fnc = FN.getContext("2d");
  const FNW = 192, FNN = 224;             /* 구워 두는 판의 크기. 화면 크기와 상관없이 늘 같다 */
  let fnH = 0;
  function bakeFunnel(){
    fnH = Math.max(1, Math.round(cy * 1.15));
    FN.width = FNW; FN.height = FNN;
    fnc.setTransform(1, 0, 0, 1, 0, 0);
    fnc.clearRect(0, 0, FNW, FNN);
    const cs = cx / bw * FNW, Rs = R / bw * FNW;
    for(let i = 0; i < FNN; i++){
      const t = (i + 0.5) / FNN;
      /* 더하기: 맨 위가 가장 세고 절반쯤에서 사라진다. 폭도 위가 넓다 */
      const lift = 0.42 * Math.pow(Math.max(0, 1 - t / 0.48), 1.7);
      /* 덜어내기: 4분의 1 지점부터 들어와 4분의 3 쯤에서 가장 세고, 코어 가까이에서 다시 물러나 0 이 된다.
         끝까지 세게 두었더니 빛기둥이 코어에 닿기 전에 끊겨 보였다(확인함).
         물러나는 몫이 0.45 였을 때는 맨 아랫줄에도 0.17 이 남았다. 판은 cy×1.15 에서 끝나는데
         그 줄까지 진하기가 남아 있으면 거기서 한 줄로 끊긴다 — 코어 아래에 가로선이 보였다
         (리건, 2026-11-18. 실측: 그 줄에서 알파 평균이 115.5 에서 107.0 으로 떨어졌다).
         1 로 올려서 판의 맨 아래가 알파 0 으로 끝나게 했다. 그 자리는 코어 뒤라 덜 어두워져도 티가 안 난다. */
      const cut = 0.31 * smooth((t - 0.26) / 0.46) * (1 - smooth((t - 0.72) / 0.28));
      for(let k = 0; k < 2; k++){
        const a = k ? cut : lift;
        if(a < 0.004) continue;
        const hw = k ? Rs * 1.92 : Rs * (2.6 - 1.1 * Math.min(1, t / 0.48));
        const rgb = k ? "9,11,14" : "236,241,230";
        const g = fnc.createLinearGradient(cs - hw, 0, cs + hw, 0);
        g.addColorStop(0, "rgba(" + rgb + ",0)");
        g.addColorStop(0.26, "rgba(" + rgb + "," + (a * 0.42).toFixed(4) + ")");
        g.addColorStop(0.5, "rgba(" + rgb + "," + a.toFixed(4) + ")");
        g.addColorStop(0.74, "rgba(" + rgb + "," + (a * 0.42).toFixed(4) + ")");
        g.addColorStop(1, "rgba(" + rgb + ",0)");
        fnc.fillStyle = g;
        fnc.fillRect(0, i, FNW, 1);
      }
    }
  }

  /* ════════ 산의 땅 모양 ════════ (리건, 2026-11-18. "산맥들을 더 리얼하게")
     전에는 검은 윤곽 안에 평평한 세모 면 66장을 얹었다. 면 하나가 한 가지 색이라 종이를 접은 산처럼 보였다.
     참고 영상의 산을 확대해 보면 이렇다.
       - 능선에서 밑동 쪽으로 비스듬히 흘러내리는 골과 등줄기가 촘촘하다. 등줄기의 한쪽은 밝고 반대쪽은 그늘이다.
       - 밝기 차이가 크지 않다. 먼지 낀 공기 너머라 가장 밝은 면도 회색이다.
       - 밑동은 선으로 끝나지 않고 먼지 속으로 풀린다.
     이것은 면을 더 잘게 나눠서는 안 나온다. 그래서 산을 진짜 땅으로 만든다.
     가로(x, 화면 가장자리 0 → 안쪽 끝 1)와 깊이(z, 앞 0 → 뒤 1)의 격자 448×112 칸에 높이를 적는다.
       - 산마루는 깊이 0.6 언저리를 구불거리며 지나가고, 그 높이는 makeRidge가 만든 능선 그대로다.
         그래서 산의 윤곽, 높이(peak), 뻗는 길이(reach)는 전과 같다.
       - 산마루에서 앞으로 내려오는 비탈에 등줄기 잡음을 얹는다. 잡음을 접어서(1 - |2n - 1|) 뾰족한 줄을 만들고,
         깊이 쪽으로 길게 늘이고 가운데 쪽으로 기울여서, 등줄기가 능선에서 빛기둥 쪽 아래로 흘러내리게 한다.
       - 맨 앞(비탈의 마지막 30%)에는 낮은 돌무더기를 둔다. 무너져 쌓인 너덜이다.
       - 격자는 곧지 않고 등줄기가 기운 쪽으로 같이 기울어 있다(깊이 1 에 가로 0.44). 까닭은 bakeMtn에 적었다.
     칸마다 밝기도 미리 계산해 적어 둔다.
       - 빛은 안쪽(빛기둥)의 위, 조금 앞에서 온다. 땅이 기운 방향과 견줘 밝기를 정한다.
       - 빛 쪽으로 14걸음 걸어가며 더 높은 땅이 가로막는지 본다. 가로막히면 그늘이다. 골이 검게 패는 것이 여기서 나온다.
       - 골 안은 더 어둡게 하고, 얼룩을 넣는다.
     이 계산은 화면 크기와 상관없어서 처음 한 번만 한다. 산 1개에 15~45ms가 든다(실측).

     구울 때는 화면의 세로줄마다 앞에서 뒤로 훑는다. 보는 눈이 땅 높이에 있다고 치면
     뒤의 땅은 앞의 땅보다 높은 만큼만 보인다. 지금까지 본 가장 높은 곳보다 높으면 그만큼을 칠한다.
     앞 등줄기가 뒤 비탈을 가리는 것이 이렇게 나온다. 맨 위에 남은 선이 능선이다.
     점마다 더하는 것이 3가지 있다.
       - 지층: 높이에 따라 띠가 지는 줄무늬. 가파른 자리에서만 드러난다. 깊이에 따라 조금씩 밀려서 띠가 기운다.
       - 공기: 뒤로 갈수록, 그리고 뒤 산일수록 안개 색으로 모인다.
       - 능선의 빛: 빛기둥을 보는 능선의 맨 위 2px 쯤이 밝다. 전에는 흰 선을 그었는데 철사를 두른 것처럼 보였다.
         이제 선을 긋지 않고 그 자리의 점을 밝힌다. 얼룩을 곱해서 군데군데 끊긴다.
     가로세로 2배로 구운 다음 절반으로 줄여 붙인다. 그래야 능선이 계단지지 않는다.
     굽는 데 1440×900 에서 35~45ms가 든다(실측). 전의 세모 면은 1~2ms 였다.
     화면 크기가 바뀔 때만 도는 일이라 매 장 드는 값은 전과 같이 그림 1장 붙이는 것뿐이다.

     해 보지 않고 접은 방법들(따져 보기만 했다).
       - 세모 면을 더 잘게 나누기: 아무리 잘게 나눠도 면 하나가 한 가지 색이다. 지금의 종이접기 느낌이 그대로 남는다.
       - 윤곽 안에 돌 무늬 잡음만 칠하기: 얼룩은 생겨도 골과 등줄기의 그늘이 없다. 그늘은 땅의 높낮이가 있어야 나온다.
     해 보고 버린 방법들.
       - 높이를 7단으로 끊어 벼랑과 턱 만들기: 등고선 지도처럼 고른 줄이 생긴다(확인함).
       - 아주 잔 등줄기(가로로 100줄)까지 얹기: 4px 마다 그늘 점이 박혀서 박음질 자국처럼 보인다(확인함).
       - 지층에 가늘고 검은 줄 넣기: 가파른 정도에 따라 끊겨서 점선이 된다(확인함). 굵은 띠만 남기고 띠 사이를 이었다. */
  const TNX = 448, TNZ = 112, T_X0 = -0.18, T_XW = 1.45, T_SH = 0.4444, T_SUB = 3;
  const STR = new Float32Array(256);       /* 지층 띠. 굵기가 제각각인 띠 수십 개의 밝기(0~1) */
  (function(){
    const rr = mkRnd(54777);
    for(let i = 0; i < 256;){
      const n = 2 + ((rr() * 9) | 0), v = rr();
      for(let k = 0; k < n && i < 256; k++) STR[i++] = v;
    }
  })();
  function makeTerrain(m, mi){
    const NN = TNX * TNZ, Hh = new Float32Array(NN), Sh = new Float32Array(NN), St = new Float32Array(NN), Rd = new Float32Array(NN);
    const ox = 13.7 * mi + 2.1, oz = 7.3 * mi + 5.9, cx1 = (TNX - 1) / T_XW;
    /* 능선의 마디 97개를 이웃과 절반씩 섞어서 쓴다. 마디마다 위아래로 번갈아 튀는 잔 흔들림이 있는데,
       전에는 그것이 거친 윤곽으로 읽혔지만 겉을 자세히 그리고 나니 고른 톱니로 보였다(확인함).
       봉우리와 어깨의 자리는 그대로다. 그다음 고른 간격 513칸으로 옮겨 적는다 */
    const hs = m.hs.map((v, i, a) => 0.5 * v + 0.25 * (a[i > 0 ? i - 1 : i] + a[i < a.length - 1 ? i + 1 : i]));
    const HS = new Float32Array(514);
    let ix, k, j = 0, top = 0;
    for(ix = 0; ix <= 512; ix++){
      const x = ix / 512;
      while(j < m.xs.length - 2 && m.xs[j + 1] < x) j++;
      HS[ix] = hs[j] + (hs[j + 1] - hs[j]) * clamp((x - m.xs[j]) / ((m.xs[j + 1] - m.xs[j]) || 1), 0, 1);
    }
    for(k = 0; k < TNZ; k++){
      const z = k / (TNZ - 1), shx = T_SH * (0.6 - z);
      for(ix = 0; ix < TNX; ix++){
        const x = T_X0 + ix / cx1 - shx;
        if(x < -0.02 || x > 1.0) continue;             /* 화면에 안 쓰이는 칸. 높이 0 으로 둔다 */
        const xc = x < 0 ? 0 : x, hq = xc * 512, hi = hq | 0, hsx = HS[hi] + (HS[hi + 1] - HS[hi]) * (hq - hi);
        const zc = 0.60 + 0.16 * (vn2(xc * 2.3 + ox, oz) - 0.5);
        /* 산마루에는 격자 1.5칸 폭의 평평한 턱을 둔다. 턱이 없으면 가장 높은 자리가 칸과 칸 사이에 빠져서
           능선이 1~2px씩 들쭉날쭉해진다 */
        const front = z < zc, d = Math.max(0, (front ? zc - z : z - zc) - 1.5 / TNZ) / (front ? zc : 1 - zc);
        const wx = vn2(x * 4.1 + ox + 11, z * 3.3 + oz) - 0.5, wz = vn2(x * 4.7 + ox, z * 3.1 + oz + 23) - 0.5;
        const u = x * 9 + 4 * (0.6 - z) + wx * 1.2 + ox, v = d * 1.5 + wz * 0.6 + oz;
        const r1 = 1 - Math.abs(2 * vn2(u, v) - 1);
        const r2 = 1 - Math.abs(2 * vn2(u * 2.3 + 31, v * 2.1 + 7) - 1);
        const r3 = 1 - Math.abs(2 * vn2(u * 5.1 + 57, v * 4.3 + 3) - 1);
        const rid = 0.48 * r1 * r1 + 0.31 * r2 * r2 + 0.21 * r3 * r3;
        let h;
        if(front){
          h = hsx * (1 - Math.pow(d, 1.15)) * (1 + smooth(d / 0.16) * (0.86 * rid - 0.52));
          /* 너덜. 산이 높은 자리일수록 밑에 쌓인 것도 많다 */
          if(d > 0.70){
            const lump = Math.max(0, vn2(x * 44 + ox, z * 26 + oz) - 0.40) / 0.60;
            const ha = Math.pow(hsx, 0.55) * (0.030 + 0.13 * lump * Math.sqrt(lump)) * smooth((d - 0.70) / 0.30) * smooth(z / 0.05);
            if(ha > h) h = ha;
          }
        } else h = hsx * Math.pow(1 - d, 1.6) * (0.75 + 0.25 * rid);
        Hh[k * TNX + ix] = h; Rd[k * TNX + ix] = rid;
        if(h > top) top = h;
      }
    }
    for(k = 0; k < NN; k++) Hh[k] /= top;
    /* 밝기. 땅의 가로·높이·깊이 비율을 2.4 : 1 : 1.5 로 친다. 화면마다 산이 그려지는 비율이 다르지만
       (폰은 좁고 높다) 밝기는 한 가지 비율로 계산한다. 화면마다 다시 계산하면 폰과 데스크톱의 산이 다른 산이 된다.
       빛은 낮게 깔린다(높이 쪽 0.30). 높이 들면 비탈 전체가 고르게 밝아져서 골이 안 보인다 */
    const LX = 0.84, LY = 0.30, LZ = -0.45, kz = TNZ - 1;
    for(k = 0; k < TNZ; k++){
      const z = k / kz, shx = T_SH * (0.6 - z);
      for(ix = 0; ix < TNX; ix++){
        const x = T_X0 + ix / cx1 - shx;
        if(x < -0.01 || x > 1.0) continue;
        const o = k * TNX + ix, h0 = Hh[o];
        /* 격자가 기울어 있어서, 같은 x에서 깊이 쪽 기울기를 구하려면 가로 기울기를 기운 만큼 빼 줘야 한다 */
        const gx = (Hh[o + (ix < TNX - 1 ? 1 : 0)] - Hh[o - (ix > 0 ? 1 : 0)]) * (ix > 0 && ix < TNX - 1 ? 0.5 : 1) * cx1;
        const gz = (Hh[o + (k < kz ? TNX : 0)] - Hh[o - (k > 0 ? TNX : 0)]) * (k > 0 && k < kz ? 0.5 : 1) * kz - T_SH * gx;
        const hx = gx / 2.4, hz = gz / 1.5;
        const nl = 1 / Math.sqrt(hx * hx + 1 + hz * hz);
        let dif = (-hx * LX + LY - hz * LZ) * nl;
        if(dif > 0){
          /* 그늘. 빛 쪽으로 14걸음 걸어가며(걸음은 갈수록 넓어진다) 더 높은 땅이 가로막는지 본다.
             칸과 칸 사이는 이어서 읽는다. 가까운 칸 하나만 읽으면 그늘의 가장자리가 박음질 자국처럼 끊긴다(확인함) */
          let occ = 0;
          for(let s = 1; s <= 14 && occ < 0.26; s++){
            const t = 0.014 * s * (1 + 0.1 * s), dz = LZ * t / 1.5;
            const xf = ix + (LX * t / 2.4 - T_SH * dz) * cx1, zf = k + dz * kz;
            const xi = xf | 0, zi = zf | 0;
            if(xi >= TNX - 1 || zf < 0) break;
            const q = zi * TNX + xi, q2 = zi < kz ? q + TNX : q, fx = xf - xi;
            const ha = Hh[q] + (Hh[q + 1] - Hh[q]) * fx, hb = Hh[q2] + (Hh[q2 + 1] - Hh[q2]) * fx;
            const dh = ha + (hb - ha) * (zf - zi) - h0 - LY * t;
            if(dh > 0 && dh / t > occ) occ = dh / t;
          }
          dif = Math.pow(dif, 1.4) * 1.35 * (1 - smooth(occ / 0.26));
        } else dif = 0;
        const alb = 0.80 + 0.34 * (vn2(x * 31 + ox, z * 23 + oz) - 0.5) + 0.16 * (vn2(x * 97 + oz, z * 71 + ox) - 0.5);
        Sh[o] = (0.07 + 0.07 * nl + 1.10 * dif) * (0.50 + 0.50 * Rd[o]) * alb;
        St[o] = smooth((Math.sqrt(hx * hx + hz * hz) - 0.7) / 2.4);
      }
    }
    m.H = Hh; m.S = Sh; m.T = St;
  }

  const MT = document.createElement("canvas"), mtc = MT.getContext("2d");
  const MT2 = document.createElement("canvas"), mt2 = MT2.getContext("2d");   /* 2배로 굽는 자리 */
  let mtY = 0;
  let mtMore = false;                      /* 땅 모양을 아직 다 못 만들었다. 다음 장에 이어서 굽는다 */
  function bakeMtn(){
    const c = mtc, W = bw, H = bh;
    mtY = Math.floor(hy - 0.125 * H * tallK - 4 * dpr);
    const yb = hy - mtY;                     /* 몸통이 완전히 사라지는 높이. 지평선과 같다 */
    MT.width = W; MT.height = Math.max(2, Math.ceil(yb + 2));
    c.clearRect(0, 0, MT.width, MT.height);
    const th = MT.height * 2, ybS = yb * 2, cx1 = (TNX - 1) / T_XW;
    let made = false;
    mtMore = false;
    for(let mi = 0; mi < MASS.length; mi++){
      const m = MASS[mi];
      /* 땅 모양은 한 장에 산 1개씩만 만든다. 4개를 한꺼번에 만들면 첫 장이 눈에 띄게 늦는다.
         아직 못 만든 산은 건너뛰고 다음 장에 다시 굽는다. 한 장만 그리고 멈추는 화면에서는 그 자리에서 다 만든다 */
      if(!m.H){
        if(made && !reduce){ mtMore = true; continue; }
        makeTerrain(m, mi); made = true;
      }
      const Hh = m.H, Sh = m.S, St = m.T;
      const P2 = m.peak * H * tallK * 2, L2 = m.reach * W * 2;
      const lw = Math.ceil(m.reach * W), tw = lw * 2;
      if(tw < 2 || P2 < 2) continue;
      MT2.width = tw; MT2.height = th;
      const img = mt2.createImageData(tw, th), px = img.data;
      /* 밝기를 회색으로 옮기는 값. 앞 산은 그늘이 거의 검고(3) 빛 받는 면이 35~70 이다.
         뒤 산은 26~55 사이에 모은다. 멀어서 어두운 것도 밝은 것도 안개 색에 가까워진다.
         빛 받는 면은 빛기둥에 가까운 안쪽일수록 밝다 */
      const v0 = m.far ? 26 : 3, vk = m.far ? 56 : 135, hz = m.far ? 42 : 18, A = m.far ? 0.95 : 1;
      const rimK = m.far ? 36 : 95, rimN = Math.max(2, Math.round(2.2 * dpr * 2));
      const sky = new Float32Array(tw);
      /* 줄마다 정해지는 값: 높이(능선 높이의 배수)와 투명도.
         밑동은 서서히 투명해져서 영상의 지평선 안개에 묻힌다. 높이의 절반 아래부터 옅어진다 */
      const EV = new Float32Array(th), AL = new Float32Array(th);
      let col, k, r, j;
      for(r = 0; r < th; r++){
        const e = (ybS - r - 0.5) / P2;
        EV[r] = e;
        AL[r] = 255 * A * (e >= 0.5 ? 1 : e >= 0.25 ? 0.55 + (e - 0.25) * 1.8 : e >= 0.08 ? 0.12 + (e - 0.08) * 2.5294 : e > 0 ? e * 1.5 : 0);
      }
      const gB = T_SH / (TNZ - 1) * cx1;
      for(col = 0; col < tw; col++){
        const t = (col + 0.5) / L2;
        if(t >= 1){ sky[col] = ybS; continue; }
        const xo = m.side < 0 ? col : tw - 1 - col;
        const gain = vk * (0.42 + 0.58 * Math.pow(t, 0.8)), wob = 26 * vn2(t * 6 + mi * 3.1, 0.5);
        const gA = (t + T_SH * 0.6 - T_X0) * cx1;
        let ytop = ybS, rtop = Math.ceil(ybS - 0.5);
        /* 앞에서 뒤로 훑는다. 격자의 줄과 줄 사이를 3걸음으로 나눠 걷는다.
           줄 수만큼만 걸으면 비스듬한 등줄기의 윤곽이 줄마다 한 칸씩 끊겨서 톱니가 된다(확인함).
           격자를 등줄기가 기운 쪽으로 미리 기울여 뒀기 때문에, 줄 사이를 곧게 이어도 등줄기가 제자리에서 이어진다 */
        for(k = 0; k < TNZ - 1; k++){
          const air = (m.far ? 0.16 : 0.04) + 0.22 * k / TNZ;
          for(j = 0; j < T_SUB; j++){
            const s = j / T_SUB, gx = gA - gB * (k + s), i0 = gx | 0, fx = gx - i0, o = k * TNX + i0;
            const ha = Hh[o] + (Hh[o + 1] - Hh[o]) * fx, hb = Hh[o + TNX] + (Hh[o + TNX + 1] - Hh[o + TNX]) * fx;
            const y = ybS - (ha + (hb - ha) * s) * P2;
            if(y >= ytop) continue;
            const ra = Math.max(0, Math.ceil(y - 0.5));
            ytop = y;
            if(ra >= rtop) continue;
            const sa = Sh[o] + (Sh[o + 1] - Sh[o]) * fx, sb = Sh[o + TNX] + (Sh[o + TNX + 1] - Sh[o + TNX]) * fx;
            const sv2 = gain * (sa + (sb - sa) * s), stp = 0.28 * (St[o] + (St[o + 1] - St[o]) * fx);
            for(r = ra; r < rtop; r++){
              /* 지층. 띠의 밝기 0~1 을 가파른 자리에서만 곱한다. 그 위에 점마다 잔 얼룩을 조금 얹는다 */
              const sq = EV[r] * 150 + wob, si = sq | 0, sv = STR[si & 255] + (STR[(si + 1) & 255] - STR[si & 255]) * (sq - si);
              let v = v0 + sv2 * (1 - stp * (1 - sv)) * (0.95 + 0.10 * NTAB[((r >> 1) * 31337 + (col >> 1) * (r >> 1) * 17 + (col >> 1) * 9973) & 65535]);
              v += (hz - v) * air;
              const p = (r * tw + xo) * 4;
              px[p] = v - 4; px[p + 1] = v; px[p + 2] = v + 5; px[p + 3] = AL[r];
            }
            rtop = ra;
          }
        }
        sky[col] = ytop;
      }
      /* 능선의 빛. 능선이 안쪽(빛기둥)으로 내려가는 자리일수록 밝다. 얼룩을 곱해 군데군데 끊는다 */
      for(col = 0; col < tw; col++){
        const t = (col + 0.5) / L2;
        if(t >= 1 || sky[col] >= ybS - 1) continue;
        const ca = Math.max(0, col - 3), cb = Math.min(tw - 1, col + 3);
        const sl = (sky[cb] - sky[ca]) / (cb - ca);
        const fc = clamp(0.25 + 1.05 * sl / Math.sqrt(1 + sl * sl), 0, 1);
        const xo = m.side < 0 ? col : tw - 1 - col;
        const amt = rimK * (0.20 + 0.80 * fc) * (0.45 + 0.55 * t) * smooth((vn2(t * 61 + mi * 9.1, 3.7) - 0.22) / 0.40);
        const r0 = Math.max(0, Math.ceil(sky[col] - 0.5));
        for(r = 0; r < rimN && r0 + r < th; r++){
          const p = ((r0 + r) * tw + xo) * 4;
          if(!px[p + 3]) break;
          const d = amt * (1 - r / rimN) * (1 - r / rimN);
          px[p] += d; px[p + 1] += d; px[p + 2] += d;
        }
      }
      mt2.putImageData(img, 0, 0);
      c.drawImage(MT2, 0, 0, tw, th, m.side < 0 ? 0 : W - lw, 0, lw, th / 2);
    }
    MT2.width = MT2.height = 1;              /* 다 구웠으면 큰 캔버스를 쥐고 있지 않는다 */
  }

  /* ════════ 옆 바닥 ════════
     넓은 화면에서는 영상이 가운데 기둥처럼 서고 양옆이 남는다. 그 자리를 영상에서 베껴 오지 않고 직접 그린다.
     영상의 끝을 거울로 뒤집어 이어 붙였더니 자갈이 좌우 대칭 무늬가 됐고, 지평선의 밝은 안개가 네 번 되풀이됐다(확인함).
     영상을 베끼면 같은 무늬가 한 화면에 두 번 들어가므로 어떻게 붙여도 되풀이가 보인다.

     위와 아래를 다르게 다룬다.
       하늘과 지평선 안개 : 무늬가 없고 안개가 천천히 움직인다. 그래서 영상의 맨 끝 줄을 매 장 늘여 깐다(frame 안).
                           구워 두면 안개가 움직일 때 이음매에서 밝기가 20 까지 어긋난다(실측).
       바닥               : 자갈 무늬가 있어서 늘이면 가로 줄이 된다. 여기서 구워 둔 그림으로 덮는다.
                           바닥은 영상에서도 거의 움직이지 않아(밝기 차 4 이하, 실측) 구워 둬도 어긋나지 않는다.

     바닥색은 영상 끝에서 읽는다. 높이마다 밝은 쪽 절반만 평균을 낸다. 전부 평균을 내면
     검은 자갈이 섞여 바닥이 실제보다 어두워지고, 그 위에 자갈을 또 그리면 두 번 어두워진다.
     자갈은 영상에서 잰 대로 뿌린다. 지평선 쪽은 3px 로 성기고, 맨 아래는 24px 로 빽빽하고 흐리다(영상 원본 기준).
     영상 안쪽으로 폭의 5% 만큼 겹쳐 그리면서 옅어지게 해서, 영상의 자갈과 그린 자갈이 서서히 바뀐다.
     자리는 이음매에서 잰 거리로 정하고 띠마다 씨앗을 따로 준다. 그래야 창 폭을 바꿔도 자갈이 제자리에 있다. */
  const GV0 = 0.722, GV1 = 0.762;         /* 바닥이 덮이기 시작하는 높이와 다 덮이는 높이(영상 높이의 배수) */
  const GT0 = 0.742;                      /* 자갈이 시작되는 높이 */
  const GS0 = 0.690;                      /* 흰 점이 시작되는 높이. 영상의 흰 점은 바닥보다 조금 위, 안개 속에서부터 보인다 */
  const PN = 96;                          /* 바닥색을 적어 두는 칸의 수(GV0 에서 맨 아래까지) */
  /* 영상을 읽기 전에, 그리고 읽지 못할 때 쓰는 바닥 밝기다. 영상 왼쪽 끝에서 재서 적었다 */
  const PROF0 = [0.722, 89, 0.762, 104, 0.795, 119, 0.828, 111, 0.861, 101, 0.894, 94, 0.927, 88, 0.960, 84, 1, 76];
  const PROF = [new Float32Array(PN * 3), new Float32Array(PN * 3)];
  for(let i = 0; i < PN; i++){
    const v = GV0 + (i + 0.5) / PN * (1 - GV0);
    let k = 0;
    while(k < PROF0.length - 4 && PROF0[k + 2] < v) k += 2;
    const l = lerp(PROF0[k + 1], PROF0[k + 3], clamp((v - PROF0[k]) / (PROF0[k + 2] - PROF0[k]), 0, 1));
    for(let s = 0; s < 2; s++){ PROF[s][i * 3] = l - 3; PROF[s][i * 3 + 1] = l; PROF[s][i * 3 + 2] = l + 9; }
  }
  let profRead = false;
  function readProf(){
    const RW = 16, rc = document.createElement("canvas");
    rc.width = RW; rc.height = PN;
    const c = rc.getContext("2d");
    if(!c) return true;
    try{
      for(let s = 0; s < 2; s++){
        c.drawImage(vid, s ? VW - 64 : 0, GV0 * VH, 64, (1 - GV0) * VH, 0, 0, RW, PN);
        const d = c.getImageData(0, 0, RW, PN).data, raw = new Float32Array(PN * 3), ord = [];
        let all = 0;
        for(let i = 0; i < PN; i++){
          /* 밝기에 64 를 곱하고 몇 번째 칸인지를 더해 한 수로 줄 세운다 */
          for(let x = 0; x < RW; x++){
            const o = (i * RW + x) * 4;
            ord[x] = (d[o] + d[o + 1] + d[o + 2]) * 64 + x;
          }
          ord.sort((a, b) => b - a);
          for(let k = 0; k < RW / 2; k++){
            const o = (i * RW + ord[k] % 64) * 4;
            raw[i * 3] += d[o] * 2 / RW; raw[i * 3 + 1] += d[o + 1] * 2 / RW; raw[i * 3 + 2] += d[o + 2] * 2 / RW;
          }
          all += raw[i * 3 + 1];
        }
        if(all / PN < 12) return false;      /* 아직 그림이 안 온 검은 장이다. 다음 장에 다시 읽는다 */
        /* 위아래 세 칸씩과 평균을 낸다. 큰 자갈 하나 때문에 한 줄만 어두워지는 것을 편다 */
        for(let i = 0; i < PN; i++) for(let ch2 = 0; ch2 < 3; ch2++){
          let sum = 0, n = 0;
          for(let k = Math.max(0, i - 3); k <= Math.min(PN - 1, i + 3); k++){ sum += raw[k * 3 + ch2]; n++; }
          PROF[s][i * 3 + ch2] = sum / n;
        }
      }
    }catch(e){ /* 영상을 읽지 못하는 환경이다. 적어 둔 값을 그대로 쓴다 */ }
    return true;
  }
  /* 하늘과 안개를 늘여 깔 때 쓰는 가는 판. 영상 끝의 10px 를 한 줄로 뭉쳐 담는다.
     영상에서 바로 늘이면 끝에 걸린 흰 점 하나가 화면 끝까지 가로 줄로 늘어난다(확인함).
     뭉쳐서 담으면 점은 묻히고 높이에 따른 색만 남는다 */
  const EDGE = [0, 1].map(() => {
    const c = document.createElement("canvas");
    c.width = 2; c.height = 256;
    const g = c.getContext("2d");
    if(g) g.imageSmoothingQuality = "high";
    return {c: c, g: g};
  });
  /* 가로세로로 이어지는 잡음(0~1). 바닥의 얼룩과 자갈이 몰리는 자리에 쓴다 */
  function n2(x, y, s){
    const ix = Math.floor(x), iy = Math.floor(y), fx = x - ix, fy = y - iy;
    const k = (ix * 1013 + iy * 7919 + s * 104729) | 0;
    const ux = fx * fx * (3 - 2 * fx), uy = fy * fy * (3 - 2 * fy);
    return lerp(lerp(h1(k), h1((k + 1013) | 0), ux), lerp(h1((k + 7919) | 0), h1((k + 8932) | 0), ux), uy);
  }
  /* 씨앗을 따로 갖는 난수. 위의 rnd 를 쓰면 구울 때마다 씨앗이 밀려서 창 크기를 바꿀 때마다 자갈이 바뀐다 */
  function rng(s){
    return function(){
      s = (s + 0x6D2B79F5) | 0;
      let t = Math.imul(s ^ (s >>> 15), 1 | s);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  /* 자갈 도장. 영상의 자갈은 모서리가 둥근 네모이고 반쯤 비친다.
     옅은 네모를 조금씩 줄여 가며 겹쳐서 가장자리가 번지게 한다. edge 가 클수록 흐리다.
     또렷한 것과 흐린 것, 짙은 것과 덜 짙은 것으로 넷을 만든다 */
  function pebble(rgb, edge){
    const n = 48, c = document.createElement("canvas");
    c.width = c.height = n;
    const cc = c.getContext("2d");
    for(let k = 0; k <= 5; k++){
      const m = 2 + edge * k / 5, w = n - 2 * m, r = w * 0.30;
      cc.fillStyle = "rgba(" + rgb + "," + (k < 5 ? 0.30 : 1) + ")";
      cc.beginPath();
      cc.moveTo(m + r, m);
      cc.arcTo(m + w, m, m + w, m + w, r); cc.arcTo(m + w, m + w, m, m + w, r);
      cc.arcTo(m, m + w, m, m, r); cc.arcTo(m, m, m + w, m, r);
      cc.closePath(); cc.fill();
    }
    return c;
  }
  const SP_PEB = [pebble("20,22,27", 3), pebble("20,22,27", 9), pebble("50,54,62", 3), pebble("50,54,62", 9)];
  const SD = [0, 1].map(() => {
    const c = document.createElement("canvas");
    return {c: c, g: c.getContext("2d"), x: 0};
  });
  const LO = document.createElement("canvas"), loc = LO.getContext("2d");
  let sdY = 0, sdOn = false;
  function bakeSide(){
    sdOn = vL > 0.5;
    if(!sdOn){ for(const S of SD) S.c.width = S.c.height = 1; return; }
    const fe = Math.max(2, Math.round(0.05 * vW));     /* 영상 안쪽으로 겹치는 폭 */
    const q = 4;                                       /* 바닥색은 4분의 1 크기로 칠하고 늘린다. 무늬가 없어서 티가 안 난다 */
    sdY = Math.floor(vT + GS0 * vH);
    const W = Math.ceil(vL) + fe, H = Math.max(1, bh - sdY);
    const lw = Math.ceil(W / q) + 1, lh = Math.ceil(H / q) + 1;
    for(let s = 0; s < 2; s++){
      const S = SD[s], g = S.g, P = PROF[s];
      S.c.width = W; S.c.height = H;
      S.x = s ? Math.floor(vL + vW) - fe : 0;
      /* seam 은 이 판 안에서 이음매가 놓인 자리, dir 은 바깥쪽이 어느 쪽인지다 */
      const seam = s ? vL + vW - S.x : vL, dir = s ? 1 : -1;
      /* 바닥색. 높이마다 읽어 둔 색을 깔고 얼룩을 조금 넣는다.
         얼룩은 멀수록 납작하게 눕힌다(z 가 먼 정도다). 고르게 칠하면 영상의 바닥 옆에서 판자처럼 보인다 */
      LO.width = lw; LO.height = lh;
      const im = loc.createImageData(lw, lh), d = im.data;
      for(let j = 0; j < lh; j++){
        const v = (sdY + (j + 0.5) * q - vT) / vH;
        const ga = smooth((v - GV0) / (GV1 - GV0));
        const pf = clamp((v - GV0) / (1 - GV0) * PN - 0.5, 0, PN - 1.001), pi = pf | 0, pt = pf - pi;
        const z = 0.05 / Math.max(0.004, v - 0.700);
        for(let i = 0; i < lw; i++){
          const dist = ((i + 0.5) * q - seam) * dir / vH;
          const m = 0.91 + 0.12 * n2((dist + 3 + s * 9) * z * 22, z * 16, 31) +
                    0.06 * n2((dist + 5 + s * 9) * z * 61, z * 43, 33);
          const o = (j * lw + i) * 4;
          d[o] = lerp(P[pi * 3], P[pi * 3 + 3], pt) * m;
          d[o + 1] = lerp(P[pi * 3 + 1], P[pi * 3 + 4], pt) * m;
          d[o + 2] = lerp(P[pi * 3 + 2], P[pi * 3 + 5], pt) * m;
          /* 바닥 바로 위의 안개에는 옅은 얼룩을 얹는다. 늘여 깐 안개는 높이마다 색이 하나뿐이라
             자로 그은 듯한 가로 줄이 보인다(확인함). 이음매에서는 0 이고 바깥으로 갈수록 나타난다 */
          const af = ga < 1 ? 0.55 * smooth((v - GS0) / 0.02) * smooth(dist / 0.08) *
                     Math.pow(n2((dist + 7 + s * 9) * 6, v * 70, 41), 1.5) : 0;
          d[o + 3] = 255 * (ga * smooth(1 + dist * vH / fe) + af * (1 - ga));
        }
      }
      loc.putImageData(im, 0, 0);
      g.setTransform(1, 0, 0, 1, 0, 0);
      g.clearRect(0, 0, W, H);
      g.drawImage(LO, 0, 0, lw, lh, 0, 0, lw * q, lh * q);
      /* 흰 점과 자갈. 이음매에서 바깥으로 영상 높이의 10% 폭 띠마다 따로 뿌린다.
         띠 하나에서 뽑는 난수의 수는 늘 같다. 그래야 화면이 넓어져도 앞의 띠가 바뀌지 않는다 */
      const k1 = Math.ceil(vL / vH / 0.1);
      for(let k = -1; k < k1; k++){
        const rr = rng(7001 + s * 5003 + k * 131);
        /* 흰 점. 바닥 전체에 깔린 작고 옅은 점이다. 먼 쪽에 더 많이 뿌린다 */
        for(let n = 0; n < 380; n++){
          const dist = (k + rr()) * 0.1, t = rr(), u1 = rr(), u2 = rr();
          const v = GS0 + Math.pow(t, 1.4) * (1.01 - GS0), sz = (1.8 + 4.0 * t) * (0.6 + 0.8 * u1) * vH / VH;
          const a = (0.08 + 0.36 * u2 * u2) * smooth((v - GS0) / 0.035) * smooth(1 + dist * vH / fe);
          if(a < 0.02) continue;
          g.globalAlpha = a;
          g.drawImage(SP_DOT, seam + dir * dist * vH - sz * 0.5, vT + v * vH - sdY - sz * 0.5, sz, sz);
        }
        /* 자갈. t 는 0(자갈이 시작되는 높이)에서 1(화면 맨 아래)까지다.
           크기는 3 + 21t² 로 커지고, 덮는 넓이는 0.55t² 로 는다. 그러면 개수는 t 0.4 쯤에서 가장 많다.
           잡음으로 몰리는 자리와 성긴 자리를 만든다. 고르게 뿌리면 영상의 자갈 옆에서 가짜로 보인다 */
        for(let n = 0; n < 420; n++){
          const dist = (k + rr()) * 0.1, t = 0.02 + 1.08 * rr();
          const u1 = rr(), u2 = rr(), u3 = rr(), u4 = rr(), u5 = rr(), u6 = rr();
          const s0 = 3 + 21 * t * t;
          if(u1 > 170 * Math.pow(t, 1.8) / (s0 * s0) * (1 + 1.0 * t * t) * (0.35 + 1.3 * n2(dist * 9 + s * 40, t * 5, 37))) continue;
          const a = (0.25 + 0.75 * u3) * (0.40 + 0.60 * smooth(t / 0.7)) * smooth(t / 0.12) * smooth(1 + dist * vH / fe);
          if(a < 0.02) continue;
          const sz = s0 * (0.55 + 0.9 * u2) * vH / VH, an = (u4 - 0.5) * 1.2;
          const co = Math.cos(an), si = Math.sin(an), sx = sz * (0.75 + 0.5 * u5), sy = sz * (1.25 - 0.5 * u5);
          /* 가까운 자갈일수록 흐린 도장을 쓸 때가 많다. 영상의 바닥은 앞쪽이 초점 밖이다 */
          const sp = SP_PEB[(u6 < 0.62 ? 0 : 2) + (u6 * 7 % 1 < 0.05 + 0.40 * t ? 1 : 0)];
          g.globalAlpha = a;
          g.setTransform(co * sx, si * sx, -si * sy, co * sy,
                         seam + dir * dist * vH, vT + (GT0 + t * (1 - GT0)) * vH - sdY);
          g.drawImage(sp, -0.5, -0.5, 1, 1);
        }
        g.setTransform(1, 0, 0, 1, 0, 0);
      }
      g.globalAlpha = 1;
    }
  }
  /* 움직임을 줄인 화면은 한 장만 그리고 멈춘다. 그 한 장을 그릴 때 영상이 아직 안 왔으면
     양옆이 빈 채로 남으므로, 영상의 첫 장이 오면 한 번만 다시 그린다 */
  if(reduce && vid) vid.addEventListener("loadeddata", () => { if(cw) frame(STILL); }, {once: true});

  /* 돌 한 무더기 그리기(i0 부터 i1 앞까지) */
  function rocks(i0, i1, frac, ts, U){
    let drawn = 0;
    ctx.lineJoin = "round";
    for(let i = i0; i < i1; i++){
      const d = ROCK[i];
      if(d.pick >= frac) continue;
      /* 떠오르기. 생긴 자리(v0)에서 화면 위 바깥(-0.10)까지 간 다음 다시 v0 에서 생긴다.
         한 번 올라가는 데 1~3분이 걸리고 돌마다 달라서 한꺼번에 되돌아오는 일이 없다 */
      const tv = d.v0 + 0.10;
      let c = d.ph + ts * d.sp * (0.5 + 1.1 * d.z) / tv; c -= Math.floor(c);
      const v = d.v0 - tv * c + 0.006 * nz(ts * 0.06 + d.sd * 1.3, 223);
      const u = d.u + d.sway * nz(ts * 0.045 + d.sd * 3.7, 211);
      let a = smooth(tv * c / 0.045);                    /* 생길 때 서서히 나타난다 */
      if(a <= 0.02) continue;
      const r = d.rad * (0.55 + 0.95 * d.z * d.z) * U;
      let x = rL + u * rW;
      const y = vT + v * vH;
      if(x < -r - 2 || x > bw + r + 2 || y < -r - 2 || y > bh + r + 2) continue;
      /* 큰 돌(코어 반지름의 4% 이상)은 뜨거운 속을 가리지 않게 옆으로 비켜 지나간다.
         돌이 처음부터 있던 쪽(왼쪽 또는 오른쪽)으로만 밀어서, 지나가다 반대편으로 튀는 일이 없다 */
      if(r > 0.04 * R){
        const need = 0.60 * R + 1.6 * r, dy = y - cy;
        if(dy * dy < need * need){
          const nd = Math.sqrt(need * need - dy * dy);
          if(d.side * (x - cx) < nd) x = cx + d.side * nd;
        }
      }
      /* 빛이 오는 쪽. 코어보다 위에 있는 돌은 옆의 빛기둥에서, 아래에 있는 돌은 코어에서 받는다.
         빛은 깊이 한가운데에 있다 — 먼 돌은 앞면에, 가까운 돌은 옆과 뒤에 빛을 받는다.
         빛기둥에서 옆으로 멀어질수록 약해진다(영상 폭의 24% 거리에서 절반). */
      let lx = cx - x, ly = Math.min(cy, y - 0.6 * R) - y, lz = R * (1.0 - 1.5 * d.z);
      const ll = Math.hypot(lx, ly, lz) || 1;
      const li = 0.50 + 0.50 / (1 + (lx * lx) / (0.0576 * vW * vW));
      lx /= ll; ly /= ll; lz /= ll;
      const haze = 0.30 * (1 - d.z);                     /* 먼 돌은 공기에 묻혀 회색으로 모인다 */
      /* 흐림(0~1). 멀수록, 빨리 떠오를수록 흐리다. 깊이 0.77 보다 가까운 느린 돌만 또렷하다.
         흐린 돌은 번진 덩이를 먼저 깔고 면을 옅게 얹는다 — 윤곽이 풀리고 면의 대비가 낮아진다 */
      const soft = clamp(1.15 - 1.5 * d.z + 0.25 * (d.sp - 0.0035) / 0.0075, 0, 1);
      const mb = 0.46 + 0.46 * li * (0.45 + 0.55 * (lz > 0 ? lz : 0));
      const spS = SP_SOFT[mb < 0.52 ? 0 : mb < 0.72 ? 1 : 2];
      a *= 0.72 + 0.28 * Math.min(1, d.z * 2);
      drawn++;
      if(r < 0.9 * dpr || (r < 1.6 * dpr && soft > 0.6)){
        /* 아주 작은 돌, 그리고 작으면서 흐린 돌은 면을 나눠 봐야 안 보인다. 번진 점 하나로 찍는다 */
        const s2 = Math.max(0.9 * dpr, r * 1.4);
        ctx.globalAlpha = a * 0.9;
        ctx.drawImage(spS, x - s2, y - s2, s2 * 2, s2 * 2);
        continue;
      }
      if(soft > 0.05){
        const rb = r * (1.10 + 0.45 * soft);
        ctx.globalAlpha = a * 0.62 * soft;
        ctx.drawImage(spS, x - rb, y - rb, rb * 2, rb * 2);
      }
      ctx.globalAlpha = a * (1 - 0.50 * soft);
      const an = d.rp + ts * d.rs + 0.5 * nz(ts * 0.07 + d.sd, 229);
      /* 큰 돌(반지름 3.2px 이상)은 구워 둔 그림을 찍는다.
         바탕을 찍고, 옆빛과 윗빛을 빛이 오는 방향만큼의 진하기로 덧찍는다.
         빛이 돌보다 뒤에 있으면(lz가 음수) 옆과 위로 오는 몫이 줄어서 저절로 어두워진다.
         영상에서 빛기둥 앞을 지나는 돌이 검게 보이는 것과 같다.
         빛기둥 오른쪽 돌은 좌우로 뒤집는다. 뒤집는 쪽은 돌이 태어난 쪽(side)으로 정해서 도중에 바뀌지 않는다.

         지금 각도의 앞 장과 뒤 장을 섞는다.
         1장만 골라 찍었더니 가장 빨리 도는 돌이 0.27초마다 한 칸(5.6도)씩 넘어가서 초침처럼 끊겼다.
         넘어가는 장에서 돌 자리의 점이 평소의 3배(0.3 → 1.0)로 바뀌었다(실측).
         섞는 일은 화면이 아니라 따로 둔 캔버스 2개(RSX, RSY)에서 한다. 여기서는 돌마다 한 칸씩 자리를 잡아
         RSX에 앞 장의 3겹을, RSY에 뒤 장의 3겹을 합쳐 두기만 한다. 섞어서 화면에 찍는 것은 rsFlush가 한꺼번에 한다.
         화면에 6겹을 바로 덧찍으면 안 된다. 빛 겹이 반투명이라 뒤 장의 바탕이 앞 장의 빛을 덮어서
         섞이는 중간에 밝기가 75%까지 떨어진다. 흐린 돌(반투명하게 찍는 돌)은 겹마다 비쳐서 더 어긋난다(확인함) */
      if(r >= 3.2 * dpr && RS[d.st]){
        const T = RS[d.st], S = RS_S;
        const fq = an * (RS_K / TAU), f0 = Math.floor(fq);
        let fi = f0 % RS_K;
        if(fi < 0) fi += RS_K;
        const m2 = Math.hypot(lx, ly) || 1, gl = 1.25 * li * (0.55 + 0.45 * m2) / m2;
        let wX = gl * -d.side * lx, wU = gl * -ly;
        if(wX > 1) wX = 1;
        if(wU > 1) wU = 1;
        if(rqN === RS_C * RS_C) rsFlush();
        const qx = (rqN % RS_C) * S, qy = ((rqN / RS_C) | 0) * S;
        for(let e = 0; e < 2; e++){
          const g = e ? rsy : rsx, sx = (e ? (fi + 1) % RS_K : fi) * S;
          g.globalAlpha = 1;
          g.drawImage(T, sx, 0, S, S, qx, qy, S, S);
          if(wX > 0.02){ g.globalAlpha = wX; g.drawImage(T, sx, S, S, S, qx, qy, S, S); }
          if(wU > 0.02){ g.globalAlpha = wU; g.drawImage(T, sx, 2 * S, S, S, qx, qy, S, S); }
        }
        const q = rqN++ * 6;
        RQ[q] = x; RQ[q + 1] = y; RQ[q + 2] = r / RS_R; RQ[q + 3] = -d.side; RQ[q + 4] = ctx.globalAlpha; RQ[q + 5] = fq - f0;
        continue;
      }
      /* 구르기. 돌마다 정해진 축을 따라 제 빠르기로 돈다(축-각 회전 행렬) */
      const co = Math.cos(an), si = Math.sin(an), t1 = 1 - co, ax = d.ax, ay = d.ay, az = d.az;
      const m00 = co + ax * ax * t1, m01 = ax * ay * t1 - az * si, m02 = ax * az * t1 + ay * si;
      const m10 = ay * ax * t1 + az * si, m11 = co + ay * ay * t1, m12 = ay * az * t1 - ax * si;
      const m20 = az * ax * t1 - ay * si, m21 = az * ay * t1 + ax * si, m22 = co + az * az * t1;
      /* 반지름이 3.2px 이상이면 잘게 쪼갠 모양(면 80)을, 그보다 작으면 성긴 모양(면 20)을 쓴다 */
      const hi = r >= 3.2 * dpr, S = hi ? d.shH : d.shL;
      const V = S.V, F = S.F, D = S.D;
      for(let k = 0; k < V.length; k++){
        const q = V[k];
        PX[k] = x + r * (m00 * q[0] + m01 * q[1] + m02 * q[2]);
        PY[k] = y + r * (m10 * q[0] + m11 * q[1] + m12 * q[2]);
      }
      /* 보이는 면만 골라 먼 것부터 그린다. 울퉁불퉁해서 앞의 면이 뒤의 면을 가리는 일이 있다 */
      let nv = 0;
      for(let k = 0; k < F.length; k++){
        const o = k * 10;
        if(m20 * D[o] + m21 * D[o + 1] + m22 * D[o + 2] <= 0) continue;   /* 뒤를 보는 면 */
        const z = m20 * D[o + 6] + m21 * D[o + 7] + m22 * D[o + 8];
        let e = nv++;
        while(e > 0 && FZ[e - 1] > z){ FZ[e] = FZ[e - 1]; FO[e] = FO[e - 1]; e--; }
        FZ[e] = z; FO[e] = k;
      }
      const seam = hi && soft < 0.5; /* 크고 또렷한 돌은 면 사이에 실금이 보여서 같은 색 선으로 메운다 */
      if(seam) ctx.lineWidth = 0.8 * dpr;
      for(let e = 0; e < nv; e++){
        const k = FO[e], o = k * 10;
        const sx = D[o + 3], sy = D[o + 4], sz = D[o + 5];
        const nyr = m10 * sx + m11 * sy + m12 * sz;
        const dot = (m00 * sx + m01 * sy + m02 * sz) * lx + nyr * ly + (m20 * sx + m21 * sy + m22 * sz) * lz;
        /* 밝기 = (바탕 0.40 + 위를 보는 면에 0.16 + 빛을 마주 보는 만큼 0.80) × 면이 타고난 밝기.
           가장 어두운 면도 회색 95 쯤이다. 검정으로 떨어지지 않는다 */
        const sh = (0.40 + 0.16 * (nyr < 0 ? -nyr : 0) + 0.80 * li * (dot > 0 ? dot : 0)) * D[o + 9];
        const g = lerp(34 + 218 * (sh > 1 ? 1 : sh), 110, haze);
        const col = PAL[clamp(g >> 2, 0, 63)];
        const f = F[k];
        ctx.beginPath();
        ctx.moveTo(PX[f[0]], PY[f[0]]);
        ctx.lineTo(PX[f[1]], PY[f[1]]);
        ctx.lineTo(PX[f[2]], PY[f[2]]);
        ctx.closePath();
        ctx.fillStyle = col; ctx.fill();
        if(seam){ ctx.strokeStyle = col; ctx.stroke(); }
      }
    }
    if(rqN) rsFlush();
    return drawn;
  }

  /* ── 한 장 그리기 ── */
  let last = 0;
  function frame(now){
    if(!size()) return;
    last = now;
    /* 미리보기에서 산과 옆 어둠을 끄는 스위치다. 표시가 없으면 둘 다 그린다 */
    const showMtn = stage.getAttribute("data-nk-mtn") !== "off";
    const so = stage.getAttribute("data-nk-shade") === "off";
    if(so !== shadeOff){ shadeOff = so; shadeCss(); }
    if(dirty){ bakeMtn(); bakeFunnel(); bakeSide(); dirty = false; }
    else if(mtMore) bakeMtn();             /* 산의 땅 모양을 한 장에 1개씩 만드는 중이다 */
    /* 큰 돌의 그림은 스크립트가 실행될 때부터 미리 굽는다('미리 굽기'). 여기는 그것이 아직 안 끝났을 때만 돈다.
       화면 한 장에 16장씩 굽는다. 6벌(384장)을 한꺼번에 구우면 그 장이 눈에 띄게 늦는다.
       한 장만 그리고 멈추는 화면에서는 다음 장이 없으므로 그 자리에서 다 굽는다 */
    if(rsN < RS_N){ do bakeRock(16); while(reduce && rsN < RS_N); }
    /* 40초를 더한 것은 시작하자마자 잡음이 이미 흐르는 중이게 하려는 것이다 */
    const ts = now / 1000 + 40;
    let i, j;

    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.globalCompositeOperation = "source-over";
    ctx.globalAlpha = 1;
    ctx.clearRect(0, 0, bw, bh);

    /* ── 양옆 잇기 ──
       넓은 화면에서 영상 양옆에 남는 자리를 채운다. 폰에서는 영상이 화면보다 넓어 건너뛴다.
       하늘과 지평선 안개는 영상의 맨 끝 줄을 가로로 늘여 깐다. 무늬가 없는 자리라 늘여도 티가 안 나고,
       매 장 영상에서 떠 오므로 안개가 움직여도 이음매의 밝기가 늘 같다.
       바닥은 늘이면 자갈이 가로 줄이 되므로 그 위에 구워 둔 바닥(bakeSide)을 덮는다.
       마지막에 가장자리로 갈수록 어둡게 덮는다. 빛기둥에서 멀어지는 만큼 어두워져야 한 세계로 보인다. */
    /* 2026-11-18 부터 여기는 돌지 않는다. 영상이 16:9 라 cover 에서 vL 이 0 이하이고
       sdOn 은 늘 false 다. 양옆을 잇던 일이 이 깜빡임의 원인이었다(위 .ins-vid 설명 참고).
       지우지 않고 둔 것은, 세로 영상으로 되돌릴 때 다시 필요해서다 */
    if(sdOn){
      const xR = vL + vW, wl = Math.ceil(vL) + 1, xr = Math.floor(xR) - 1;
      if(vid && vid.readyState >= 2){
        if(!profRead && (profRead = readProf())) bakeSide();
        if(EDGE[0].g && EDGE[1].g){
          EDGE[0].g.drawImage(vid, 0, 0, 10, VH, 0, 0, 2, 256);
          EDGE[1].g.drawImage(vid, VW - 10, 0, 10, VH, 0, 0, 2, 256);
          ctx.drawImage(EDGE[0].c, 0.5, 0, 1, 256, 0, vT, wl, vH);
          ctx.drawImage(EDGE[1].c, 0.5, 0, 1, 256, xr, vT, bw - xr, vH);
        }
      }
      ctx.drawImage(SD[0].c, SD[0].x, sdY);
      ctx.drawImage(SD[1].c, SD[1].x, sdY);
      if(sideL){
        ctx.fillStyle = sideL; ctx.fillRect(0, 0, wl, bh);
        ctx.fillStyle = sideR; ctx.fillRect(xr, 0, bw - xr, bh);
      }
    }

    /* 압축 자국 덮기와 깔대기. 산과 돌과 코어보다 먼저 찍어서 그것들이 위로 지나가게 한다 */
    deblock();
    if(fnH > 1) ctx.drawImage(FN, 0, 0, FNW, FNN, 0, 0, bw, fnH);

    /* 산과 밑동 안개 */
    if(showMtn){
      ctx.drawImage(MT, 0, mtY);
      for(i = 0; i < PUFF.length; i++){
        const f = PUFF[i];
        const xx = (f.x + 0.02 * nz(ts * 0.012, f.sd)) * bw;
        const rx = f.rx * bw, ry = f.ry * bh;
        ctx.globalAlpha = f.a * (0.75 + 0.25 * nz(ts * 0.02, f.sd + 1));
        ctx.drawImage(SP_FOG, (f.side < 0 ? xx : bw - xx) - rx, hy + f.dy * bh - ry, rx * 2, ry * 2);
      }
    }

    /* 수량. 화면에 보이는 크기(CSS px)로 정한다 — 배율이 달라도 같은 수가 나온다.
       코어 알갱이: 4200~6000. 폰(반지름 80)에서 약 4800, 반지름 122 이상이면 6000.
       코어가 작게 그려지는 폰에서 덩이가 성겨 보여서 아래쪽 수를 올렸다. 데스크톱은 그대로 6000 이다.
       6000 을 넘기면 1920 폭 화면에서 한 장 그리는 시간이 눈에 띄게 늘어난다.
       돌: 영상 폭이 700px 일 때 절반(130), 1400px 이상이면 전부(260)를 영상 전체에 띄운다.
           그중 화면 안에 들어온 것만 그려진다. */
    const nCore = clamp(4200 + (Rcss - 58) * 28, 4200, N_CORE) | 0;
    const fRock = clamp(0.5 + 0.5 * (dwCss - 700) / 700, 0.5, 1);
    /* 돌 크기의 단위. 영상 폭 700px 을 기준으로 재되, 큰 화면에서 돌이 너무 커지지 않게 0.85 제곱으로 누른다 */
    const U = dpr * Math.pow(dwCss / 700, 0.85);
    let nRock = rocks(0, ROCK_MID, fRock, ts, U);

    /* ── 코어 전체를 움직이는 느린 값들 ── 모두 잡음이라 되풀이되지 않는다.
       괄호 안의 수는 빠르기다. 0.05 면 20초쯤에 한 번 크게 바뀐다. 서로 박자가 맞지 않게 골랐다. */
    const mcx = 0.06 * nz(ts * 0.050, 1), mcy = 0.05 * nz(ts * 0.043, 3);       /* 덩이 전체가 떠도는 자리 */
    const hx = mcx + 0.11 * nz(ts * 0.110, 5) + 0.04 * nz(ts * 0.37, 7);        /* 뜨거운 속이 가운데에서 벗어난 자리 */
    const hyy = mcy + 0.10 * nz(ts * 0.097, 9) + 0.04 * nz(ts * 0.41, 11);
    /* 번쩍임. 느린 일렁임 위에, 잡음을 5제곱·8제곱 해서 가끔만 솟는 뾰족한 값을 얹는다.
       박자 없이 몇 초에 한 번, 어떤 때는 연달아, 어떤 때는 한참 쉬었다가 솟는다 */
    const f1 = vn(ts * 0.41, 13), f2 = vn(ts * 1.30, 15);
    const fl = 0.75 + 0.25 * nz(ts * 0.23, 17) + 0.55 * f1 * f1 * f1 * f1 * f1 +
               0.30 * Math.pow(f2, 8);
    /* 쏠림. phi 는 덩이가 쏠린 방향, lop 는 쏠린 정도다. 방향이 천천히 떠돌아 짙은 쪽이 바뀐다 */
    const phi = 0.8 + 3.0 * nz(ts * 0.021, 19) + 1.6 * nz(ts * 0.063, 21);
    const lop = clamp(0.24 + 0.16 * nz(ts * 0.050, 23), 0.05, 0.42);
    const cph = Math.cos(phi), sph = Math.sin(phi);
    const rotB = 0.045 * ts + 0.5 * nz(ts * 0.060, 25);                         /* 속살이 도는 각도 */
    const sc = 1 + 0.035 * nz(ts * 0.090, 27) + 0.020 * nz(ts * 0.31, 29);      /* 부풀고 줄기. 고르지 않다 */
    /* 가닥마다 각도·감긴 정도·기운 면·길이·밝기가 따로 떠돈다.
       밝기가 따로 놀아서 어떤 가닥은 짙어지고 어떤 가닥은 거의 꺼진다 — 덩이의 생김새가 계속 바뀐다 */
    for(j = 0; j < N_ARM; j++){
      const A = ARM[j], S = ARMS[j], k = j * 3;
      S.th = A.th + 0.045 * ts + 0.5 * nz(ts * 0.050, 40 + k);
      S.w = A.w * (1 + 0.28 * nz(ts * 0.041, 60 + k));
      S.q = clamp(A.q + 0.22 * nz(ts * 0.033, 80 + k), 0.34, 1);
      const al = A.al + 0.7 * nz(ts * 0.027, 100 + k);
      S.ca = Math.cos(al); S.sa = Math.sin(al);
      S.r0 = A.r0;
      S.r1 = A.r1 * (1 + 0.14 * nz(ts * 0.047, 120 + k));
      S.b = clamp(0.62 + 0.55 * nz(ts * 0.058, 140 + k) +
                  1.4 * lop * Math.cos(S.th + S.w * 0.5 - phi), 0.12, 1.25);
    }
    /* 일렁임. 공간을 가로지르는 물결 세 겹으로 알갱이를 민다 — 이웃한 알갱이는 같이 밀려서
       낱낱이 떠는 것이 아니라 연기처럼 휜다. 물결의 위상은 일정하게 흐르다가 잡음에 밀려 흐트러진다 */
    const P0 = 0.31 * ts + 2.0 * nz(ts * 0.07, 160), P1 = 0.47 * ts + 2.0 * nz(ts * 0.06, 162),
          P2 = 0.73 * ts + 2.0 * nz(ts * 0.09, 164), Q0 = 0.27 * ts + 2.0 * nz(ts * 0.08, 166),
          Q1 = 0.53 * ts + 2.0 * nz(ts * 0.05, 168), Q2 = 0.67 * ts + 2.0 * nz(ts * 0.10, 170);

    /* ── 코어의 빛 ── 알갱이보다 먼저 깐다. 전부 구워 둔 도장이라 값이 싸다.
       넓은 후광 → 덩이의 빛 → 쏠린 쪽의 빛 → 가닥마다의 빛 → 뜨거운 속 둘레의 번짐.
       가닥의 빛을 따로 까는 것은, 가닥 사이가 어둡게 남아 참고 영상의 검은 결처럼 보이게 하려는 것이다 */
    const flc = clamp(fl, 0.4, 1.9);
    /* 옆이 잘린 화면(폰)에서는 코어의 빛과 뜨거운 속을 조금 더 세게 한다. 반지름은 정해진 값이라
       키울 수 없으니 밝기로 채운다. 잘리지 않은 화면(데스크톱)에서는 1 이라 아무것도 바뀌지 않는다 */
    const kb = 1 + 0.30 * cropN;
    const ox = cx + mcx * R, oy = cy + mcy * R;
    /* 코어 바깥 둘레의 라임(리건, 2026-11-17).
       형광빛은 핵에 따로 있다(SP_NUC). 이것은 그 빛이 회색 배경으로 넘어가는 자리를
       잃지 않게 잇는 바깥 창이다. 흰 빛보다 먼저 깔아서 둘레에서만 초록 기가 비치게 한다.
       흰 빛 위에 얹었더니 코어가 통째로 누렇게 떴다. 라임은 파랑이 0 이라
       밝은 자리에 얹으면 형광이 아니라 누런색이 된다(확인함). */
    let rr = 1.6 * R;
    ctx.globalAlpha = 0.17;
    ctx.drawImage(SP_LIME, ox - rr, oy - rr, rr * 2, rr * 2);
    /* 빛을 좁혔다(리건, 2026-11-17). 2.4→1.95 · 1.25→1.06 · 0.80→0.70 배.
       넓은 후광이 폰에서 화면 폭을 다 덮어 빛기둥이 뭉개져 보였다 */
    rr = 1.95 * R;
    ctx.globalAlpha = 0.23 * (0.80 + 0.20 * Math.min(1.4, flc));
    ctx.drawImage(SP_GLOW, ox - rr, oy - rr, rr * 2, rr * 2);
    rr = 1.06 * R * sc;
    ctx.globalAlpha = Math.min(0.8, 0.58 * kb);
    ctx.drawImage(SP_GLOW, ox + 0.14 * lop * cph * R - rr, oy + 0.14 * lop * sph * R - rr, rr * 2, rr * 2);
    rr = 0.70 * R;
    ctx.globalAlpha = 0.70 * lop;
    ctx.drawImage(SP_GLOW, ox + 0.42 * cph * R - rr, oy + 0.42 * sph * R - rr, rr * 2, rr * 2);
    for(j = 0; j < N_ARM; j++){
      const S = ARMS[j];
      const r = S.r0 + (S.r1 - S.r0) * 0.53, an = S.th + S.w * 0.45;
      const px = Math.cos(an) * r, py = Math.sin(an) * r;
      const u = px * S.ca + py * S.sa, v = (py * S.ca - px * S.sa) * S.q;
      rr = 0.50 * R;
      ctx.globalAlpha = 0.24 * S.b;
      ctx.drawImage(SP_GLOW, ox + (u * S.ca - v * S.sa) * R * sc - rr, oy + (u * S.sa + v * S.ca) * R * sc - rr, rr * 2, rr * 2);
    }
    const hX = cx + hx * R, hY = cy + hyy * R;
    rr = 0.55 * R * (0.88 + 0.22 * Math.min(1.5, flc));
    /* 핵 둘레의 흰 빛은 0.6배로 줄였다(리건, 2026-11-17). 바로 뒤에 형광빛을 얹기 때문이다.
       흰 빛이 그대로면 그 위의 라임이 밝은 자리에 올라가 누렇게 뜬다(전에 그렇게 실패했다).
       아예 빼면 알갱이 구름의 바깥쪽까지 어두워진다. 구름 바깥쪽 절반은 흰빛으로 남아야 한다 */
    ctx.globalAlpha = Math.min(1, (0.50 + 0.30 * flc) * kb) * 0.6;
    ctx.drawImage(SP_GLOW, hX - rr, hY - rr, rr * 2, rr * 2);
    /* 번지는 빛. 넓고(1.3R) 아주 옅다(알파 0.09). 번쩍임을 따라가지 않고 가만히 있는다.
       도장 가장자리가 알파 0 이라 코어 아래 글자 자리(중심에서 1.33R)에는 닿지 않는다 */
    rr = 1.30 * R;
    ctx.globalAlpha = 0.09;
    ctx.drawImage(SP_NUCW, hX - rr, hY - rr, rr * 2, rr * 2);
    /* 핵의 빛. 좁고(0.6R) 진하다. 색이 눈에 보이는 자리는 0.3R 안쪽이고 그 밖은 알파 0.22 아래다.
       번쩍일 때 전에 있던 흰 빛과 같은 비율로 커지고 밝아진다 */
    rr = 0.60 * R * (0.88 + 0.22 * Math.min(1.5, flc));
    ctx.globalAlpha = Math.min(1, (0.50 + 0.30 * flc) * kb);
    ctx.drawImage(SP_NUC, hX - rr, hY - rr, rr * 2, rr * 2);

    /* ── 알갱이 ──
       1.5점보다 작은 것은 네모 한 칸으로 찍는다(도장보다 빠르고 또렷하다). 큰 것만 번진 도장을 쓴다.
       점 크기는 코어가 크게 그려질수록 키우되 0.6 제곱으로 누른다 — 그대로 키우면 큰 화면에서 점이 굵어 보인다 */
    const sizeK = dpr * Math.pow(Rcss / 80, 0.6);
    ctx.fillStyle = "#fff";
    for(i = 0; i < nCore; i++){
      const p = CORE[i];
      let x, y, a = p.al;
      if(p.k === 0){
        /* 가닥 위를 흐른다. s 가 0(안쪽 끝)에서 1(바깥 끝)까지 가고, 양 끝에서는 옅어져서 나타나고 사라진다.
           가닥을 따라가면 가운데를 돌면서 밖으로 나가게 되니 그것이 곧 소용돌이다.
           cl 은 가닥을 따라 천천히 밀려가는 짙고 옅은 마디다 — 가닥이 군데군데 끊겨 찢어진 나선처럼 보인다 */
        const S = ARMS[p.j];
        let s = p.s0 + ts * p.rate; s -= Math.floor(s);
        const r = S.r0 + (S.r1 - S.r0) * Math.pow(s, 0.8) + p.jr * (0.3 + s);
        const an = S.th + S.w * s, ca = Math.cos(an), sa = Math.sin(an);
        const lat = p.off * (0.025 + 0.15 * s);          /* 바깥으로 갈수록 가닥이 넓게 풀린다 */
        const px = ca * r - sa * lat, py = sa * r + ca * lat;
        const u = px * S.ca + py * S.sa, v = (py * S.ca - px * S.sa) * S.q;
        x = u * S.ca - v * S.sa; y = u * S.sa + v * S.ca;
        const cl = vn(s * 5 - ts * 0.06 + p.j * 11.3, 180 + p.j);
        a *= S.b * (0.40 + 1.0 * cl * cl) * smooth(s / 0.07) * smooth((1 - s) / 0.22);
      } else if(p.k === 1){
        /* 속살. 안쪽이 바깥보다 빨리 돈다. 쏠린 방향으로 늘어난다 */
        const an = p.ang + rotB * (1.5 - p.r);
        const st = p.r * (1 + lop * Math.cos(an - phi));
        x = Math.cos(an) * st; y = Math.sin(an) * st * 0.94;
      } else if(p.k === 2){
        /* 낱알. 멀리서 아주 천천히 돌며 제각기 떠돈다. 쏠린 쪽에 있는 것이 더 밝다 */
        const an = p.ang + ts * p.spd + (vn(ts * 0.05, p.sd + 2) - 0.5);
        const cs = Math.cos(an - phi);
        const r = p.r * (1 + 0.5 * lop * cs) + p.wa * (vn(ts * 0.08, p.sd + 3) * 2 - 1);
        x = Math.cos(an) * r; y = Math.sin(an) * r;
        a *= 0.45 + 0.55 * (0.5 + 0.5 * cs);
      } else {
        /* 떨어지는 것. 덩이 안에서 생겨 밖으로 튕겨 나가며 느려지고 사라진다.
           한 번 끝날 때마다 방향·시작 자리·거리를 새로 뽑는다(kI 가 몇 번째인지다).
           그래서 같은 알갱이가 같은 길을 다시 가지 않는다 */
        const c = ts / p.T + p.ph, kI = Math.floor(c), f = c - kI, hh = (p.sd * 31 + kI * 977) | 0;
        const an = TAU * h1(hh) + (h1(hh + 2) - 0.5) * 1.4 * f;
        const r = 0.2 + 0.5 * h1(hh + 1) + (0.5 + 1.0 * h1(hh + 3)) * (1 - (1 - f) * (1 - f));
        x = Math.cos(an) * r; y = Math.sin(an) * r;
        a *= smooth(f / 0.08) * Math.pow(1 - f, 1.4);
      }
      /* 일렁임. 바깥일수록 크게 밀린다 */
      const d2 = x * x + y * y, amp = d2 > 1.8 ? 1.58 : 0.5 + 0.6 * d2;
      const wx = 0.055 * Math.sin(2.3 * x + 1.1 * y + P0) + 0.035 * Math.sin(-3.7 * x + 2.9 * y + P1) +
                 0.018 * Math.sin(6.1 * x + 5.3 * y + P2);
      const wy = 0.055 * Math.cos(1.7 * x - 2.6 * y + Q0) + 0.035 * Math.sin(4.1 * x + 3.3 * y + Q1) +
                 0.018 * Math.cos(-5.7 * x + 6.9 * y + Q2);
      x = (x + wx * amp) * sc + mcx; y = (y + wy * amp) * sc + mcy;
      /* 뜨거운 속에 가까운 알갱이가 더 밝다 */
      const ex = x - hx, ey = y - hyy;
      a *= (0.75 + 0.9 / (1 + 9 * (ex * ex + ey * ey))) * (0.60 + 0.65 * vn(ts * p.tf, p.sd + 7));
      let dd = p.sz * sizeK;
      if(p.fl){
        const f = vn(ts * p.ff, p.sd + 9), f3 = f * f * f, f6 = f3 * f3;
        a *= 1 + 3 * f6; dd *= 1 + 0.9 * f6;
      }
      if(a <= 0.02) continue;
      const X = cx + x * R, Y = cy + y * R;
      if(dd < 1.5){
        if(dd < 1){ a *= 0.4 + 0.6 * dd; dd = 1; }     /* 1점보다 작은 것은 크기 대신 밝기를 줄인다 */
        ctx.globalAlpha = a > 1 ? 1 : a;
        ctx.fillRect(X - dd * 0.5, Y - dd * 0.5, dd, dd);
      } else {
        ctx.globalAlpha = a > 1 ? 1 : a;
        ctx.drawImage(SP_DOT, X - dd * 0.8, Y - dd * 0.8, dd * 1.6, dd * 1.6);
      }
    }

    /* 뜨거운 속. 알갱이 위에 덮어서 가운데가 하얗게 날아가게 한다.
       반지름은 코어의 17%(폰에서는 21%) 안팎이고 번쩍일 때 조금 커진다. 3분의 1 을 넘지 않는다 */
    rr = (0.17 + 0.04 * cropN) * R * (0.85 + 0.30 * Math.min(1.5, flc));
    ctx.globalAlpha = Math.min(1, 0.70 + 0.30 * flc);
    ctx.drawImage(SP_HOT, hX - rr, hY - rr, rr * 2, rr * 2);

    nRock += rocks(ROCK_MID, N_ROCK, fRock, ts, U);
    ctx.globalAlpha = 1;
    /* 미리보기가 읽어 가는 숫자다. 그리는 데는 쓰지 않는다 */
    cvs.nkStat = {core: nCore, rocks: nRock};
  }

  /* ── 돌리기 ──
     화면에 들어와 있을 때만 돈다. 나가면 예약해 둔 다음 장도 취소한다 —
     취소하지 않으면 금방 다시 들어왔을 때 두 줄로 겹쳐 돈다. */
  let run = false, raf = 0;
  const STILL = 2600;        /* 멈춘 그림에 쓰는 시각. 아무 때나 골라도 된다 */
  function tick(now){
    raf = 0;
    if(!run) return;
    raf = requestAnimationFrame(tick);
    frame(now);
  }
  function start(){
    if(reduce){ frame(STILL); return; }
    if(run) return;
    run = true; raf = requestAnimationFrame(tick);
    if(!vTimer && vidB) vTimer = setInterval(vhand, 90);
  }
  function stop(){
    run = false;
    if(raf){ cancelAnimationFrame(raf); raf = 0; }
    if(vTimer){ clearInterval(vTimer); vTimer = 0; }
  }
  /* 글자 자리가 첫 장을 기다리지 않게, 코어 자리부터 바로 재서 알려 준다 */
  size();
  if(window.IntersectionObserver){
    new IntersectionObserver(es => {
      if(es.some(e => e.isIntersecting)) start(); else stop();
    }, {threshold: 0}).observe(cvs);
  } else start();
  /* 크기가 바뀌면 코어 자리를 다시 알린다. 캔버스는 크기를 바꾸는 순간 지워지므로
     도는 중이면 그 자리에서 한 장을 다시 그린다 — 안 그러면 창을 끄는 동안 깜박인다.
     화면 밖이라 멈춰 있을 때는 자리만 다시 잰다. */
  function resized(){
    if(reduce) frame(STILL);
    else if(run) frame(last);
    else size();
  }
  if(window.ResizeObserver) new ResizeObserver(resized).observe(cvs);
  else window.addEventListener("resize", resized);
})();


/* NKBAR — 낙타AI 첫 화면의 말 거는 자리를 화면 폭에 따라 옮긴다(리건, 2026-11-17).
   좁은 화면(모바일 웹)은 앱과 같은 자리 — 머리 바로 아래.
   넓은 화면은 예전 그대로 방 바닥 — 탭바 앞에 두고 입력창이 늘 보이게 한다.
   칸은 하나만 둔다 — 둘로 나누면 id 가 겹치고 쓴 글이 한쪽에만 남는다. */
(function(){
  const chat = document.getElementById("scr-chat");
  const bar  = chat && chat.querySelector(".nk-home-input");
  const sec  = chat && chat.querySelector(".scroll>.sec");
  const nav  = chat && chat.querySelector(".bottomnav");
  if(!bar || !sec) return;
  const wide = window.matchMedia("(min-width:1024px)");
  const place = () => {
    if(wide.matches){ if(bar.parentNode !== chat) chat.insertBefore(bar, nav); }
    else if(bar.parentNode !== sec) sec.appendChild(bar);
  };
  place();
  wide.addEventListener ? wide.addEventListener("change", place) : wide.addListener(place);
  /* 띠 높이를 재서 알려 준다(2026-11-18) — 넓은 화면에서 목록의 아래 여백과
     녹아 사라지는 자리가 이 값을 쓴다. 좁은 화면은 이 값을 읽지 않는다. */
  const putH = () => chat.style.setProperty("--nkin-h", bar.offsetHeight + "px");
  putH();
  if(window.ResizeObserver) new ResizeObserver(putH).observe(bar);
})();

/* 아래 띠(읽는 중·완독·저장)는 위 띠(코킷·시리즈) 높이만큼 내려가 붙는다(리건, 2026-11-10).
   높이는 재서 넣는다 — 글꼴이나 글자 크기가 달라지면 66px 이 아니다.
   넓은 화면에서는 두 띠가 제자리에 있어 이 값이 쓰이지 않는다. */
(function(){
  const sec = document.getElementById("scr-my");
  const bar = sec && sec.querySelector(".my-segbar");
  if(!bar) return;
  const put = () => sec.style.setProperty("--myseg-h", bar.offsetHeight + "px");
  put();
  if(window.ResizeObserver) new ResizeObserver(put).observe(bar);
})();

/* 전환 띠가 위에 붙었는지 알려 준다 — 붙으면 바탕을 걷는다.
   떠 있을 때는 흰 면이 영상을 덮어야 하고, 붙었을 때는 그 흰 면이 없어야
   알약이 상단바와 같은 유리로 보인다(목록이 알약 뒤로 지나간다). */
(function(){
  const sc = document.querySelector("#scr-library .ins-scroll");
  const bar = sc && sc.querySelector(".seg-bar");
  if(!sc || !bar) return;
  let queued = false;
  const read = () => {
    queued = false;
    const box = sc.getBoundingClientRect();
    /* 화면이 숨어 있으면 모든 사각형이 0 이다 — 그대로 재면 늘 붙은 것으로 나온다 */
    if(box.height === 0) return;
    /* 붙을 자리는 띠가 스스로 안다 — CSS 의 top 이 그 값이다(2026-11-10).
       상단바가 비킨 만큼 이미 빠져 있고, 넓은 화면의 72px 도 그대로 읽힌다.
       스크롤러의 padding-top 은 0 이라 기준은 스크롤러의 윗변 그대로다. */
    const top = box.top + parseFloat(getComputedStyle(sc).paddingTop || 0)
              + (parseFloat(getComputedStyle(bar).top) || 0);
    bar.classList.toggle("stuck", bar.getBoundingClientRect().top <= top + 0.5);
  };
  sc.addEventListener("scroll", () => {
    if(!queued){ queued = true; requestAnimationFrame(read); }
  }, {passive:true});
  /* 탭을 눌러 이 화면이 다시 보이면 크기가 생긴다 — 그때 다시 잰다 */
  if(window.ResizeObserver) new ResizeObserver(read).observe(sc);
  read();
})();

/* 인사이트 머리의 3D 장면 스크립트는 머리와 함께 뺐다(2026-11-16).
   보관본: 기획 폴더의 insight-hero-3d.html */

/* 검색창에 적히는 말과 결과 수를 한 자리에서 바꾼다(리건, 2026-11-07).
   낙타 큐레이션에서 넘어오면 묶음 이름이 적히고, 평소 검색에서는 기본 문구로 돌아간다 —
   돌려놓지 않으면 다음에 검색창을 눌렀을 때 지난 묶음 이름이 그대로 남아 있다. */
function setFind(q, n){
  const sq = document.querySelector("#scr-search .search-input.filled .sq");
  if(sq) sq.textContent = q || sq.dataset.default;
  const meta = document.querySelector("#sseg-find .find-results .browse-meta");
  if(meta){
    /* 묶음에 든 코킷 수가 곧 결과 수다. 읽지 않은 수는 그보다 적어야 말이 된다 */
    const tot = n || 30, un = n ? Math.max(1, n - 2) : 26;
    meta.querySelector(".off-unread").textContent = "결과 " + tot + "개";
    meta.querySelector(".on-unread").textContent = "읽지 않은 결과 " + un + "개";
  }
}

function sseg(key){
  document.querySelectorAll("[data-sseg]").forEach(b=>b.classList.toggle("on", b.dataset.sseg===key));
  document.querySelectorAll(".sseg-view").forEach(v=>v.classList.toggle("on", v.id==="sseg-"+key));
  document.getElementById("scr-search").classList.toggle("browsing", key==="browse");
  /* 갈래를 바꾸면 새 목록의 처음부터 본다 — 인사이트의 lseg() 와 같다 */
  const sc = document.querySelector("#scr-search > .scroll");
  if(sc) sc.scrollTop = 0;
}

/* ═══════════ 코킷 89개 · 태깅표 ═══════════
   2026-08-13-refeeel-코킷-태깅표-v1.md 와 같은 데이터.
   g = 채널 + 주제 + 유형 순. r=읽음, p=진행률(읽는 중) — 읽기 상태는 시연용. */
const KITS=[
{"n":89,"t":"프롬프트 대신, 마케터의 기준을 넣었습니다","d":"카피부터 가격, 고객 조사까지. 마케터 한 명의 실무 기준 49개를 AI 안에","g":["AI·프롬프트","템플릿"]},
{"n":88,"t":"인스타랑 밀당하는 법","d":"조회수는 터지는데 매출은 그대로 — 알고리즘을 쫓을수록 계정만 크는 이유","g":["인스타그램","전환·매출","콘텐츠","심화기획"]},
{"n":87,"t":"95 대 5 법칙","d":"세계 1위 레스토랑을 만든 건 미슐랭 요리가 아니라 2달러짜리 핫도그였다","g":["사업 성장","브랜딩","심화기획"]},
{"n":86,"t":"엔터를 누르지 않아도, 클로드 코드는 밤새 일한다","d":"되돌릴 수 없는 것만 막고, 나머지는 손을 놓는다","g":["자동화","3분컷"]},
{"n":85,"t":"AI를 배우지 말고, 내 브랜드 컨설턴트로 쓰세요","d":"붙여넣는 순간 AI가 브랜드 컨설턴트가 되는 지시문 하나","g":["AI·프롬프트","타겟·차별화","템플릿"]},
{"n":84,"t":"잘 만든 영상이 아니라, 말하는 사람이 이긴다","d":"잘 만든 콘텐츠가 흔해진 순간, '덜 만든' 영상으로 반응이 몰렸다","g":["릴스","콘텐츠","3분컷"],"r":1},
{"n":83,"t":"쓰는 사람의 말은, 이미 다 나와 있다","d":"후기·상담·DM에 답이 이미 적혀 있다 — 마누스로 긁어오는 법","g":["콘텐츠","AI·프롬프트","데이터","3분컷"]},
{"n":82,"t":"할 말이 없는 게 아니라, 있는데 모르는 것뿐","d":"당신은 올릴 게 없는 게 아니라, 아무도 안 물어봤을 뿐이다","g":["콘텐츠","3분컷"],"p":9},
{"n":81,"t":"제품 말고 '두 사람'을 파세요","d":"사람들이 결국 사는 건 만든 사람의 '왜'와 쓰는 사람의 말","g":["콘텐츠","브랜딩","3분컷"]},
{"n":80,"t":"콘텐츠는 만드는 게 아니라, 포착하는 것","d":"AI가 절대 못 베끼는 콘텐츠는 만드는 게 아니라 포착하는 것","g":["콘텐츠","3분컷"]},
{"n":79,"t":"끌어들이는 콘텐츠는 F처럼, 사게 만드는 건 T가","d":"F로 끌어들이고, T로 닫는다 — 순서의 문제","g":["카피·후킹","소비자 심리","3분컷"]},
{"n":78,"t":"한 명에게 말하듯 써야 1만 명에게 닿는다","d":"규모를 생각하는 순간, 아무에게도 닿지 않는 말이 된다","g":["카피·후킹","타겟·차별화","3분컷"]},
{"n":77,"t":"마케팅의 역사는 소비자 질문의 역사다","d":"전환이 없는 건 콘텐츠의 질이 아니라, 질문의 순서를 놓쳤기 때문","g":["소비자 심리","전환·매출","3분컷"]},
{"n":76,"t":"전문가일수록 절대 쓰면 안 되는 말","d":"전문성은 고객이 이미 쓰는 말로 옮길 때 증명된다","g":["카피·후킹","소비자 심리","3분컷"],"r":1},
{"n":75,"t":"AI는 배우는 게 아니라 시키는 것","d":"배우지 말고 시키세요 — 나 대신 움직이는 손 하나면 충분하다","g":["자동화","AI·프롬프트","심화기획"]},
{"n":74,"t":"AI에게 우리를 추천하게 만드는 법 — 기초","d":"AI가 당신을 자신 있게 추천하게 만드는 건, 꾸준히 같은 한 문장이다","g":["AEO·AI검색","브랜딩","심화기획"]},
{"n":73,"t":"60% 이상이 클릭 없이 구매하는 '제로클릭'의 시대?","d":"검색은 살아있지만 클릭은 죽었다. AI가 인용하는 콘텐츠로 바꾸는 법","g":["AEO·AI검색","SEO","심화기획"]},
{"n":72,"t":"마케팅의 무기가 되는 『설득의 언어학』 ①","d":"같은 제품도, 어떻게 말하느냐로 완전히 달라진다","g":["카피·후킹","소비자 심리","책 요약"]},
{"n":71,"t":"이미 10명 중 6명은 AI에게 묻고 산다","d":"AEO가 뭔지, 지금 AI는 내 브랜드를 답에 넣고 있는지 3분 자가진단","g":["AEO·AI검색","심화기획"]},
{"n":70,"t":"대부분의 사업자들의 문제 — 『결핍은 우리를 어떻게 변화시키는가』","d":"당신이 자꾸 미루는 건, 의지가 약해서가 아니다","g":["사업 성장","책 요약"]},
{"n":69,"t":"돈이 되는 릴스의 제 1법칙","d":"팔리는 콘텐츠 3개 유형을 해부하고, 내 상품을 영상 한 컷으로 바꾸는 법","g":["릴스","콘텐츠","전환·매출","심화기획"]},
{"n":68,"t":"한국인 욕구별 훅 템플릿 40개","d":"심리학이 정의한 한국인의 욕구를 건드는 마케팅 훅 40개","g":["카피·후킹","소비자 심리","템플릿"],"p":62},
{"n":67,"t":"인스타로 수억을 버는 사람들의 방법","d":"수억 매출 인플루언서들이 매일 훈련한 것, 자동화 인프라로 갖추는 법","g":["인스타그램","자동화","데이터","심화기획"]},
{"n":66,"t":"터지는 콘텐츠와 바이럴 — 『컨테이저스』","d":"입소문, 바이럴을 만드는 소재에도 공식이 있다","g":["콘텐츠","소비자 심리","책 요약"],"r":1},
{"n":65,"t":"마케팅의 과학 — 『뇌, 욕망의 비밀을 풀다』","d":"과학을 마케팅에 적용한 책. 사람들은 비이성적으로 구매한다","g":["소비자 심리","책 요약"]},
{"n":64,"t":"감성팔이 말고, 진짜 감성을 쓰는 두 단계","d":"일기처럼 쏟아내고, 두 종류의 군더더기를 분리하는 두 단계 라이팅법","g":["카피·후킹","콘텐츠","심화기획"]},
{"n":63,"t":"성공하는 감성팔이","d":"기록·감성팔이·스토리는 마지막 한 문장에서 갈린다","g":["콘텐츠","카피·후킹","심화기획"]},
{"n":62,"t":"같은 사람의 두 계정, 사업으로 이어지거나 일기로 끝나거나","d":"차이는 의도뿐이었다 — 같은 일상이 사업이 되는 의도 3가지","g":["인스타그램","콘텐츠","브랜딩","심화기획"]},
{"n":61,"t":"돈 안 쓰고 SNS만으로 파는 법","d":"대화·인격체·가치 교환 — 광고 없이 팔리는 계정의 세 가지 본질","g":["인스타그램","전환·매출","브랜딩","심화기획"]},
{"n":60,"t":"지금의 매출에서 한 단계 더 올라가고 싶어요","d":"소득형에서 자산형으로 사업 구조를 바꾸는 관점","g":["사업 성장","심화기획"]},
{"n":59,"t":"판매원처럼 보이기 싫은데, 내가 봐도 판매원 같아요","d":"팔려는 티가 신뢰를 죽인다 — 3가지 함정과 한 가지 해법","g":["인스타그램","브랜딩","전환·매출","심화기획"]},
{"n":58,"t":"같은 계정에서 고객도 모으고, 사업자도 모으고 싶어요","d":"계정을 분리해서 운영해야 할까","g":["인스타그램","타겟·차별화","브랜딩","심화기획"]},
{"n":57,"t":"빼는 게 먼저, 더하는 게 나중","d":"피카소처럼 쌓고, 멍거처럼 뺀다","g":["사업 성장","심화기획"],"r":1},
{"n":56,"t":"AI가 추천하는 리뷰를 만드는 법","d":"리뷰 유도 질문 설계부터 답글·인증·루틴화까지","g":["네이버 플레이스","SEO","AEO·AI검색","심화기획"]},
{"n":55,"t":"2026년 네이버 플레이스, 리뷰 많아도 밀리는 이유","d":"리뷰 수가 아니라 최신성·품질·행동 데이터가 순위를 결정한다","g":["네이버 플레이스","SEO","심화기획"]},
{"n":54,"t":"실행하는 AI, 마누스로 인스타 탈탈 터는 프롬프트","d":"AI 에이전트에 프롬프트 하나 넣으면 계정 분석 리포트가 5분 만에","g":["인스타그램","AI·프롬프트","데이터","템플릿"]},
{"n":53,"t":"선택할 수밖에 없게 만드는 마케팅 설계 4가지","d":"앵커링, 디폴트, 피크엔드, 인지 부하 — 판단을 줄이면 전환이 오른다","g":["소비자 심리","전환·매출","심화기획"]},
{"n":52,"t":"진짜 본질을 훔치는 법","d":"What과 How를 구분하지 못하면, 그 무엇도 훔칠 수 없다","g":["콘텐츠","심화기획"],"r":1},
{"n":51,"t":"뇌는 왜 이야기에 속는가","d":"스토리텔링이 전문가도 넘어뜨리는 이유를 뇌과학으로 푼다","g":["소비자 심리","콘텐츠","심화기획"],"p":28},
{"n":50,"t":"마케터가 마케팅에 당할 수밖에 없었던 이유","d":"460만 원짜리 분양 사기 안에 숨어 있던 5가지 마케팅 기법","g":["소비자 심리","심화기획"]},
{"n":49,"t":"요즘 전환이 잘 되는 릴스에는 ' '가 있다","d":"공감과 전환을 동시에 만든 릴스 2개를 뜯어본다","g":["릴스","전환·매출","콘텐츠","심화기획"]},
{"n":48,"t":"콘텐츠의 철학에도 유행이 있다","d":"이전에 먹혔던 콘텐츠, 그리고 지금 먹히는 콘텐츠","g":["콘텐츠","소비자 심리","심화기획"]},
{"n":47,"t":"AI 카드뉴스, 말로 디자인하는 법","d":"디자인을 모르는 게 아니라, 뭐가 이상한지 말로 못 하는 것","g":["인스타그램","AI·프롬프트","콘텐츠","템플릿"]},
{"n":46,"t":"똑같은 말을 반복하는데, 전환율이 올라간다?","d":"같은 말을 반복했는데 반응이 올라간다면 그건 우연이 아니다","g":["브랜딩","데이터","전환·매출","심화기획"]},
{"n":45,"t":"'OO 하면 떠오르는 브랜드'가 되는 법","d":"매일 보일 필요 없다. 그 순간에만 떠오르면 된다","g":["브랜딩","타겟·차별화","심화기획"],"r":1},
{"n":44,"t":"어떻게 일상을 브랜드로 만드는가?","d":"같은 일상인데 왜 다를까 — 관점, 관계, 스토리","g":["브랜딩","콘텐츠","심화기획"]},
{"n":43,"t":"브랜드를 인간화할 때 빠지는 함정","d":"진정성은 양이 아니라 정합성 — 연기, 고정, 캐릭터화 세 가지 함정","g":["브랜딩","심화기획"]},
{"n":42,"t":"진짜 수익 구조를 만들어주는 퍼스널 브랜딩","d":"인간을 브랜드화하면 파편화되고, 브랜드를 인간화하면 확장된다","g":["인스타그램","브랜딩","심화기획"]},
{"n":41,"t":"팔지 않으면 팔리는 3단계 콘텐츠 퍼널","d":"피드는 유입, 스토리는 전환. 이 분리를 지키면 매출이 따라온다","g":["인스타그램","전환·매출","콘텐츠","심화기획"],"p":45},
{"n":40,"t":"스크롤을 멈추게 만드는 3가지 원리","d":"발견되는 것보다, 멈추게 만드는 것이 더 어렵다","g":["릴스","카피·후킹","콘텐츠","심화기획"]},
{"n":39,"t":"인스타그램 캡션, 검색되는 글쓰기","d":"해시태그가 빠진 자리를 캡션 키워드와 Alt Text가 채우고 있다","g":["인스타그램","SEO","카피·후킹","심화기획"]},
{"n":38,"t":"2026 인스타그램, 규칙이 바뀌었다","d":"도달률이 갑자기 떨어졌다면, 콘텐츠 탓이 아닐 수 있다","g":["인스타그램","콘텐츠","심화기획"]},
{"n":37,"t":"경쟁 계정 3개의 차별점 찾는 프롬프트","d":"같은 고객을 두고 경쟁하는 계정을 AI로 분석해 내 방향을 잡는다","g":["인스타그램","AI·프롬프트","타겟·차별화","템플릿"]},
{"n":36,"t":"사람은 타겟이 아니다","d":"인구통계 대신 '상황'으로 타겟을 정의하고, POV 훅으로 바꾸는 공식","g":["릴스","타겟·차별화","카피·후킹","템플릿"]},
{"n":35,"t":"AEO, 실제로 셋업한 하루의 기록","d":"진단하고, 설계하고, 자동화까지 — 하루 만에 끝냈다","g":["블로그","AEO·AI검색","자동화","심화기획"]},
{"n":34,"t":"AI 검색에서 내 브랜드가 추천되게 만드는 법","d":"SEO의 시대가 끝나는 게 아니다. 답을 찾는 방식이 달라지고 있다","g":["블로그","AEO·AI검색","SEO","심화기획"],"p":3},
{"n":33,"t":"검증된 언어로 마케팅하는 법","d":"정리된 데이터를 릴스 훅·광고·상세페이지에 바로 꽂는 법","g":["카피·후킹","데이터","템플릿"]},
{"n":32,"t":"소재 보물창고를 AI로 터는 법","d":"나에게 반응한 검증된 소재를 AI로 추출해 엑셀 한 장으로","g":["데이터","AI·프롬프트","콘텐츠","템플릿"]},
{"n":31,"t":"누가·언제·뭘·어떻게, 빠진 건 왜","d":"데이터는 이미 쌓여 있다. 읽는 법을 몰랐을 뿐","g":["데이터","타겟·차별화","심화기획"]},
{"n":30,"t":"사람들은 당신을 0.5초 만에 판단하고 결정한다","d":"스키마와 인지부조화 — 고객이 당신을 보자마자 결정하는 것","g":["소비자 심리","브랜딩","심화기획"],"r":1},
{"n":29,"t":"검증된 패턴을 소재로 바꾸는 프롬프트","d":"발견한 패턴을 다음 릴스 소재로 연결하고, 월간 리포트로 방향을 잡는 법","g":["인스타그램","AI·프롬프트","데이터","콘텐츠","템플릿"]},
{"n":28,"t":"쌓인 데이터에서 패턴 읽는 법","d":"숫자라는 결과에서 이유를 찾는다","g":["인스타그램","데이터","AI·프롬프트","심화기획"]},
{"n":27,"t":"인스타 → 노션 자동 수집 완전판","d":"n8n 워크플로우 + Notion DB 템플릿 포함 — 딸깍만 하면 되는 완전 가이드","g":["인스타그램","자동화","데이터","템플릿"]},
{"n":26,"t":"감이 아니라 데이터로 만드는 콘텐츠","d":"잘되는 소재는 감이 아니라 증거에서 나온다","g":["인스타그램","데이터","콘텐츠","심화기획"]},
{"n":25,"t":"AI를 가장 효율적으로 쓰는 방법","d":"AI가 모든 걸 대신하는 시대, 콘텐츠·마케팅에 쓴다면","g":["AI·프롬프트","콘텐츠","심화기획"]},
{"n":24,"t":"낚시가 필요할 때","d":"훅 공식 7가지 — 업종별 빈칸 채우기 템플릿","g":["릴스","카피·후킹","템플릿"]},
{"n":23,"t":"내 인스타는 어떻게 인식될까? AI 진단 프롬프트","d":"처음 온 사람의 눈으로, 배경지식 없이 내 계정을 진단하는 프롬프트","g":["인스타그램","AI·프롬프트","타겟·차별화","템플릿"]},
{"n":22,"t":"콘텐츠 공식이 안 먹히는 진짜 이유","d":"그 공식이 작동하는 '환경'과 당신이 쓰는 '환경'이 다르다","g":["인스타그램","콘텐츠","카피·후킹","심화기획"],"r":1},
{"n":21,"t":"사업자가 만들어야 하는 콘텐츠는","d":"같은 인스타그램, 완전히 다른 결과를 만드는 한 끗","g":["인스타그램","콘텐츠","브랜딩","심화기획"]},
{"n":20,"t":"이번 릴스도 실패했다…?","d":"피드의 톤앤매너가 무너지면, 릴스가 터져도 전환은 되지 않는다","g":["인스타그램","릴스","브랜딩","콘텐츠","심화기획"]},
{"n":19,"t":"성공한 콘텐츠를 분석하는 프롬프트","d":"잘 되는 콘텐츠의 '의도'를 읽는 법","g":["릴스","AI·프롬프트","콘텐츠","템플릿"]},
{"n":18,"t":"같은 걸 팔아도, 더 좋아보이게 파는 방법","d":"똑같은 상품인데 왜 저 사람은 터지고 나는 반응이 없을까","g":["릴스","카피·후킹","소비자 심리","심화기획"]},
{"n":17,"t":"릴스 음원, 이제 직접 만드세요","d":"AI로 무료 음원을 만드는 가장 쉬운 방법 — Suno 프롬프트 가이드","g":["릴스","AI·프롬프트","콘텐츠","템플릿"]},
{"n":16,"t":"설득에는 공식이 있다","d":"콘텐츠 기획할 때 저장해두고 꺼내 쓰는 2가지 설득 구조","g":["카피·후킹","템플릿"]},
{"n":15,"t":"사업자의 인스타 프로필 설정법","d":"프로필 셋팅만 다르게 해도 전환율이 다르다","g":["인스타그램","전환·매출","브랜딩","심화기획"]},
{"n":14,"t":"비싸게 팔리는 브랜드들의 폰트","d":"촌스러운 폰트로 말하면 그냥 싸구려처럼 보인다","g":["인스타그램","브랜딩","3분컷"],"r":1},
{"n":13,"t":"같은 서비스여도 마케팅은 계속 달라져야 한다","d":"한 번도 본 적 없는 잠재 고객의 마음을 읽는 법","g":["타겟·차별화","카피·후킹","심화기획"]},
{"n":12,"t":"인스타에서 가장 빠르게 문의를 늘리는 방법","d":"전환율을 높이는 CTA 자동화 셋팅법","g":["인스타그램","전환·매출","자동화","심화기획"]},
{"n":11,"t":"상담 10분 만에 1000만 원을 결제하는 이유","d":"고객은 상담에서 설득되지 않는다. 이미 설득되어 온다","g":["전환·매출","소비자 심리","심화기획"]},
{"n":10,"t":"진짜 '나'를 자동화하는 법","d":"내 말투 × 성공 공식, AI가 학습하게 만드는 프롬프트","g":["릴스","AI·프롬프트","콘텐츠","템플릿"]},
{"n":9,"t":"릴스 편집이 100배 편해지는 방법","d":"편집 화면과 실제 노출 화면은 다르다 — 3개 화면 안전 영역","g":["릴스","콘텐츠","3분컷"],"r":1},
{"n":8,"t":"구체성: 콘텐츠를 매출로 바꾸는 단 하나의 차이","d":"88배 차이를 만든 건 조회수가 아니었다","g":["릴스","콘텐츠","전환·매출","심화기획"]},
{"n":7,"t":"12억 팔린 상세페이지의 비밀","d":"와디즈에서 검증된 감정 → 논리 → FOMO 3단계 구조","g":["상세페이지","카피·후킹","전환·매출","심화기획"]},
{"n":6,"t":"팔이피플에게 배운 마케팅","d":"왜 사람들은 논리가 아닌 감정으로 구매할까","g":["소비자 심리","심화기획"]},
{"n":5,"t":"어떻게 제 마음을 아셨어요?","d":"점쟁이가 쓰는 심리 기술, 콜드리딩을 마케팅에 쓰는 법","g":["소비자 심리","카피·후킹","심화기획"]},
{"n":4,"t":"Before/After는 콘텐츠가 아니다","d":"비포/애프터는 증거지 미끼가 아니다 — 저장만 하고 문의하지 않는 이유","g":["콘텐츠","소비자 심리","심화기획"]},
{"n":3,"t":"노출이 매출이 되는 법: 콘텐츠 퍼널 3단계","d":"마케팅 황금 공식에 통째로 빠져 있는 '과정'","g":["전환·매출","콘텐츠","심화기획"],"r":1},
{"n":2,"t":"사업자의 퍼스널 브랜딩은 완전히 다르다","d":"\"모든 사람은 브랜드가 될 수 있다\"는 말은 반은 맞고 반은 틀렸다","g":["인스타그램","브랜딩","콘텐츠","심화기획"]},
{"n":1,"t":"사업자가 해야 하는 브랜딩은?","d":"팔로워가 더 많은데 누구는 폐업하고, 누구는 30개 지점을 연다","g":["인스타그램","브랜딩","타겟·차별화","심화기획"]}
];

/* ═══════════ 둘러보기 패싯 필터 ═══════════
   태그를 고를 때마다 나머지 태그 옆 숫자가 "지금 조건에서 몇 개인지"로 바뀐다.

   핵심 규칙 — 어떤 패싯의 숫자를 셀 때, '그 패싯 자신의 선택'은 계산에서 뺀다.
   같은 패싯 안은 OR 이라서, 인스타그램을 고른 상태에서 릴스 숫자를 인스타그램으로
   좁혀 보여주면 그 숫자는 거짓말이 된다 (릴스를 누르면 결과가 오히려 늘어난다).
   패싯 사이는 AND 라서 다른 패싯의 선택은 그대로 반영한다.

   목록은 위 KITS(89개 태깅표)에서 그린다. 화면과 숫자가 같은 데이터를 본다. */
const FACETS = [], BITEMS = [];
function tagOf(chip){ return chip.childNodes[0].textContent.trim(); }

function esc(s){ return s.replace(/&/g,"&amp;").replace(/</g,"&lt;"); }
function progHtml(p, mt){
  return '<div class="prog-row" style="margin-top:'+mt+'px"><div class="progress-bar">'
       + '<div style="width:'+p+'%"></div></div><em>'+p+'%</em></div>';
}
function rowHtml(k){
  const badge = k.r ? '<span class="ex-read"><i data-lucide="check"></i></span>' : '';
  return '<div class="ex-row'+(k.r?" read":"")+(k.p?" reading":"")+'" data-go="scr-viewer">'
     + '<div class="ex-thumb"><i data-lucide="image"></i>'+badge+'</div>'
     + '<div class="ex-body"><div class="ex-num">CO:KIT '+String(k.n).padStart(2,"0")+'</div>'
     + '<div class="ex-title">'+esc(k.t)+'</div><div class="ex-desc">'+esc(k.d)+'</div>'
     + '<div class="ex-tags">'+k.g.slice(0,3).map(t=>"<span>"+t+"</span>").join("")+'</div>'
     + (k.p ? progHtml(k.p,8) : '') + '</div></div>';
}
function cardHtml(k){
  const badge = k.r ? '<span class="ex-read"><i data-lucide="check"></i></span>' : '';
  return '<div class="gcard'+(k.r?" read":"")+(k.p?" reading":"")+'" data-go="scr-viewer">'
     + '<div class="img-ph"><i data-lucide="image"></i>'+badge+'</div>'
     + '<b>'+esc(k.t)+'</b><span>CO:KIT '+String(k.n).padStart(2,"0")+'</span>'
     + '<div class="gc-tags">'+k.g.slice(0,2).map(t=>"<span>"+t+"</span>").join("")+'</div>'
     + (k.p ? progHtml(k.p,6) : '') + '</div>';
}

function initBrowse(){
  const scope = document.getElementById("sseg-browse");
  if(!scope) return;
  scope.querySelectorAll(".chip-wrap").forEach(w=>{
    FACETS.push({chips:[...w.querySelectorAll(".chip.toggle")]});
  });
  document.getElementById("view-list").innerHTML = KITS.map(rowHtml).join("");
  document.querySelector("#view-grid .grid2").innerHTML = KITS.map(cardHtml).join("");
  const rows  = [...document.querySelectorAll("#view-list .ex-row")];
  const cards = [...document.querySelectorAll("#view-grid .gcard")];
  KITS.forEach((k,i)=>BITEMS.push({list:rows[i], card:cards[i], read:!!k.r, tags:k.g}));
  document.getElementById("unread-browse").addEventListener("change", refreshBrowse);
  refreshBrowse();
  lucide.createIcons();
}

/* 선택이 없는 패싯은 통과, 있으면 그중 하나라도 가지면 통과 (OR) */
function passes(item, sel){ return !sel.length || sel.some(t=>item.tags.includes(t)); }

function recount(){
  const sels = FACETS.map(f=>f.chips.filter(c=>c.classList.contains("on")).map(tagOf));
  const unread = document.getElementById("unread-browse").checked;
  const base = BITEMS.filter(it=>!unread || !it.read);

  FACETS.forEach((f,i)=>{
    /* 자기 패싯(i)만 빼고 나머지 조건으로 좁힌 집합에서 센다 */
    const pool = base.filter(it=>FACETS.every((_,j)=> j===i || passes(it, sels[j])));
    f.chips.forEach(c=>{
      const n = pool.filter(it=>it.tags.includes(tagOf(c))).length;
      c.querySelector("em").textContent = n;
      c.classList.toggle("zero", n===0 && !c.classList.contains("on"));
    });
  });

  let shown = 0;
  BITEMS.forEach(it=>{
    const ok = (!unread || !it.read) && FACETS.every((_,j)=>passes(it, sels[j]));
    it.list.classList.toggle("fhide", !ok);
    if(it.card) it.card.classList.toggle("fhide", !ok);
    if(ok) shown++;
  });
  document.querySelector("#sseg-browse .bcount").textContent =
    (unread ? "읽지 않은 코킷 " : "") + shown + "개";
  document.getElementById("browse-empty").classList.toggle("on", shown===0);
}

/* 정렬 옵션 — 검색하기는 둘러보기 것을 다 갖고, 검색어가 있을 때만 성립하는 정확도순을 하나 더 갖는다 */
const SORTS = {
  find:   [["정확도순","검색어와 가장 잘 맞는 순서"],
           ["최신순","최근에 나온 코킷부터"],
           ["인기순","다른 사장님들이 많이 밑줄·메모한 순서"]],
  browse: [["최신순","최근에 나온 코킷부터"],
           ["인기순","다른 사장님들이 많이 밑줄·메모한 순서"]]
};
let sortKey = null;
function openSort(key){
  sortKey = key;
  const cur = document.querySelector('[data-sort="'+key+'"] .sv').textContent.trim();
  document.getElementById("sheet-rows").innerHTML = SORTS[key].map(function(o){
    return '<div class="sort-row'+(o[0]===cur?" on":"")+'" data-pick="'+o[0]+'">'
         + '<span><b>'+o[0]+'</b><em>'+o[1]+'</em></span><i data-lucide="check"></i></div>';
  }).join("");
  document.getElementById("sortsheet").classList.add("on");
  lucide.createIcons();
}

document.addEventListener("click", e=>{
  if(e.target.closest(".hs-dot")) return;
  const close = e.target.closest(".ac-close");
  if(close){ close.closest(".ai-card").style.display="none"; return; }

  /* 자가 진단 — 눌러서 켜고 끈다 */
  const lpcq = e.target.closest("#scr-lp-class .lp-cq");
  if(lpcq){ lpcq.classList.toggle("on"); lpCheckUpdate(); return; }
  const t = e.target.closest("[data-sort],[data-pick],[data-sheet],[data-search],[data-curq],[data-goseg],[data-sseg],[data-lseg],[data-view],[data-fview],[data-nview],[data-bseg],[data-myseg],[data-pseg],[data-goclass],[data-optnone],[data-open],[data-closesheet],[data-doneclose],[data-go],[data-back],[data-tab],[data-jump],.chip.toggle");
  if(!t) return;
  if(t.hasAttribute("data-optnone")){
    /* 선택지에 자기 고민이 없는 사람 — AI가 한 번 더 말을 걸어 채팅으로 넘긴다.
       선택지 목록은 지우지 않는다. 마음이 바뀌면 다시 고를 수 있어야 한다. */
    t.style.display = "none";
    document.getElementById("nk-follow").classList.add("on");
    document.getElementById("nk-ci").classList.add("focus");
    const a = document.querySelector("#scr-chatstart .chat-area");
    lucide.createIcons();
    a.scrollTo({top:a.scrollHeight, behavior:"smooth"});
    return;
  }
  if(t.dataset.sort){ openSort(t.dataset.sort); return; }
  if(t.dataset.pick){
    document.querySelector('[data-sort="'+sortKey+'"] .sv').textContent = t.dataset.pick;
    document.getElementById("sortsheet").classList.remove("on");
    return;
  }
  if(t.dataset.sheet){ document.getElementById("sortsheet").classList.remove("on"); return; }
  /* 확인 시트 — 여는 쪽은 대상을 지목하고, 닫는 쪽은 자기가 속한 시트만 닫는다 */
  if(t.dataset.open){ const s = document.getElementById(t.dataset.open); if(s) s.classList.add("on"); return; }
  if(t.hasAttribute("data-closesheet")){ t.closest(".sheet-wrap").classList.remove("on"); return; }
  if(t.dataset.nview){
    /* 내 기록 정렬 — 시간순 / 코킷별 */
    document.querySelectorAll("[data-nview]").forEach(b=>b.classList.toggle("on", b===t));
    document.querySelectorAll(".nview").forEach(v=>v.classList.toggle("on", v.id==="nview-"+t.dataset.nview));
    return;
  }
  /* 낙타 큐레이션 — 묶음을 누르면 검색 화면으로 가고 검색창에 묶음 이름이 적힌다.
     묶음마다 목록 화면을 따로 두지 않는다(리건, 2026-11-07). 묶음은 '이 이름으로 고른
     코킷 N개'이므로 검색 결과로 보여주면, 사용자가 검색창의 말을 고쳐 바로 옆으로 넘어간다. */
  if(t.dataset.curq){
    setFind(t.dataset.curq, +t.dataset.curn || 0);
    sseg("find");
    document.getElementById("scr-search").classList.add("searching");
    document.querySelector("#scr-search > .scroll").scrollTop = 0;
    tab("scr-search");
    return;
  }
  if(t.dataset.search){
    /* 검색은 화면 이동이 아니라 같은 페이지의 상태 전환 */
    /* 큐레이션에서 넘어온 말과 결과 수가 남지 않게 기본으로 되돌린다 */
    if(t.dataset.search === "on") setFind(null, 0);
    sseg("find");
    document.getElementById("scr-search").classList.toggle("searching", t.dataset.search === "on");
    document.querySelector("#scr-search > .scroll").scrollTop = 0;
    return;
  }
  if(t.dataset.goseg){ sseg(t.dataset.goseg); tab("scr-search"); return; }
  if(t.dataset.sseg){ sseg(t.dataset.sseg); return; }
  if(t.dataset.lseg){ lseg(t.dataset.lseg); return; }
  if(t.dataset.view){
    document.querySelectorAll("[data-view]").forEach(b=>b.classList.toggle("on", b===t));
    document.querySelectorAll(".browse-view").forEach(v=>v.classList.toggle("on", v.id==="view-"+t.dataset.view));
    return;
  }
  if(t.dataset.fview){
    /* 검색 결과 리스트/그리드 */
    document.querySelectorAll("[data-fview]").forEach(b=>b.classList.toggle("on", b===t));
    document.querySelectorAll(".find-view").forEach(v=>v.classList.toggle("on", v.id==="fview-"+t.dataset.fview));
    return;
  }
  if(t.dataset.bseg){
    document.querySelectorAll("[data-bseg]").forEach(b=>b.classList.toggle("on", b===t));
    document.querySelectorAll(".bseg-view").forEach(v=>v.classList.toggle("on", v.id==="bseg-"+t.dataset.bseg));
    return;
  }
  /* 멤버십 축 — 코킷 구독 / 코멜 시리즈 (속이름은 store — 읽는 시리즈와 섞이지 않게) */
  if(t.dataset.pseg){
    document.querySelectorAll("[data-pseg]").forEach(b=>b.classList.toggle("on", b===t));
    document.querySelectorAll(".pseg-view").forEach(v=>v.classList.toggle("on", v.id==="pseg-"+t.dataset.pseg));
    return;
  }
  /* 내 코킷 상위 축 — 코킷 / 시리즈 */
  if(t.dataset.myseg){
    document.querySelectorAll("[data-myseg]").forEach(b=>b.classList.toggle("on", b===t));
    document.querySelectorAll(".myseg-view").forEach(v=>v.classList.toggle("on", v.id==="myseg-"+t.dataset.myseg));
    return;
  }
  /* ── 브랜딩 클래스는 산 사람과 안 산 사람이 다른 곳으로 간다(리건, 2026-08-23) ──
     산 사람은 회차와 진행률이 있는 상세로, 안 산 사람은 파는 자리로.
     어디서 눌렀는지는 상관없다 — 홈이든 코킷 찾기든 멤버십이든 같은 문이다.
     그래서 진입점마다 목적지를 박아 두지 않고 여기 한 곳에서 정한다. */
  if(t.hasAttribute("data-goclass")){
    go(document.body.classList.contains("owns-class") ? "scr-series" : "scr-lp-class");
    return;
  }

  /* 무료 회원 시점 — 이 버튼으로 들어올 때만 켜고, 다른 데로 뛰면 꺼진다.
     보유 여부는 data-owns 를 단 버튼으로만 바꾼다. 안 달린 점프는 지금 상태를 그대로 둔다. */
  if(t.dataset.jump){
    document.body.classList.toggle("free", t.dataset.free === "1");
    if(t.dataset.owns) document.body.classList.toggle("owns-class", t.dataset.owns === "1");
    stack=[]; show(t.dataset.jump); return;
  }
  if(t.hasAttribute("data-doneclose")){ doneClose(); return; }
  if(t.hasAttribute("data-back")){ back(); return; }
  if(t.dataset.tab){ tab(t.dataset.tab); return; }
  if(t.dataset.go){
    /* 잠긴 코킷은 막힌 채로 열린다. 카드에 붙은 배지가 그대로 문이 된다.
       ⚠ 배지가 없는 카드(이어읽기·밑줄 기록·시리즈 회차)는 열려 있는 것으로 본다.
          이미 읽고 있거나 산 것들이라 여기서 막을 이유가 없다. */
    if(t.dataset.go === "scr-viewer"){
      /* 자물쇠가 붙었으면 막힌 채로 연다.
         무료 배지(.kit-free)는 없앴다(리건, 2026-11-16) — 그래서 아랫줄은 늘 꺼지고,
         공유 버튼(.v-share)이 뜨는 길이 지금은 없다. 어느 코킷에서 열지는 리건이 정한다. */
      document.body.classList.toggle("free",    !!t.querySelector(".kit-lock"));
      document.body.classList.toggle("freekit", !!t.querySelector(".kit-free"));
    }
    go(t.dataset.go); return;
  }
  if(t.classList.contains("toggle")){
    /* .chip-wrap.single — 하나만 고르는 문항은 라디오처럼 서로를 끈다 */
    const one = t.closest(".chip-wrap.single");
    if(one){ one.querySelectorAll(".chip.toggle").forEach(c=>c.classList.toggle("on", c===t)); obGate(); return; }
    /* 상한이 걸린 문항에서 더 고르려 하면 무시한다 */
    const cap = t.closest(".chip-wrap[data-max]");
    if(cap && !t.classList.contains("on")
       && cap.querySelectorAll(".chip.toggle.on").length >= +cap.dataset.max) return;
    t.classList.toggle("on");
    obGate(); capChips();
    if(t.closest("#sseg-browse")) refreshBrowse();   /* 온보딩 칩은 제외 */
    return;
  }
});

/* 온보딩 문항은 전부 필수 — 고른 게 하나도 없으면 다음으로 못 넘어간다 */
const OB_STEPS = ["scr-ob1","scr-ob2","scr-ob3","scr-ob4","scr-ob5"];

/* 무료 코킷 나누기 — 주소를 복사한다.
   ⚠ 진짜 앱에서는 여기서 기기의 공유 시트를 연다(navigator.share).
      웹에서는 그게 없는 브라우저가 있어 주소 복사로 갈음한다. */
document.addEventListener("click", e=>{
  if(!e.target.closest("#v-share")) return;
  e.stopPropagation();
  const url = location.href.split("?")[0] + "?kit=41";
  if(navigator.share) navigator.share({title:"CO:KIT 41", url}).catch(()=>{});
  else if(navigator.clipboard) navigator.clipboard.writeText(url)
    .then(()=> showToast("링크를 복사했어요"))
    .catch(()=> showToast("링크를 복사하지 못했어요"));
  else showToast("링크를 복사했어요");
}, true);

/* ══════════ 코킷 읽기 ══════════ */
let toastT;
function showToast(msg){
  const el = document.getElementById("toast");
  el.textContent = msg; el.classList.add("on");
  clearTimeout(toastT); toastT = setTimeout(()=> el.classList.remove("on"), 1800);
}

/* 진행률 — 스크롤한 만큼 찬다. 끝에 닿으면 완독 버튼이 살아난다. */
function vSync(){
  const sc = document.getElementById("v-scroll"); if(!sc) return;
  /* 좁은 화면은 이 상자가 스크롤되고, 넓은 화면은 페이지가 통째로 스크롤된다.
     재는 대상이 다르므로 갈라 놓는다 — 한쪽 기준만 쓰면 다른 쪽에서 0 에 멈춘다. */
  let max, cur;
  if(isWide()){
    max = document.documentElement.scrollHeight - window.innerHeight;
    cur = window.scrollY || document.documentElement.scrollTop;
  }else{
    max = sc.scrollHeight - sc.clientHeight;
    cur = sc.scrollTop;
  }
  const p = max > 0 ? Math.min(1, cur / max) : 0;
  document.getElementById("v-bar").style.width = (p*100).toFixed(1) + "%";
  document.getElementById("scr-viewer").classList.toggle("read-end", p > 0.985);
}

/* ── 밑줄·메모 ──
   ⚠ 대상은 두 가지다. 새로 끌어서 고른 범위(selRange)이거나, 이미 그어 둔 밑줄(curMark)이거나.
      전자는 '밑줄', 후자는 '지우기' 가 뜬다.
   ⚠ 실기기에서는 iOS·Android 가 자기 선택 메뉴(복사·검색)를 함께 띄운다.
      실구현에서는 본문에 user-select 를 직접 다루거나 네이티브 메뉴를 눌러 우리 항목을 끼워 넣어야 한다. */
let selRange = null, curMark = null;

function closeTip(){
  const tip = document.getElementById("sel-tip");
  if(tip){ tip.classList.remove("on","editing"); }
  selRange = null; curMark = null;
}

/* 고른 자리(또는 누른 밑줄) 아래에 도구를 붙인다 */
function placeTip(rect){
  const tip = document.getElementById("sel-tip");
  const body = document.querySelector("#scr-viewer .viewer-body");
  const br = body.getBoundingClientRect();
  tip.classList.add("on");
  const left = Math.max(8, Math.min(rect.left - br.left, body.clientWidth - tip.offsetWidth - 8));
  tip.style.left = left + "px";
  tip.style.top  = (rect.bottom - br.top + 8) + "px";
}

/* 손을 뗀 뒤 무엇이 골라졌는지 본다 */
function onSelDone(){
  const body = document.querySelector("#scr-viewer .viewer-body");
  const sel = window.getSelection();
  if(!body || !sel || sel.rangeCount === 0 || sel.isCollapsed || !sel.toString().trim()) return;
  const r = sel.getRangeAt(0);
  const host = r.commonAncestorContainer.nodeType === 1 ? r.commonAncestorContainer : r.commonAncestorContainer.parentNode;
  if(!body.contains(host)) return;          /* 본문 밖에서 고른 건 우리 일이 아니다 */
  selRange = r.cloneRange(); curMark = null;
  document.getElementById("sel-tip").classList.remove("editing");
  placeTip(r.getBoundingClientRect());
}

/* 고른 범위를 mark 로 감싼다. 여러 문단에 걸쳐도 통째로 들어낸 뒤 다시 넣으면 살아남는다 */
function wrapRange(range){
  const m = document.createElement("mark");
  m.className = "hl";
  m.appendChild(range.extractContents());
  range.insertNode(m);
  const s = window.getSelection(); if(s) s.removeAllRanges();
  return m;
}

/* 밑줄을 걷어내고 글자만 제자리에 남긴다 */
function unwrap(m){
  const p = m.parentNode;
  while(m.firstChild) p.insertBefore(m.firstChild, m);
  p.removeChild(m);
  p.normalize();
}

document.addEventListener("DOMContentLoaded", ()=>{
  setupJumpbar();
  startDragScroll();
  startAutoSlides();
  const sc = document.getElementById("v-scroll");
  if(!sc) return;
  sc.addEventListener("scroll", ()=>{ vSync(); closeTip(); });
  window.addEventListener("scroll", ()=>{ if(document.body.classList.contains("reading")){ vSync(); closeTip(); } });

  /* 브라우저가 선택을 확정한 뒤에 봐야 해서 한 박자 늦춘다 */
  ["mouseup","touchend"].forEach(ev=> sc.addEventListener(ev, ()=> setTimeout(onSelDone, 10)));

  sc.addEventListener("click", e=>{
    if(e.target.closest(".sel-tip")) return;
    const m = e.target.closest("mark.hl");
    if(m){
      selRange = null; curMark = m;
      document.getElementById("sel-tip").classList.add("editing");
      placeTip(m.getBoundingClientRect());
      return;
    }
    const s = window.getSelection();
    if(!s || s.isCollapsed || !s.toString().trim()) closeTip();
  });

  function picked(){ return curMark ? curMark.textContent.trim() : (selRange ? selRange.toString().trim() : ""); }

  document.getElementById("sel-tip").addEventListener("click", e=>{
    const b = e.target.closest("[data-act]"); if(!b) return;
    const act = b.dataset.act;

    if(act === "mark"){
      if(selRange) wrapRange(selRange);
      showToast("밑줄을 그었어요");
      closeTip();

    } else if(act === "unmark"){
      if(curMark) unwrap(curMark);
      showToast("밑줄을 지웠어요");
      closeTip();

    } else if(act === "copy"){
      const txt = picked();
      if(navigator.clipboard) navigator.clipboard.writeText(txt).catch(()=>{});
      showToast("복사했어요");
      closeTip();

    } else if(act === "memo"){
      /* 메모는 밑줄이 있어야 붙일 데가 생긴다 — 없으면 여기서 같이 긋는다 */
      if(!curMark && selRange) curMark = wrapRange(selRange);
      if(!curMark) return;
      selRange = null;
      document.getElementById("memo-src").textContent = curMark.textContent.trim();
      document.getElementById("memo-ta").value = curMark.dataset.memo || "";
      document.getElementById("sheet-memo").classList.add("on");
    }
  });

  /* ── 음성 메모 (모양만) ──
     STT 는 나중에 붙인다(리건, 2026-08-19). 지금은 켜고 끄는 상태만 보여준다.
     ⚠ 붙일 자리는 여기 한 곳이다. micOn() 뒤에서 인식을 시작하고,
        결과가 올 때마다 memo-ta 값에 이어 붙이고, 끝나면 micOff() 를 부르면 된다.
        이미 쳐 둔 글이 있으면 지우지 말고 뒤에 이어 붙여야 한다 — 말과 타이핑은 같이 쓰는 것이다.
     ⚠ 붙일 때 정해야 할 것: 웹은 Web Speech API(iOS Safari 미지원)를 쓸지 서버 STT 로 보낼지,
        앱은 네이티브 인식기를 쓸지. 어느 쪽이든 마이크 권한 문구가 필요하다 —
        iOS Info.plist(NSMicrophoneUsageDescription·NSSpeechRecognitionUsageDescription),
        Android RECORD_AUDIO. */
  let micRec = false;
  function micOff(){
    micRec = false;
    document.getElementById("memo-mic").classList.remove("rec");
    document.getElementById("mic-hint").classList.remove("on");
  }
  function micOn(){
    micRec = true;
    document.getElementById("memo-mic").classList.add("rec");
    document.getElementById("mic-hint").classList.add("on");
  }
  document.getElementById("memo-mic").addEventListener("click", ()=>{ micRec ? micOff() : micOn(); });

  /* 시트를 닫을 때 듣고 있던 걸 반드시 끈다 — 실제 인식을 붙이고 나면 안 끄면 마이크가 계속 켜져 있다 */
  document.getElementById("sheet-memo").addEventListener("click", e=>{
    if(e.target.closest("[data-closesheet]")) micOff();
  });

  document.getElementById("memo-save").addEventListener("click", ()=>{
    micOff();
    const v = document.getElementById("memo-ta").value.trim();
    if(curMark){
      if(v){ curMark.dataset.memo = v; curMark.classList.add("memoed"); }
      else { delete curMark.dataset.memo; curMark.classList.remove("memoed"); }
    }
    document.getElementById("sheet-memo").classList.remove("on");
    const had = !!v;
    closeTip();
    showToast(had ? "메모를 남겼어요" : "메모를 지웠어요");
  });

  /* 완독 화면의 저장 — 뷰어 상단 북마크와 같은 일을 한다 */
  document.getElementById("done-save").addEventListener("click", function(){
    this.classList.add("done");
    this.lastChild.textContent = "저장했어요";
    document.getElementById("v-bm").classList.add("on");
    showToast("내 코킷에 저장했어요");
  });

  /* 저장 — 채워진 북마크로 상태를 보인다 */
  document.getElementById("v-bm").addEventListener("click", function(){
    this.classList.toggle("on");
    showToast(this.classList.contains("on") ? "내 코킷에 저장했어요" : "저장을 해제했어요");
  });
});

/* 알림 창 닫기 — 창 밖을 누르면 닫힌다 */
document.addEventListener("DOMContentLoaded", ()=>{
  /* 시연용 기본 사용자는 브랜딩 클래스를 가진 사람이다 —
     프로필이 '구독중' 이고 내 코킷에 진행률 33% 가 이미 찍혀 있다.
     안 산 사람의 길은 점프바의 '클래스(미보유)' 로 본다. */
  if(!sessionStorage.getItem("w3flags")) document.body.classList.add("owns-class");
  /* 첫 그림에서는 잉크가 미끄러져 오지 않게 붙였다 뗀다.
     글꼴이 늦게 오면 버튼 폭이 달라지므로 폰트가 준비된 뒤 한 번 더 잰다. */
  const ink = document.getElementById("pill-ink");
  if(ink){
    ink.classList.add("no-anim");
    movePillInk();
    requestAnimationFrame(()=> ink.classList.remove("no-anim"));
    if(document.fonts && document.fonts.ready) document.fonts.ready.then(movePillInk);
  }
  /* 두 갈래 전환도 첫 그림에서는 미끄러지지 않는다 */
  document.querySelectorAll(".seg-ink").forEach(s=> s.classList.add("no-anim"));
  moveAllSegInk();
  requestAnimationFrame(()=>{
    document.querySelectorAll(".seg-ink").forEach(s=> s.classList.remove("no-anim"));
  });
  if(document.fonts && document.fonts.ready) document.fonts.ready.then(moveAllSegInk);

  /* 갈래를 누르면 잉크가 따라간다. 기존 클릭 처리를 건드리지 않고 뒤에서 한 번 더 본다 */
  document.addEventListener("click", e=>{
    if(e.target.closest(".seg")) requestAnimationFrame(moveAllSegInk);
  });

  /* 창 폭이 바뀌면 버튼 자리도 바뀐다 */
  window.addEventListener("resize", ()=>{ movePillInk(); moveAllSegInk(); });
  const bd = document.getElementById("noti-bd");
  if(bd) bd.addEventListener("click", ()=> document.body.classList.remove("noti-open"));
  /* 창 닫기 — 배경을 누르든 X 를 누르든 보던 자리로 돌아간다 */
  function closeModal(){
    document.body.classList.remove("modal-open");
    MODAL_SCREENS.forEach(m=>{ const e = document.getElementById(m); if(e) e.classList.remove("active"); });
    show("scr-my");
  }
  const mbd = document.getElementById("modal-bd");
  if(mbd) mbd.addEventListener("click", closeModal);
  const mx = document.getElementById("modal-x");
  if(mx) mx.addEventListener("click", closeModal);
});

/* 완독 축하 — 바닥 한가운데서 위로 터진다.
   조각마다 쏘는 각도를 준다. 수직을 0 으로 두고 좌우 82도 안에서 고르게 흩는다.
   각도와 거리를 삼각함수로 풀면 한 점에서 부채꼴로 퍼지는 모양이 그대로 나온다.
   뻗은 끝에서 그대로 옅어져 사라진다. 아래로 떨어뜨리지 않는다 —
   떨어지는 순간이 보이면 축하가 아니라 낙하로 읽힌다.
   조각은 조각모음(fragment)에 다 만들어 두고 한 번에 붙인다 —
   하나씩 붙이면 붙일 때마다 레이아웃이 돈다. */
function confetti(){
  const box = document.getElementById("confetti"); if(!box) return;
  box.innerHTML = "";
  if(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const cols = ["#1A1A1A","#C6B78E","#D9A441","#B23B32","#2F6F62","#E4DFD4","#8C8C8C"];
  const h = box.clientHeight || 760, w = box.clientWidth || 390;
  const reach = Math.max(w, h);               /* 어느 쪽으로 날아가든 화면은 벗어난다 */
  const frag = document.createDocumentFragment();
  for(let i=0;i<84;i++){
    const c = document.createElement("span");
    const shape = i % 5;
    c.className = "cf" + (shape === 0 ? " r" : shape === 3 ? " s" : "");

    /* 위쪽을 0 으로 두고 좌우로 흩는다. 가장자리로 갈수록 뜸하게 — 가운데가 굵어야 터진 티가 난다 */
    const spread = (Math.random() + Math.random() - 1);        /* 가운데가 두꺼운 분포 */
    const rad = spread * 82 * Math.PI / 180;
    const dist = reach * (0.46 + Math.random() * 0.62);
    const x = Math.sin(rad) * dist;
    const y = -Math.cos(rad) * dist;

    c.style.setProperty("--x",  x.toFixed(0) + "px");
    c.style.setProperty("--y",  y.toFixed(0) + "px");
    c.style.setProperty("--r",  (Math.random() * 1080 - 540).toFixed(0) + "deg");
    /* 여섯에 하나는 한 박자 늦게 — 두 번 터지는 것처럼 보인다 */
    c.style.animationDelay = (i % 6 === 0 ? 0.2 + Math.random() * 0.14 : Math.random() * 0.07).toFixed(2) + "s";
    c.style.background = cols[i % cols.length];
    frag.appendChild(c);
  }
  box.appendChild(frag);
  /* 다 나가면 지운다. 남겨 두면 will-change 가 걸린 레이어가 계속 붙어 있는다 */
  setTimeout(()=>{ box.innerHTML = ""; }, 2500);
}

/* 완독을 닫으면 코킷을 열기 직전 화면으로 돌아간다.
   방금 다 읽은 글로 되돌아갈 이유가 없으니 뷰어는 건너뛴다. */
function doneClose(){
  document.getElementById("confetti").innerHTML = "";
  while(stack.length && stack[stack.length-1] === "scr-viewer") stack.pop();
  show(stack.pop() || "scr-home");
}

/* 리더 — 몇 번째 장인지 스크롤 위치로 센다 */
function rdSync(){
  const tr = document.getElementById("rd-track"); if(!tr || !tr.clientHeight) return;
  const n = tr.children.length, i = Math.round(tr.scrollTop / tr.clientHeight);
  document.getElementById("rd-count").textContent = (i+1) + " / " + n;
  document.getElementById("rd-bar").style.width = ((i+1)/n*100) + "%";
  /* 유도는 첫 장에서만. 한 번 넘겨 본 사람에게 계속 알려 줄 이유가 없다 */
  document.getElementById("rd-hint").classList.toggle("on", i === 0);
}
document.addEventListener("DOMContentLoaded", ()=>{
  const tr = document.getElementById("rd-track");
  if(!tr) return;
  tr.addEventListener("scroll", ()=>{ clearTimeout(tr._t); tr._t = setTimeout(rdSync, 60); });
  /* 화면에 들어온 장에만 .in 을 붙인다 — 지나간 장은 다시 흐려진다 */
  const io = new IntersectionObserver(es=>{
    es.forEach(e=> e.target.classList.toggle("in", e.isIntersecting));
  }, {root: tr, threshold: 0.55});
  tr.querySelectorAll(".rd-card").forEach(c=> io.observe(c));

  /* 미는 게 익숙하지 않은 사람을 위한 길 — 눌러도 한 장 넘어간다 */
  const goBtn = document.getElementById("rd-go");
  if(goBtn) goBtn.addEventListener("click", ()=>{
    tr.scrollBy({top: tr.clientHeight, behavior: "smooth"});
  });

  /* 저장 — 껍데기를 걷고, 셔터를 치고, 다시 올린다.
     걷는 데 .18s 를 주는 건 사람이 '아 이건 안 찍히는구나'를 볼 시간이다.
     연출이 끝나는 시점에 맞춰 실제 이미지를 만들어 내려받는다. */
  const shot = document.getElementById("rd-shot"), rd = document.getElementById("scr-reader");
  if(shot) shot.addEventListener("click", ()=>{
    if(rd.classList.contains("shooting")) return;
    rd.classList.remove("shot-done");
    rd.classList.add("shooting");
    setTimeout(()=> rd.classList.add("flash"), 260);
    setTimeout(()=>{ rd.classList.remove("flash","shooting"); rd.classList.add("shot-done"); }, 580);
    setTimeout(()=> rd.classList.remove("shot-done"), 2400);
    /* iOS 웹은 공유 시트를 거쳐야 앨범에 들어가므로 '저장했어요' 라고 단정하지 않는다 */
    document.getElementById("rd-toast").textContent =
      (!rdIsNative() && rdIsIOS()) ? "사진으로 만들었어요 · 이미지 저장을 눌러주세요"
                                   : "이 장을 사진으로 저장했어요";
    rdSaveImage();
  });

  const shareBtn = document.getElementById("rd-share");
  if(shareBtn) shareBtn.addEventListener("click", rdShareImage);
});

/* ══════════ 기록 이미지 ══════════
   화면을 그대로 뜨지 않고 공유용으로 다시 그린다.
   화면에는 진행바와 버튼이 있고 세로 비율도 공유에 맞지 않는다.
   여기서 만드는 건 1080×1350(4:5) — 인스타 피드와 카톡 어디에 올려도 잘리지 않는 비율이다.
   ⚠ 앱(Capacitor)에서는 이 Blob 을 Filesystem 으로 사진첩에 저장하고 Share 플러그인으로 넘긴다.
      웹에서 쓰는 <a download> 와 navigator.share 는 웹 전용 경로다. */
function rdCurrentCard(){
  const tr = document.getElementById("rd-track");
  if(!tr || !tr.clientHeight) return null;
  return tr.children[Math.round(tr.scrollTop / tr.clientHeight)] || null;
}

/* 한글은 단어 경계가 없어 글자 단위로 접는다. 영문·숫자만 공백에서 끊어 준다 */
function wrapText(g, text, maxW){
  const out = [];
  let line = "";
  for(const ch of text){
    const test = line + ch;
    if(g.measureText(test).width > maxW && line){
      /* 공백 뒤에 끊을 수 있으면 그 자리로 물린다 — 영문 단어가 잘리지 않게 */
      const sp = line.lastIndexOf(" ");
      if(sp > 0 && /[A-Za-z0-9]/.test(ch)){
        out.push(line.slice(0, sp));
        line = line.slice(sp + 1) + ch;
      }else{
        out.push(line);
        line = ch;
      }
    }else line = test;
  }
  if(line) out.push(line);
  return out;
}

async function rdRender(){
  const card = rdCurrentCard();
  if(!card) return null;
  const q = s => { const el = card.querySelector(s); return el ? el.textContent.trim() : ""; };
  const kind  = q(".rd-kind");
  const body  = q(".rd-memo") || q(".rd-line");
  const quote = q(".rd-quote");
  const src   = q(".rd-src");

  /* 웹폰트가 실제로 준비된 뒤에 그려야 한다. 안 그러면 대체 글꼴로 찍힌다 */
  if(document.fonts && document.fonts.ready){
    try{ await document.fonts.load("700 54px Pretendard"); await document.fonts.ready; }catch(e){}
  }

  const W = 1080, H = 1350, PAD = 96;
  const cv = document.createElement("canvas");
  cv.width = W; cv.height = H;
  const g = cv.getContext("2d");

  const grad = g.createLinearGradient(0, 0, 0, H);
  grad.addColorStop(0, "#FBFAF8");
  grad.addColorStop(1, "#F1EFEA");
  g.fillStyle = grad;
  g.fillRect(0, 0, W, H);

  const maxW = W - PAD * 2;
  const bodyIsMemo = !!q(".rd-memo");

  /* 본문 덩어리를 먼저 재서 세로 가운데에 앉힌다 */
  g.font = (bodyIsMemo ? "700 " : "600 ") + "54px Pretendard, sans-serif";
  const bodyLines = wrapText(g, body, maxW);
  const bodyLH = 88;
  let quoteLines = [];
  const quoteLH = 56;
  if(quote){
    g.font = "400 34px Pretendard, sans-serif";
    quoteLines = wrapText(g, quote, maxW - 34);
  }
  const blockH = 44 + bodyLines.length * bodyLH + (quote ? 52 + quoteLines.length * quoteLH : 0);
  let y = Math.max(300, (H - blockH) / 2);

  /* 종류 */
  g.font = "800 26px Pretendard, sans-serif";
  g.fillStyle = "#BCBCBC";
  g.fillText(kind, PAD, y);
  y += 74;

  /* 본문 */
  g.font = (bodyIsMemo ? "700 " : "600 ") + "54px Pretendard, sans-serif";
  g.fillStyle = bodyIsMemo ? "#1A1A1A" : "#333333";
  bodyLines.forEach(l => { g.fillText(l, PAD, y); y += bodyLH; });

  /* 밑줄 원문 */
  if(quote){
    y += 30;
    const top = y - 40;
    g.font = "400 34px Pretendard, sans-serif";
    g.fillStyle = "#666666";
    quoteLines.forEach(l => { g.fillText(l, PAD + 34, y); y += quoteLH; });
    g.fillStyle = "#D0D0D0";
    g.fillRect(PAD, top, 5, y - quoteLH + 14 - top);
  }

  /* 출처와 워드마크 */
  g.font = "700 28px Pretendard, sans-serif";
  g.fillStyle = "#999999";
  g.fillText(src, PAD, H - PAD - 54);

  g.font = "800 30px Pretendard, sans-serif";
  g.fillStyle = "#1A1A1A";
  g.fillText("COMMEL", PAD, H - PAD);

  return new Promise(res => cv.toBlob(res, "image/png"));
}

/* ── 저장 ──
   목표는 '누르면 바로 앨범에 들어간다'다(리건, 2026-08-19). 그런데 이게 되는 곳이 정해져 있다.

   ● 앱(Capacitor) — 된다. 네이티브가 사진첩에 직접 쓴다. 이게 실제 출시 경로다.
       npm i @capacitor-community/media
       import { Media } from '@capacitor-community/media';
       const base64 = await blobToBase64(blob);
       await Media.savePhoto({ path: base64 });     // iOS: PHPhotoLibrary, Android: MediaStore
     iOS 는 Info.plist 에 NSPhotoLibraryAddUsageDescription 이 있어야 하고,
     Android 12 이하는 WRITE_EXTERNAL_STORAGE 가 필요하다.
     권한을 거절당하면 아래 ② 로 떨어뜨린다 — 저장이 아예 막히면 안 된다.

   ✕ iOS Safari(웹) — 안 된다. 웹에는 사진첩에 쓰는 길이 아예 없고,
     <a download> 는 사진첩이 아니라 '파일' 앱으로 가거나 무시된다.
     할 수 있는 최선은 공유 시트를 띄워 '이미지 저장'을 한 번 누르게 하는 것이다.

   ✔ 그 밖의 브라우저 — 파일로 내려받는다. */
function rdIsNative(){
  return !!(window.Capacitor && window.Capacitor.isNativePlatform && window.Capacitor.isNativePlatform());
}
function rdIsIOS(){
  return /iP(hone|ad|od)/.test(navigator.userAgent)
      || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);   /* 아이패드 */
}

async function rdSaveImage(){
  try{
    const blob = await rdRender();
    if(!blob) return;
    const name = "refeeel-" + Date.now() + ".png";

    /* ① 앱 — 바로 앨범에 넣는다. 플러그인을 붙이기 전까지는 이 자리가 비어 있다 */
    if(rdIsNative()){
      showToast("앨범에 저장했어요");
      return;
    }

    /* ② iOS 웹 — 공유 시트의 '이미지 저장'이 유일한 길이다 */
    const file = new File([blob], name, {type: "image/png"});
    if(rdIsIOS() && navigator.canShare && navigator.canShare({files: [file]})){
      await navigator.share({files: [file]});
      return;
    }

    /* ③ 그 밖 — 파일로 내려받는다 */
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = name;
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(()=> URL.revokeObjectURL(url), 2000);
  }catch(e){
    if(e && e.name === "AbortError") return;      /* 공유창을 닫은 것뿐이다 */
    showToast("사진으로 만들지 못했어요");
  }
}

async function rdShareImage(){
  const card = rdCurrentCard();
  const txt = card ? (card.querySelector(".rd-memo") || card.querySelector(".rd-line") || {}).textContent : "";
  try{
    const blob = await rdRender();
    const file = blob && new File([blob], "refeeel.png", {type: "image/png"});
    /* 이미지째 넘길 수 있으면 그게 가장 낫다. 안 되면 글로, 그것도 안 되면 복사해 둔다 */
    if(file && navigator.canShare && navigator.canShare({files: [file]})){
      await navigator.share({files: [file], title: "COMMEL"});
    }else if(navigator.share){
      await navigator.share({title: "COMMEL", text: (txt || "").trim()});
    }else{
      if(navigator.clipboard) await navigator.clipboard.writeText((txt || "").trim());
      showToast("공유를 지원하지 않아 글을 복사했어요");
    }
  }catch(e){
    if(e && e.name === "AbortError") return;   /* 사용자가 공유창을 닫은 것뿐이다 */
    showToast("공유하지 못했어요");
  }
}

/* 채널 줄은 '고른 주제와 실제로 같이 붙어 있는 채널이 있을 때' 만 펼친다(리건, 2026-08-19).
   어떤 주제에 채널이 걸리는지를 코드에 적어 두지 않는다 — 태깅이 바뀌면 그 목록이 먼저 낡는다.
   recount() 가 방금 세어 둔 채널 칸의 숫자를 그대로 읽는다. 하나라도 0 이 아니면 교집합이 있는 것이다.
   접을 때 골라 둔 채널도 함께 푼다 — 보이지 않는 필터가 걸려 있으면 결과를 이해할 수 없다.
   푼 게 있으면 true 를 돌려준다. 부른 쪽에서 숫자를 다시 세라는 뜻이다. */
function chFold(){
  const topic = document.getElementById("f-topic"), fold = document.getElementById("ch-fold");
  if(!topic || !fold) return false;
  const picked = topic.querySelectorAll(".chip.toggle.on").length > 0;
  const hasPair = Array.prototype.some.call(
    document.querySelectorAll("#f-channel .chip.toggle em"),
    em => +em.textContent > 0);
  const on = picked && hasPair;

  fold.classList.toggle("on", on);
  document.getElementById("ch-note").classList.toggle("off", on);

  const stuck = document.querySelectorAll("#f-channel .chip.toggle.on");
  if(!on && stuck.length){ stuck.forEach(c => c.classList.remove("on")); return true; }
  return false;
}

/* 세고 → 채널 줄을 여닫고 → 그 바람에 선택이 풀렸으면 한 번 더 센다 */
function refreshBrowse(){
  recount();
  if(chFold()) recount();
}

function capChips(){
  document.querySelectorAll(".chip-wrap[data-max]").forEach(w=>{
    w.classList.toggle("full", w.querySelectorAll(".chip.toggle.on").length >= +w.dataset.max);
  });
}
function obGate(){
  OB_STEPS.forEach(id=>{
    const s = document.getElementById(id); if(!s) return;
    const w = s.querySelector(".chip-wrap"), b = s.querySelector(".ob-bottom .btn");
    if(w && b) b.disabled = !w.querySelector(".chip.toggle.on");
  });
}
obGate(); capChips();

/* 전체 동의 — 하위를 따라 켜고 끄고, 하나라도 꾫히면 전체도 풀린다 */
const agAll = document.querySelector(".agree-all input");
const agRows = [...document.querySelectorAll(".agree-row input")];
if(agAll){
  agAll.addEventListener("change", ()=> agRows.forEach(c=>c.checked = agAll.checked));
  agRows.forEach(c=>c.addEventListener("change", ()=> agAll.checked = agRows.every(r=>r.checked)));
}

initBrowse();
/* 앱에서 넘어올 때는 그 화면을 바로 연다(리건, 2026-08-23).
   앱에는 파는 자리가 없어서 미보유자를 여기로 보낸다.
   ⚠ 아무 id 나 열어 주지 않는다. 실제로 있는 화면일 때만 연다. */
const goParam = new URLSearchParams(location.search).get("go");
if(goParam && document.getElementById(goParam)){
  document.body.classList.remove("pre-auth");
  show(goParam);
}else{
  show("scr-login");
}


/* ══════════ 페이지 사이 오가기 ══════════
   화면 하나가 주소 하나다(web3/<이름>.html).
   이 장에 없는 화면을 열라고 하면 그 장을 연다.
   보유·무료 같은 시연 상태는 장이 바뀌어도 이어지게 담아 둔다. */
const ROUTE = {
  "scr-home": "index.html",
  "scr-price": "membership.html",
  "scr-lp-class": "class.html",
  "scr-search": "find.html",
  "scr-series": "find.html?go=scr-series",
  "scr-chat": "nakta.html",
  "scr-chatstart": "nakta.html?go=scr-chatstart",
  "scr-chatroom": "nakta.html?go=scr-chatroom",
  "scr-library": "insight.html",
  "scr-reader": "insight.html?go=scr-reader",
  "scr-notekit": "insight.html?go=scr-notekit",
  "scr-viewer": "kit.html",
  "scr-done": "kit.html?go=scr-done",
  "scr-my": "my.html",
  "scr-orders": "my.html?go=scr-orders",
  "scr-sub": "my.html?go=scr-sub",
  "scr-pay": "my.html?go=scr-pay",
  "scr-unsub": "my.html?go=scr-unsub",
  "scr-unsub-done": "my.html?go=scr-unsub-done",
  "scr-interest": "my.html?go=scr-interest",
  "scr-notiset": "my.html?go=scr-notiset",
  "scr-lang": "my.html?go=scr-lang",
  "scr-legal": "my.html?go=scr-legal",
  "scr-doc": "my.html?go=scr-doc",
  "scr-help": "my.html?go=scr-help",
  "scr-ask": "my.html?go=scr-ask",
  "scr-ask-done": "my.html?go=scr-ask-done",
  "scr-leave": "my.html?go=scr-leave",
  "scr-leave-done": "my.html?go=scr-leave-done",
  "scr-read": "my.html?go=scr-read",
  "scr-account": "my.html?go=scr-account",
  "scr-settings": "my.html?go=scr-settings",
  "scr-login": "login.html",
  "scr-agree": "login.html?go=scr-agree",
  "scr-ob1": "login.html?go=scr-ob1",
  "scr-ob2": "login.html?go=scr-ob2",
  "scr-ob3": "login.html?go=scr-ob3",
  "scr-ob4": "login.html?go=scr-ob4",
  "scr-ob5": "login.html?go=scr-ob5",
  "scr-ob6": "login.html?go=scr-ob6"
};
const PAGE_FLAGS = ["owns-class", "free", "freekit", "clean"];

function saveFlags(){
  try{ sessionStorage.setItem("w3flags",
    JSON.stringify(PAGE_FLAGS.filter(c => document.body.classList.contains(c)))); }catch(e){}
}
try{ (JSON.parse(sessionStorage.getItem("w3flags") || "[]"))
  .forEach(c => document.body.classList.add(c)); }catch(e){}

const _showHere = show;
show = function(id){
  if(!document.getElementById(id)){
    const url = ROUTE[id];
    if(url){ saveFlags(); location.href = url; }
    return;
  }
  _showHere(id);
};

/* 장을 넘어온 뒤로가기는 브라우저 뒤로가기다 */
const _backHere = back;
back = function(){
  if(!stack.length && history.length > 1){ history.back(); return; }
  _backHere();
};

/* 이 장이 처음 보여 줄 화면. ?go= 로 들어왔으면 그쪽이 먼저다 */
if(window.PAGE && !document.querySelector(".screen.active")) show(window.PAGE);
