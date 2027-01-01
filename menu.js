/* 20270102_034932_menu.js */
(function() {
  const menuHTML = `

<style>
/* ── 캔버스 오버레이 ── */
#hhMenuCanvas {
  position: fixed;
  top: 0; left: 0;
  width: 100%; height: 100%;
  pointer-events: none;
  z-index: 99990;
  opacity: 0;
  transition: opacity 0.3s ease;
}
#hhMenuCanvas.open {
  pointer-events: auto;
  opacity: 1;
}

/* ── 툴팁 ── */
.hh-menu-tip {
  position: fixed;
  pointer-events: none;
  color: #eeeeee;
  background: rgba(28,28,28,0.88);
  border: 1px solid rgba(196,196,196,0.2);
  padding: 0.6vmin 1.5vmin;
  border-radius: 4px;
  opacity: 0;
  transition: opacity 0.15s ease;
  z-index: 99999;
  white-space: nowrap;
  backdrop-filter: blur(4px);
}

/* ── 기존 카드 ── */
.hh-contact-card {
  position:fixed; bottom:25px; right:25px;
  background-color:rgba(238,238,238,0.45);
  backdrop-filter:blur(5px); -webkit-backdrop-filter:blur(5px);
  border-radius:12px; padding:0; text-align:center;
  box-shadow:0 4px 15px rgba(0,0,0,0.05);
  z-index:9999; width:fit-content; min-width:140px;
  overflow:hidden; }
/* 모바일에서 카드 크기 조정 */
@media (max-width: 768px) {
  .hh-contact-card { bottom: 15px; right: 15px; transform: scale(0.9); transform-origin: bottom right; }
}

.hh-identity { padding:15px 15px 8px 15px; }
.hh-name { display:block; color:#000; text-decoration:none; margin-bottom:2px; transition:transform 0.3s ease-in-out; }
.hh-name:hover { transform:scale(1.1) translateY(-3px); }
.hh-email { color:#666; }
.hh-social-links { display:flex; justify-content:center; align-items:center; gap:5px; padding:0 15px 12px 15px; flex-wrap:wrap; }
.hh-social-links img { height:auto; object-fit:contain; transition:all 0.2s ease; filter:grayscale(100%); opacity:0.7; }
.hh-social-links img.icon-lg-adj { width:3.1vmin; }
.hh-social-links img.icon-default { width:2.7vmin; }
.hh-social-links img.icon-sm-adj { width:2.4vmin; }
.hh-social-links a:hover img { transform:scale(1.3); filter:grayscale(0%); opacity:1; }
.hh-business { color:#555; padding:10px 15px; border-top:1px solid rgba(0,0,0,0.08); }
.hh-business a { color:#555555; text-decoration:none; }
.divider { margin:0 5px; color:#ccc; }
.hh-brand-name { margin-top:4px; color:#999; }
.hh-integrated-top { background-color:rgba(34,34,34,0.5); color:#fff; padding:10px 0; cursor:pointer; transition:all 0.3s ease; user-select:none; }
.hh-integrated-top:hover { background-color:rgba(0,0,0,0.75); }

/* 헤더 숨기기 및 본문 여백 강제 확보 */
.title, h1.title, .header-outer, #header-outer, #header, .header, .header-inner, #header-inner { display:none !important; }
body { padding-top: 85px !important; } /* 메뉴 하단 여백 확보를 위한 본문 밀기 */

/* ── Pill 네비바 ── */
@keyframes hhStarFloat {
  0%, 100% { transform: translateY(0); box-shadow: 0 0 10px 2px rgba(187,187,187,0.3), inset 0 0 8px rgba(187,187,187,0.2); }
  50% { transform: translateY(var(--float-y)); box-shadow: 0 0 20px 6px rgba(187,187,187,0.5), inset 0 0 12px rgba(187,187,187,0.4); }
}

#hhPillNav {
  position: fixed;
  top: 25px; /* 상단 여백 확대 */
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 2.5vmin;
  background: transparent;
  padding: 0;
  height: 54px;
  z-index: 99998;
  user-select: none;
  white-space: nowrap;
}

/* 모바일 대응: 상단 여백 및 크기 조정 */
@media (max-width: 768px) {
  #hhPillNav { 
    top: 20px; 
    width: 95%; 
    gap: 1.5vmin; 
  }
  body { padding-top: 100px !important; } /* 모바일에서 더 넉넉한 하단 여백 */
}

.hh-pill-sep {
  margin-inline: calc(clamp(9px, 2.1vmin, 27px) + 1.25vmin + 0.25px);
  width: 1px;
  height: 14px;
  background: rgba(187,187,187,0.15);
  flex-shrink: 0;
}

.hh-pill-item {
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.3s ease;
  position: relative;
}

.hh-star-node {
  width: 7.5vmin;
  height: 7.5vmin;
  min-width: 38px;
  min-height: 38px;
  border-radius: 50%;
  background: rgba(42,42,42, 0.95);
  border: 1px solid rgba(187,187,187, 0.3);
  display: flex;
  align-items: center;
  justify-content: center;
  animation: hhStarFloat var(--float-dur) ease-in-out infinite;
  color: rgba(218,218,218, 0.8);
  }

.hh-star-node:hover {
  background: rgba(55,55,55, 1);
  color: #ffffff;
  transform: scale(1.1) !important;
  box-shadow: 0 0 25px 8px rgba(187,187,187, 0.6) !important;
}

.hh-star-node.active {
  background: rgba(187,187,187, 0.25);
  border-color: #ffffff;
  color: #ffffff;
  box-shadow: 0 0 20px 6px rgba(244,244,244, 0.5) !important;
}

.hh-pill-feel-btn { 
  color: rgba(168,168,168,0.75); 
}
.hh-pill-feel-btn.active { 
  color: rgba(208,208,208,1.0); 
  border-color: rgba(190,190,190,0.6);
}
/* Original text sizes; all other typography follows the blog. */
.hh-menu-tip { font-size:2.2vmin; }
.hh-name { font-size:2.2vmin; }
.hh-email { font-size:1.8vmin; }
.hh-social-links { font-size:1.5vmin; }
.hh-business { font-size:1.5vmin; }
.hh-business a { font-size:1.5vmin; }
.hh-brand-name { font-size:1.5vmin; }
.hh-integrated-top { font-size:2.0vmin; }
.hh-star-node { font-size:2.5vmin; }
@media (max-width: 768px) { .hh-pill-sep { margin-inline: calc(clamp(3px, 1.2vmin, 7.5px) + 0.75vmin + 0.25px); } }
/* The six menu stars form one constellation. */
#hhPillNav { height:max(54px,7.5vmin); }
#hhPillNav .hh-pill-sep { background:transparent; }
#hhPillNav .hh-star-node { z-index:1; top:var(--nav-offset,0px); font-size:var(--pill-font-size,2.5vmin); }
#hhPillNav [data-group="1"] { --nav-offset:-9px; }
#hhPillNav [data-group="3"] { --nav-offset:8px; }
#hhPillMenuBtn { --nav-offset:-5px; }
#hhPillNav [data-group="0"] { --nav-offset:10px; }
#hhPillNav [data-group="2"] { --nav-offset:-8px; }
#hhPillFeelBtn { --nav-offset:3px; }
#hhPillConstellation {
  position:absolute; inset:0; width:100%; height:100%;
  overflow:visible; pointer-events:none; z-index:0;
}
@media (max-width:768px) {
  #hhPillNav [data-group="1"] { --nav-offset:-5px; }
  #hhPillNav [data-group="3"] { --nav-offset:5px; }
  #hhPillMenuBtn { --nav-offset:-3px; }
  #hhPillNav [data-group="0"] { --nav-offset:5px; }
  #hhPillNav [data-group="2"] { --nav-offset:-5px; }
  #hhPillFeelBtn { --nav-offset:2px; }
}
/* Minimal monochrome contact card: collapsed by default, expands upward. */
.hh-contact-card {
  background:rgba(248,248,248,0.45); border:0; backdrop-filter:blur(5px); -webkit-backdrop-filter:blur(5px);
  border-radius:0; box-shadow:none; min-width:145px; width:max-content;
  max-width:calc(100vw - 30px); overflow:visible; color:#111;
}
.hh-contact-card .hh-identity { padding:12px 16px; }
.hh-contact-card .hh-name { margin:0; text-decoration:none; }
.hh-contact-details { border-top:1px solid #ddd; text-align:center; }
.hh-contact-details summary { position:relative; display:block; cursor:pointer; list-style:none; min-height:38px; padding:0 15px; }
.hh-contact-details summary::-webkit-details-marker { display:none; }
.hh-contact-details summary::before, .hh-contact-details summary::after { content:''; position:absolute; left:50%; top:50%; width:12px; height:3px; background:#111; transform:translate(-50%,-50%); }
.hh-contact-details summary::before { transform:translate(-50%,-50%) rotate(90deg); }
.hh-contact-details[open] summary::before { display:none; }
.hh-contact-details[open] summary::after { width:12px; height:3px; }
.hh-contact-details summary:hover, .hh-contact-card .hh-integrated-top:hover { background:rgba(0,0,0,.08); }
.hh-contact-content { padding:12px 10px; max-height:55vh; overflow:auto; }
.hh-contact-content .hh-email { display:block; color:#111; text-decoration:none; padding:0 4px 12px; }
.hh-contact-content .hh-contact-divider { border-top:1px solid #ddd; margin:9px 4px; }
.hh-contact-content .hh-social-links { padding:2px 8px !important; gap:8px; }
.hh-contact-content a { color:#292929; text-decoration:none; }
.hh-contact-content a:hover { text-decoration:underline; }
.hh-contact-content .hh-business { border:0; padding:4px 8px; }
.hh-contact-card .hh-integrated-top {
  border:0; border-top:1px solid #ddd; width:100%; display:block;
  background:transparent; color:#111; padding:9px 15px; cursor:pointer; font-family:inherit;
}
@media (max-width:768px) { .hh-contact-card { max-width:calc(100vw - 30px); transform:none; } }
@media (max-width:720px), (pointer:coarse) and (max-aspect-ratio:2/3) {
 .hh-contact-card{width:112px;min-width:0;max-width:calc(100vw - 24px);bottom:12px;right:12px;transform:none;line-height:1.35}
 .hh-contact-card:has(.hh-contact-details[open]){width:158px}
 .hh-contact-card .hh-identity{padding:7px 5px}
 .hh-contact-card .hh-name{font-size:13px;line-height:1.3;white-space:nowrap}
 .hh-contact-card .hh-contact-details summary{min-height:30px;padding:0 4px}
 .hh-contact-card .hh-contact-content{padding:6px 5px;max-height:48vh}
 .hh-contact-card .hh-contact-content .hh-email{font-size:12px;line-height:1.4;padding:0 1px 4px;overflow-wrap:anywhere}
 .hh-contact-card .hh-contact-content .hh-contact-divider{margin:5px 2px}
 .hh-contact-card .hh-contact-content .hh-social-links{font-size:12px;line-height:1.4;padding:2px 1px!important;gap:3px 5px}
 .hh-contact-card .hh-contact-content .hh-social-links a,.hh-contact-card .hh-business a,.hh-contact-card .hh-brand-name,.hh-contact-card .hh-business{font-size:12px;line-height:1.4}
 .hh-contact-card .hh-contact-content .hh-business{padding:3px 1px}
 .hh-contact-card .divider{margin:0 2px}
 .hh-contact-card .hh-brand-name{margin-top:3px}
 .hh-contact-card .hh-integrated-top{font-size:12px;line-height:1.25;padding:6px 5px}
}
</style>

<canvas id="hhMenuCanvas"></canvas>
<div class="hh-menu-tip" id="hhMenuTip"></div>

<div id="hhPillNav">
  <div class="hh-pill-item hh-star-node" data-group="1" style="--float-y: 3px; --float-dur: 3.5s;">ARCH</div>
  <div class="hh-pill-item hh-star-node" data-group="3" style="--float-y: 2px; --float-dur: 3.2s;">WAY</div>
  <div class="hh-pill-sep"></div>
  <div class="hh-pill-item hh-star-node" id="hhPillMenuBtn" style="--float-y: -2px; --float-dur: 2.5s;">ALL</div>
  <div class="hh-pill-sep"></div>
  <div class="hh-pill-item hh-star-node" data-group="0" style="--float-y: -4px; --float-dur: 3s;">HH</div>
  <div class="hh-pill-item hh-star-node" data-group="2" style="--float-y: -5px; --float-dur: 4s;">LIFE</div>
  <div class="hh-pill-item hh-star-node hh-pill-feel-btn" id="hhPillFeelBtn" style="--float-y: 4px; --float-dur: 2.8s;">RAW</div>
</div>

<div class="hh-contact-card">
  <div class="hh-identity">
    <a href="https://hhcenter.blogspot.com/p/hh.html" class="hh-name">HeHion · HHHa</a>
  </div>
  <details class='hh-contact-details'><summary aria-label='Contact'></summary><div class='hh-contact-content'><a class='hh-email' href='mailto:hehion@gmail.com'>hehion@gmail.com</a><div class='hh-contact-divider' aria-hidden='true'></div><div class='hh-social-links'>
    <a href="https://youtube.com/@hehion" target="_blank">youtube</a>
    <a href="https://www.tiktok.com/@hehion" target="_blank">tiktok</a>
  </div>
  <div class="hh-social-links" style="padding-top:0; padding-bottom:5px;">
    <a href="https://www.threads.com/@hehion.c" target="_blank">threads</a>
    <a href="https://www.instagram.com/hehion.c/" target="_blank">insta</a>
    <a href="https://www.facebook.com/hehion" target="_blank">fbook</a>
    <a href="https://x.com/hehion" target="_blank">x</a>
  </div>
  <div class="hh-social-links" style="padding-top:0; padding-bottom:12px;">
    <a href="https://brunch.co.kr/@hehion" target="_blank">brunch</a>
    <a href="https://hhcenter.blogspot.com/p/blog-page_13.html">kakao</a>
  </div>
  <div class='hh-contact-divider' aria-hidden='true'></div><div class='hh-business'>
    <a href="https://kmong.com/@에치에치" target="_blank">kmong</a>
    <a href="https://soomgo.com/search/pro?sort=review_count&can_reserve=false&q=%ec%97%90%ec%b9%98%ec%97%90%ec%b9%98&is_promotion_target=false" target="_blank">soomgo</a>
    <span class="divider">|</span>
    <a href="https://smartstore.naver.com/hehion" target="_blank">store</a>
    <div class="hh-brand-name">"에치에치"</div>
  </div>
  </div></details><button type='button' class='hh-integrated-top' onclick="window.scrollTo({top:0, behavior:'smooth'})">↑ TOP</button>
</div>

<script>
(function() {
  var ZONES = [
    { cx: 0.14, cy: 0.22, sx: 0.07, sy: 0.09 },
    { cx: 0.14, cy: 0.74, sx: 0.07, sy: 0.10 },
    { cx: 0.50, cy: 0.50, sx: 0.13, sy: 0.15 },
    { cx: 0.86, cy: 0.22, sx: 0.07, sy: 0.09 },
    { cx: 0.86, cy: 0.74, sx: 0.07, sy: 0.09 },
  ];

  function shuffle(arr) {
    for (var i = arr.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var tmp = arr[i]; arr[i] = arr[j]; arr[j] = tmp;
    }
    return arr;
  }

  var zoneOrder = shuffle([0,1,3,4]);
  var zHH   = ZONES[zoneOrder[0]];
  var zARCH = ZONES[zoneOrder[1]];
  var zDO   = ZONES[2];
  var zWAY = ZONES[zoneOrder[2]];
  var zHIDN = ZONES[zoneOrder[3]];

  var GROUPS = [
    { name: 'HH',   cx: zHH.cx,   cy: zHH.cy,   sx: zHH.sx,   sy: zHH.sy,   nodes: [
      { label: 'GATE',             url: 'https://hehion.blogspot.com' },
      { label: 'MAIN',             url: 'https://hhcenter.blogspot.com' },
      { label: '가라!종이비행기',  url: 'https://hhcenter.blogspot.com/p/flytothe.html' },
      { label: 'hh',               url: 'https://hhcenter.blogspot.com/p/i.html' },
      { label: 'sell',               url: 'https://hhsell.blogspot.com' },
      { label: 'scrap',            url: 'https://hhscrap.blogspot.com' },
    ]},
    { name: 'ARCH', cx: zARCH.cx, cy: zARCH.cy, sx: zARCH.sx, sy: zARCH.sy, nodes: [
      { label: 'HHHarch',       url: 'https://hhharch.blogspot.com' },
      { label: 'archDesign',       url: 'https://hharchdesign.blogspot.com' },
      { label: 'archLesson',       url: 'https://hharchlesson.blogspot.com' },
      { label: 'archStudy',        url: 'https://hharchstudy.blogspot.com' },
      { label: 'archElements',        url: 'https://hharchelements.blogspot.com' },
      { label: 'archUG',           url: 'https://hharchug.blogspot.com' },
      { label: '..inNC',           url: 'https://hhinnc.blogspot.com' },
      { label: '..inCS',           url: 'https://hhincs.blogspot.com' },
    ]},
    { name: 'LIFE',   cx: zDO.cx,   cy: zDO.cy,   sx: zDO.sx,   sy: zDO.sy,   nodes: [
      { label: 'Read&wRite',        url: 'https://hhreadwrite.blogspot.com' },
      { label: 'Chef!',            url: 'https://hhchef.blogspot.com' },
      { label: 'Movement',         url: 'https://hh-movement.blogspot.com' },
      { label: 'Language',         url: 'https://hhlanguage.blogspot.com' },
      { label: 'Draw',             url: 'https://hhdrawing.blogspot.com' },
      { label: 'Play&Sing',        url: 'https://hhplaysing.blogspot.com' },
      { label: 'Coding',           url: 'https://hhcoding.blogspot.com' },
      { label: 'MathScience',      url: 'https://hhmathscience.blogspot.com' },
      { label: 'Sewing',      url: 'https://hhsewing.blogspot.com' },
      { label: 'CHooM',      url: 'https://hhchoom.blogspot.com' },
      { label: 'TRaVel',      url: 'https://hhtravel0.blogspot.com' },
    ]},
    { name: 'WAY', cx: zWAY.cx, cy: zWAY.cy, sx: zWAY.sx, sy: zWAY.sy, nodes: [
      { label: 'WAY란?',              url: 'https://hh-hub.blogspot.com' },
      { label: '짓다ZIZ',              url: 'https://hhziz.blogspot.com' },
      { label: '잇다Flow',             url: 'https://hhflowmap.blogspot.com' },
      { label: 'Learn!Run!',       url: 'https://hhlearnrun.blogspot.com' },
      { label: 'Alone/Together',   url: 'https://hhaloneortogether.blogspot.com' },
      { label: 'AI',               url: 'https://hh-ai.blogspot.com' },
    ]},
    { name: 'RAW', hidden: true, cx: zHIDN.cx, cy: zHIDN.cy, sx: zHIDN.sx, sy: zHIDN.sy, nodes: [
      { label: "preyer",         url: 'https://hhprayer.blogspot.com' },
      { label: "today",         url: 'https://hhtoday.blogspot.com' },
      { label: "yesterday",     url: 'https://hhyesterday.blogspot.com/p/20130728.html' },
      { label: "tomorrow",      url: 'https://hhtomorrow.blogspot.com' },
      { label: "\u2605",        url: 'https://hhfavorite.blogspot.com' },
      { label: "test0",        url: 'https://hh-test0.blogspot.com' },
    ]},
  ];

  var ALL_CONSTELLATIONS = [
    [[0.0,0.2],[-0.5,-0.1],[-0.85,-0.0],[0.55,0.6]],
    [[0.0,-0.8],[0.4,-0.4],[-0.4,-0.4],[0.7,0.1],[-0.7,0.2],[0.0,0.7]],
    [[-0.5,-0.8],[-0.5,0.0],[-0.5,0.8],[0.5,-0.8],[0.5,0.0],[0.5,0.8]],
    [[-0.6,-0.4],[0.6,-0.4],[-0.2,0.3],[0.2,0.3]],
    [[-0.7,-0.5],[-0.3,-0.8],[0.2,-0.6],[0.7,-0.2],[0.5,0.5],[0.0,0.8]],
    [[0.0,-0.9],[0.4,-0.5],[-0.4,-0.4],[0.6,0.0],[-0.2,0.2],[0.3,0.55],[-0.5,0.7],[0.0,0.95]],
    [[0.0,-0.6],[0.6,-0.3],[-0.6,-0.3],[0.4,0.4],[-0.4,0.4],[0.0,0.8]],
    [[-0.1,-0.9],[0.3,-0.55],[-0.3,-0.2],[0.1,0.1],[-0.2,0.4],[0.4,0.65],[0.1,0.82],[-0.3,0.95]],
    [[-0.8,-0.5],[-0.2,-0.8],[0.4,-0.6],[0.9,-0.1],[0.5,0.4],[0.0,0.7],[-0.5,0.5],[-0.9,0.1]],
    [[-0.8,0.0],[-0.3,-0.6],[0.3,-0.5],[0.8,0.0],[0.3,0.6],[-0.3,0.6]],
    [[-0.6,-0.6],[0.0,-0.8],[0.6,-0.5],[0.3,0.1],[-0.4,0.5],[0.1,0.9]],
    [[-0.7,-0.3],[-0.1,0.4],[0.5,-0.5],[0.7,0.4]],
  ];

  var shuffled = shuffle(ALL_CONSTELLATIONS.slice());
  var SHAPES = [
    shuffled[0].slice(0,4),
    shuffled[1].slice(0,6),
    shuffled[2].slice(0,8),
    shuffled[3].slice(0,3),
    shuffled[4].slice(0,4),
  ];

  var NODES = [];
  GROUPS.forEach(function(g, gi) {
    g.nodes.forEach(function(n, ni) {
      NODES.push({ label: n.label, url: n.url, hidden: !!g.hidden, group: gi, ni: ni });
    });
  });

  function init() {
    var canvas = document.getElementById('hhMenuCanvas');
    if (!canvas) { setTimeout(init, 80); return; }

    var ctx = canvas.getContext('2d');
    var W, H, pts = [];
    var isOpen = false;
    var mouse  = { x: -9999, y: -9999 };
    var hoveredIdx = -1;
    var selectedIdx = -1;
    var revealProgress = 0;
    var animDir = 0;
    var t = 0;
    var highlightGroup = -1;

    function resize() {
      W = canvas.width  = window.innerWidth;
      H = canvas.height = window.innerHeight;
      scatter();
      pts.forEach(function(p) {
        p.x = p.rx * W;
        p.y = p.ry * H;
      });
    }

    function scatter() {
      pts = NODES.map(function(n) {
        var g = GROUPS[n.group];
        var pat = SHAPES[n.group][n.ni] || [Math.random()*2-1, Math.random()*2-1];
        var jx = (Math.random()-0.5)*0.1, jy = (Math.random()-0.5)*0.1;
        return {
          label: n.label, url: n.url, hidden: n.hidden, group: n.group,
          x: (g.cx + (pat[0]+jx)*g.sx) * W,
          y: (g.cy + (pat[1]+jy)*g.sy) * H,
          rx: g.cx + (pat[0]+jx)*g.sx,
          ry: g.cy + (pat[1]+jy)*g.sy,
          r: n.hidden ? 1.8 + Math.random()*1.0 : 2.4 + Math.random()*1.6,
          phase: Math.random() * Math.PI * 2,
          twinkleSpeed: 0.5 + Math.random() * 1.0,
          delay: n.ni * 0.06
        };
      });
      buildLabels();
    }

    // Place the nearest readable label, measuring the gap to its edge rather than its centre.
    function connectPillStars() {
      var nav = document.getElementById('hhPillNav');
      if (!nav || document.getElementById('hhPillConstellation')) return;
      var ns = 'http://www.w3.org/2000/svg';
      var svg = document.createElementNS(ns,'svg');
      svg.id='hhPillConstellation';
      svg.setAttribute('aria-hidden','true');
      var line=document.createElementNS(ns,'polyline');
      line.setAttribute('fill','none');
      line.setAttribute('stroke','rgba(155,155,155,0.78)');
      line.setAttribute('stroke-width','1.2');
      line.setAttribute('stroke-linejoin','round');
      svg.appendChild(line);
      nav.insertBefore(svg,nav.firstChild);
      // One shared maximum font size that fits every label inside its circle.
      function fitPillText() {
        var nodes=Array.from(nav.querySelectorAll('.hh-star-node'));
        if (!nodes.length) return;
        var measure=document.createElement('canvas').getContext('2d');
        if (!measure) return;
        var minDiameter=Math.min.apply(null,nodes.map(function(node){return Math.min(node.clientWidth,node.clientHeight);}));
        var lo=1, hi=minDiameter;
        for(var i=0;i<15;i++){
          var mid=(lo+hi)/2;
          var fits=nodes.every(function(node){
            var style=window.getComputedStyle(node);
            measure.font=style.fontStyle+' '+style.fontWeight+' '+mid+'px '+style.fontFamily;
            var metrics=measure.measureText(node.textContent.trim());
            var w=Math.max(metrics.width,(metrics.actualBoundingBoxLeft||0)+(metrics.actualBoundingBoxRight||0));
            var h=Math.max(mid*0.9,(metrics.actualBoundingBoxAscent||0)+(metrics.actualBoundingBoxDescent||0));
            var r=Math.min(node.clientWidth,node.clientHeight)/2-Math.max(1,minDiameter*0.018);
            return Math.hypot(w/2,h/2)<=r;
          });
          if(fits)lo=mid;else hi=mid;
        }
        nav.style.setProperty('--pill-font-size',Math.floor(lo*10)/10+'px');
      }
      fitPillText();
      window.addEventListener('resize',fitPillText);
      if(document.fonts && document.fonts.ready)document.fonts.ready.then(fitPillText);
      function update() {
        if (!nav.isConnected) return;
        var origin=nav.getBoundingClientRect();
        var stars=nav.querySelectorAll('.hh-star-node');
        line.setAttribute('points',Array.from(stars,function(star){
          var r=star.getBoundingClientRect();
          return (r.left+r.width/2-origin.left)+','+(r.top+r.height/2-origin.top);
        }).join(' '));
        requestAnimationFrame(update);
      }
      update();
    }
    function placeStarLabels(items, vw, vh, top) {
      var placed = [], result = [];
      var angles = [0,30,-30,60,-60,90,-90,120,-120,150,-150,180];
      var gaps = [6,10,14,20,28,38,50,64];
      function clamp(n, lo, hi) { return Math.min(Math.max(n,lo),Math.max(lo,hi)); }
      function overlap(a,b) {
        var x = Math.max(0,Math.min(a.x+a.w+3,b.x+b.w+3)-Math.max(a.x-3,b.x-3));
        var y = Math.max(0,Math.min(a.y+a.h+2,b.y+b.h+2)-Math.max(a.y-2,b.y-2));
        return x*y;
      }
      function gap(px,py,b) {
        return Math.hypot(Math.max(b.x-px,0,px-(b.x+b.w)),Math.max(b.y-py,0,py-(b.y+b.h)));
      }
      var ordered = items.slice().sort(function(a,b){return Number(a.p.hidden)-Number(b.p.hidden) || b.w-a.w;});
      ordered.forEach(function(item) {
        var p=item.p, w=Math.min(item.w,vw-8), h=item.h;
        var px=p.rx*vw, py=p.ry*vh;
        var g=GROUPS[p.group];
        var direction=Math.atan2((p.ry-g.cy)*vh,(p.rx-g.cx)*vw);
        var best=null, bestScore=Infinity;
        gaps.forEach(function(d) {
          angles.forEach(function(deg) {
            var a=direction+deg*Math.PI/180, ux=Math.cos(a), uy=Math.sin(a);
            var edge=Math.min((w/2)/Math.max(Math.abs(ux),0.0001),(h/2)/Math.max(Math.abs(uy),0.0001));
            var x=clamp(px+ux*(edge+d),w/2+4,vw-w/2-4);
            var y=clamp(py+uy*(edge+d),Math.min(top+h/2,vh-h/2-4),vh-h/2-4);
            var box={x:x-w/2,y:y-h/2,w:w,h:h};
            var actual=gap(px,py,box);
            var collisions=placed.reduce(function(sum,prev){return sum+overlap(box,prev);},0);
            // Keep labels from covering their own or neighbouring stars when possible.
            var covered=items.reduce(function(sum,other){
              var sx=other.p.rx*vw,sy=other.p.ry*vh;
              return sum+Number(sx>=box.x-3&&sx<=box.x+w+3&&sy>=box.y-3&&sy<=box.y+h+3);
            },0);
            var score=collisions*5+covered*140+actual+Math.abs(deg)*0.035+(actual<4?180:0);
            if(score<bestScore){bestScore=score;best={item:item,x:x,y:y,box:box};}
          });
        });
        placed.push(best.box);
        result.push(best);
      });
      return result;
    }
    function buildLabels() {
      var old = document.getElementById('hhStarLabels');
      if (old) old.parentNode.removeChild(old);
      var wrap = document.createElement('div');
      wrap.id = 'hhStarLabels';
      wrap.style.cssText = 'position:fixed;top:0;left:0;width:100%;height:100%;pointer-events:none;z-index:99991;opacity:0;transition:opacity .3s ease;';
      GROUPS.forEach(function(g, gi) {
        if (!g.name) return;
        var el = document.createElement('div');
        el.style.cssText = 'position:absolute;font-size:2.7vmin;white-space:nowrap;transform:translate(-50%,-50%);pointer-events:none;will-change:left,top,color;';
        el.textContent = g.name;
        var anchorLeft = g.cx * 100;
        var anchorTop  = g.cy * 100;
        wrap.appendChild(el);
        var ph1 = gi * 1.37 + Math.random() * Math.PI * 2;
        var ph2 = gi * 2.11 + Math.random() * Math.PI * 2;
        var ph3 = gi * 0.83 + Math.random() * Math.PI * 2;
        var rx = g.sx * 100 * 0.75;
        var ry = g.sy * 100 * 0.75;
        var spX = 0.13 + (gi % 3) * 0.04;
        var spY = spX  * (1 + 0.37 + (gi % 2) * 0.19);
        var hueBase = gi * 72;
        (function animate(ts) {
          if (!el.parentNode) return;
          var sec = (ts || 0) * 0.001;
          var ox = (Math.cos(sec * spX + ph1) * 0.65 + Math.cos(sec * spX * 1.73 + ph3) * 0.35) * rx;
          var oy = (Math.sin(sec * spY + ph2) * 0.65 + Math.sin(sec * spY * 1.61 + ph1) * 0.35) * ry;
          el.style.left = (anchorLeft + ox) + '%';
          el.style.top  = (anchorTop  + oy) + '%';
          var hue = (hueBase + sec * 28) % 360;
          var isDimmedGroup = (highlightGroup >= 0 && highlightGroup !== gi);
          el.style.color = isDimmedGroup ? 'rgba(174,174,174,0.18)' : '#2288bb';
          el.style.opacity = isDimmedGroup ? '0.3' : (g.hidden ? '0.5' : '1');
          requestAnimationFrame(animate);
        })(0);
      });
      var labelItems = [];
      pts.forEach(function(p, pi) {
        var el = document.createElement('a');
        el.href = p.url;
        el.tabIndex = -1;
        el.style.cssText = 'position:absolute;font-size:2.43vmin;color:'+(p.hidden?'rgba(224,224,224,0.08)':'rgba(224,224,224,0.88)')+';white-space:nowrap;pointer-events:none;cursor:pointer;text-decoration:none;padding:0.2vmin 0.4vmin;transition:color .15s;user-select:none;background:none;';
        el.textContent = p.label;
        el.style.left = (p.rx*100)+'%';
        el.style.top  = (p.ry*100)+'%';
        el.style.transform = 'translate(-50%,-50%)';
        wrap.appendChild(el);
        labelItems.push({p:p, el:el});
        p._labelEl = el;
        p._idx = pi;
        el.addEventListener('mouseenter', function(){
          if (!isOpen) return;
          el.style.color=p.hidden?'rgba(224,224,224,0.3)':'#ffffff';
          p._hovered = true;
        });
        el.addEventListener('mouseleave', function(){
          var dimmed = !!p._dimmed;
          if (highlightGroup === 4 && p.hidden) {
              el.style.color = 'rgba(224,224,224,0.08)'; 
          } else {
              el.style.color=p.hidden?'rgba(224,224,224,0.08)':(dimmed?'rgba(224,224,224,0.18)':'rgba(224,224,224,0.88)');
          }
          p._hovered = false;
        });
        el.addEventListener('click', function(e){
          if (!isOpen) { e.preventDefault(); return; }
          e.stopPropagation();
        });
      });
      setTimeout(function() {
        var vw = window.innerWidth, vh = window.innerHeight;
        var nav = document.getElementById('hhPillNav');
        var top = nav ? Math.ceil(Math.max(nav.getBoundingClientRect().bottom, ...Array.from(nav.querySelectorAll('.hh-star-node'), function(star){return star.getBoundingClientRect().bottom;})) + 8) : 95;
        var items = labelItems.map(function(item) {
          return {p:item.p, el:item.el, w:item.el.offsetWidth || 70, h:item.el.offsetHeight || 20};
        });
        var positions = placeStarLabels(items, vw, vh, top);
        positions.forEach(function(pos) {
          pos.item.el.style.left = pos.x+'px';
          pos.item.el.style.top = pos.y+'px';
          pos.item.el.style.transform = 'translate(-50%,-50%)';
        });
      }, 50);
      document.body.appendChild(wrap);
      if (isOpen) {
        wrap.style.opacity = '1';
        wrap.style.pointerEvents = 'auto';
        pts.forEach(p => { if(p._labelEl) { p._labelEl.style.pointerEvents = 'auto'; p._labelEl.tabIndex = 0; } });
      }
    }

    function draw() {
      requestAnimationFrame(draw);
      t += 0.012;
      if (animDir === 1 && revealProgress < 1) revealProgress = Math.min(1, revealProgress + 0.04);
      else if (animDir === -1 && revealProgress > 0) {
        revealProgress = Math.max(0, revealProgress - 0.06);
        if (revealProgress === 0) {
          canvas.classList.remove('open');
          var lbl = document.getElementById('hhStarLabels');
          if (lbl) {
            lbl.style.opacity = '0';
            lbl.style.pointerEvents = 'none';
          }
        }
      }
      ctx.clearRect(0, 0, W, H);
      if (revealProgress === 0) return;
      ctx.fillStyle = 'rgba(42,42,42,' + (revealProgress * 0.92) + ')';
      ctx.fillRect(0, 0, W, H);
      var minD = 9999, nearIdx = -1;
      for (var i = 0; i < pts.length; i++) {
        var d = Math.hypot(pts[i].x - mouse.x, pts[i].y - mouse.y);
        if (d < minD) { minD = d; nearIdx = i; }
      }
      hoveredIdx = (minD < 52 && revealProgress > 0.5) ? nearIdx : -1;
      function starProgress(p) {
        var dp = (revealProgress - p.delay) / (1 - p.delay * 0.5);
        return Math.max(0, Math.min(1, dp));
      }
      for (var i = 0; i < pts.length; i++) {
        var sp = starProgress(pts[i]);
        if (sp < 0.1) continue;
        for (var j = i+1; j < pts.length; j++) {
          if (pts[i].group !== pts[j].group) continue;
          var dd = Math.hypot(pts[i].x - pts[j].x, pts[i].y - pts[j].y);
          if (dd < 160) {
            var isDimmedLine = (!!pts[i]._dimmed || !!pts[j]._dimmed);
            var alpha = (1 - dd/160) * (isDimmedLine ? 0.08 : 0.65) * sp;
            ctx.strokeStyle = 'rgba(219,219,219,' + alpha + ')';
            ctx.lineWidth = 1.4; ctx.beginPath(); ctx.moveTo(pts[i].x, pts[i].y); ctx.lineTo(pts[j].x, pts[j].y); ctx.stroke();
          }
        }
      }
      if (hoveredIdx >= 0) {
        ctx.strokeStyle = 'rgba(196,196,196,0.35)';
        ctx.lineWidth = 0.8; ctx.beginPath(); ctx.moveTo(mouse.x, mouse.y); ctx.lineTo(pts[hoveredIdx].x, pts[hoveredIdx].y); ctx.stroke();
      }
      for (var i = 0; i < pts.length; i++) {
        var p = pts[i], sp = starProgress(p);
        if (sp <= 0) continue;
        var hover = (i === hoveredIdx) || !!p._hovered, selected = (i === selectedIdx);
        var twinkle = Math.sin(t * p.twinkleSpeed + p.phase);
        var dimmed = !!p._dimmed, feelHL = !!p._feelHighlight;
        var brightness = feelHL ? 0.7 + twinkle*0.3 : (p.hidden ? 0.15 + twinkle*0.08 : (dimmed ? 0.10 + twinkle*0.04 : 0.45 + twinkle*0.3));
        var radius = (hover || selected) ? p.r*2.6 : p.r*(0.85 + twinkle*0.18);
        if (dimmed && !hover && !selected && !feelHL) radius *= 0.6;
        if (feelHL) radius *= 1.6;
        radius *= sp;
        if (hover || selected) {
          var grd = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, radius*6);
          grd.addColorStop(0, 'rgba(250,250,250,0.28)'); grd.addColorStop(1, 'rgba(250,250,250,0)');
          ctx.beginPath(); ctx.arc(p.x, p.y, radius*6, 0, Math.PI*2); ctx.fillStyle = grd; ctx.fill();
          ctx.beginPath(); ctx.arc(p.x, p.y, radius, 0, Math.PI*2); ctx.fillStyle = '#ffffff'; ctx.fill();
        } else if (feelHL) {
          var grd = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, radius*7);
          grd.addColorStop(0, 'rgba(173,173,173,' + brightness*0.35 + ')'); grd.addColorStop(1, 'rgba(117,117,117,0)');
          ctx.beginPath(); ctx.arc(p.x, p.y, radius*7, 0, Math.PI*2); ctx.fillStyle = grd; ctx.fill();
          ctx.beginPath(); ctx.arc(p.x, p.y, radius, 0, Math.PI*2); ctx.fillStyle = 'rgba(199,199,199,' + brightness + ')'; ctx.fill();
        } else {
          var alpha1 = brightness*0.3*sp, alpha2 = brightness*sp;
          var r1 = 224, g1 = 224, b1 = 224;
          var grd = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, radius*3.5);
          grd.addColorStop(0, 'rgba('+r1+','+g1+','+b1+','+alpha1+')'); grd.addColorStop(1, 'rgba('+r1+','+g1+','+b1+',0)');
          ctx.beginPath(); ctx.arc(p.x, p.y, radius*3.5, 0, Math.PI*2); ctx.fillStyle = grd; ctx.fill();
          ctx.beginPath(); ctx.arc(p.x, p.y, radius, 0, Math.PI*2); ctx.fillStyle = 'rgba('+r1+','+g1+','+b1+','+alpha2+')'; ctx.fill();
        }
      }
    }

    function applyHighlight() {
      if (highlightGroup < 0) {
        pts.forEach(function(p) {
          p._dimmed = false; p._feelHighlight = false;
          if (p._labelEl && !p._hovered) { p._labelEl.style.color = p.hidden ? 'rgba(224,224,224,0.08)' : 'rgba(224,224,224,0.88)'; }
        });
      } else if (highlightGroup === 4) {
        pts.forEach(function(p) {
          p._dimmed = !p.hidden; p._feelHighlight = p.hidden;
          if (p._labelEl && !p._hovered) {
            p._labelEl.style.color = p.hidden ? 'rgba(224,224,224,0.08)' : 'rgba(224,224,224,0.10)';
          }
        });
      } else {
        pts.forEach(function(p) {
          p._dimmed = (p.group !== highlightGroup); p._feelHighlight = false;
          if (p._labelEl && !p._hovered) { p._labelEl.style.color = p.hidden ? 'rgba(224,224,224,0.04)' : (p._dimmed ? 'rgba(224,224,224,0.15)' : 'rgba(247,247,247,1.0)'); }
        });
      }
    }

    function setHighlight(gi) {
      highlightGroup = gi;
      applyHighlight();
    }

    function openMenu() {
      isOpen = true; animDir = 1;
      canvas.classList.add('open');
      var labelsEl = document.getElementById('hhStarLabels');
      if (labelsEl) {
        labelsEl.style.opacity = '1';
        labelsEl.style.pointerEvents = 'auto';
        pts.forEach(p => { if(p._labelEl) { p._labelEl.style.pointerEvents = 'auto'; p._labelEl.tabIndex = 0; } });
      }
    }

    function closeMenu() {
      isOpen = false; animDir = -1;
      selectedIdx = -1;
      pts.forEach(function(p) {
        if (p._selectedByTouch) {
          p._selectedByTouch = false;
          if (p._labelEl) {
            p._labelEl.style.color = p.hidden ? 'rgba(224,224,224,0.08)' : (p._dimmed ? 'rgba(224,224,224,0.18)' : 'rgba(224,224,224,0.88)');
          }
        }
        if (p._labelEl) { p._labelEl.style.pointerEvents = 'none'; p._labelEl.tabIndex = -1; }
      });
      var labelsEl = document.getElementById('hhStarLabels');
      if (labelsEl) {
        labelsEl.style.opacity = '0';
        labelsEl.style.pointerEvents = 'none';
      }
    }

    var isTouchDevice = ('ontouchstart' in window) || (navigator.maxTouchPoints > 0);

    window.addEventListener('resize', resize);
    canvas.addEventListener('mousemove', function(e) { mouse.x = e.clientX; mouse.y = e.clientY; });

    canvas.addEventListener('touchstart', function(e) {
      var touch = e.touches[0];
      mouse.x = touch.clientX;
      mouse.y = touch.clientY;
    }, { passive: true });

    canvas.addEventListener('click', function(e) {
      if (isTouchDevice) {
        if (!isOpen) return;
        var nearest = -1, minDistance = 52;
        pts.forEach(function(p, i) {
          var distance = Math.hypot(p.x - e.clientX, p.y - e.clientY);
          if (distance < minDistance) { minDistance = distance; nearest = i; }
        });
        if (nearest < 0) { closeMenu(); return; }
        window.location.href = pts[nearest].url;
        return;
      }
      if (hoveredIdx < 0) { closeMenu(); return; }
      if (!isOpen) return;
      window.location.href = pts[hoveredIdx].url;
    });

    function updatePillActive(gi) {
      var items = document.querySelectorAll('#hhPillNav .hh-pill-item[data-group]');
      items.forEach(function(item) {
        var g = parseInt(item.getAttribute('data-group'));
        if (g === gi) item.classList.add('active'); else item.classList.remove('active');
      });
      var menuBtn = document.getElementById('hhPillMenuBtn');
      if (menuBtn) { if (gi === -1 && isOpen) menuBtn.classList.add('active'); else menuBtn.classList.remove('active'); }
      var feelBtn = document.getElementById('hhPillFeelBtn');
      if (feelBtn) { if (gi === 4) feelBtn.classList.add('active'); else feelBtn.classList.remove('active'); }
    }

    var pillMenuBtn = document.getElementById('hhPillMenuBtn');
    if (pillMenuBtn) {
      pillMenuBtn.addEventListener('click', function(e) {
        e.stopPropagation();
        if (isOpen) { closeMenu(); setHighlight(-1); updatePillActive(-1); }
        else { openMenu(); setHighlight(-1); updatePillActive(-1); }
      });
    }

    var pillItems = document.querySelectorAll('#hhPillNav .hh-pill-item[data-group]');
    pillItems.forEach(function(item) {
      item.addEventListener('click', function(e) {
        e.stopPropagation();
        var gi = parseInt(item.getAttribute('data-group'));
        if (isOpen && highlightGroup === gi) { closeMenu(); setHighlight(-1); updatePillActive(-1); return; }
        openMenu(); setHighlight(gi); updatePillActive(gi);
      });
    });

    var feelBtn = document.getElementById('hhPillFeelBtn');
    if (feelBtn) {
      feelBtn.addEventListener('click', function(e) {
        e.stopPropagation();
        if (isOpen && highlightGroup === 4) { closeMenu(); setHighlight(-1); updatePillActive(-1); return; }
        openMenu(); setHighlight(4); updatePillActive(4);
      });
    }

    connectPillStars(); resize(); draw();
  }
  setTimeout(init, 0);
})();
</script>

`;

  document.write(menuHTML);
  document.write('<style>.title, h1.title, .header-outer, #header-outer, #header, .header, .header-inner, #header-inner { display: none !important; }</style>');
})();
/* HeHion personal blog visual standard; preserve the existing constellation menu, links and animations. */
(function(){
 "use strict";
 const personal=new Set(["hhcenter","hhsell","hhscrap","hhreadwrite","hhchef","hh-movement","hhlanguage","hhdrawing","hhplaysing","hhcoding","hhmathscience","hhsewing","hhchoom","hhtravel0","hh-hub","hhziz","hhflowmap","hhlearnrun","hhaloneortogether","hh-ai","hhprayer","hhtoday","hhyesterday","hhtomorrow","hhfavorite"]);
 if(!personal.has(location.hostname.toLowerCase().split(".")[0]))return;
 function apply(){
   document.documentElement.classList.add("hh-personal-standard");
   let vp=document.querySelector('meta[name="viewport"]');if(!vp){vp=document.createElement("meta");vp.name="viewport";document.head.append(vp)}vp.content="width=device-width, initial-scale=1";
   if(!document.getElementById("hh-personal-standard-css")){
     const st=document.createElement("style");st.id="hh-personal-standard-css";st.textContent=`
       html.hh-personal-standard #Blog1 h2.date-header,html.hh-personal-standard #Blog1 h2.date-header span{background:none!important;background-image:none!important;color:#222!important;border:0!important;border-radius:0!important;box-shadow:none!important;text-shadow:none!important;backdrop-filter:none!important}
       html.hh-personal-standard #Blog1 h2.date-header span{padding:0!important;font-family:inherit!important}
       html.hh-personal-standard #Blog1 .blog-posts .date-outer~.date-outer>h2.date-header{padding-top:16px!important}
       html.hh-personal-standard #Blog1 iframe#comment-editor,html.hh-personal-standard #Blog1 iframe.blogger-comment-from-post{filter:grayscale(100%)!important;-webkit-filter:grayscale(100%)!important}
       html.hh-personal-standard #Blog1 .post-footer{background:#fafafa!important;border-bottom:1px solid #fafafa!important;line-height:1.6!important;box-shadow:none!important}
       html.hh-personal-standard #Blog1 .comment-link,html.hh-personal-standard #Blog1 #comments,html.hh-personal-standard #Blog1 #comments h4{color:#777!important;font-size:13px!important;font-family:inherit!important;font-weight:400!important}
       html.hh-personal-standard #Blog1 .hh-personal-post-divider .post{margin-bottom:16px!important}
       html.hh-personal-standard #Blog1 .hh-personal-post-divider{border-bottom:1px dotted #ccc!important;border-image:repeating-linear-gradient(to right,#ccc 0 2px,transparent 2px 5px) 1!important}
       html.hh-personal-standard #blog-pager{background:none!important;border:0!important;font-family:inherit!important;font-size:13px!important}
       html.hh-personal-standard #blog-pager a{color:#777!important;text-decoration:none!important}
       html.hh-personal-standard #blog-pager a:hover{text-decoration:underline!important}
       html.hh-personal-standard #blog-pager .home-link{display:none!important}
       html.hh-personal-standard .footer-outer{border-top:0!important}
       html.hh-personal-standard .footer-inner,html.hh-personal-standard .widget.Attribution .widget-content,html.hh-personal-standard #Blog1 .feed-links{font-family:inherit!important;font-size:12px!important;color:#888!important;text-align:center!important}
       html.hh-personal-standard .widget.Attribution a:not(.hh-personal-subscribe){color:#777!important}
       html.hh-personal-standard .widget.Attribution .hh-personal-subscribe{display:inline;font:inherit!important;color:#777;text-decoration:none;white-space:nowrap;margin-left:8px}
       html.hh-personal-standard .widget.Attribution .hh-personal-subscribe:hover{text-decoration:none!important}
       html.hh-personal-standard:has(.hh-personal-subscribe) #Blog1 .blog-feeds{display:none!important}
       html.hh-personal-standard .widget.ContactForm,html.hh-personal-standard .widget.BlogSearch{width:90%!important;max-width:none!important;box-sizing:border-box!important;margin:24px auto!important;padding:0!important}
       html.hh-personal-standard .widget.BlogSearch>.title{display:none!important}
       html.hh-personal-standard .widget.ContactForm :is(.contact-form-widget,.form,form),html.hh-personal-standard .widget.BlogSearch :is(.widget-content,form,table.gsc-search-box){width:100%!important;max-width:none!important;box-sizing:border-box!important;margin:0!important;padding:0!important}
       html.hh-personal-standard .widget.ContactForm :is(input.contact-form-name,input.contact-form-email,textarea.contact-form-email-message),html.hh-personal-standard .widget.BlogSearch input.gsc-input{display:block!important;width:100%!important;max-width:none!important;min-width:0!important;box-sizing:border-box!important;border:1px solid #f5f5f5!important;background:#f5f5f5!important;color:#222!important;border-radius:0!important;box-shadow:none!important;backdrop-filter:none!important;padding:10px!important;font-family:inherit!important;margin-left:0!important;margin-right:0!important}
       html.hh-personal-standard .widget.ContactForm textarea.contact-form-email-message{min-height:130px;resize:vertical}
       html.hh-personal-standard .widget.BlogSearch table.gsc-search-box,html.hh-personal-standard .widget.BlogSearch tbody,html.hh-personal-standard .widget.BlogSearch tr{display:flex!important;align-items:center!important;width:100%!important;box-sizing:border-box!important;border-spacing:0!important}
       html.hh-personal-standard .widget.BlogSearch td.gsc-input{flex:1 1 0!important;min-width:0!important;padding:0 6px 0 0!important}
       html.hh-personal-standard .widget.BlogSearch td.gsc-search-button{flex:0 0 62px!important;width:62px!important;padding:0!important}
       html.hh-personal-standard .widget.BlogSearch input.gsc-input{height:30px!important;margin:0!important}
       html.hh-personal-standard .widget.ContactForm .contact-form-button-submit,html.hh-personal-standard .widget.BlogSearch input.gsc-search-button{width:82px!important;min-width:82px!important;max-width:82px!important;height:30px!important;min-height:30px!important;line-height:28px!important;padding:0 8px!important;text-align:center!important;vertical-align:middle!important;box-sizing:border-box!important;appearance:none!important;background:#333!important;background-image:none!important;border:1px solid #333!important;border-radius:0!important;color:#fff!important;box-shadow:none!important;text-shadow:none!important;font-family:inherit!important;font-size:12px!important;font-weight:600!important;letter-spacing:.08em;margin:0!important;cursor:pointer}
       html.hh-personal-standard .widget.BlogSearch input.gsc-search-button{width:62px!important;min-width:62px!important;max-width:62px!important;padding:0 4px!important}
       html.hh-personal-standard .widget.ContactForm .contact-form-button-submit:hover,html.hh-personal-standard .widget.BlogSearch input.gsc-search-button:hover{background:#444!important;border-color:#444!important}
       html.hh-personal-standard :is(.widget.ContactForm input,.widget.ContactForm textarea,.widget.BlogSearch input):focus-visible{outline:1px solid #777!important;outline-offset:2px}
       @media (min-width:721px) and (pointer:fine), (min-width:721px) and (pointer:none), (min-width:721px) and (aspect-ratio > 2/3){
         html.hh-personal-standard body{width:100%!important;max-width:none!important;min-width:0!important;margin-left:0!important;margin-right:0!important}
         html.hh-personal-standard .content-outer{width:100%!important;max-width:1500px!important;min-width:0!important;margin:0 auto!important;box-sizing:border-box!important}
         html.hh-personal-standard .content-inner{width:100%!important;min-width:0!important;max-width:none!important;box-sizing:border-box!important;padding-left:clamp(22px,5vw,82px)!important;padding-right:clamp(22px,5vw,82px)!important}
         html.hh-personal-standard .main-outer,html.hh-personal-standard .region-inner{max-width:100%!important;min-width:0!important;width:100%!important;margin-left:0!important;margin-right:0!important;box-sizing:border-box!important}
       }
      /* Match the HHH body side line; sidebar is 120% of its original 210px. */
      @media (min-width:721px) and (pointer:fine), (min-width:721px) and (pointer:none), (min-width:721px) and (aspect-ratio > 2/3){
        html.hh-personal-standard{--hh-personal-sidebar:0px;--hh-personal-body-side:clamp(22px,5vw,82px)}
        html.hh-personal-standard:has(.column-right-outer .widget){--hh-personal-sidebar:252px}
        html.hh-personal-standard body{width:100%!important;max-width:none!important;min-width:0!important;margin:0!important;padding:0!important}
        html.hh-personal-standard .content-outer,html.hh-personal-standard .content-fauxcolumn-outer{width:100%!important;max-width:1500px!important;min-width:0!important;margin:0 auto!important;box-sizing:border-box!important}
        html.hh-personal-standard .content-inner{width:100%!important;max-width:none!important;min-width:0!important;padding-left:var(--hh-personal-body-side)!important;padding-right:var(--hh-personal-body-side)!important;box-sizing:border-box!important}
        html.hh-personal-standard .region-inner{width:100%!important;min-width:0!important;max-width:none!important;box-sizing:border-box!important}
        html.hh-personal-standard .main-outer{width:100%!important;max-width:100%!important;min-width:0!important;margin-left:0!important;margin-right:0!important;box-sizing:border-box!important}
        html.hh-personal-standard .main-inner .columns{padding-right:var(--hh-personal-sidebar)!important;padding-left:0!important;width:100%!important;min-width:0!important;box-sizing:border-box!important}
        html.hh-personal-standard .main-inner .fauxcolumn-center-outer{right:var(--hh-personal-sidebar)!important}
        html.hh-personal-standard .main-inner .fauxcolumn-right-outer{width:var(--hh-personal-sidebar)!important}
        html.hh-personal-standard .main-inner .column-right-outer{width:var(--hh-personal-sidebar)!important;min-width:0!important;margin-right:calc(-1 * var(--hh-personal-sidebar))!important}
        html.hh-personal-standard .main-inner .column-center-inner #main{margin-left:0!important}
        html.hh-personal-standard #Blog1{margin-left:0!important;margin-right:0!important}
        html.hh-personal-standard:has(.column-right-outer .widget) #Blog1{margin-right:18px!important}
        html.hh-personal-standard #sidebar-right-1{margin-right:0!important}
      }
       @media(max-width:720px), (pointer:coarse) and (max-aspect-ratio:2/3){
         html.hh-personal-standard,html.hh-personal-standard body{width:100%!important;min-width:0!important;max-width:100%!important;margin-left:0!important;margin-right:0!important}
         html.hh-personal-standard body{font-size:15px!important;line-height:1.65!important}
         html.hh-personal-standard .content-outer,html.hh-personal-standard .content-fauxcolumn-outer,html.hh-personal-standard .main-outer,html.hh-personal-standard .region-inner{width:100%!important;min-width:0!important;max-width:100%!important;margin-left:0!important;margin-right:0!important;box-sizing:border-box!important}
         html.hh-personal-standard .content-inner{padding-left:18px!important;padding-right:18px!important;box-sizing:border-box!important}
         html.hh-personal-standard .main-inner .columns,html.hh-personal-standard .main-inner .columns-inner{width:100%!important;max-width:100%!important;min-width:0!important;padding:0!important;margin:0!important;box-sizing:border-box!important}
         html.hh-personal-standard .main-inner :is(.column-center-outer,.column-right-outer,.column-left-outer){float:none!important;clear:both!important;width:100%!important;max-width:100%!important;min-width:0!important;left:auto!important;right:auto!important;margin:0!important;padding:0!important;box-sizing:border-box!important}
         html.hh-personal-standard .main-inner :is(.column-center-inner,.column-right-inner,.column-left-inner,#main,.sidebar){width:100%!important;max-width:100%!important;min-width:0!important;margin:0!important;padding:0!important;box-sizing:border-box!important}
         html.hh-personal-standard .main-inner :is(.fauxcolumn-center-outer,.fauxcolumn-right-outer,.fauxcolumn-left-outer){display:none!important}
         html.hh-personal-standard #Blog1 .post-body{width:100%!important;max-width:100%!important;min-width:0!important;box-sizing:border-box!important;overflow-x:auto!important;overflow-wrap:anywhere!important;font-size:15px!important;line-height:1.65!important}
         html.hh-personal-standard #Blog1 .post-body div:has(>table),html.hh-personal-standard #Blog1 .post-body .Fv6NCb,html.hh-personal-standard #Blog1 .post-body div[style*="overflow-x: auto"]{max-width:100%!important;box-sizing:border-box!important;overflow-x:auto!important}
         html.hh-personal-standard #Blog1 .post-body img,html.hh-personal-standard #Blog1 .post-body iframe{max-width:100%!important;height:auto!important;box-sizing:border-box!important}
         html.hh-personal-standard #Blog1 .post-body .separator:has(>a:only-child>img){width:100%!important;margin-left:0!important;margin-right:0!important}
         html.hh-personal-standard #Blog1 .post-body .separator>a:only-child:has(>img){display:block!important;margin:0!important;text-align:center!important}
         html.hh-personal-standard #Blog1 h3.post-title,html.hh-personal-standard #Blog1 h3.post-title a{font-size:16px!important}
         html.hh-personal-standard #Blog1 h2.date-header,html.hh-personal-standard #Blog1 h2.date-header span{font-size:13px!important}
         html.hh-personal-standard .footer-inner,html.hh-personal-standard .widget.Attribution .widget-content{font-size:13px!important}
         html.hh-personal-standard .widget.ContactForm form,html.hh-personal-standard .widget.ContactForm :is(input.contact-form-name,input.contact-form-email,textarea.contact-form-email-message),html.hh-personal-standard .widget.BlogSearch input.gsc-input{font-size:15px!important}
         html.hh-personal-standard .widget.ContactForm .contact-form-button-submit,html.hh-personal-standard .widget.BlogSearch input.gsc-search-button{font-size:13px!important}
         html.hh-personal-standard #sidebar-right-1 font[style*="vmin"]{font-size:14px!important}
       html.hh-personal-standard #hh-personal-mobile-sidebar-menu>summary{font-size:14px!important}
}
     `;document.head.append(st);
   }
   const posts=Array.from(document.querySelectorAll("#Blog1 .blog-posts .post-outer"));posts.forEach(p=>p.classList.toggle("hh-personal-post-divider",!!p.querySelector(".post-footer")));
   document.querySelectorAll(".widget.BlogSearch input.gsc-search-button[type=submit]").forEach(b=>{b.value="SEARCH"});
   const strings={"이름":"Name","이메일":"Email","메시지":"Message"};
   document.querySelectorAll(".widget.ContactForm form").forEach(form=>{if(form.dataset.hhPersonalStyled)return;const walker=document.createTreeWalker(form,NodeFilter.SHOW_TEXT);let n;while((n=walker.nextNode())){const k=n.nodeValue.trim();if(Object.prototype.hasOwnProperty.call(strings,k))n.nodeValue=n.nodeValue.replace(k,strings[k])}const b=form.querySelector(".contact-form-button-submit");if(b){if(b.tagName==="INPUT")b.value="SEND";else b.textContent="SEND"}form.dataset.hhPersonalStyled="1"});
   const attribution=document.querySelector("#Attribution1 .widget-content,.widget.Attribution .widget-content");
   const feed=document.querySelector("#Blog1 .blog-feeds a.feed-link,#Blog1 .feed-links a[type='application/atom+xml']");
   const postsFeed=document.querySelector('link[rel="alternate"][type="application/atom+xml"][href*="/feeds/posts/default"]');
   if(attribution&&(feed||postsFeed)&&!attribution.querySelector(".hh-personal-subscribe")){
     const link=feed?feed.cloneNode(true):document.createElement("a");if(postsFeed)link.href=postsFeed.href;link.textContent="Subscribe.";link.className="hh-personal-subscribe";link.target="_blank";link.rel="noopener noreferrer";attribution.append(" ",link);
   }
   const pager=document.querySelector("#Blog1 #blog-pager");if(pager&&!pager.querySelector("a:not(.home-link)"))pager.style.display="none";
 }
 if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",apply,{once:true});else apply();
 window.addEventListener("load",apply,{once:true});
})();

