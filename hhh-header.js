/* 20270102_141523_hhh-header.js */
/* HHH architects common header — deployment file: hhh-header.js
   2027-01-01. Change the brand and NAV config here, not in individual blogs.
   Existing personal menu.js and sitemap.js are intentionally not changed. */
(function () {
  "use strict";
  const HHH_HOME = "https://hhharch.blogspot.com/";
  const BRAND = { bold: "HHH a", light: "rchitects", subtitle: "에이치에이치에이치 건축사사무소" };
  const NAV = [
    ["WORK", HHH_HOME + "#hhh-work"],
    ["PROCESS", HHH_HOME + "#hhh-research"],
    ["ABOUT", HHH_HOME + "#hhh-about"],
    ["JOURNAL", HHH_HOME + "#Blog1"],
    ["CONTACT", HHH_HOME + "#ContactForm1"],
    ["HeHion", "https://hhcenter.blogspot.com/", "personal"]
  ];
  const SITES = new Set(["hhharch","hharchug","hharchdesign","hharchlesson","hharchstudy","hharchelements","hhinnc","hhincs","hh-test0"]);
  const site = location.hostname.toLowerCase().split(".")[0];
  if (!SITES.has(site)) return;
  const isMain = site === "hhharch";
  // All architecture pages share a real device-width viewport.
  let initialViewport = document.querySelector('meta[name="viewport"]');
  if (!initialViewport) {
    initialViewport = document.createElement("meta");
    initialViewport.name = "viewport";
    document.head.appendChild(initialViewport);
  }
  initialViewport.content = "width=device-width, initial-scale=1";
  const css = `
    .hhh-shared-header,.hhh-shared-header *{box-sizing:border-box}
    .hhh-shared-header{width:100%;min-height:86px;display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:24px;padding:0;border-bottom:1px solid #ddd;background:#fff;color:#171717;font-family:Arial,"Malgun Gothic","Apple SD Gothic Neo",sans-serif;line-height:1.65}
    .hhh-shared-header a{color:inherit;text-decoration:none}
    .hhh-shared-header a:hover{text-decoration:underline}
    .hhh-shared-header a:focus-visible{outline:2px solid #2469b2;outline-offset:4px}
    .hhh-shared-brand{font-size:27px;font-weight:700;letter-spacing:-1.1px;white-space:nowrap}
    .hhh-shared-brand .hhh-shared-a{letter-spacing:0}
    .hhh-shared-brand .hhh-shared-light{font-weight:400;color:#888;letter-spacing:0}
    .hhh-shared-brand small{display:block;color:#777;font-size:11px;font-weight:400;letter-spacing:.03em}
    .hhh-shared-nav{display:flex;align-items:center;gap:22px;flex-wrap:wrap;font-size:12px;font-weight:600;letter-spacing:.08em}
    .hhh-shared-nav .hhh-shared-personal{border-left:1px solid #ddd;padding-left:15px;color:inherit;font-weight:400;letter-spacing:0;opacity:.35}
    [data-hhh-header]{width:100%;max-width:1200px;margin:0 auto;padding:0 2%;box-sizing:border-box}
    html.hhh-shared-external .header-outer{display:none!important}
    html.hhh-shared-external #Blog1 #comments,html.hhh-shared-external #Blog1 #comments h4{font-family:Arial,"Malgun Gothic",sans-serif!important;color:#777!important;font-size:13px!important;font-weight:400!important}
    html.hhh-shared-external #Blog1 #blog-pager{background:none!important;border:0!important;font-size:13px!important}
    html.hhh-shared-external #Blog1 #blog-pager a,html.hhh-shared-external #Blog1 .blog-feeds a{color:#777!important}
    html.hhh-shared-external #Blog1 .feed-links,html.hhh-shared-external .footer-inner{font-family:Arial,"Malgun Gothic",sans-serif!important;font-size:12px!important;color:#888!important}
    html.hhh-shared-external .footer-outer{border-top:0!important}
    html.hhh-shared-external #comment-editor{filter:grayscale(100%)}
    @media(max-width:720px), (pointer:coarse) and (max-aspect-ratio:2/3){
      .hhh-shared-header{display:block;padding:20px 0 14px;min-height:86px}
      .hhh-shared-brand{white-space:normal}
      .hhh-shared-nav{margin-top:18px;gap:15px;font-size:11px}
      html.hhh-shared-external,html.hhh-shared-external body{width:100%!important;min-width:0!important}
      html.hhh-shared-external .content-outer{width:100%!important;min-width:0!important;max-width:100%!important;margin:0!important}
      html.hhh-shared-external .content-inner{padding:10px 16px!important;box-sizing:border-box}
      html.hhh-shared-external .tabs-inner,html.hhh-shared-external .main-inner{padding-left:0!important;padding-right:0!important}
      html.hhh-shared-external #crosscol,html.hhh-shared-external .main-outer,html.hhh-shared-external #main{margin-left:0!important;margin-right:0!important;max-width:100%!important;min-width:0!important}
      /* Mobile-specific: Blogger Simple theme reserves fixed sidebar width
         on .columns (not just .columns-inner). Remove that reservation only
         on external architecture blogs, then stack BOTH columns at full width. */
      html.hhh-shared-external .main-inner .columns,
      html.hhh-shared-external .main-inner .columns-inner{
        width:100%!important;max-width:100%!important;min-width:0!important;
        padding:0!important;margin:0!important;box-sizing:border-box!important;
      }
      html.hhh-shared-external .main-inner .columns-inner{display:flow-root!important;height:auto!important}
      html.hhh-shared-external .main-inner .column-center-outer,
      html.hhh-shared-external .main-inner .column-right-outer,
      html.hhh-shared-external .main-inner .column-left-outer{
        float:none!important;clear:both!important;width:100%!important;min-width:0!important;max-width:100%!important;
        margin:0!important;padding:0!important;left:auto!important;right:auto!important;box-sizing:border-box!important;
      }
      html.hhh-shared-external .main-inner .column-center-inner,
      html.hhh-shared-external .main-inner .column-right-inner,
      html.hhh-shared-external .main-inner .column-left-inner,
      html.hhh-shared-external .main-inner #main,
      html.hhh-shared-external .main-inner .sidebar{
        width:100%!important;max-width:100%!important;min-width:0!important;
        margin:0!important;padding:0!important;box-sizing:border-box!important;
      }
      html.hhh-shared-external .main-inner .fauxcolumn-center-outer,
      html.hhh-shared-external .main-inner .fauxcolumn-right-outer,
      html.hhh-shared-external .main-inner .fauxcolumn-left-outer{display:none!important}
      html.hhh-shared-external .main-inner .column-right-outer:not(:empty){margin-top:24px!important}
      html.hhh-shared-external .sidebar .widget{max-width:100%!important;min-width:0!important;box-sizing:border-box!important;overflow-wrap:anywhere}
      html.hhh-shared-external #Blog1 .post-body{max-width:100%!important;min-width:0!important;overflow-wrap:anywhere}
      html.hhh-shared-external #Blog1 .post-body table{max-width:100%;box-sizing:border-box}
      html.hhh-shared-external #Blog1 .post-body iframe{max-width:100%!important}

      html.hhh-shared-external .column-center-outer,html.hhh-shared-external .column-right-outer,html.hhh-shared-external .column-left-outer{float:none!important;width:100%!important;margin:0!important;min-width:0!important;clear:both}
      html.hhh-shared-external .column-center-inner,html.hhh-shared-external .column-right-inner,html.hhh-shared-external #sidebar-right-1{width:100%!important;max-width:100%!important;margin:0!important;padding-left:0!important;padding-right:0!important}
      html.hhh-shared-external #Blog1 .post-body img{max-width:100%!important;height:auto!important}
    }
  `;
  function makeHeader() {
    const head = document.createElement("header");
    head.className = "hhh-shared-header";
    head.setAttribute("data-hhh-common-header", "1");
    const brand = document.createElement("a");
    brand.className = "hhh-shared-brand";
    brand.href = HHH_HOME;
    const lastSpace = BRAND.bold.lastIndexOf(" ");
    const dark = document.createElement("span"); dark.className = "hhh-shared-bold"; dark.appendChild(document.createTextNode(BRAND.bold.slice(0, lastSpace + 1)));
    const a = document.createElement("span");
    a.className = "hhh-shared-a";
    a.textContent = BRAND.bold.slice(lastSpace + 1);
    const light = document.createElement("span");
    light.className = "hhh-shared-light";
    light.textContent = BRAND.light;
    const subtitle = document.createElement("small");
    subtitle.textContent = BRAND.subtitle;
    dark.appendChild(a); brand.append(dark, light, subtitle);
    const nav = document.createElement("nav");
    nav.className = "hhh-shared-nav";
    nav.setAttribute("aria-label", "HHH architects menu");
    NAV.forEach(function ([name, href, kind]) {
      const link = document.createElement("a");
      link.href = href;
      link.textContent = name;
      if (kind === "personal") link.className = "hhh-shared-personal";
      nav.appendChild(link);
    });
    head.append(brand, nav);
    return head;
  }
  function install() {
    const slots = Array.from(document.querySelectorAll("[data-hhh-header]"));
    const oldHeaders = Array.from(document.querySelectorAll("#hhh-office-demo .hhh-bar,#hhh-project .hp-header,#hhh-project .hhh-bar"));
    if (!slots.length && !oldHeaders.length) return;
    if (!document.getElementById("hhh-shared-header-css")) {
      const style = document.createElement("style");
      style.id = "hhh-shared-header-css";
      style.textContent = css;
      document.head.appendChild(style);
    }
    if (!isMain) {
      document.documentElement.classList.add("hhh-shared-external");
      let viewport = document.querySelector('meta[name="viewport"]');
      if (!viewport) {
        viewport = document.createElement("meta");
        viewport.name = "viewport";
        document.head.appendChild(viewport);
      }
      viewport.content = "width=device-width, initial-scale=1";
    }
    const hasLegacy = oldHeaders.length > 0 || document.querySelector("#hhh-office-demo .hhh-shared-header,#hhh-project .hhh-shared-header");
    oldHeaders.forEach(function (old) { old.replaceWith(makeHeader()); });
    slots.forEach(function (slot) {
      if (isMain && hasLegacy) {
        // Loader gadget is separate; avoid an empty extra widget above the existing header.
        slot.hidden = true;
        const widget = slot.closest(".widget.HTML");
        if (widget && !widget.querySelector("#hhh-office-demo,#hhh-project")) widget.style.display = "none";
        return;
      }
      if (!slot.querySelector("[data-hhh-common-header]")) slot.replaceChildren(makeHeader());
    });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", install, { once: true });
  else install();
})();

(function () {
  const externalSites = new Set(["hharchug","hharchdesign","hharchlesson","hharchstudy","hharchelements","hhinnc","hhincs","hh-test0"]);
  if (!externalSites.has(location.hostname.toLowerCase().split(".")[0])) return;
  function init() {
    if (document.getElementById("hhh-mobile-sidebar-css") || document.getElementById("hhh-mobile-sidebar-menu")) return;
    const main = document.getElementById("main");
    const sidebar = document.querySelector(".main-inner .column-right-outer");
    if (!main || !sidebar || sidebar.contains(main) || !sidebar.querySelector(".widget")) return;
    const style = document.createElement("style");
    style.id = "hhh-mobile-sidebar-css";
    style.textContent = `@media (max-width:720px), (pointer:coarse) and (max-aspect-ratio:2/3) {
  html.hhh-arc-design:has(#hhh-mobile-sidebar-menu) :is(.content-outer,.content-inner,.main-outer,.main-inner,.columns,.columns-inner,.column-center-outer,.column-center-inner,#main){overflow:visible!important;}
  #hhh-mobile-sidebar-menu {
    position:sticky; top:var(--hhh-arc-height,61px); z-index:9970;
    width:100%; max-width:100%; box-sizing:border-box;
    margin:0 0 14px; background:rgba(255,255,255,.75); backdrop-filter:blur(8px); -webkit-backdrop-filter:blur(8px);
    border-top:1px solid #ddd; border-bottom:1px solid #ddd;
  }
  #hhh-mobile-sidebar-menu > summary {
    display:flex; align-items:center; justify-content:space-between;
    min-height:48px; padding:0 4px; cursor:pointer; list-style:none;
    font:600 12px Arial,sans-serif; letter-spacing:.12em; color:#222;
  }
  #hhh-mobile-sidebar-menu > summary::-webkit-details-marker {display:none}
  #hhh-mobile-sidebar-menu > summary::after {content:"";display:block;width:8px;height:8px;border-right:1px solid #777;border-bottom:1px solid #777;transform:rotate(45deg);margin:0 4px 4px 0}
#hhh-mobile-sidebar-menu[open] > summary::after {transform:rotate(225deg)}
  #hhh-mobile-sidebar-menu > .hhh-mobile-sidebar-content {
    max-height:55vh; overflow:auto; padding:0 4px 12px;
    border-top:1px solid #eee; box-sizing:border-box;
  }
  html #hhh-mobile-sidebar-menu .column-right-outer,
  html #hhh-mobile-sidebar-menu .column-right-inner,
  html #hhh-mobile-sidebar-menu #sidebar-right-1 {
    position:static!important; float:none!important;
    width:100%!important; min-width:0!important; max-width:100%!important;
    margin:0!important; padding:0!important; box-sizing:border-box!important;
  }
}`;
    document.head.appendChild(style);
    const anchor = document.createComment("HHH original sidebar position");
    sidebar.before(anchor);
    const menu = document.createElement("details");
    menu.id = "hhh-mobile-sidebar-menu";
    const title = document.createElement("summary");
    title.textContent = "SIDEBAR MENU";
    const content = document.createElement("div");
    content.className = "hhh-mobile-sidebar-content";
    menu.append(title, content);
    const mobile = window.matchMedia("(max-width:720px), (pointer:coarse) and (max-aspect-ratio:2/3)");
    function update() {
      if (mobile.matches) {
        if (!menu.isConnected) {
          main.prepend(menu);
          content.append(sidebar);
        }
      } else {
        if (menu.isConnected) {
          anchor.after(sidebar);
          menu.remove();
          menu.open = false;
        }
      }
    }
    if (mobile.addEventListener) mobile.addEventListener("change", update);
    else mobile.addListener(update);
    update();
  }
  if (document.readyState === "loading")
    document.addEventListener("DOMContentLoaded", init, {once:true});
  else init();
})();

/* HHH common scroll-to-top button; visual circle 28px, touch target 44px. */
(function () {
  "use strict";
  const sites = new Set(["hhharch","hharchug","hharchdesign","hharchlesson","hharchstudy","hharchelements","hhinnc","hhincs","hh-test0"]);
  if (!sites.has(location.hostname.toLowerCase().split(".")[0])) return;
  function init() {
    if (document.getElementById("hhh-back-to-top")) return;
    const style = document.createElement("style");
    style.id = "hhh-back-to-top-css";
    style.textContent = `
      #hhh-back-to-top {
        position:fixed;right:max(10px,env(safe-area-inset-right));bottom:max(12px,env(safe-area-inset-bottom));
        z-index:9990;width:44px;height:44px;padding:0;margin:0;
        background:transparent;border:0;box-shadow:none;cursor:pointer;
        display:grid;place-items:center;opacity:0;visibility:hidden;pointer-events:none;
        transition:opacity .18s ease,visibility .18s ease;
      }
      #hhh-back-to-top.is-visible {opacity:1;visibility:visible;pointer-events:auto}
      #hhh-back-to-top .hhh-top-circle {
        position:relative;display:block;box-sizing:border-box;width:28px;height:28px;
        border:1px solid rgba(80,80,80,.25);border-radius:50%;
        background:rgba(255,255,255,.72);color:#333;
      }
      #hhh-back-to-top .hhh-top-circle::before {
        content:"";position:absolute;width:1px;height:13px;background:currentColor;
        top:7px;left:50%;transform:translateX(-50%);
      }
      #hhh-back-to-top .hhh-top-circle::after {
        content:"";position:absolute;top:7px;left:50%;
        width:7px;height:7px;border-top:1px solid currentColor;border-left:1px solid currentColor;
        transform:translateX(-50%) rotate(45deg);box-sizing:border-box;
      }
      #hhh-back-to-top:focus-visible .hhh-top-circle {outline:2px solid #555;outline-offset:3px}
      @media(prefers-reduced-motion:reduce){#hhh-back-to-top{transition:none}}
    `;
    document.head.appendChild(style);
    const button = document.createElement("button");
    button.id = "hhh-back-to-top";
    button.type = "button";
    button.setAttribute("aria-label","맨 위로 이동");
    const circle = document.createElement("span");
    circle.className = "hhh-top-circle";
    circle.setAttribute("aria-hidden","true");
    button.appendChild(circle);
    document.body.appendChild(button);
    function update() {
      button.classList.toggle("is-visible", window.scrollY > 120);
    }
    button.addEventListener("click",function() {
      window.scrollTo({top:0,behavior:window.matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth"});
    });
    window.addEventListener("scroll",update,{passive:true});
    update();
  }
  if(document.readyState==="loading") document.addEventListener("DOMContentLoaded",init,{once:true});
  else init();
})();


/* HHH shared contact widget: style and displayed labels only; native Blogger submission stays intact. */
(function(){
  "use strict";
  const sites=new Set(["hhharch","hharchug","hharchdesign","hharchlesson","hharchstudy","hharchelements","hhinnc","hhincs","hh-test0"]);
  if(!sites.has(location.hostname.toLowerCase().split(".")[0]))return;
  const styleText=`
    .widget.ContactForm{width:90%!important;max-width:none!important;box-sizing:border-box!important;margin:24px auto!important;padding:0!important;scroll-margin-top:88px}
    .widget.ContactForm .title{font-family:inherit!important;font-size:13px!important;font-weight:700!important;letter-spacing:.12em;text-transform:uppercase}
    .widget.ContactForm .contact-form-widget,.widget.ContactForm .contact-form-widget .form,.widget.ContactForm form{width:100%!important;max-width:none!important;box-sizing:border-box!important;margin:0!important;padding:0!important}
    .widget.ContactForm input.contact-form-name,.widget.ContactForm input.contact-form-email,.widget.ContactForm textarea.contact-form-email-message{display:block!important;width:100%!important;max-width:none!important;box-sizing:border-box!important;margin-left:0!important;margin-right:0!important;border-radius:0!important;border:1px solid #f5f5f5!important;background:#f5f5f5!important;color:#222!important;box-shadow:none!important;font-family:inherit!important;padding:10px!important}
    .widget.ContactForm textarea.contact-form-email-message{min-height:130px;resize:vertical}
    .widget.ContactForm :is(input.contact-form-name,input.contact-form-email,textarea.contact-form-email-message):focus-visible{outline:1px solid #777!important;outline-offset:2px}
    .widget.ContactForm .contact-form-button-submit{min-width:82px;min-height:30px!important;height:30px!important;line-height:28px!important;padding:0 20px!important;text-align:center!important;vertical-align:middle!important;box-sizing:border-box!important;appearance:none!important;background:#333!important;background-image:none!important;border:1px solid #333!important;border-radius:0!important;color:#fff!important;box-shadow:none!important;text-shadow:none!important;font-family:inherit!important;font-size:12px!important;font-weight:600!important;letter-spacing:.08em;margin-left:0!important;cursor:pointer}
    .widget.ContactForm .contact-form-button-submit:hover{background:#444!important;border-color:#444!important}
    .widget.ContactForm .contact-form-button-submit:focus-visible{outline:2px solid #777;outline-offset:3px}
    .widget.ContactForm .contact-form-button-submit:disabled{opacity:.6;cursor:default}
    @media(max-width:720px), (pointer:coarse) and (max-aspect-ratio:2/3){.widget.ContactForm{width:90%!important;margin:20px auto!important}}
  `;
  function apply(){
    const widgets=document.querySelectorAll(".widget.ContactForm");
    if(!widgets.length)return;
    if(!document.getElementById("hhh-shared-contact-css")){
      const style=document.createElement("style");
      style.id="hhh-shared-contact-css";style.textContent=styleText;document.head.appendChild(style);
    }
    const strings={"이름":"Name","이메일":"Email","메시지":"Message"};
    widgets.forEach(function(widget){
      const form=widget.querySelector("form");
      if(!form || form.dataset.hhhContactStyled==="1")return;
      const walker=document.createTreeWalker(form,NodeFilter.SHOW_TEXT);
      let node;
      while((node=walker.nextNode())){
        const key=node.nodeValue.trim();
        if(Object.prototype.hasOwnProperty.call(strings,key))node.nodeValue=node.nodeValue.replace(key,strings[key]);
      }
      const submit=form.querySelector(".contact-form-button-submit");
      if(submit){
        if(submit.tagName==="INPUT")submit.value="SEND";
        else if(submit.tagName==="BUTTON")submit.textContent="SEND";
      }
      form.dataset.hhhContactStyled="1";
    });
  }
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",apply,{once:true});
  else apply();
  window.addEventListener("load",apply,{once:true});
})();

/* HHH shared refinements v7: logo hover, mobile post image alignment, native feed footer. */
(function(){
  "use strict";
  const sites=new Set(["hhharch","hharchug","hharchdesign","hharchlesson","hharchstudy","hharchelements","hhinnc","hhincs","hh-test0"]);
  if(!sites.has(location.hostname.toLowerCase().split(".")[0]))return;
  function init(){
    if(!document.getElementById("hhh-shared-refinements-css")){
      const style=document.createElement("style");
      style.id="hhh-shared-refinements-css";
      style.textContent=`
        .hhh-shared-header .hhh-shared-brand:hover{ text-decoration:none!important }
        .hhh-shared-header .hhh-shared-brand:hover .hhh-shared-bold{ text-decoration:underline!important;text-decoration-color:currentColor!important;text-underline-offset:4px;text-decoration-thickness:1px }
        .hhh-shared-header .hhh-shared-brand:hover .hhh-shared-light{ text-decoration:underline!important;text-decoration-color:currentColor!important;text-underline-offset:4px;text-decoration-thickness:1px }
        #blog-pager .home-link{display:none!important}
        .widget.Attribution .hhh-subscribe{display:inline;font-family:inherit!important;font-size:inherit!important;font-weight:inherit!important;color:#777;text-decoration:none;white-space:nowrap;margin-left:8px}
        .widget.Attribution .hhh-subscribe:hover{text-decoration:none!important}
        @media(max-width:720px), (pointer:coarse) and (max-aspect-ratio:2/3){
          #Blog1 .post-body .separator:has(>a:only-child>img),
          #Blog1 .post-body .separator:has(>img:only-child){width:100%!important;max-width:100%!important;box-sizing:border-box!important;margin-left:0!important;margin-right:0!important;text-align:center!important}
          #Blog1 .post-body .separator>a:only-child:has(>img){display:block!important;float:none!important;margin-left:0!important;margin-right:0!important;padding:0!important;max-width:100%!important;text-align:center!important}
          #Blog1 .post-body .separator>a:only-child>img,
          #Blog1 .post-body .separator>img:only-child,
          #Blog1 .post-body p>img:only-child{display:block!important;max-width:100%!important;height:auto!important;margin-left:auto!important;margin-right:auto!important;float:none!important;box-sizing:border-box!important}
          #Blog1 .post-body img{max-width:100%!important;height:auto!important;box-sizing:border-box!important}
        }
      `;
      document.head.appendChild(style);
    }
    const attribution=document.querySelector("#Attribution1 .widget-content,.widget.Attribution .widget-content");
    const feed=document.querySelector("#Blog1 .blog-feeds a.feed-link,#Blog1 .feed-links a[type='application/atom+xml']");
    const postsFeed=document.querySelector('link[rel="alternate"][type="application/atom+xml"][href*="/feeds/posts/default"]');
    if(attribution && (feed || postsFeed)){
      if(!attribution.querySelector(".hhh-subscribe")){
        const link=feed ? feed.cloneNode(true) : document.createElement("a");
        if(postsFeed)link.href=postsFeed.href;
        link.textContent="Subscribe.";
        link.className="hhh-subscribe";
        link.target="_blank";
        link.rel="noopener noreferrer";
        attribution.appendChild(document.createTextNode(" "));
        attribution.appendChild(link);
      }
      if(feed){
        const old=feed.closest(".blog-feeds,.feed-links");
        if(old)old.style.display="none";
      }
    }
    const pager=document.querySelector("#Blog1 #blog-pager");
    if(pager&&!pager.querySelector("a:not(.home-link)"))pager.style.display="none";
  }
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init,{once:true});
  else init();
  window.addEventListener("load",init,{once:true});
})();

/* HHH detail page responsive navigation and viewport, 2027-01-01. */
(function(){
 "use strict";
 const site=location.hostname.toLowerCase().split(".")[0];
 const detail=site==="hhharch" && location.pathname!=="/";
 const test=site==="hh-test0";
 if(!detail&&!test)return;
 if(detail){
   document.documentElement.classList.add("hhh-detail-responsive");
   let viewport=document.querySelector('meta[name="viewport"]');
   if(!viewport){viewport=document.createElement("meta");viewport.name="viewport";document.head.appendChild(viewport)}
   viewport.content="width=device-width, initial-scale=1";
 }
 const css=`
 .hhh-shared-header .hhh-detail-mobile-menu{display:none}
 @media(max-width:720px), (pointer:coarse) and (max-aspect-ratio:2/3){
   html.hhh-detail-responsive,html.hhh-detail-responsive body{width:100%!important;max-width:100%!important;min-width:0!important;margin:0!important}
   html.hhh-detail-responsive .content-outer,
   html.hhh-detail-responsive .content-inner,
   html.hhh-detail-responsive .main-outer,
   html.hhh-detail-responsive .main-inner,
   html.hhh-detail-responsive .main-inner .columns,
   html.hhh-detail-responsive .main-inner .columns-inner,
   html.hhh-detail-responsive .main-inner .column-center-outer,
   html.hhh-detail-responsive .main-inner .column-center-inner,
   html.hhh-detail-responsive #crosscol,
   html.hhh-detail-responsive #main,
   html.hhh-detail-responsive #Blog1{
     width:100%!important;max-width:100%!important;min-width:0!important;box-sizing:border-box!important;
     padding-left:0!important;padding-right:0!important;margin-left:0!important;margin-right:0!important;
   }
   html.hhh-detail-responsive .main-inner .columns,
   html.hhh-detail-responsive .main-inner .columns-inner{padding:0!important;margin:0!important}
   html.hhh-detail-responsive .main-inner .column-center-outer{float:none!important;left:auto!important;right:auto!important}
   html.hhh-detail-responsive :is(.fauxcolumn-left-outer,.fauxcolumn-right-outer,.column-left-outer,.column-right-outer){display:none!important}
   html.hhh-detail-responsive #Blog1 .blog-posts,
   html.hhh-detail-responsive #Blog1 .post-outer,
   html.hhh-detail-responsive #Blog1 .post,
   html.hhh-detail-responsive #Blog1 .date-posts,
   html.hhh-detail-responsive #Blog1 .post-body{
     width:100%!important;max-width:100%!important;min-width:0!important;box-sizing:border-box!important;
     margin-left:0!important;margin-right:0!important;padding-left:0!important;padding-right:0!important
   }
   html.hhh-detail-responsive #hhh-project{width:100%!important;max-width:100%!important;min-width:0!important;padding:0 18px!important;margin:0 auto!important;box-sizing:border-box!important;overflow-wrap:anywhere}
   html.hhh-detail-responsive #Blog1 .post-body img{max-width:100%!important;height:auto!important}
   html.hhh-detail-responsive #hhh-project :is(figure,table,iframe,video){max-width:100%!important;box-sizing:border-box}
   html.hhh-detail-responsive #hhh-project .hp-meta{grid-template-columns:minmax(0,1fr)!important}
   .hhh-shared-header[data-hhh-detail-menu]{position:relative!important;display:flex!important;align-items:center!important;justify-content:space-between!important;min-height:61px!important;height:61px!important;padding:0!important;gap:0!important;font-family:inherit!important;z-index:40}
   .hhh-shared-header[data-hhh-detail-menu] .hhh-shared-brand{font-size:24px!important;white-space:nowrap!important;font-family:inherit!important}
   .hhh-shared-header[data-hhh-detail-menu] .hhh-shared-brand small{display:none!important}
   .hhh-shared-header[data-hhh-detail-menu]>nav.hhh-shared-nav{display:none!important}
   .hhh-shared-header[data-hhh-detail-menu] .hhh-detail-mobile-menu{display:block;position:static}
   .hhh-detail-mobile-menu>summary{display:flex;align-items:center;gap:10px;min-height:44px;list-style:none;cursor:pointer;font-family:inherit;font-size:12px;letter-spacing:.09em;font-weight:600}
   .hhh-detail-mobile-menu>summary::-webkit-details-marker{display:none}
   .hhh-detail-mobile-menu .hhh-detail-hamburger{width:18px;display:grid;gap:5px}
   .hhh-detail-mobile-menu .hhh-detail-hamburger i{display:block;height:1px;background:#222}
   .hhh-detail-mobile-menu[open] .hhh-detail-hamburger i:first-child{transform:translateY(3px) rotate(45deg)}
   .hhh-detail-mobile-menu[open] .hhh-detail-hamburger i:last-child{transform:translateY(-3px) rotate(-45deg)}
   .hhh-detail-mobile-menu .hhh-detail-menu-links{position:absolute;left:0;right:0;top:60px;background:#fff;border-bottom:1px solid #ddd;padding:12px 0;display:flex;flex-direction:column;text-align:right;z-index:50}
   .hhh-detail-mobile-menu:not([open]) .hhh-detail-menu-links{display:none}
   .hhh-detail-mobile-menu .hhh-detail-menu-links a{display:block;padding:12px 0;border-bottom:1px dotted #ccc;border-image:repeating-linear-gradient(to right,#ccc 0 2px,transparent 2px 5px) 1;font:600 13px/1.6 inherit;letter-spacing:.035em}
   .hhh-detail-mobile-menu .hhh-detail-menu-links a:last-child{border:0;opacity:.35}
 }
 `;
 function init(){
   if(!document.getElementById("hhh-detail-responsive-css")){const st=document.createElement("style");st.id="hhh-detail-responsive-css";st.textContent=css.replace("font:600 13px/1.6 inherit","font-family:inherit;font-size:13px;font-weight:600;line-height:1.6");document.head.appendChild(st)}
   const headers=document.querySelectorAll(".hhh-shared-header");
   headers.forEach(function(head){
     if(head.closest("#hhh-office-demo")||head.querySelector(".hhh-detail-mobile-menu"))return;
     const nav=head.querySelector(".hhh-shared-nav");if(!nav)return;
     head.dataset.hhhDetailMenu="1";
     const menu=document.createElement("details");menu.className="hhh-detail-mobile-menu";
     const summary=document.createElement("summary");summary.textContent="MENU";
     const icon=document.createElement("span");icon.className="hhh-detail-hamburger";icon.setAttribute("aria-hidden","true");
     icon.append(document.createElement("i"),document.createElement("i"));summary.append(icon);
     const links=document.createElement("nav");links.className="hhh-detail-menu-links";links.setAttribute("aria-label","모바일 메뉴");
     Array.from(nav.querySelectorAll("a")).forEach(function(a){links.appendChild(a.cloneNode(true))});
     menu.append(summary,links);head.append(menu);
     links.addEventListener("click",function(e){if(e.target.closest("a"))menu.open=false});
   });
 }
 if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init,{once:true});else init();
})();

/* HHH project detail masthead: match home; full-bleed primary image, keep body content intact. */
(function(){
 "use strict";
 if(location.hostname.toLowerCase().split(".")[0]!=="hhharch" || location.pathname==="/")return;
 function init(){
   const project=document.getElementById("hhh-project");
   if(!project)return;
   const header=project.querySelector(".hhh-shared-header");
   if(!header)return;
   document.documentElement.classList.add("hhh-detail-masthead");
   project.style.setProperty("--hhh-detail-blog-font",getComputedStyle(document.body).fontFamily);
   const figure=project.querySelector("figure.hp-main");
   if(figure && !project.querySelector(".hp-intro"))project.classList.add("hhh-detail-image-first");
   if(!document.getElementById("hhh-detail-masthead-css")){
     const style=document.createElement("style");style.id="hhh-detail-masthead-css";style.textContent=`
       html.hhh-detail-masthead #hhh-project .hhh-shared-header{
         position:fixed!important;top:0!important;left:0!important;right:0!important;
         width:100%!important;max-width:none!important;height:76px!important;min-height:76px!important;
         padding:0 max(clamp(22px,5vw,82px),calc((100vw - 1500px)/2 + clamp(22px,5vw,82px)))!important;
         display:flex!important;align-items:center!important;justify-content:space-between!important;
         gap:22px!important;background:#fff!important;border-bottom:1px solid #dedede!important;
         font-family:var(--hhh-detail-blog-font,inherit)!important;box-sizing:border-box!important;z-index:9980!important;
       }
       html.hhh-detail-masthead #hhh-project .hhh-shared-brand{font-size:26px!important;font-weight:700!important;letter-spacing:-.055em!important;font-family:inherit!important;white-space:nowrap!important}
       html.hhh-detail-masthead #hhh-project .hhh-shared-brand small{display:none!important}
       html.hhh-detail-masthead #hhh-project .hhh-shared-nav{font-family:inherit!important;font-size:13px!important;letter-spacing:.035em!important;font-weight:600!important;gap:clamp(17px,2.5vw,40px)!important;margin:0!important}
       html.hhh-detail-masthead #hhh-project .hhh-shared-personal{padding-left:0!important;border:0!important;opacity:.35}
       html.hhh-detail-masthead #hhh-project{padding-top:var(--hhh-detail-pad-top,76px)!important}
       html.hhh-detail-masthead #hhh-project.hhh-detail-image-first .hp-body{padding-top:var(--hhh-detail-image-top,0px)!important}
       html.hhh-detail-masthead #hhh-project.hhh-detail-image-first figure.hp-main{margin-top:0!important}
       html.hhh-detail-masthead #hhh-project figure.hp-main.hhh-full-bleed{
         width:var(--hhh-detail-image-width,100%)!important;
         max-width:none!important;margin-left:var(--hhh-detail-image-left,0px)!important;
         margin-right:0!important;padding:0!important;background:transparent!important
       }
       html.hhh-detail-masthead #hhh-project figure.hp-main.hhh-full-bleed img{
         display:block!important;width:100%!important;max-width:none!important;
         height:auto!important;margin:0!important;padding:0!important;object-fit:contain!important;
         border:0!important;box-shadow:none!important;background:transparent!important
       }
       @media(max-width:720px), (pointer:coarse) and (max-aspect-ratio:2/3){
         html.hhh-detail-masthead #hhh-project{padding-top:var(--hhh-detail-pad-top,61px)!important}
         html.hhh-detail-masthead #hhh-project .hhh-shared-header{min-height:61px!important;height:61px!important;padding:0 18px!important;gap:0!important}
         html.hhh-detail-masthead #hhh-project .hhh-shared-brand{font-size:24px!important}
         html.hhh-detail-masthead #hhh-project .hhh-detail-menu-links{padding:12px 18px!important}
       }
     `;document.head.appendChild(style);
   }
   if(figure)figure.classList.add("hhh-full-bleed");
   function align(){
     const top=project.getBoundingClientRect().top+window.scrollY;
     const remaining=header.getBoundingClientRect().height-top;
     if(!Number.isFinite(remaining))return;
     project.style.setProperty("--hhh-detail-pad-top",Math.max(0,remaining)+"px");
     project.style.setProperty("--hhh-detail-image-top",Math.min(0,remaining)+"px");
     if(figure){
       figure.style.setProperty("--hhh-detail-image-left","0px");
       const left=figure.getBoundingClientRect().left;
       figure.style.setProperty("--hhh-detail-image-left",(-left)+"px");
       figure.style.setProperty("--hhh-detail-image-width",document.documentElement.clientWidth+"px");
     }
   }
   align();window.addEventListener("resize",align,{passive:true});
   window.addEventListener("load",align,{once:true});
   if("ResizeObserver" in window)new ResizeObserver(align).observe(header);
 }
 if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init,{once:true});else init();
})();