/* Personal mobile sidebar: preserve actual widgets, return them on wide screens. */
(function () {
  function init() {
    if (!document.documentElement.classList.contains("hh-personal-standard")) return;
    if (document.getElementById("hh-personal-mobile-sidebar-css") || document.getElementById("hh-personal-mobile-sidebar-menu")) return;
    const main = document.getElementById("main");
    const sidebar = document.querySelector(".main-inner .column-right-outer");
    if (!main || !sidebar || sidebar.contains(main) || !sidebar.querySelector(".widget")) return;
    const style = document.createElement("style");
    style.id = "hh-personal-mobile-sidebar-css";
    style.textContent = `@media (max-width:720px), (pointer:coarse) and (max-aspect-ratio:2/3) {
    html.hh-personal-standard:has(#hh-personal-mobile-sidebar-menu) :is(.content-outer,.content-inner,.main-outer,.main-inner,.main-inner .columns,.main-inner .columns-inner){
    padding-top:0!important;margin-top:0!important;
  }
  html.hh-personal-standard:has(#hh-personal-mobile-sidebar-menu) :is(.tabs-outer,.tabs-inner,.header-outer,.header-inner){
    padding-top:0!important;padding-bottom:0!important;margin-top:0!important;margin-bottom:0!important;
  }
  html.hh-personal-standard:has(#hh-personal-mobile-sidebar-menu) #navbar.no-items{display:none!important}
  
  html.hh-personal-standard:has(#hh-personal-mobile-sidebar-menu) :is(.content-outer,.content-inner,.main-outer,.main-inner,.columns,.columns-inner,.column-center-outer,.column-center-inner,#main){overflow:visible!important;}
  #hh-personal-mobile-sidebar-menu {
    position:sticky; top:100px; z-index:9970;
    width:100%; max-width:100%; box-sizing:border-box;
    margin:0 0 14px; background:rgba(255,255,255,.75); backdrop-filter:blur(8px); -webkit-backdrop-filter:blur(8px);
    border-top:1px solid #ddd; border-bottom:1px solid #ddd;
  }
  #hh-personal-mobile-sidebar-menu > summary {
    display:flex; align-items:center; justify-content:space-between;
    min-height:48px; padding:0 4px; cursor:pointer; list-style:none;
    font:600 14px Arial,sans-serif; letter-spacing:.12em; color:#222;
  }
  #hh-personal-mobile-sidebar-menu > summary::-webkit-details-marker {display:none}
  #hh-personal-mobile-sidebar-menu > summary::after {content:"";display:block;width:8px;height:8px;border-right:1px solid #777;border-bottom:1px solid #777;transform:rotate(45deg);margin:0 4px 4px 0}
#hh-personal-mobile-sidebar-menu[open] > summary::after {transform:rotate(225deg)}
  #hh-personal-mobile-sidebar-menu > .hh-personal-mobile-sidebar-content {
    max-height:55vh; overflow:auto; padding:0 4px 12px;
    border-top:1px solid #eee; box-sizing:border-box;
  }
  html #hh-personal-mobile-sidebar-menu .column-right-outer,
  html #hh-personal-mobile-sidebar-menu .column-right-inner,
  html #hh-personal-mobile-sidebar-menu #sidebar-right-1 {
    position:static!important; float:none!important;
    width:100%!important; min-width:0!important; max-width:100%!important;
    margin:0!important; padding:0!important; box-sizing:border-box!important;
  }
}`;
    document.head.appendChild(style);
    const anchor = document.createComment("HeHion original sidebar position");
    sidebar.before(anchor);
    const menu = document.createElement("details");
    menu.id = "hh-personal-mobile-sidebar-menu";
    const title = document.createElement("summary");
    title.textContent = "SIDEBAR MENU";
    const content = document.createElement("div");
    content.className = "hh-personal-mobile-sidebar-content";
    menu.append(title, content);
    const mobile = window.matchMedia("(max-width:720px), (pointer:coarse) and (max-aspect-ratio:2/3)");
    const mainOuter=main.closest(".main-outer");
    function closeTopGap(){
      if(!mobile.matches||!mainOuter||!menu.isConnected||window.scrollY>3)return;
      mainOuter?.style.removeProperty("top");
      const prev=[];
      for(let el=mainOuter.previousElementSibling;el;el=el.previousElementSibling)prev.push(el);
      if(prev.some(e=>e.getBoundingClientRect().height>2&&e.checkVisibility()))return;
      const gap=main.getBoundingClientRect().top-100;
      if(gap>0&&gap<100)mainOuter.style.setProperty("top",(-gap)+"px","important");
    }
    function update() {
      if (mobile.matches) {
        if (!menu.isConnected) {
          main.prepend(menu);
          content.append(sidebar);
          closeTopGap();
        }
      } else {
        if (menu.isConnected) {
          mainOuter?.style.removeProperty("top");
          anchor.after(sidebar);
          menu.remove();
          menu.open = false;
        }
      }
    }
    if (mobile.addEventListener) mobile.addEventListener("change", update);
    else mobile.addListener(update);
    update();window.addEventListener("load",closeTopGap,{once:true});window.addEventListener("resize",closeTopGap,{passive:true});
  }
  if (document.readyState === "loading")
    document.addEventListener("DOMContentLoaded", init, {once:true});
  else init();
})();