/* HHH home and detail: common footer alignment; native form unchanged. */
(function(){
 "use strict";
 if(location.hostname.toLowerCase().split(".")[0]!=="hhharch")return;
 const home=location.pathname==="/";
 function init(){
   const project=document.getElementById("hhh-project");
   const contact=document.querySelector("#ContactForm1");
   const map=document.querySelector("#hhh-contact-location");
   const footerTable=map&&map.closest("table.section-columns.columns-2");
   const twoColumn=!!(footerTable&&contact&&footerTable.contains(contact)&&map.closest("td")!==contact.closest("td"));
   if(!home&&project){
     if(twoColumn){
       footerTable.style.setProperty("display","none","important");
     }else{
       const mapWidget=map&&map.closest(".widget");
       if(mapWidget)mapWidget.style.setProperty("display","none","important");
       if(contact)contact.style.setProperty("display","none","important");
     }
     return;
   }
   if(!contact||(!home&&!project)||(home&&!twoColumn))return;
   const reference=home?document.querySelector("#hhh-office-demo .container"):(project.querySelector(".hp-meta-list,.hp-meta,.hp-body")||project);
   if(!reference)return;
   if(twoColumn){
     footerTable.classList.add("hhh-detail-contact-two-column");
     if(!document.getElementById("hhh-detail-contact-two-column-css")){
       const style=document.createElement("style");
       style.id="hhh-detail-contact-two-column-css";
       style.textContent=`
         html:is(.hhh-detail-masthead,.hhh-reference-home) .hhh-detail-contact-two-column{width:var(--hhh-detail-footer-width,100%)!important;max-width:100%!important;table-layout:fixed;position:relative;margin:0 auto!important;box-sizing:border-box!important}
         html:is(.hhh-detail-masthead,.hhh-reference-home) .hhh-detail-contact-two-column td.columns-cell{width:50%!important;vertical-align:top!important;box-sizing:border-box!important;padding:0!important}
         html:is(.hhh-detail-masthead,.hhh-reference-home) .hhh-detail-contact-two-column #footer-2-1{margin:0 22px 0 0!important;padding:0!important}
         html:is(.hhh-detail-masthead,.hhh-reference-home) .hhh-detail-contact-two-column #footer-2-2{margin:0 0 0 22px!important;padding:0!important}
         html:is(.hhh-detail-masthead,.hhh-reference-home) .hhh-detail-contact-two-column #HTML2:has(#hhh-contact-location),html:is(.hhh-detail-masthead,.hhh-reference-home) .hhh-detail-contact-two-column #ContactForm1{width:100%!important;max-width:100%!important;min-width:0!important;margin:0!important;padding:0!important;left:0!important;box-sizing:border-box!important}
         html:is(.hhh-detail-masthead,.hhh-reference-home) .hhh-detail-contact-two-column #HTML2:has(#hhh-contact-location)>h2.title,html:is(.hhh-detail-masthead,.hhh-reference-home) .hhh-detail-contact-two-column #ContactForm1>h2.title{font-family:inherit!important;font-size:13px!important;font-weight:700!important;letter-spacing:.12em!important;line-height:normal!important;text-transform:uppercase!important;color:#666!important;margin:0 0 13px!important;padding:0!important}
         html:is(.hhh-detail-masthead,.hhh-reference-home) .hhh-detail-contact-two-column #hhh-contact-location{width:100%!important;max-width:100%!important;min-width:0!important}
         @media(max-width:599px), (max-width:720px) and (max-aspect-ratio:3/4){
           html:is(.hhh-detail-masthead,.hhh-reference-home) .hhh-detail-contact-two-column,html:is(.hhh-detail-masthead,.hhh-reference-home) .hhh-detail-contact-two-column>tbody,html:is(.hhh-detail-masthead,.hhh-reference-home) .hhh-detail-contact-two-column>tbody>tr,html:is(.hhh-detail-masthead,.hhh-reference-home) .hhh-detail-contact-two-column td.columns-cell{display:block!important}
           html:is(.hhh-detail-masthead,.hhh-reference-home) .hhh-detail-contact-two-column td.columns-cell{width:100%!important}
           html:is(.hhh-detail-masthead,.hhh-reference-home) .hhh-detail-contact-two-column #footer-2-1{margin:0!important}
           html:is(.hhh-detail-masthead,.hhh-reference-home) .hhh-detail-contact-two-column #footer-2-2{margin:28px 0 0!important}
           html:is(.hhh-detail-masthead,.hhh-reference-home) .hhh-detail-contact-two-column #HTML2:has(#hhh-contact-location)>h2.title,html:is(.hhh-detail-masthead,.hhh-reference-home) .hhh-detail-contact-two-column #ContactForm1>h2.title{font-size:14px!important}
         }
       `;document.head.appendChild(style);
     }
   }
   if(!twoColumn&&!document.getElementById("hhh-detail-contact-align-css")){
     const st=document.createElement("style");st.id="hhh-detail-contact-align-css";st.textContent=`
       html.hhh-detail-masthead #footer-1 #ContactForm1{
         position:relative!important;width:var(--hhh-detail-contact-width,90%)!important;max-width:none!important;
         box-sizing:border-box!important;margin-left:auto!important;margin-right:auto!important;
         padding-left:0!important;padding-right:0!important
       }
     `;document.head.appendChild(st);
   }
   function align(){
     const rect=reference.getBoundingClientRect(),cs=getComputedStyle(reference);
     const left=rect.left+parseFloat(cs.paddingLeft)+parseFloat(cs.borderLeftWidth||0);
     const right=rect.right-parseFloat(cs.paddingRight)-parseFloat(cs.borderRightWidth||0);
     if(!(right>left))return;
     if(twoColumn){
       contact.style.removeProperty("--hhh-detail-contact-width");
       contact.style.removeProperty("left");
       footerTable.style.setProperty("--hhh-detail-footer-width",(right-left)+"px");
       footerTable.style.setProperty("left","0px","important");
       footerTable.style.setProperty("left",(left-footerTable.getBoundingClientRect().left)+"px","important");
       const frame=map.querySelector(".hhh-map-wrap iframe");
       const send=contact.querySelector("#ContactForm1_contact-form-submit");
       if(frame&&send){
         if(getComputedStyle(map.closest("td")).display!=="table-cell"){
           frame.style.removeProperty("height");
         }else{
           const mapRect=frame.getBoundingClientRect(),sendRect=send.getBoundingClientRect();
           const height=sendRect.bottom-mapRect.top;
           if(mapRect.width>0&&sendRect.height>0&&height>0){
             const nextHeight=height.toFixed(3)+"px";
             if(frame.style.getPropertyValue("height")!==nextHeight)frame.style.setProperty("height",nextHeight,"important");
           }
         }
       }
       return;
     }
     contact.style.setProperty("--hhh-detail-contact-width",(right-left)+"px");
     contact.style.setProperty("left","0px","important");
     contact.style.setProperty("left",(left-contact.getBoundingClientRect().left)+"px","important");
   }
   align();requestAnimationFrame(align);window.addEventListener("resize",align,{passive:true});
   window.addEventListener("load",align,{once:true});
   if("ResizeObserver" in window){const observer=new ResizeObserver(align);observer.observe(reference);if(twoColumn)observer.observe(contact);}
 }
 if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init,{once:true});else init();
})();

/* Detail: close measured mobile top gap and align native comments to metadata edges. */
(function(){
 "use strict";
 if(location.hostname.toLowerCase().split(".")[0]!=="hhharch"||location.pathname==="/")return;
 function init(){
  const project=document.getElementById("hhh-project");
  if(!project)return;
  const header=project.querySelector(".hhh-shared-header");
  const figure=project.querySelector(".hp-main.hhh-full-bleed");
  const reference=project.querySelector(".hp-meta-list,.hp-meta,.hp-body")||project;
  const comments=document.getElementById("comments");
  if(!header)return;
  if(!document.getElementById("hhh-detail-exact-alignment-css")){
   const style=document.createElement("style");style.id="hhh-detail-exact-alignment-css";style.textContent=`
    html.hhh-detail-masthead #hhh-project.hhh-detail-image-first .hp-body{padding-top:0!important}
    html.hhh-detail-masthead #Blog1 #comments{
     width:var(--hhh-detail-comments-width,100%)!important;max-width:none!important;
     padding-left:0!important;padding-right:0!important;box-sizing:border-box!important;
     margin-left:auto!important;margin-right:auto!important;position:relative!important
    }
    html.hhh-detail-masthead #Blog1 #comment-editor{width:100%!important;max-width:100%!important;box-sizing:border-box!important}
   `;document.head.appendChild(style);
  }
  function align(){
   if(figure&&project.classList.contains("hhh-detail-image-first")){
    const image=figure.querySelector("img");
    if(image){
     const gap=image.getBoundingClientRect().top+window.scrollY-header.getBoundingClientRect().bottom;
     if(Number.isFinite(gap)&&Math.abs(gap)>0.5){
      const current=parseFloat(getComputedStyle(project).marginTop)||0;
      project.style.setProperty("margin-top",(current-gap)+"px","important");
     }
    }
   }
   if(comments){
    const rect=reference.getBoundingClientRect(),cs=getComputedStyle(reference);
    const left=rect.left+parseFloat(cs.paddingLeft)+parseFloat(cs.borderLeftWidth||0);
    const right=rect.right-parseFloat(cs.paddingRight)-parseFloat(cs.borderRightWidth||0);
    if(right>left){
     comments.style.setProperty("--hhh-detail-comments-width",(right-left)+"px");
     comments.style.setProperty("left","0px","important");
     comments.style.setProperty("left",(left-comments.getBoundingClientRect().left)+"px","important");
    }
   }
  }
  function schedule(){requestAnimationFrame(align)}
  schedule();window.addEventListener("resize",schedule,{passive:true});
  window.addEventListener("load",schedule,{once:true});
  if("ResizeObserver" in window)new ResizeObserver(schedule).observe(header);
 }
 if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init,{once:true});else init();
})();