/* Subscribe: text-only, gentle attention cue when visible. */
(function(){
  function init(){
    const selector=".widget.Attribution .hh-personal-subscribe";
    const links=[...document.querySelectorAll(selector)];
    if(!links.length)return;
    if(!document.getElementById("hh-personal-subscribe-glow")){
      const style=document.createElement("style");style.id="hh-personal-subscribe-glow";
      style.textContent=`
      html.hh-personal-standard .widget.Attribution .hh-personal-subscribe{background:transparent!important;color:#333;font-weight:600!important;text-decoration:none!important;transition:color .25s,text-shadow .25s}
      .widget.Attribution .hh-personal-subscribe:hover,.widget.Attribution .hh-personal-subscribe:focus-visible{color:#0069d9!important;text-shadow:none}
      .widget.Attribution .hh-personal-subscribe.hh-subscribe-glow-active{animation:hh-personal-subscribe-glint 1.8s ease-in-out infinite}
      @keyframes hh-personal-subscribe-glint{0%,18%,100%{color:#111;text-shadow:none}40%,65%{color:#0069d9;text-shadow:none}}
      @media(prefers-reduced-motion:reduce){.widget.Attribution .hh-personal-subscribe{animation:none!important;transition:none!important}}
      `;document.head.append(style);
    }
    links.forEach(link=>{
      if(link.dataset.hhGlowReady)return;link.dataset.hhGlowReady="1";
      if("IntersectionObserver" in window){const observer=new IntersectionObserver(entries=>entries.forEach(entry=>entry.target.classList.toggle("hh-subscribe-glow-active",entry.isIntersecting)),{threshold:.5});observer.observe(link)}
      else link.classList.add("hh-subscribe-glow-active");
    });
  }
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init,{once:true});else init();
  window.addEventListener("load",init,{once:true});
})();

/* Blogger post images: remove template frame, preserve media and placement. */
(function(){
 function init(){
  if(!document.documentElement.classList.contains("hh-personal-standard")||document.getElementById("hh-personal-standard-frameless-images"))return;
  const style=document.createElement("style");style.id="hh-personal-standard-frameless-images";
  style.textContent=`html.hh-personal-standard #Blog1 .post-body img{padding:0!important;border:0!important;box-shadow:none!important;-webkit-box-shadow:none!important;background:transparent!important;background-image:none!important}`;
  document.head.append(style);
 }
 if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init,{once:true});else init();
})();

/* Unfolded touch display: keep body and sidebar balanced. */
(function(){const apply=()=>{const el=document.createElement("style");el.textContent="@media (min-width:721px) and (max-width:1100px) and (pointer:coarse) and (min-aspect-ratio:2/3){html.hh-personal-standard:has(.column-right-outer .widget){--hh-personal-sidebar:clamp(180px,26vw,252px)!important}}";document.head.append(el)};if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",apply,{once:true});else apply()})();