/* HHH home: use the shared mobile breakpoint for the existing gadget styles.
   No replacement of the home gadget or content is required. */
(function(){
 "use strict";
 if(location.hostname.toLowerCase().split(".")[0]!=="hhharch"||location.pathname!=="/")return;
 const mobile="(max-width:720px), (pointer:coarse) and (max-aspect-ratio:2/3)";
 const desktop="(min-width:721px) and (pointer:fine), (min-width:721px) and (pointer:none), (min-width:721px) and (aspect-ratio > 2/3)";
 function apply(){
  if(!document.getElementById("hhh-office-demo"))return;
  for(const style of document.querySelectorAll("style")){
   const source=style.textContent;
   if(!source.includes("hhh-office-demo")&&!source.includes("hhh-reference-home"))continue;
   if(!style.sheet)continue;
   for(const rule of style.sheet.cssRules){
    if(rule.type!==CSSRule.MEDIA_RULE)continue;
    const condition=rule.media.mediaText.replace(/\s+/g,"").toLowerCase();
    if(condition==="(max-width:720px)")rule.media.mediaText=mobile;
    else if(condition==="(min-width:721px)")rule.media.mediaText=desktop;
   }
  }
 }
 if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",apply,{once:true});else apply();
})();

/* HHH external blogs — same HHH masthead and native lower controls, without changing posts or sidebar. */
(function(){
  "use strict";
  if(!new Set(["hharchdesign","hharchlesson","hharchstudy","hharchelements","hharchug","hhinnc","hhincs"]).has(location.hostname.toLowerCase().split(".")[0]))return;
  function init(){
    const slot=document.querySelector("[data-hhh-header]");
    const head=slot&&slot.querySelector(".hhh-shared-header");
    if(!head||document.documentElement.classList.contains("hhh-arc-design"))return;
    document.documentElement.classList.add("hhh-arc-design");
    document.documentElement.style.setProperty("--hhh-arc-font",getComputedStyle(document.body).fontFamily);
    const style=document.createElement("style");
    style.id="hhh-arc-design-css";
    style.textContent=`
      html.hhh-arc-design{--hhh-arc-height:76px;--hhh-arc-side:max(clamp(22px,5vw,82px),calc((100vw - 1500px)/2 + clamp(22px,5vw,82px)))}
      html.hhh-arc-design .content-inner{padding-top:0!important}
      html.hhh-arc-design .tabs-outer,html.hhh-arc-design .tabs-inner,html.hhh-arc-design #crosscol,html.hhh-arc-design #crosscol>.widget.HTML{margin:0!important;padding:0!important;border:0!important;background:none!important}
      html.hhh-arc-design [data-hhh-header]{width:100%;max-width:none;margin:0;padding:0;height:var(--hhh-arc-height);min-height:var(--hhh-arc-height);box-sizing:border-box}
      html.hhh-arc-design .hhh-arc-header{position:fixed!important;top:0!important;left:0!important;right:0!important;width:100%!important;max-width:none!important;height:var(--hhh-arc-height)!important;min-height:var(--hhh-arc-height)!important;padding:0 var(--hhh-arc-side)!important;display:flex!important;align-items:center!important;justify-content:space-between!important;gap:22px!important;flex-wrap:nowrap!important;border-bottom:1px solid #dedede!important;background:#fff!important;font-family:var(--hhh-arc-font,inherit)!important;z-index:9980!important;box-sizing:border-box!important}
      html.hhh-arc-design .hhh-arc-header .hhh-shared-brand{font-family:inherit!important;font-size:26px!important;font-weight:700!important;letter-spacing:-.055em!important;white-space:nowrap!important}
      html.hhh-arc-design .hhh-arc-header .hhh-shared-brand small{display:none!important}
      html.hhh-arc-design .hhh-arc-header .hhh-shared-nav{font-family:inherit!important;font-size:13px!important;letter-spacing:.035em!important;font-weight:600!important;gap:clamp(17px,2.5vw,40px)!important;margin:0!important;flex-wrap:nowrap!important}
      html.hhh-arc-design .hhh-arc-header .hhh-shared-personal{border:0!important;padding-left:0!important;opacity:.35}
      html.hhh-arc-design .hhh-arc-menu{display:none}
      html.hhh-arc-design #blog-pager{background:none!important;border:0!important;font-family:inherit!important;font-size:13px!important;color:#777!important}
      html.hhh-arc-design #blog-pager a{color:#777!important;text-decoration:none!important}
      html.hhh-arc-design #blog-pager a:hover{text-decoration:underline!important}
      html.hhh-arc-design #blog-pager .home-link{display:none!important}
      html.hhh-arc-design #Blog1 #comments,html.hhh-arc-design #Blog1 #comments h4,html.hhh-arc-design #Blog1 #comment-post-message{font-family:inherit!important;font-weight:400!important;font-size:13px!important;color:#777!important}
      html.hhh-arc-design .footer-outer{border-top:0!important}
      html.hhh-arc-design .footer-inner,html.hhh-arc-design #Attribution1 .widget-content,html.hhh-arc-design #Blog1 .feed-links{font-family:inherit!important;font-size:12px!important;color:#888!important;text-align:center!important}
      html.hhh-arc-design #Attribution1 a:not(.hhh-subscribe){color:#777!important}
      html.hhh-arc-design #Blog1 .hhh-arc-post-divider .post{margin-bottom:16px!important}
       html.hhh-arc-design #Blog1 .hhh-arc-post-divider{border-bottom:1px dotted #ccc!important;border-image:repeating-linear-gradient(to right,#ccc 0 2px,transparent 2px 5px) 1!important}

      html.hhh-arc-design:has(.hhh-subscribe) #Blog1 .blog-feeds{display:none!important}
      @media(min-width:721px) and (max-width:1100px){
        html.hhh-arc-design,html.hhh-arc-design body{min-width:0!important;max-width:100%!important;width:100%!important;margin:0!important}
        html.hhh-arc-design .content-outer,html.hhh-arc-design .content-inner,html.hhh-arc-design .main-outer,html.hhh-arc-design .main-inner{min-width:0!important;max-width:100%!important;box-sizing:border-box!important}
        html.hhh-arc-design .content-outer{width:100%!important;margin:0 auto!important}
        html.hhh-arc-design .main-inner .columns{min-width:0!important;box-sizing:border-box!important}
        html.hhh-arc-design .main-inner .columns-inner,html.hhh-arc-design .main-inner .column-center-outer,html.hhh-arc-design .main-inner .column-center-inner,html.hhh-arc-design #main,html.hhh-arc-design #Blog1,html.hhh-arc-design #Blog1 .post-body{min-width:0!important;max-width:100%!important;box-sizing:border-box!important;overflow-wrap:anywhere}
        html.hhh-arc-design #Blog1 .post-body img,html.hhh-arc-design #Blog1 .post-body iframe{max-width:100%!important;height:auto!important}
      }

      html.hhh-arc-design #Blog1 .post-footer{background-color:#fafafa!important;background-image:none!important;border-bottom-color:#fafafa!important}
      html.hhh-arc-design #Blog1 .blog-posts .date-outer ~ .date-outer > h2.date-header{padding-top:16px!important}
      /* Date heading: no pill background, natural dark text. */
      html.hhh-arc-design #Blog1 h2.date-header,html.hhh-arc-design #Blog1 h2.date-header span{background:none!important;background-image:none!important;border:0!important;border-radius:0!important;box-shadow:none!important;text-shadow:none!important;color:#222!important}
      html.hhh-arc-design #Blog1 h2.date-header span{padding:0!important;font-family:inherit!important}
      /* Native Blogger search: visual match to Q fields and SEND button. */
      html.hhh-arc-design .widget.BlogSearch{width:90%!important;max-width:none!important;box-sizing:border-box!important;margin:24px auto!important;padding:0!important}
      html.hhh-arc-design .widget.BlogSearch>.title{display:none!important}
      html.hhh-arc-design .widget.BlogSearch .widget-content,html.hhh-arc-design .widget.BlogSearch form,html.hhh-arc-design .widget.BlogSearch table.gsc-search-box{width:100%!important;max-width:none!important;box-sizing:border-box!important;margin:0!important;padding:0!important;border-spacing:0!important;border-collapse:separate!important}
      html.hhh-arc-design .widget.BlogSearch :is(table.gsc-search-box,tbody,tr){display:flex!important;width:100%!important;align-items:center!important;box-sizing:border-box!important} html.hhh-arc-design .widget.BlogSearch td.gsc-input{width:auto!important;flex:1 1 0!important;min-width:0!important;padding:0 6px 0 0!important}
      html.hhh-arc-design .widget.BlogSearch td.gsc-search-button{flex:0 0 62px!important;width:62px!important;min-width:62px!important;max-width:62px!important;padding:0!important;vertical-align:middle!important}
      html.hhh-arc-design .widget.BlogSearch input.gsc-input{display:block!important;width:100%!important;min-width:0!important;max-width:none!important;height:30px!important;box-sizing:border-box!important;margin:0!important;padding:10px!important;border-radius:0!important;border:1px solid #f5f5f5!important;background:#f5f5f5!important;color:#222!important;box-shadow:none!important;font-family:inherit!important}
      html.hhh-arc-design .widget.BlogSearch input.gsc-input:focus-visible{outline:1px solid #777!important;outline-offset:2px}
      html.hhh-arc-design .widget.BlogSearch input.gsc-search-button{width:62px!important;min-width:62px!important;max-width:62px!important;min-height:30px!important;height:30px!important;line-height:28px!important;padding:0 4px!important;text-align:center!important;vertical-align:middle!important;box-sizing:border-box!important;appearance:none!important;background:#333!important;background-image:none!important;border:1px solid #333!important;border-radius:0!important;color:#fff!important;box-shadow:none!important;text-shadow:none!important;font-family:inherit!important;font-size:12px!important;font-weight:600!important;letter-spacing:.08em;margin:0!important;cursor:pointer}
      html.hhh-arc-design .widget.BlogSearch input.gsc-search-button:hover{background:#444!important;border-color:#444!important}
      html.hhh-arc-design .widget.BlogSearch input.gsc-search-button:focus-visible{outline:2px solid #777;outline-offset:3px}

      /* Match the HHH body side line; sidebar is 120% of its original 210px. */
      @media (min-width:721px) and (pointer:fine), (min-width:721px) and (pointer:none), (min-width:721px) and (aspect-ratio > 2/3){
        html.hhh-arc-design{--hhh-arc-sidebar:252px;--hhh-arc-body-side:clamp(22px,5vw,82px)}
        html.hhh-arc-design body{width:100%!important;max-width:none!important;min-width:0!important;margin:0!important;padding:0!important}
        html.hhh-arc-design .content-outer,html.hhh-arc-design .content-fauxcolumn-outer{width:100%!important;max-width:1500px!important;min-width:0!important;margin:0 auto!important;box-sizing:border-box!important}
        html.hhh-arc-design .content-inner{width:100%!important;max-width:none!important;min-width:0!important;padding:0 var(--hhh-arc-body-side)!important;box-sizing:border-box!important}
        html.hhh-arc-design .region-inner{width:100%!important;min-width:0!important;max-width:none!important;box-sizing:border-box!important}
        html.hhh-arc-design .main-outer{width:100%!important;max-width:100%!important;min-width:0!important;margin-left:0!important;margin-right:0!important;box-sizing:border-box!important}
        html.hhh-arc-design .main-inner .columns{padding-right:var(--hhh-arc-sidebar)!important;padding-left:0!important;width:100%!important;min-width:0!important;box-sizing:border-box!important}
        html.hhh-arc-design .main-inner .fauxcolumn-center-outer{right:var(--hhh-arc-sidebar)!important}
        html.hhh-arc-design .main-inner .fauxcolumn-right-outer{width:var(--hhh-arc-sidebar)!important}
        html.hhh-arc-design .main-inner .column-right-outer{width:var(--hhh-arc-sidebar)!important;min-width:0!important;margin-right:calc(-1 * var(--hhh-arc-sidebar))!important}
        html.hhh-arc-design .main-inner .column-center-inner #main{margin-left:0!important}
        html.hhh-arc-design #Blog1{margin-left:0!important;margin-right:18px!important}
        html.hhh-arc-design #sidebar-right-1{margin-right:0!important}
      }
      @media(max-width:900px){html.hhh-arc-design .hhh-arc-header .hhh-shared-nav{gap:15px!important}}
      @media(max-width:720px), (pointer:coarse) and (max-aspect-ratio:2/3){
        html.hhh-arc-design{--hhh-arc-height:61px;--hhh-arc-side:18px}
        html.hhh-arc-design .content-inner{padding:0 18px 10px!important}
        html.hhh-arc-design #Blog1 .post-body{width:100%!important;max-width:100%!important;min-width:0!important;box-sizing:border-box!important;overflow-x:auto!important;overflow-wrap:anywhere!important}
        html.hhh-arc-design .content-fauxcolumn-outer{width:100%!important;min-width:0!important;max-width:100%!important}
        html.hhh-arc-design #Blog1 .post-body div:has(>table),html.hhh-arc-design #Blog1 .post-body .Fv6NCb,html.hhh-arc-design #Blog1 .post-body div[style*="overflow-x: auto"]{max-width:100%!important;box-sizing:border-box!important;overflow-x:auto!important}
        html.hhh-arc-design .hhh-arc-header{gap:0!important;width:100dvw!important;max-width:100dvw!important}
        html.hhh-arc-design .hhh-arc-header .hhh-shared-brand{font-size:24px!important}
        html.hhh-arc-design .hhh-arc-header>nav.hhh-shared-nav{display:none!important}
        html.hhh-arc-design .hhh-arc-menu{display:block;position:static}
        html.hhh-arc-design .hhh-arc-menu>summary{display:flex;align-items:center;gap:10px;height:44px;list-style:none;cursor:pointer;font:600 12px/1.6 inherit;letter-spacing:.09em}
        html.hhh-arc-design .hhh-arc-menu>summary::-webkit-details-marker{display:none}
        html.hhh-arc-design .hhh-arc-icon{width:18px;display:grid;gap:5px}
        html.hhh-arc-design .hhh-arc-icon i{display:block;height:1px;background:#222}
        html.hhh-arc-design .hhh-arc-menu[open] .hhh-arc-icon i:first-child{transform:translateY(3px) rotate(45deg)}
        html.hhh-arc-design .hhh-arc-menu[open] .hhh-arc-icon i:last-child{transform:translateY(-3px) rotate(-45deg)}
        html.hhh-arc-design .hhh-arc-menu-links{position:absolute;left:0;right:0;top:60px;background:#fff;border-bottom:1px solid #ddd;padding:12px 18px;display:flex;flex-direction:column;text-align:right;z-index:50}
        html.hhh-arc-design .hhh-arc-menu:not([open]) .hhh-arc-menu-links{display:none}
        html.hhh-arc-design .hhh-arc-menu-links a{display:block;padding:12px 0;border-bottom:1px dotted #ccc;border-image:repeating-linear-gradient(to right,#ccc 0 2px,transparent 2px 5px) 1;font-family:inherit;font-size:13px;font-weight:600;line-height:1.6;letter-spacing:.035em}
        html.hhh-arc-design .hhh-arc-menu-links a:last-child{border:0;opacity:.35}
      }
    `.replace("font:600 12px/1.6 inherit","font-family:inherit;font-size:12px;font-weight:600;line-height:1.6");
    document.head.append(style);
    head.classList.add("hhh-arc-header");
    const nav=head.querySelector(".hhh-shared-nav");
    if(nav){
      const menu=document.createElement("details");menu.className="hhh-arc-menu";
      const summary=document.createElement("summary");summary.textContent="MENU";
      const icon=document.createElement("span");icon.className="hhh-arc-icon";icon.setAttribute("aria-hidden","true");icon.append(document.createElement("i"),document.createElement("i"));summary.append(icon);
      const links=document.createElement("nav");links.className="hhh-arc-menu-links";links.setAttribute("aria-label","모바일 메뉴");
      Array.from(nav.querySelectorAll("a")).forEach(a=>links.append(a.cloneNode(true)));
      menu.append(summary,links);head.append(menu);
      links.addEventListener("click",e=>{if(e.target.closest("a"))menu.open=false});
      document.addEventListener("keydown",e=>{if(e.key==="Escape")menu.open=false});
      document.addEventListener("click",e=>{if(menu.open&&!head.contains(e.target))menu.open=false});
    }
    document.querySelectorAll(".widget.BlogSearch input.gsc-search-button[type=submit]").forEach(b=>{b.value="SEARCH"});
    // Move mounted masthead out of Blogger's fixed-width wrapper; keep reserved height.
    document.body.prepend(head);
    // Keep existing post content and widgets; use the same dotted separator between posts only.
    const posts=Array.from(document.querySelectorAll("#Blog1 .blog-posts .post-outer"));
    posts.forEach(p=>p.classList.toggle("hhh-arc-post-divider",!!p.querySelector(".post-footer")));
  }
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init,{once:true});else init();
})();

/* Common mobile typography — keep desktop and brand scale unchanged. */
(function(){
 "use strict";
 if(!new Set(["hhharch","hharchdesign","hharchlesson","hharchstudy","hharchelements","hharchug","hhinnc","hhincs"]).has(location.hostname.toLowerCase().split(".")[0]))return;
 function init(){
  if(document.getElementById("hhh-mobile-type-css"))return;
  const style=document.createElement("style");style.id="hhh-mobile-type-css";style.textContent=`
   @media(max-width:720px), (pointer:coarse) and (max-aspect-ratio:2/3){
    html.hhh-mobile-type body{font-size:15px!important;line-height:1.65!important}
    html.hhh-mobile-type #hhh-office-demo .hero-copy{font-size:16px!important}
    html.hhh-mobile-type #hhh-office-demo :is(.section-name,.eyebrow){font-size:14px!important}
    html.hhh-mobile-type #hhh-office-demo :is(.section-sub,.meta,.credit,.note){font-size:14px!important}
    html.hhh-mobile-type #hhh-office-demo .project .title,html.hhh-mobile-type #hhh-office-demo .hero-project-info .title{font-size:18px!important}
    html.hhh-mobile-type #hhh-office-demo .hero-project-info :is(.meta,.credit){font-size:14px!important}
    html.hhh-mobile-type #hhh-office-demo :is(.research-copy,.about-body,.about-copy){font-size:15px!important}
    html.hhh-mobile-type #hhh-office-demo .index-links a{font-size:16px!important}
    html.hhh-mobile-type #hhh-office-demo .index-links small{font-size:14px!important}
    html.hhh-mobile-type #hhh-office-demo .hhh-reference-menu summary,html.hhh-mobile-type .hhh-arc-header .hhh-arc-menu>summary,html.hhh-mobile-type .hhh-detail-mobile-menu>summary{font-size:13px!important}
    html.hhh-mobile-type #hhh-office-demo .hhh-reference-menu-links a,html.hhh-mobile-type .hhh-arc-header .hhh-arc-menu-links a,html.hhh-mobile-type .hhh-detail-mobile-menu .hhh-detail-menu-links a{font-size:15px!important}
    html.hhh-mobile-type #hhh-project .hp-meta-list{font-size:15px!important}
    html.hhh-mobile-type #hhh-project .hp-body p{font-size:16px!important}
    html.hhh-mobile-type #hhh-project figcaption{font-size:14px!important}
    html.hhh-mobile-type #Blog1 .post-body{font-size:15px!important;line-height:1.65!important}
    html.hhh-mobile-type #Blog1 h3.post-title,html.hhh-mobile-type #Blog1 h3.post-title a{font-size:16px!important}
    html.hhh-mobile-type #Blog1 h2.date-header,html.hhh-mobile-type #Blog1 h2.date-header span{font-size:13px!important}
    html.hhh-mobile-type #Blog1 .comment-link,html.hhh-mobile-type #Blog1 .post-footer,html.hhh-mobile-type #Blog1 #comments,html.hhh-mobile-type #Blog1 #comments h4{font-size:13px!important;line-height:1.6!important}
    html.hhh-mobile-type #Blog1::before,html.hhh-mobile-type #ContactForm1 .title{font-size:14px!important}
    html.hhh-mobile-type .footer-inner,html.hhh-mobile-type #Attribution1 .widget-content{font-size:13px!important}
    html.hhh-mobile-type .widget.ContactForm form,html.hhh-mobile-type .widget.ContactForm :is(input.contact-form-name,input.contact-form-email,textarea.contact-form-email-message),html.hhh-mobile-type .widget.BlogSearch input.gsc-input{font-size:15px!important}
    html.hhh-mobile-type .widget.ContactForm .contact-form-button-submit,html.hhh-mobile-type .widget.BlogSearch input.gsc-search-button{font-size:13px!important}
    html.hhh-mobile-type #hhh-mobile-sidebar-menu>summary{font-size:14px!important}
    html.hhh-mobile-type #sidebar-right-1 font[style*="vmin"]{font-size:14px!important}
   }
  `;document.documentElement.classList.add("hhh-mobile-type");document.head.append(style)
 }
 if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init,{once:true});else init();
})();

/* Subscribe: text-only, gentle attention cue when visible. */
(function(){
  function init(){
    const selector=".widget.Attribution .hhh-subscribe";
    const links=[...document.querySelectorAll(selector)];
    if(!links.length)return;
    if(!document.getElementById("hhh-subscribe-glow")){
      const style=document.createElement("style");style.id="hhh-subscribe-glow";
      style.textContent=`
      .widget.Attribution .hhh-subscribe{background:transparent!important;color:#333;font-weight:600!important;text-decoration:none!important;transition:color .25s,text-shadow .25s}
      .widget.Attribution .hhh-subscribe:hover,.widget.Attribution .hhh-subscribe:focus-visible{color:#0069d9!important;text-shadow:none}
      .widget.Attribution .hhh-subscribe.hh-subscribe-glow-active{animation:hhh-subscribe-glint 1.8s ease-in-out infinite}
      @keyframes hhh-subscribe-glint{0%,18%,100%{color:#111;text-shadow:none}40%,65%{color:#0069d9;text-shadow:none}}
      @media(prefers-reduced-motion:reduce){.widget.Attribution .hhh-subscribe{animation:none!important;transition:none!important}}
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

/* Narrow-phone type floor for legacy inline HTML embedded in HHH posts. */
(function(){
 function init(){
  if(!document.documentElement.classList.contains("hhh-mobile-type"))return;
  if(document.getElementById("hhh-mobile-inline-font-css"))return;
  const style=document.createElement("style");style.id="hhh-mobile-inline-font-css";
  style.textContent=`@media(max-width:720px), (pointer:coarse) and (max-aspect-ratio:2/3){
   html.hhh-mobile-type #Blog1 .post-body .hhh-mobile-small-ink,
   html.hhh-mobile-type #hhh-office-demo .hhh-mobile-small-ink,
   html.hhh-mobile-type #hhh-project .hhh-mobile-small-ink{font-size:14px!important;line-height:1.55!important}
  }`;document.head.append(style);
  const mobile=matchMedia("(max-width:720px), (pointer:coarse) and (max-aspect-ratio:2/3)");
  const savedInline=new Map();
  function apply(){
    if(!mobile.matches){for(const [e,v] of savedInline){e.style.setProperty("font-size",v[0],v[1]);if(!v[0])e.style.removeProperty("font-size")}savedInline.clear();return;}
    const q="#Blog1 .post-body, #hhh-office-demo, #hhh-project";
    for(const root of document.querySelectorAll(q)){
      for(const e of root.querySelectorAll("div,span,font,small,p,b,strong,em,a,li,td,th,figcaption,label,summary")){
        if(e.closest("svg,canvas,button,[aria-hidden='true'],script,style,.hhh-arc-header")||!e.checkVisibility())continue;
        if(!Array.from(e.childNodes).some(n=>n.nodeType===3&&n.textContent.trim().length>1))continue;
        const minimum=14;if(parseFloat(getComputedStyle(e).fontSize)<minimum){e.classList.add("hhh-mobile-small-ink");if(parseFloat(getComputedStyle(e).fontSize)<minimum){if(!savedInline.has(e))savedInline.set(e,[e.style.getPropertyValue("font-size"),e.style.getPropertyPriority("font-size")]);e.style.setProperty("font-size",minimum+"px","important")}}
      }
    }
  }
  apply();window.addEventListener("load",apply,{once:true});
  if(mobile.addEventListener)mobile.addEventListener("change",apply);else mobile.addListener(apply);
 }
 if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init,{once:true});else init();
})();

/* Blogger post images: remove template frame, preserve media and placement. */
(function(){
 function init(){
  if(!document.documentElement.classList.contains("hhh-mobile-type")||document.getElementById("hhh-mobile-type-frameless-images"))return;
  const style=document.createElement("style");style.id="hhh-mobile-type-frameless-images";
  style.textContent=`html.hhh-mobile-type #Blog1 .post-body img{padding:0!important;border:0!important;box-shadow:none!important;-webkit-box-shadow:none!important;background:transparent!important;background-image:none!important}`;
  document.head.append(style);
 }
 if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init,{once:true});else init();
})();

/* Journal: repeat the same dotted separator beneath every post's comment footer. */
(function(){
 function init(){
  if(location.hostname.toLowerCase().split(".")[0]!=="hhharch"||location.pathname!=="/")return;
  if(document.getElementById("hhh-journal-footer-divider-css"))return;
  const st=document.createElement("style");st.id="hhh-journal-footer-divider-css";
  st.textContent=`html.hhh-reference-home #Blog1 .blog-posts .post-outer:has(.post-footer){border-bottom:1px dotted #ccc!important;border-image:repeating-linear-gradient(to right,#ccc 0 2px,transparent 2px 5px) 1!important}
  html.hhh-reference-home #Blog1 .blog-posts .post-outer:has(.post-footer) .post{margin-bottom:16px!important}`;
  document.head.append(st);
 }
 if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init,{once:true});else init();
})();

/* Unfolded touch display: keep body and sidebar balanced. */
(function(){const apply=()=>{const el=document.createElement("style");el.textContent="@media (min-width:721px) and (max-width:1100px) and (pointer:coarse) and (min-aspect-ratio:2/3){html.hhh-arc-design{--hhh-arc-sidebar:clamp(180px,26vw,252px)!important}}";document.head.append(el)};if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",apply,{once:true});else apply()})();
