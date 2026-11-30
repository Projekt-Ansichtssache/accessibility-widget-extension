"use strict";(()=>{var L=(t,e,n)=>()=>{if(n)throw n[0];try{return t&&(e=t(t=0)),e}catch(i){throw n=[i],i}};var At=(t,e)=>()=>{try{return e||t((e={exports:{}}).exports,e),e.exports}catch(n){throw e=0,n}};var M,y,ye,xe,K=L(()=>{"use strict";M={storageKey:"a11y-widget-state",widgetId:"a11y-widget-root",textSelectors:"p, li, blockquote, figcaption, td, th"},y={language:"auto",widgetTheme:"system",profile:null,contrast:"normal",textSize:100,lineHeight:100,letterSpacing:100,textAlign:"standard",linkHighlight:!1,headingHighlight:!1,focusMode:!1,reduceDistractions:!1,hideDistractions:!1,bionicReading:!1,wordSpacing:100,readingFont:"system",constrainLineWidth:!1,highlightParagraph:!1,highlightSentence:!1,grayscale:!1,readingRuler:!1,rulerMovement:"snap",readingProgress:!1,readingMagnifier:!1,speechRate:1,readingTime:!1,pomodoroEnabled:!1,pomodoroMinutes:25,breakMinutes:5,timerSound:!1,summaryMode:!1,collapseLongParagraphs:!1,colorTheme:"normal",reducedSaturation:!1,calmNotifications:!0,rulerHeight:100},ye={textSize:{step:10,min:60,max:400},lineHeight:{step:10,min:60,max:200},letterSpacing:{step:5,min:50,max:200}},xe=["vision","dyslexie","adhs","motor","kognitiv","epilepsie"]});function Se(t){window.addEventListener(ve,t)}function we(){window.dispatchEvent(new Event(ve))}var ve,oe=L(()=>{"use strict";ve="a11y-motion-preference-change"});function q(t){if(t==="de"||t==="en")return t;let e=navigator.languages?.length?navigator.languages:[navigator.language];for(let n of e||[]){let i=String(n||"").toLowerCase();if(i.startsWith("de"))return"de";if(i.startsWith("en"))return"en"}return"de"}function re(t){document.documentElement.lang=t}var J=L(()=>{"use strict"});function ke(){try{let t=localStorage.getItem(M.storageKey);return t?JSON.parse(t):null}catch{return null}}function se(t){try{return localStorage.setItem(M.storageKey,JSON.stringify(t)),!0}catch{return!1}}var Te=L(()=>{"use strict";K()});var G,Ee,le=L(()=>{"use strict";G={vision:{textSize:150,lineHeight:130,letterSpacing:105,contrast:"high",linkHighlight:!0,headingHighlight:!0,readingFont:"atkinson",constrainLineWidth:!0},adhs:{focusMode:!0,readingRuler:!0,reduceDistractions:!0,hideDistractions:!1,bionicReading:!1,lineHeight:130,letterSpacing:100,wordSpacing:100,textAlign:"left",highlightParagraph:!1,highlightSentence:!1,readingProgress:!0,readingTime:!1,summaryMode:!1,collapseLongParagraphs:!1,constrainLineWidth:!1,readingFont:"system",pomodoroEnabled:!1,rulerHeight:100,colorTheme:"normal",reducedSaturation:!1,grayscale:!1,calmNotifications:!0},dyslexie:{readingFont:"opendyslexic",textSize:110,lineHeight:120,letterSpacing:110,wordSpacing:105,textAlign:"left",readingRuler:!0,focusMode:!1,constrainLineWidth:!1,colorTheme:"cream"},kognitiv:{readingFont:"atkinson",textSize:110,lineHeight:130,letterSpacing:105,wordSpacing:105,textAlign:"left",constrainLineWidth:!0,reduceDistractions:!0,calmNotifications:!0}},Ee=[{textSize:120,lineHeight:170,letterSpacing:160,wordSpacing:150,constrainLineWidth:!1},{textSize:115,lineHeight:150,letterSpacing:115,wordSpacing:110,constrainLineWidth:!0}]});function I(t,e,n){return typeof t=="string"&&e.includes(t)?t:n}function Rt(t,e){return typeof t=="string"&&e.includes(t)?t:null}function D(t,e){return typeof t=="number"&&Number.isFinite(t)?t:typeof t=="string"&&t.trim()!==""&&Number.isFinite(Number(t))?Number(t):e}function A(t,e){return typeof t=="boolean"?t:e}function Ct(t){let e=typeof t=="object"&&t!==null?t:{};return{language:I(e.language,["auto","de","en"],y.language),widgetTheme:I(e.widgetTheme,["system","light","dark"],y.widgetTheme),profile:Rt(e.profile,xe),contrast:I(e.contrast,["normal","dark","light","high"],y.contrast),textSize:D(e.textSize,y.textSize),lineHeight:D(e.lineHeight,y.lineHeight),letterSpacing:D(e.letterSpacing,y.letterSpacing),textAlign:I(e.textAlign,["standard","left","center"],y.textAlign),linkHighlight:A(e.linkHighlight,y.linkHighlight),headingHighlight:A(e.headingHighlight,y.headingHighlight),focusMode:A(e.focusMode,y.focusMode),reduceDistractions:A(e.reduceDistractions,y.reduceDistractions),hideDistractions:A(e.hideDistractions,y.hideDistractions),bionicReading:A(e.bionicReading,y.bionicReading),wordSpacing:D(e.wordSpacing,y.wordSpacing),readingFont:I(e.readingFont,["system","atkinson","lexend","opendyslexic"],y.readingFont),constrainLineWidth:A(e.constrainLineWidth,y.constrainLineWidth),highlightParagraph:A(e.highlightParagraph,y.highlightParagraph),highlightSentence:A(e.highlightSentence,y.highlightSentence),grayscale:A(e.grayscale,y.grayscale),readingRuler:A(e.readingRuler,y.readingRuler),rulerMovement:I(e.rulerMovement,["snap","pointer"],y.rulerMovement),readingProgress:A(e.readingProgress,y.readingProgress),readingMagnifier:A(e.readingMagnifier,y.readingMagnifier),speechRate:D(e.speechRate,y.speechRate),readingTime:A(e.readingTime,y.readingTime),pomodoroEnabled:A(e.pomodoroEnabled,y.pomodoroEnabled),pomodoroMinutes:D(e.pomodoroMinutes,y.pomodoroMinutes),breakMinutes:D(e.breakMinutes,y.breakMinutes),timerSound:A(e.timerSound,y.timerSound),summaryMode:A(e.summaryMode,y.summaryMode),collapseLongParagraphs:A(e.collapseLongParagraphs,y.collapseLongParagraphs),colorTheme:I(e.colorTheme,["normal","soft","sepia","dark","cream","lightblue"],y.colorTheme),reducedSaturation:A(e.reducedSaturation,y.reducedSaturation),calmNotifications:A(e.calmNotifications,y.calmNotifications),rulerHeight:D(e.rulerHeight,y.rulerHeight)}}function Kt(t){let e=!1;if((t.rulerHeight<60||t.rulerHeight>240)&&(t.rulerHeight=Math.min(240,Math.max(60,t.rulerHeight)),e=!0),t.profile==="adhs"&&t.colorTheme==="soft"&&(t.colorTheme=y.colorTheme,e=!0),t.profile==="adhs"&&t.focusMode&&!t.readingRuler&&(t.readingRuler=!0,e=!0),t.profile==="dyslexie"){let n=t.readingFont===y.readingFont&&t.textSize===y.textSize&&t.lineHeight===y.lineHeight&&t.letterSpacing===y.letterSpacing&&t.wordSpacing===y.wordSpacing,i=Ee.some(a=>Object.entries(a).every(([r,o])=>t[r]===o));(n||i)&&(Object.assign(t,G.dyslexie),e=!0)}return e}function k(){return F}function W(t,e){F[t]=e}function de(t,e){if(!Object.prototype.hasOwnProperty.call(y,t))return;let n=t,i=F[n];typeof i=="number"&&typeof e=="number"&&Number.isFinite(e)?Object.assign(F,{[n]:e}):typeof i=="string"&&typeof e=="string"&&Object.assign(F,{[n]:e})}function Me(t){if(!Object.prototype.hasOwnProperty.call(y,t))return;let e=t;typeof F[e]=="boolean"&&Object.assign(F,{[e]:!F[e]})}function $e(){let t=ke();t!==null&&(F=Ct(t),Kt(F)&&se(F))}function He(t){Le=t}function Pe(){let t=se(F);Le?.(t)}function Ae(){F={...y}}var F,Le,Q=L(()=>{"use strict";K();Te();le();F={...y},Le=null});function zt(t){let e=t.effect;return!e||!("target"in e)?null:e.target instanceof Element?e.target:null}function Re(t,e){let n=new Map,i=new Set,a=new Map,r=null;function o(){let l=typeof window.matchMedia=="function"&&window.matchMedia("(prefers-reduced-motion: reduce)").matches;return t().profile==="epilepsie"||t().reduceDistractions||l}function d(){e()?.toggleAttribute("data-reduced-motion",o())}function c(l,u){let m=[];l instanceof Element&&l.matches(u)&&m.push(l);let w=l;return typeof w.querySelectorAll=="function"&&m.push(...w.querySelectorAll(u)),m}function f(l=document){if(!o()){n.forEach((u,m)=>{u&&m.isConnected&&m.setAttribute("autoplay","")}),n.clear();return}c(l,"video[autoplay]").forEach(u=>{u instanceof HTMLVideoElement&&(n.has(u)||n.set(u,u.hasAttribute("autoplay")),u.pause(),u.removeAttribute("autoplay"))})}function s(){if(!o()){r?.disconnect(),r=null;return}r||(r=new MutationObserver(l=>{o()&&l.forEach(u=>u.addedNodes.forEach(m=>{m.nodeType===Node.ELEMENT_NODE&&f(m)}))}),r.observe(document.documentElement,{childList:!0,subtree:!0}))}function b(){d(),f(),s()}function x(l){f(l)}function h(l){c(l,Ft).forEach(u=>{let m=u.swiper;m?.autoplay?.running&&!a.has(u)&&(m.autoplay.stop?.(),a.set(u,()=>m.autoplay?.start?.()));let w=window.jQuery;if(w?.fn?.slick&&w(u).hasClass("slick-initialized")&&!a.has(u)){let E=w(u).slick("getSlick");E?.slickPause&&(E.slickPause(),a.set(u,()=>E.slickPlay?.()))}}),document.getAnimations&&document.getAnimations().forEach(u=>{let m=zt(u);m!==null&&(l===document||m===l||l.contains&&l.contains(m))&&u.playState==="running"&&(u.pause(),i.add(u))})}function g(){o()||(i.forEach(l=>{l.playState==="paused"&&l.play()}),i.clear(),a.forEach(l=>l()),a.clear())}return{shouldReduceMotion:o,applyGlobal:b,pauseWithin:x,pauseAnimationsWithin:h,resume:g}}var Ft,Ce=L(()=>{"use strict";Ft='[data-carousel], [class*="carousel"], [class*="slider"], [class*="swiper"]'});function Ke(t){let e=new Map;function n(){e.forEach((a,r)=>{r.isConnected&&(a.value?r.style.setProperty("border-color",a.value,a.priority):r.style.removeProperty("border-color"))}),e.clear()}function i(){if(t().contrast!=="high"){n();return}document.querySelectorAll(Nt).forEach(a=>{e.has(a)||e.set(a,{value:a.style.getPropertyValue("border-color"),priority:a.style.getPropertyPriority("border-color")});let r=[];for(let f=a;f;f=f.parentElement){let s=getComputedStyle(f).backgroundColor.match(/[\d.]+/g)?.map(Number);if(s&&s.length>=3){let b=s.length>3?s[3]:1;if(r.push({color:s.slice(0,3),alpha:b}),b>=1)break}}let o=[255,255,255];for(let f=r.length-1;f>=0;f--){let s=r[f];o=o.map((b,x)=>s.color[x]*s.alpha+b*(1-s.alpha))}let c=o[0]*.299+o[1]*.587+o[2]*.114>127?"#111":"#fff";(a.style.getPropertyValue("border-color")!==c||a.style.getPropertyPriority("border-color")!=="important")&&a.style.setProperty("border-color",c,"important")})}return{apply:i,restore:n}}var Nt,Fe=L(()=>{"use strict";K();Nt=`body > :not(#${M.widgetId}), body > :not(#${M.widgetId}) *`});function ze(t,e){let n=t.textSize/100,i=t.lineHeight/100,a=t.letterSpacing/100,r=(t.wordSpacing/100-1)*.25,o={system:"Arial, Helvetica, sans-serif",atkinson:'"Atkinson Hyperlegible", Arial, sans-serif',lexend:"Lexend, Arial, sans-serif",opendyslexic:'"OpenDyslexic", Arial, sans-serif'},d=o[t.readingFont]||o.system,c=[];t.profile==="vision"&&c.push("contrast(1.2)"),t.grayscale&&c.push("grayscale(1)"),t.colorTheme==="sepia"&&c.push("sepia(0.35)"),t.colorTheme==="dark"&&c.push("invert(0.92) hue-rotate(180deg)"),t.colorTheme==="soft"&&c.push("saturate(0.72)"),t.reducedSaturation&&c.push("saturate(0.55)");let f=c.join(" ")||"none";return`
/* ── A11y Widget Global Styles ─────────────────────────────── */

/* Text sizing & spacing on html */
html.a11y-active {
  font-size: ${Math.round(n*100)/100*100}% !important;
}
html.a11y-active {
  line-height: ${i} !important;
  letter-spacing: ${(a-1)*.2}em !important;
}

body.a11y-profile-vision ${v} :focus-visible,
body.a11y-profile-motor ${v} :focus-visible {
  outline: 3px solid #005fcc !important;
  outline-offset: 3px !important;
}

/* ── Profiles ──────────────────────────────────────────────── */

/* Page filters remain limited to page content. */
html.a11y-page-filter body > :not(#a11y-widget-root) {
  filter: ${f};
}

/* Dyslexia */
body.a11y-profile-dyslexie${v},
body.a11y-profile-dyslexie ${v} {
  font-family: ${d} !important;
  letter-spacing: ${(a-1)*.2}em !important;
  word-spacing: ${r}em !important;
  line-height: ${i} !important;
  text-align: left !important;
}

/* Motor */
body.a11y-profile-motor ${v} a,
body.a11y-profile-motor ${v} button,
body.a11y-profile-motor ${v} input,
body.a11y-profile-motor ${v} select,
body.a11y-profile-motor ${v} textarea,
body.a11y-profile-motor ${v} [role="button"],
body.a11y-profile-motor ${v} [onclick] {
  min-height: 44px !important;
  min-width: 44px !important;
  padding: 12px 18px !important;
  font-size: 1.1em !important;
}
/* Cognitive */
body.a11y-profile-kognitiv${v} {
  font-family: ${d} !important;
  line-height: ${i} !important;
  letter-spacing: ${(a-1)*.2}em !important;
}
body.a11y-profile-kognitiv${v} *:not(#a11y-widget-root) {
  font-family: ${d} !important;
  line-height: ${i} !important;
  letter-spacing: ${(a-1)*.2}em !important;
}
body.a11y-profile-kognitiv ${v} img {
  max-width: 100%;
  height: auto;
}

/* Epilepsy – kill animations */
body.a11y-profile-epilepsie > :not(#a11y-widget-root),
body.a11y-profile-epilepsie > :not(#a11y-widget-root) *,
body.a11y-profile-epilepsie > :not(#a11y-widget-root) *::before,
body.a11y-profile-epilepsie > :not(#a11y-widget-root) *::after {
  animation-duration: 0.001s !important;
  animation-delay: 0s !important;
  animation-iteration-count: 1 !important;
  transition-duration: 0.001s !important;
  transition-delay: 0s !important;
  scroll-behavior: auto !important;
}
body.a11y-profile-epilepsie > :not(#a11y-widget-root) video,
body.a11y-profile-epilepsie > :not(#a11y-widget-root) iframe {
  animation: none !important;
}

@media (prefers-reduced-motion: reduce) {
  body > :not(#a11y-widget-root),
  body > :not(#a11y-widget-root) *,
  body > :not(#a11y-widget-root) *::before,
  body > :not(#a11y-widget-root) *::after {
    animation-duration: 0.001s !important;
    animation-delay: 0s !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.001s !important;
    scroll-behavior: auto !important;
  }
}

/* ── Contrast modes ────────────────────────────────────────── */
html.a11y-contrast-dark body {
  background-color: #1a1a2e !important;
  color: #e0e0e0 !important;
}
html.a11y-contrast-dark body${v} * {
  border-color: #444 !important;
}
html.a11y-contrast-dark body ${v} img {
  opacity: 0.85;
}

html.a11y-contrast-light body {
  background-color: #fdfdfd !important;
  color: #222 !important;
}

html.a11y-contrast-high {
  background-color: #000 !important;
}
html.a11y-contrast-high body {
  background-color: #000 !important;
  background-image: none !important;
  color: #fff !important;
}
html.a11y-contrast-high body > :not(#a11y-widget-root),
html.a11y-contrast-high body > :not(#a11y-widget-root) * {
  background-color: #000 !important;
  background-image: none !important;
  color: #fff !important;
  border-color: #fff !important;
}
html.a11y-contrast-high body ${v} a {
  color: #0ff !important;
}
@media (prefers-color-scheme: light) {
  html.a11y-contrast-high {
    background-color: #fff !important;
  }
  html.a11y-contrast-high body {
    background-color: #fff !important;
    background-image: none !important;
    color: #111 !important;
  }
  html.a11y-contrast-high body > :not(#a11y-widget-root),
  html.a11y-contrast-high body > :not(#a11y-widget-root) * {
    background-color: #fff !important;
    background-image: none !important;
    color: #111 !important;
    border-color: #111 !important;
  }
  html.a11y-contrast-high body ${v} a {
    color: #005fcc !important;
  }
}

/* ── Text alignment ────────────────────────────────────────── */
body.a11y-align-left ${v} * {
  text-align: left !important;
}
body.a11y-align-center ${v} * {
  text-align: center !important;
}

/* ── Link highlight ────────────────────────────────────────── */
html.a11y-link-highlight body${v} a,
html.a11y-link-highlight body${v} a * {
  color: #006b5f !important;
  font-weight: 650 !important;
  text-decoration: underline !important;
  text-decoration-thickness: 2px !important;
  text-underline-offset: 2px !important;
  background-color: transparent !important;
  border-bottom: none !important;
  padding-bottom: 0 !important;
  border-radius: 0 !important;
}
html.a11y-link-highlight.a11y-contrast-high body${v} a,
html.a11y-link-highlight.a11y-contrast-high body${v} a * {
  color: #ffeb3b !important;
}
@media (prefers-color-scheme: light) {
  html.a11y-link-highlight.a11y-contrast-high body${v} a,
  html.a11y-link-highlight.a11y-contrast-high body${v} a * {
    color: #006b5f !important;
  }
}

/* ── Heading highlight ─────────────────────────────────────── */
body.a11y-heading-highlight ${v} h1,
body.a11y-heading-highlight ${v} h2,
body.a11y-heading-highlight ${v} h3,
body.a11y-heading-highlight ${v} h4,
body.a11y-heading-highlight ${v} h5,
body.a11y-heading-highlight ${v} h6 {
  border-left: 5px solid #ff6600 !important;
  background-color: rgba(255, 102, 0, 0.10) !important;
  padding: 8px 14px !important;
  margin: 12px 0 !important;
  border-radius: 0 8px 8px 0 !important;
}

body.a11y-reduce-distractions > :not(#a11y-widget-root),
body.a11y-reduce-distractions > :not(#a11y-widget-root) *,
body.a11y-reduce-distractions > :not(#a11y-widget-root) *::before,
body.a11y-reduce-distractions > :not(#a11y-widget-root) *::after {
  animation-duration: 0.001s !important;
  animation-delay: 0s !important;
  animation-iteration-count: 1 !important;
  animation-play-state: paused !important;
  transition-duration: 0.001s !important;
  scroll-behavior: auto !important;
}
body.a11y-hide-distractions ${v} :is(aside, [role="dialog"], [aria-modal="true"], [class*="cookie"], [class*="banner"], [class*="popup"], [class*="newsletter"], [class*="sidebar"]) {
  display: none !important;
}
body.a11y-reduce-distractions ${v} :is([data-parallax], [class*="parallax"]) {
  background-attachment: scroll !important;
  transform: none !important;
}
body.a11y-reduce-distractions ${v} :is([data-carousel], [class*="carousel"], [class*="slider"], [class*="swiper"], marquee, blink) {
  animation-play-state: paused !important;
  scroll-behavior: auto !important;
}
body.a11y-bionic ${v} .a11y-bionic-word strong {
  font-weight: 800 !important;
}
body.a11y-font-atkinson ${v} :is(p, li, blockquote, figcaption, td, th) {
  font-family: "Atkinson Hyperlegible", Arial, sans-serif !important;
}
body.a11y-font-lexend ${v} :is(p, li, blockquote, figcaption, td, th) {
  font-family: Lexend, Arial, sans-serif !important;
}
body.a11y-font-opendyslexic ${v} :is(p, li, blockquote, figcaption, td, th) {
  font-family: "OpenDyslexic", Arial, sans-serif !important;
}
body.a11y-background-cream > :not(#a11y-widget-root),
body.a11y-background-cream ${v} :is(main, [role="main"], article, section, p, li, blockquote) {
  background-color: #f5f0df !important;
  color: #20252b !important;
}
body.a11y-background-lightblue > :not(#a11y-widget-root),
body.a11y-background-lightblue ${v} :is(main, [role="main"], article, section, p, li, blockquote) {
  background-color: #eaf4fb !important;
  color: #1c2833 !important;
}
body.a11y-word-spacing ${v} :is(p, li, blockquote, figcaption, td, th) {
  word-spacing: ${r}em !important;
}
body.a11y-limit-width ${v} :is(p, li, blockquote, figcaption, td, th) {
  max-width: 60ch !important;
  margin-inline: auto !important;
}
body.a11y-highlight-paragraph ${v} :is(p, li, blockquote, figcaption, td, th):not([data-a11y-current-paragraph]) {
  opacity: 0.55 !important;
}
body.a11y-highlight-paragraph ${v} [data-a11y-current-paragraph] {
  background-color: rgba(255, 220, 80, 0.22) !important;
  outline: 2px solid rgba(120, 90, 0, 0.55) !important;
  outline-offset: 3px !important;
  opacity: 1 !important;
}
body.a11y-collapse-long ${v} p.a11y-collapsible:not([aria-expanded="true"]) {
  max-height: 7em !important;
  overflow: hidden !important;
  position: relative !important;
  padding-bottom: 1.7em !important;
  cursor: pointer;
}
body.a11y-collapse-long ${v} p.a11y-collapsible::after {
  content: "${e("showMore")}";
  position: absolute;
  right: 0;
  bottom: 0;
  left: 0;
  padding: 6px 0 0;
  background: inherit;
  color: #004b9b;
  font-weight: 700;
  text-decoration: underline;
}
body.a11y-collapse-long ${v} p.a11y-collapsible[aria-expanded="true"]::after {
  content: "${e("showLess")}";
}
body.a11y-collapse-long ${v} p.a11y-collapsible:focus-visible {
  outline: 3px solid #005fcc !important;
  outline-offset: 3px !important;
}
::highlight(a11y-speech) {
  background-color: #ffe66d;
  color: #111;
}

`}var v,Ne=L(()=>{"use strict";v=":not(#a11y-widget-root)"});function Oe(t){return N?.tagName.toLowerCase()!==t&&(N?.remove(),N=document.createElement(t),N.id=Ot,t==="link"&&(N.rel="stylesheet"),document.head.appendChild(N)),N}function De(t){if(t==="opendyslexic"){let i=Oe("style");i.textContent=Wt;return}let e=Dt[t];if(!e){It();return}let n=Oe("link");n.href!==e&&(n.href=e)}function It(){N?.remove(),N=null}var Ot,Dt,Wt,N,We=L(()=>{"use strict";Ot="a11y-reading-fonts",Dt={atkinson:"https://fonts.googleapis.com/css2?family=Atkinson+Hyperlegible:wght@400;700&display=swap",lexend:"https://fonts.googleapis.com/css2?family=Lexend:wght@400;700&display=swap"},Wt=`
  @font-face {
    font-family: "OpenDyslexic";
    src: url("https://raw.githubusercontent.com/antijingoist/opendyslexic/master/compiled/OpenDyslexic-Regular.woff2") format("woff2");
    font-style: normal;
    font-weight: 400;
    font-display: swap;
  }
  @font-face {
    font-family: "OpenDyslexic";
    src: url("https://raw.githubusercontent.com/antijingoist/opendyslexic/master/compiled/OpenDyslexic-Bold.woff2") format("woff2");
    font-style: normal;
    font-weight: 700;
    font-display: swap;
  }
`,N=null});function Ie(t,e,n){let i=Ke(t),a=new Map,r=null;function o(){a.forEach((s,b)=>{["font-size","line-height","letter-spacing"].forEach(x=>{let h=s.inline[x];h?b.style.setProperty(x,h,s.priority[x]):b.style.removeProperty(x)})}),a.clear()}function d(){let s=t();if(!(s.textSize!==100||s.lineHeight!==100||s.letterSpacing!==100)){o();return}let x=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT,{acceptNode(g){let l=g.parentElement;return!g.nodeValue?.trim()||!l||l.closest(`#${M.widgetId}, script, style, noscript`)?NodeFilter.FILTER_REJECT:NodeFilter.FILTER_ACCEPT}}),h=new Set;for(;x.nextNode();){let g=x.currentNode.parentElement;g instanceof HTMLElement&&h.add(g)}h.forEach(g=>{if(a.has(g))return;let l=getComputedStyle(g),u=parseFloat(l.fontSize)||16,m=l.lineHeight==="normal"?u*1.5:parseFloat(l.lineHeight),w=l.letterSpacing==="normal"?0:parseFloat(l.letterSpacing);a.set(g,{fontSize:u,lineHeight:Number.isFinite(m)?m:u*1.5,letterSpacing:Number.isFinite(w)?w:0,inline:{"font-size":g.style.getPropertyValue("font-size"),"line-height":g.style.getPropertyValue("line-height"),"letter-spacing":g.style.getPropertyValue("letter-spacing")},priority:{"font-size":g.style.getPropertyPriority("font-size"),"line-height":g.style.getPropertyPriority("line-height"),"letter-spacing":g.style.getPropertyPriority("letter-spacing")}})}),a.forEach((g,l)=>{if(l.style.setProperty("font-size",`${g.fontSize*s.textSize/100}px`,"important"),s.lineHeight===100){let u=g.inline["line-height"];u?l.style.setProperty("line-height",u,g.priority["line-height"]):l.style.removeProperty("line-height")}else l.style.setProperty("line-height",`${g.lineHeight*s.lineHeight/100}px`,"important");if(s.letterSpacing===100){let u=g.inline["letter-spacing"];u?l.style.setProperty("letter-spacing",u,g.priority["letter-spacing"]):l.style.removeProperty("letter-spacing")}else{let u=g.letterSpacing+(s.letterSpacing/100-1)*.2*g.fontSize;l.style.setProperty("letter-spacing",`${u}px`,"important")}})}function c(){return r||(r=document.createElement("style"),r.id="a11y-global-styles",document.head.appendChild(r)),r}function f(){let s=t();c().textContent=ze(s,e),De(s.readingFont),d();let b=document.documentElement;b.classList.toggle("a11y-active",s.textSize!==100||s.lineHeight!==100||s.letterSpacing!==100),document.body.classList.remove(...Bt),s.profile&&document.body.classList.add(`a11y-profile-${s.profile}`),b.classList.remove(...Vt),b.classList.add(`a11y-contrast-${s.contrast}`),b.classList.toggle("a11y-link-highlight",!!s.linkHighlight),b.classList.toggle("a11y-grayscale",!!s.grayscale),b.classList.toggle("a11y-page-filter",s.profile==="vision"||s.grayscale||["soft","sepia","dark"].includes(s.colorTheme)||s.reducedSaturation),i.apply(),document.body.classList.remove("a11y-align-left","a11y-align-center"),s.textAlign!=="standard"&&document.body.classList.add(`a11y-align-${s.textAlign}`),document.body.classList.toggle("a11y-heading-highlight",!!s.headingHighlight),document.body.classList.toggle("a11y-focus-mode",!!s.focusMode),document.body.classList.toggle("a11y-reduce-distractions",!!s.reduceDistractions),document.body.classList.toggle("a11y-hide-distractions",!!s.hideDistractions),document.body.classList.toggle("a11y-bionic",!!s.bionicReading),document.body.classList.toggle("a11y-limit-width",!!s.constrainLineWidth),document.body.classList.toggle("a11y-highlight-paragraph",!!s.highlightParagraph),document.body.classList.toggle("a11y-font-atkinson",s.readingFont==="atkinson"),document.body.classList.toggle("a11y-font-lexend",s.readingFont==="lexend"),document.body.classList.toggle("a11y-font-opendyslexic",s.readingFont==="opendyslexic"),document.body.classList.toggle("a11y-word-spacing",s.wordSpacing!==100),document.body.classList.toggle("a11y-background-cream",s.colorTheme==="cream"),document.body.classList.toggle("a11y-background-lightblue",s.colorTheme==="lightblue"),document.body.classList.toggle("a11y-collapse-long",!!s.collapseLongParagraphs),b.classList.remove("a11y-large-cursor"),n.applyGlobal()}return{apply:f}}var Bt,Vt,Be=L(()=>{"use strict";K();Fe();Ne();We();Bt=["a11y-profile-vision","a11y-profile-dyslexie","a11y-profile-adhs","a11y-profile-motor","a11y-profile-kognitiv","a11y-profile-epilepsie"],Vt=["a11y-contrast-normal","a11y-contrast-dark","a11y-contrast-light","a11y-contrast-high"]});var ce,Ve=L(()=>{ce={openSettings:"Barrierefreiheits-Einstellungen öffnen",closeSettings:"Barrierefreiheits-Einstellungen schließen",settingsDialog:"Barrierefreiheits-Einstellungen",widgetTitle:"Barrierefreiheits-Widget",settings:"Einstellungen",closePanel:"Panel schließen",close:"Schließen",settingsCategories:"Einstellungs-Kategorien",profiles:"Profile",display:"Darstellung",readingAids:"Lesehilfen",presets:"Vorlagen",language:"Sprache",widgetAppearance:"Darstellung des Widgets",cognitiveSettings:"Kognitive Einstellungen",automatic:"Automatisch",german:"Deutsch",english:"English",visualImpairment:"Sehbehinderung",enableVisualProfile:"Profil Sehbehinderung aktivieren",dyslexia:"Dyslexie",enableDyslexiaProfile:"Profil Dyslexie aktivieren",adhdMode:"ADHS-Modus",enableAdhdMode:"ADHS-Modus aktivieren",motorSkills:"Motorik",enableMotorProfile:"Profil Motorik aktivieren",cognitive:"Kognitiv",enableCognitiveProfile:"Profil Kognitiv aktivieren",epilepsy:"Epilepsie",enableEpilepsyProfile:"Profil Epilepsie aktivieren",contrast:"Kontrast",normal:"Normal",dark:"Dunkel",light:"Hell",highContrast:"Hoher Kontrast",textSize:"Textgröße",decreaseTextSize:"Textgröße verkleinern",increaseTextSize:"Textgröße vergrößern",resetTextSize:"Textgröße zurücksetzen",reset:"Zurücksetzen",lineHeight:"Zeilenabstand",decreaseLineHeight:"Zeilenabstand verkleinern",increaseLineHeight:"Zeilenabstand vergrößern",resetLineHeight:"Zeilenabstand zurücksetzen",letterSpacing:"Buchstabenabstand",decreaseLetterSpacing:"Buchstabenabstand verkleinern",increaseLetterSpacing:"Buchstabenabstand vergrößern",resetLetterSpacing:"Buchstabenabstand zurücksetzen",textAlign:"Textausrichtung",default:"Standard",left:"Links",centered:"Zentriert",generalReadingAids:"Allgemeine Lesehilfen",readingProgress:"Lesefortschritt",showReadingProgress:"Lesefortschritt anzeigen",showReadingTime:"Lesezeit anzeigen",showEstimatedReadingTime:"Geschätzte Lesezeit anzeigen",estimatedReadingTime:"Geschätzte Lesezeit",calculating:"Wird berechnet",readingRuler:"Leselineal",enableReadingRuler:"Leselineal aktivieren",rulerMovement:"Bewegung der Leseleiste",snapToLines:"Zeilenweise einrasten",followPointer:"Mauszeiger folgen",highlightLinks:"Links hervorheben",highlightLinksDescription:"Hebt Links farblich und durch eine stärkere Schrift hervor.",markHeadings:"Überschriften markieren",highlightHeadings:"Überschriften hervorheben",grayscale:"Graustufen",enableGrayscale:"Graustufen aktivieren",readingMagnifier:"Leselupe",enableReadingMagnifier:"Leselupe aktivieren",readAloud:"Vorlesen",readAloudSelection:"Markierten Text oder Abschnitt vorlesen",pauseReading:"Vorlesen pausieren",pause:"Pause",stopReading:"Vorlesen beenden",stop:"Stopp",speechRate:"Sprechtempo",fontSize:"Schriftgröße",fontSizeVisual:"Schriftgröße für Sehbehinderung",lineHeightVisual:"Zeilenabstand für Sehbehinderung",letterSpacingVisual:"Buchstabenabstand für Sehbehinderung",readingFont:"Leseschrift",readingFontCognitive:"Leseschrift für kognitive Unterstützung",lineHeightCognitive:"Zeilenabstand für kognitive Unterstützung",letterSpacingCognitive:"Buchstabenabstand für kognitive Unterstützung",wordSpacingCognitive:"Wortabstand für kognitive Unterstützung",fontSizeCognitive:"Schriftgröße für kognitive Unterstützung",limitTextWidthCognitive:"Textbreite für kognitive Unterstützung begrenzen",stopAnimationsCognitive:"Animationen und Autoplay für kognitive Unterstützung stoppen",textAlignCognitive:"Textausrichtung für kognitive Unterstützung",readingFontVisual:"Leseschrift für Sehbehinderung",dyslexiaFont:"Dyslexie-Leseschrift",system:"System",wordSpacing:"Wortabstand",limitLongLines:"Lange Textzeilen begrenzen",backgroundColor:"Hintergrundfarbe",cream:"Creme",lightBlue:"Hellblau",dyslexiaSettings:"Dyslexie-Einstellungen",orientation:"Orientierung",focusMask:"Fokusmaske",enableFocusMask:"Fokusmaske aktivieren",maskHeight:"Höhe der Lesemaske",distractions:"Ablenkungen",stopAnimations:"Animationen und Autoplay stoppen",hideBanners:"Banner und Seitenleisten ausblenden",reading:"Lesen",bionicReading:"Bionic Reading",enableBionicReading:"Bionic Reading aktivieren",limitWidth60:"Textbreite auf 60 Zeichen begrenzen",limitTextWidth:"Textbreite begrenzen",highlightCurrentParagraph:"Aktuellen Absatz hervorheben",highlightSentenceWhileReading:"Satz beim Vorlesen hervorheben",highlightSentence:"Satz hervorheben",readingTimeAndTimer:"Lesezeit und Fokus-Timer",enableFocusTimer:"Fokus-Timer einschalten",focusMinutes:"Fokus (Min.)",breakMinutes:"Pause (Min.)",focusDuration:"Fokusdauer in Minuten",breakDuration:"Pausendauer in Minuten",start:"Start",closeNotice:"Hinweis schließen",timerTone:"Sanften Ton am Timerende",enableTimerTone:"Timer-Ton aktivieren",summaryStructure:"Kurzfassung und Struktur",showOutline:"Inhaltsverzeichnis anzeigen",collapsibleParagraphs:"Lange Absätze einklappbar machen",calmAppearance:"Ruhige Darstellung",colorScheme:"Farbschema",muted:"Gedämpft",sepia:"Sepia",reduceSaturation:"Farbsättigung reduzieren",calmNotices:"Hinweise dezent anzeigen",enableCalmNotices:"Dezente Hinweise aktivieren",resetEverything:"Alles zurücksetzen",magnifierTitle:"Ausschnitt unter dem Zeiger · 2×",readingProgressLabel:"Lesefortschritt 0%",readingProgressPercentLabel:"Lesefortschritt {percent}%",readingProgressPercentAria:"{percent} Prozent",saved:"Gespeichert",saveFailed:"Speichern nicht möglich",speechUnsupported:"Vorlesen wird von diesem Browser nicht unterstützt.",speechResumed:"Vorlesen fortgesetzt.",noReadableText:"Kein lesbarer Text gefunden.",speechFinished:"Vorlesen beendet.",speechStartFailed:"Vorlesen konnte nicht gestartet werden.",speechRunning:"Vorlesen läuft.",speechPaused:"Vorlesen pausiert.",speechStopped:"Vorlesen gestoppt.",focusFinished:"Fokuszeit beendet. Zeit für eine Pause.",breakFinished:"Pause beendet. Du kannst weiterarbeiten.",focus:"Fokus",break:"Pause",showMore:"Mehr anzeigen",showLess:"Weniger anzeigen",fontAtkinson:"Atkinson Hyperlegible",fontLexend:"Lexend",fontOpenDyslexic:"OpenDyslexic",visualHighlightLinks:"Links für Sehbehinderung hervorheben",visualHighlightHeadings:"Überschriften für Sehbehinderung hervorheben",visualLimitLines:"Lange Textzeilen für Sehbehinderung begrenzen",visualGrayscale:"Graustufen für Sehbehinderung aktivieren",readingTimeApprox:"ca. {minutes} Min."}});var Ge,qe=L(()=>{Ge={openSettings:"Open accessibility settings",closeSettings:"Close accessibility settings",settingsDialog:"Accessibility settings",widgetTitle:"Accessibility widget",settings:"Settings",closePanel:"Close panel",close:"Close",settingsCategories:"Settings categories",profiles:"Profiles",display:"Display",readingAids:"Reading aids",presets:"Presets",language:"Language",widgetAppearance:"Widget appearance",cognitiveSettings:"Cognitive settings",automatic:"Automatic",german:"German",english:"English",visualImpairment:"Visual impairment",enableVisualProfile:"Enable visual impairment profile",dyslexia:"Dyslexia",enableDyslexiaProfile:"Enable dyslexia profile",adhdMode:"ADHD mode",enableAdhdMode:"Enable ADHD mode",motorSkills:"Motor skills",enableMotorProfile:"Enable motor skills profile",cognitive:"Cognitive",enableCognitiveProfile:"Enable cognitive profile",epilepsy:"Epilepsy",enableEpilepsyProfile:"Enable epilepsy profile",contrast:"Contrast",normal:"Normal",dark:"Dark",light:"Light",highContrast:"High contrast",textSize:"Text size",decreaseTextSize:"Decrease text size",increaseTextSize:"Increase text size",resetTextSize:"Reset text size",reset:"Reset",lineHeight:"Line height",decreaseLineHeight:"Decrease line height",increaseLineHeight:"Increase line height",resetLineHeight:"Reset line height",letterSpacing:"Letter spacing",decreaseLetterSpacing:"Decrease letter spacing",increaseLetterSpacing:"Increase letter spacing",resetLetterSpacing:"Reset letter spacing",textAlign:"Text alignment",default:"Default",left:"Left",centered:"Centered",generalReadingAids:"General reading aids",readingProgress:"Reading progress",showReadingProgress:"Show reading progress",showReadingTime:"Show reading time",showEstimatedReadingTime:"Show estimated reading time",estimatedReadingTime:"Estimated reading time",calculating:"Calculating",readingRuler:"Reading ruler",enableReadingRuler:"Enable reading ruler",rulerMovement:"Reading ruler movement",snapToLines:"Snap to lines",followPointer:"Follow pointer",highlightLinks:"Highlight links",highlightLinksDescription:"Highlights links with color and stronger text.",markHeadings:"Mark headings",highlightHeadings:"Highlight headings",grayscale:"Grayscale",enableGrayscale:"Enable grayscale",readingMagnifier:"Reading magnifier",enableReadingMagnifier:"Enable reading magnifier",readAloud:"Read aloud",readAloudSelection:"Read aloud selected text or section",pauseReading:"Pause reading",pause:"Pause",stopReading:"Stop reading",stop:"Stop",speechRate:"Speech rate",fontSize:"Font size",fontSizeVisual:"Font size for visual impairment",lineHeightVisual:"Line height for visual impairment",letterSpacingVisual:"Letter spacing for visual impairment",readingFont:"Reading font",readingFontCognitive:"Reading font for cognitive support",lineHeightCognitive:"Line height for cognitive support",letterSpacingCognitive:"Letter spacing for cognitive support",wordSpacingCognitive:"Word spacing for cognitive support",fontSizeCognitive:"Font size for cognitive support",limitTextWidthCognitive:"Limit text width for cognitive support",stopAnimationsCognitive:"Stop animations and autoplay for cognitive support",textAlignCognitive:"Text alignment for cognitive support",readingFontVisual:"Reading font for visual impairment",dyslexiaFont:"Dyslexia reading font",system:"System",wordSpacing:"Word spacing",limitLongLines:"Limit long text lines",backgroundColor:"Background color",cream:"Cream",lightBlue:"Light blue",dyslexiaSettings:"Dyslexia settings",orientation:"Orientation",focusMask:"Focus mask",enableFocusMask:"Enable focus mask",maskHeight:"Focus mask height",distractions:"Distractions",stopAnimations:"Stop animations and autoplay",hideBanners:"Hide banners and sidebars",reading:"Reading",bionicReading:"Bionic Reading",enableBionicReading:"Enable Bionic Reading",limitWidth60:"Limit text width to 60 characters",limitTextWidth:"Limit text width",highlightCurrentParagraph:"Highlight current paragraph",highlightSentenceWhileReading:"Highlight sentence while reading",highlightSentence:"Highlight sentence",readingTimeAndTimer:"Reading time and focus timer",enableFocusTimer:"Enable focus timer",focusMinutes:"Focus (min)",breakMinutes:"Break (min)",focusDuration:"Focus duration in minutes",breakDuration:"Break duration in minutes",start:"Start",closeNotice:"Close notice",timerTone:"Play a gentle sound when timer ends",enableTimerTone:"Enable timer sound",summaryStructure:"Summary and structure",showOutline:"Show table of contents",collapsibleParagraphs:"Make long paragraphs collapsible",calmAppearance:"Calm appearance",colorScheme:"Color scheme",muted:"Muted",sepia:"Sepia",reduceSaturation:"Reduce color saturation",calmNotices:"Show notices discreetly",enableCalmNotices:"Enable discreet notices",resetEverything:"Reset everything",magnifierTitle:"Section beneath pointer · 2×",readingProgressLabel:"Reading progress 0%",readingProgressPercentLabel:"Reading progress {percent}%",readingProgressPercentAria:"{percent} percent",saved:"Saved",saveFailed:"Unable to save",speechUnsupported:"Reading aloud is not supported by this browser.",speechResumed:"Reading resumed.",noReadableText:"No readable text found.",speechFinished:"Reading finished.",speechStartFailed:"Reading could not be started.",speechRunning:"Reading is in progress.",speechPaused:"Reading paused.",speechStopped:"Reading stopped.",focusFinished:"Focus time finished. Time for a break.",breakFinished:"Break finished. You can continue working.",focus:"Focus",break:"Break",showMore:"Show more",showLess:"Show less",fontAtkinson:"Atkinson Hyperlegible",fontLexend:"Lexend",fontOpenDyslexic:"OpenDyslexic",visualHighlightLinks:"Highlight links for visual impairment",visualHighlightHeadings:"Highlight headings for visual impairment",visualLimitLines:"Limit long text lines for visual impairment",visualGrayscale:"Enable grayscale for visual impairment",readingTimeApprox:"approx. {minutes} min"}});function je(t){return typeof t=="string"&&Object.prototype.hasOwnProperty.call(ce,t)}function _(t,e,n){let a=(n?_e[n]:void 0)?.[t]??_e.de[t]??String(t);return e?a.replace(/\{(\w+)\}/g,(r,o)=>{let d=e[o];return d===void 0?r:String(d)}):a}function ee(t,e){t.querySelectorAll("[data-i18n]").forEach(n=>{let i=n.dataset.i18n;je(i)&&(n.textContent=_(i,void 0,e))}),_t.forEach(([n,i])=>{t.querySelectorAll(`[${n}]`).forEach(a=>{let r=a.getAttribute(n);r!==null&&je(r)&&a.setAttribute(i,_(r,void 0,e))})})}var _e,_t,ge=L(()=>{"use strict";Ve();qe();_e={de:ce,en:Ge},_t=[["data-i18n-label","aria-label"],["data-i18n-title","title"],["data-i18n-valuetext","aria-valuetext"]]});function Ue(){let t=new Map;function e(i){let a=document.createTreeWalker(i,NodeFilter.SHOW_TEXT,{acceptNode(o){let d=o.parentElement;return!o.nodeValue?.trim()||!d||d.closest(`#${M.widgetId}, script, style, noscript, .a11y-bionic-word, [aria-hidden="true"]`)?NodeFilter.FILTER_REJECT:NodeFilter.FILTER_ACCEPT}}),r=[];for(;a.nextNode();)a.currentNode instanceof Text&&r.push(a.currentNode);r.forEach(o=>{let d=o.nodeValue?.match(/\s+|[^\s]+/g);if(!d||!o.parentNode)return;let c=document.createElement("span");c.className="a11y-bionic-word",d.forEach(f=>{if(/^\s+$/.test(f)){c.appendChild(document.createTextNode(f));return}let s=Math.max(1,Math.ceil(f.length*.4)),b=document.createElement("strong");b.textContent=f.slice(0,s),c.append(b,document.createTextNode(f.slice(s)))}),t.set(c,o),o.replaceWith(c)})}function n(){t.forEach((i,a)=>{a.parentNode&&a.replaceWith(i)}),t.clear()}return{apply:e,restore:n}}var Ye=L(()=>{"use strict";K()});function jt(t,e){let n=[];t instanceof Element&&t.matches(e)&&n.push(t);let i=t;return typeof i.querySelectorAll=="function"&&n.push(...i.querySelectorAll(e)),n}function Xe(t,e,n){let i=new Map;function a(){if(t.replaceChildren(),t.hidden=!e().summaryMode,!e().summaryMode){i.forEach((o,d)=>{o===null&&d.id.startsWith("a11y-heading-")&&d.removeAttribute("id")}),i.clear();return}Array.from(document.querySelectorAll("h1, h2, h3, h4, h5, h6")).filter(o=>!o.closest(`#${M.widgetId}`)&&o.textContent?.trim()).forEach((o,d)=>{if(!o.id){let f=`a11y-heading-${d+1}`;for(;document.getElementById(f);)f+="-x";i.set(o,null),o.id=f}let c=document.createElement("a");c.href=`#${encodeURIComponent(o.id)}`,c.textContent=o.textContent?.trim()??"",c.style.paddingInlineStart=`${(Number(o.tagName.slice(1))-1)*10}px`,c.addEventListener("click",f=>{f.preventDefault(),o.scrollIntoView({behavior:n.shouldReduceMotion()?"auto":"smooth",block:"start"})}),t.appendChild(c)})}return{update:a}}function Ze(t){let e=new Map;function n(){e.forEach((r,o)=>{o.classList.remove("a11y-collapsible"),r.role===null?o.removeAttribute("role"):o.setAttribute("role",r.role),r.tabIndex===null?o.removeAttribute("tabindex"):o.setAttribute("tabindex",r.tabIndex),r.expanded===null?o.removeAttribute("aria-expanded"):o.setAttribute("aria-expanded",r.expanded)}),e.clear()}function i(r=document.body){if(!t().collapseLongParagraphs){n();return}jt(r,"p").forEach(o=>{o.closest(`#${M.widgetId}`)||e.has(o)||o.querySelector("a, button, input, select, textarea, [tabindex]")||(o.textContent?.trim().split(/\s+/).length??0)<90||(e.set(o,{role:o.getAttribute("role"),tabIndex:o.getAttribute("tabindex"),expanded:o.getAttribute("aria-expanded")}),o.classList.add("a11y-collapsible"),o.setAttribute("role","button"),o.hasAttribute("tabindex")||o.setAttribute("tabindex","0"),o.setAttribute("aria-expanded","false"))})}function a(r){if(!r||!r.classList.contains("a11y-collapsible"))return;let o=r.getAttribute("aria-expanded")==="true";r.setAttribute("aria-expanded",String(!o))}return{update:i,restore:n,toggle:a}}var Je=L(()=>{"use strict";K()});function Qe({getState:t,motion:e,bionic:n,collapsible:i,outline:a,readingTime:r}){let o=!1,d=!1,c=!1,f=null,s=null;function b(h){if(!t().highlightParagraph||!(h instanceof Element)){s?.removeAttribute("data-a11y-current-paragraph"),s=null;return}let l=h.closest(M.textSelectors);if(!l||l.closest(`#${M.widgetId}`)){s?.removeAttribute("data-a11y-current-paragraph"),s=null;return}l!==s&&(s?.removeAttribute("data-a11y-current-paragraph"),s=l,s.setAttribute("data-a11y-current-paragraph","true"))}function x(){let h=t();h.bionicReading&&!o?(n.apply(document.body),o=!0):!h.bionicReading&&o&&(n.restore(),o=!1);let g=e.shouldReduceMotion();g&&!d?(e.pauseWithin(document),e.pauseAnimationsWithin(document),d=!0):!g&&d&&(e.resume(),d=!1);let l=h.bionicReading||g||h.readingTime||h.collapseLongParagraphs||h.summaryMode;l&&!f?(f=new MutationObserver(u=>{u.forEach(m=>m.addedNodes.forEach(w=>{w.nodeType===Node.ELEMENT_NODE&&(t().bionicReading&&n.apply(w),e.shouldReduceMotion()&&(e.pauseWithin(w),e.pauseAnimationsWithin(w)),t().collapseLongParagraphs&&i.update(w))})),t().summaryMode&&a.update(),r.schedule()}),f.observe(document.body,{childList:!0,subtree:!0})):!l&&f&&(f.disconnect(),f=null),i.update(document.body),h.summaryMode!==c&&(c=h.summaryMode,a.update()),!h.highlightParagraph&&s&&(s.removeAttribute("data-a11y-current-paragraph"),s=null)}return{update:x,updateParagraphHighlight:b,getCurrentParagraph:()=>s}}var et=L(()=>{"use strict";K()});function tt(t){function e(){t.classList.remove("visible"),t.style.removeProperty("--focus-mask-top"),t.style.removeProperty("--focus-mask-bottom")}function n(i,a){t.style.setProperty("--focus-mask-top",`${i}px`),t.style.setProperty("--focus-mask-bottom",`${i+a}px`),t.classList.add("visible")}return{update:n,clear:e}}var it=L(()=>{"use strict"});function Ut(t){let e=Math.floor(t/60).toString().padStart(2,"0"),n=Math.max(0,t%60).toString().padStart(2,"0");return`${e}:${n}`}function nt(t,e,n){let i=null,a=0,r=e().pomodoroMinutes*60,o="focus",d=null;function c(){t.status.textContent=`${Ut(r)} ${n(o)}`}function f(){if(!e().timerSound)return;let l=window,u=window.AudioContext||l.webkitAudioContext;if(!u)return;let m=new u,w=m.createOscillator(),E=m.createGain();w.type="sine",w.frequency.value=660,E.gain.setValueAtTime(.04,m.currentTime),E.gain.exponentialRampToValueAtTime(.001,m.currentTime+.35),w.connect(E),E.connect(m.destination),w.start(),w.stop(m.currentTime+.35),w.onended=()=>{m.close()}}function s(l){d=l,t.noticeText.textContent=n(l),t.notice.hidden=!1,t.notice.classList.toggle("assertive",!e().calmNotifications),t.notice.setAttribute("aria-live",e().calmNotifications?"polite":"assertive"),f()}function b(){!e().pomodoroEnabled||i||(r<=0&&(r=(o==="focus"?e().pomodoroMinutes:e().breakMinutes)*60),a=Date.now()+r*1e3,i=window.setInterval(()=>{if(r=Math.max(0,Math.ceil((a-Date.now())/1e3)),c(),r===0){let l=i;l!==null&&window.clearInterval(l),i=null,s(o==="focus"?"focusFinished":"breakFinished"),o=o==="focus"?"break":"focus",r=(o==="focus"?e().pomodoroMinutes:e().breakMinutes)*60,c()}},1e3))}function x(){i&&(r=Math.max(0,Math.ceil((a-Date.now())/1e3)),window.clearInterval(i),i=null,c())}function h(){i&&window.clearInterval(i),i=null,o="focus",r=e().pomodoroMinutes*60,d=null,t.notice.hidden=!0,c()}function g(){t.controls.hidden=!e().pomodoroEnabled,!e().pomodoroEnabled&&i&&x(),c()}return{start:b,pause:x,reset:h,sync:g,updateDisplay:c,hideNotice:()=>{d=null,t.notice.hidden=!0},refreshText:()=>{c(),!t.notice.hidden&&d&&(t.noticeText.textContent=n(d))},resetAfterSettingsChange:()=>{!i&&o==="focus"&&(r=e().pomodoroMinutes*60,c())}}}var at=L(()=>{"use strict"});function ot(t,e,n,i){let a=null,r=null;function o(){t.classList.remove("visible"),a=null,r=null,n.replaceChildren()}function d(s,b){let x=getComputedStyle(s);for(let h=0;h<x.length;h+=1){let g=x[h];b.style.setProperty(g,x.getPropertyValue(g),"important")}Array.from(s.children).forEach((h,g)=>{let l=b.children[g];l&&d(h,l)})}function c(s,b){if(!i().readingMagnifier)return;let x=document.elementFromPoint(s,b);if(!x||x.closest(`#${M.widgetId}, script, style, noscript, iframe, video, audio`)){o();return}let h=x.closest(Yt)||x,g=h.getBoundingClientRect();if(!g.width||!g.height)return;if(h!==a){a=h,r=a.cloneNode(!0),d(a,r),r.setAttribute("aria-hidden","true"),r.setAttribute("inert","");let $=r.style;$.setProperty("position","absolute","important"),$.setProperty("left","0","important"),$.setProperty("top","0","important"),$.setProperty("width",`${g.width}px`,"important"),$.setProperty("height",`${g.height}px`,"important"),$.setProperty("max-width","none","important"),$.setProperty("max-height","none","important"),$.setProperty("margin","0","important"),$.setProperty("transform-origin","top left","important"),n.replaceChildren(r)}let l=2,u=Math.max(0,Math.min(g.width,s-g.left)),m=Math.max(0,Math.min(g.height,b-g.top));r?.style.setProperty("transform",`scale(${l})`,"important"),r?.style.setProperty("left",`${e.clientWidth/2-u*l}px`,"important"),r?.style.setProperty("top",`${e.clientHeight/2-m*l}px`,"important");let w=Math.max(8,Math.min(window.innerWidth-308,s+24)),E=Math.max(8,Math.min(window.innerHeight-168,b+24));t.style.left=`${w}px`,t.style.top=`${E}px`,t.classList.add("visible")}function f(){t.classList.toggle("visible",!!i().readingMagnifier&&!!r),t.setAttribute("aria-hidden",String(!i().readingMagnifier))}return{update:c,sync:f,clear:o}}var Yt,rt=L(()=>{"use strict";K();Yt="p, li, h1, h2, h3, h4, h5, h6, blockquote, figcaption, td, th, label, article, section, div"});function st(t,e,n,i,a){function r(){t.classList.toggle("visible",!!i().readingProgress);let o=document.documentElement.scrollHeight-window.innerHeight,d=o>0?Math.min(1,Math.max(0,window.scrollY/o)):0,c=Math.round(d*100);e.style.width=`${c}%`,t.setAttribute("aria-valuenow",String(c)),t.setAttribute("aria-valuetext",a("readingProgressPercentAria",{percent:c})),n.textContent=c===0?a("readingProgressLabel"):a("readingProgressPercentLabel",{percent:c})}return{update:r,refreshText:r}}var lt=L(()=>{"use strict"});function dt(t,e,n){let i=0,a=0,r=0,o=0;function d(){i=0,t.classList.remove("visible"),t.style.removeProperty("height"),t.style.removeProperty("top"),e.clear()}function c(x,h){let g=document.elementFromPoint(x,h);if(!g||g.closest(`#${M.widgetId}`))return null;let l=null,u=null;if(document.caretRangeFromPoint){let T=document.caretRangeFromPoint(x,h);T&&(l=T.getBoundingClientRect(),u=T.startContainer.nodeType===Node.ELEMENT_NODE?T.startContainer:T.startContainer.parentElement)}else if(document.caretPositionFromPoint){let T=document.caretPositionFromPoint(x,h);if(T){let C=document.createRange();C.setStart(T.offsetNode,T.offset),C.collapse(!0),l=C.getBoundingClientRect(),u=T.offsetNode.nodeType===Node.ELEMENT_NODE?T.offsetNode:T.offsetNode.parentElement}}if(l&&l.height&&u){let T=getComputedStyle(u),C=parseFloat(T.lineHeight)||parseFloat(T.fontSize)*1.2;return{top:l.top+l.height/2-C/2,height:C}}let m=g.getBoundingClientRect(),w=getComputedStyle(g),E=parseFloat(w.lineHeight)||parseFloat(w.fontSize)*1.2,$=Math.max(0,Math.floor((h-m.top)/E));return{top:m.top+$*E,height:E}}function f(x,h){let g=n();if(!g.readingRuler&&!g.focusMode){d();return}let l=c(x,h);if(!l)return;let u=window.innerHeight,m=l.height*g.rulerHeight/100;if(!u||!Number.isFinite(m)||m<=0){d();return}let w=g.focusMode?16:1;i=Math.min(Math.max(m,w),u);let E=g.rulerMovement==="snap"?l.top+l.height/2:h;a=x,r=E;let $=E-i/2,T=Math.max(0,Math.min(u-i,$));o=T,t.style.height=`${i}px`,t.style.top=`${T}px`,t.classList.toggle("visible",!!g.readingRuler||!!g.focusMode),g.focusMode?e.update(T,i):e.clear()}function s(x){let h=n();if(!h.readingRuler&&!h.focusMode||!i||x.key!=="ArrowUp"&&x.key!=="ArrowDown"||x.target instanceof Element&&x.target.closest(`#${M.widgetId}, input, textarea, select, [contenteditable="true"]`))return;x.preventDefault();let g=x.key==="ArrowDown"?1:-1,l=Math.max(0,Math.min(window.innerHeight-1,r+g*i));f(a,l)}function b(){let x=n(),g=(!!x.readingRuler||!!x.focusMode)&&Number.isFinite(i)&&i>0;if(t.classList.toggle("visible",g),!g){d();return}x.focusMode?e.update(o,i):e.clear()}return{position:f,step:s,update:b,clearBand:d}}var ct=L(()=>{"use strict";K()});function gt(t,e,n,i){let a=null,r=0;function o(s=null){let x=(s||a||document.querySelector("main, [role='main'], article")||document.body).textContent?.trim().split(/\s+/).filter(Boolean).length??0,h=Math.max(1,Math.ceil(x/200));e.textContent=i("readingTimeApprox",{minutes:h})}function d(s){if(!n().readingTime||!(s instanceof Element))return;let b=s.closest("section, article, main, [role='main']");b!==a&&(a=b,o(b))}function c(){!n().readingTime||r||(r=window.requestAnimationFrame(()=>{r=0,o()}))}function f(){t.hidden=!n().readingTime,n().readingTime&&o()}return{calculate:o,updateScope:d,schedule:c,sync:f,refreshText:()=>o()}}var pt=L(()=>{"use strict"});function Xt(t,e,n){let i=document.createTreeWalker(t,NodeFilter.SHOW_TEXT,{acceptNode(s){let b=s.parentElement;return b&&!b.closest(`#${M.widgetId}, script, style, noscript, [aria-hidden="true"]`)?NodeFilter.FILTER_ACCEPT:NodeFilter.FILTER_REJECT}}),a=0,r=null,o=null,d=0,c=0;for(;i.nextNode();){let s=i.currentNode,b=a+(s.nodeValue??"").length;if(!r&&e<=b&&(r=s,d=Math.max(0,e-a)),r&&n<=b){o=s,c=Math.max(0,n-a);break}a=b}if(!r||!o)return null;let f=document.createRange();return f.setStart(r,Math.min(d,r.nodeValue?.length??0)),f.setEnd(o,Math.min(c,o.nodeValue?.length??0)),f}function ut(t,e,n,i){let a=null,r=null,o=0,d=[],c=null;function f(m){c=m,t.textContent=n(m)}function s(){window.CSS?.highlights?.delete("a11y-speech")}function b(m){let w=window.CSS,E=window.Highlight;if(!e().highlightSentence||o<0||!w?.highlights||!E)return;let $=d.find(C=>m>=C.start&&m<=C.end);if(!$||!r)return;let T=Xt(r,o+$.start,o+$.end);T&&w.highlights.set("a11y-speech",new E(T))}function x(){let m=window.getSelection();if(m&&!m.isCollapsed&&m.toString().trim()){let $=m.getRangeAt(0),T=$.commonAncestorContainer,C=T.nodeType===Node.ELEMENT_NODE?T:T.parentElement,Y=C?.closest(M.textSelectors)||C?.closest("main, [role='main'], article")||document.body,X=m.toString(),B=-1;try{let j=document.createRange();j.selectNodeContents(Y),j.setEnd($.startContainer,$.startOffset),B=j.toString().length}catch{}return{root:Y,text:X,offset:B}}let w=document.activeElement instanceof Element?document.activeElement.closest(M.textSelectors):null,E=i()||w||document.querySelector("main, [role='main'], article")||document.body;return{root:E,text:E.textContent??"",offset:0}}function h(){if(!window.speechSynthesis||typeof SpeechSynthesisUtterance>"u"){f("speechUnsupported");return}if(window.speechSynthesis.paused){window.speechSynthesis.resume(),f("speechResumed");return}if(window.speechSynthesis.speaking)return;let m=x();if(!m.text.trim()){f("noReadableText");return}r=m.root,o=m.offset,d=[];let w=/[^.!?。！？]+(?:[.!?。！？]+|$)/g,E;for(;E=w.exec(m.text);)d.push({start:E.index,end:E.index+E[0].length});a=new SpeechSynthesisUtterance(m.text),a.lang=q(e().language)==="en"?"en-US":"de-DE",a.rate=e().speechRate,a.onboundary=$=>b($.charIndex||0),a.onend=()=>{s(),f("speechFinished")},a.onerror=()=>{s(),f("speechStartFailed")},window.speechSynthesis.speak(a),f("speechRunning")}function g(){window.speechSynthesis?.speaking&&(window.speechSynthesis.pause(),f("speechPaused"))}function l(){window.speechSynthesis?.cancel(),s(),f("speechStopped")}function u(){e().highlightSentence||s()}return{start:h,pause:g,stop:l,clearHighlight:s,syncHighlight:u,refreshText:()=>{c&&(t.textContent=n(c))}}}var ft=L(()=>{"use strict";K();J()});function mt(){return`
      :host {
        all: initial;
        font-family: system-ui, -apple-system, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;
        font-size: 16px;
        line-height: 1.4;
        color: #1a1a2e;
      }

      *, *::before, *::after {
        box-sizing: border-box;
        margin: 0;
        padding: 0;
      }
      [hidden] {
        display: none !important;
      }

      .wrapper {
        position: fixed;
        bottom: 20px;
        left: 20px;
        z-index: 999999;
      }

      :host([data-reduced-motion]) *,
      :host([data-reduced-motion]) *::before,
      :host([data-reduced-motion]) *::after {
        animation-duration: 0.001ms !important;
        animation-delay: 0ms !important;
        animation-iteration-count: 1 !important;
        transition-duration: 0.001ms !important;
        scroll-behavior: auto !important;
      }

      @media (prefers-reduced-motion: reduce) {
        *, *::before, *::after {
          animation-duration: 0.001ms !important;
          animation-delay: 0ms !important;
          animation-iteration-count: 1 !important;
          transition-duration: 0.001ms !important;
          scroll-behavior: auto !important;
        }
      }

      .reading-progress {
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 10px;
        background: #e2e8f0;
        visibility: hidden;
        pointer-events: none;
        z-index: 999998;
      }
      .reading-progress-fill {
        width: 0;
        height: 100%;
        background: #005fcc;
        box-shadow: 0 1px 5px rgba(0, 95, 204, 0.45);
        transition: width 0.12s linear;
      }
      .reading-progress-label {
        position: absolute;
        top: 16px;
        right: 12px;
        padding: 6px 10px;
        border: 1px solid #cbd5e1;
        border-radius: 6px;
        background: #fff;
        color: #172033;
        font-family: "Atkinson Hyperlegible", Arial, Helvetica, sans-serif;
        font-size: 18px;
        font-weight: 700;
        line-height: 1.4;
        box-shadow: 0 2px 8px rgba(0, 0, 0, 0.16);
      }
      .reading-progress.visible,
      .reading-ruler.visible,
      .reading-magnifier.visible {
        visibility: visible;
      }
      .focus-mask-overlay {
        position: fixed;
        inset: 0;
        background: linear-gradient(
          to bottom,
          rgba(0, 0, 0, 0.58) 0,
          rgba(0, 0, 0, 0.58) var(--focus-mask-top, 0px),
          transparent var(--focus-mask-top, 0px),
          transparent var(--focus-mask-bottom, 0px),
          rgba(0, 0, 0, 0.58) var(--focus-mask-bottom, 0px),
          rgba(0, 0, 0, 0.58) 100%
        );
        visibility: hidden;
        pointer-events: none;
        z-index: 999996;
      }
      .focus-mask-overlay.visible {
        visibility: visible;
      }
      .reading-ruler {
        position: fixed;
        left: 0;
        right: 0;
        background: rgba(255, 235, 59, 0.18);
        border-block: 1px solid rgba(0, 0, 0, 0.45);
        visibility: hidden;
        pointer-events: none;
        z-index: 999997;
      }
      .reading-magnifier {
        position: fixed;
        width: min(300px, calc(100vw - 16px));
        height: 160px;
        overflow: hidden;
        display: flex;
        flex-direction: column;
        gap: 5px;
        padding: 8px;
        border: 3px solid #005fcc;
        border-radius: 14px;
        background: #fff;
        color: #172033;
        font-family: "Atkinson Hyperlegible", Arial, Helvetica, sans-serif;
        font-size: 28px;
        font-weight: 600;
        line-height: 1.45;
        box-shadow: 0 8px 28px rgba(0, 0, 0, 0.28);
        visibility: hidden;
        pointer-events: none;
        z-index: 999996;
      }
      .reading-magnifier-title {
        color: #005fcc;
        font-size: 16px;
        font-weight: 800;
        text-transform: uppercase;
      }
      .reading-magnifier-viewport {
        position: relative;
        flex: 1;
        overflow: hidden;
        border: 1px solid #cbd5e1;
        background: #fff;
      }
      .reading-magnifier-content {
        position: absolute;
        top: 0;
        left: 0;
        transform-origin: top left;
        pointer-events: none;
      }

      /* ── Trigger Button ─────────────────────────────────────── */
      .trigger-btn {
        width: 56px;
        height: 56px;
        border-radius: 50%;
        border: none;
        background: #005fcc;
        color: #fff;
        display: flex;
        align-items: center;
        justify-content: center;
        cursor: pointer;
        box-shadow: 0 4px 14px rgba(0,0,0,0.25);
        transition: background 0.2s, transform 0.15s, box-shadow 0.2s;
      }
      .trigger-btn:hover {
        background: #004ba3;
        transform: scale(1.06);
        box-shadow: 0 6px 20px rgba(0,0,0,0.30);
      }
      .trigger-btn:focus-visible {
        outline: 3px solid #ff6600;
        outline-offset: 3px;
      }
      .trigger-btn svg {
        pointer-events: none;
      }

      /* ── Panel ──────────────────────────────────────────────── */
      .panel {
        position: absolute;
        bottom: 70px;
        left: 0;
        width: min(380px, calc(100vw - 40px));
        max-height: min(80vh, calc(100vh - 112px));
        max-height: min(80dvh, calc(100dvh - 112px));
        background: #ffffff;
        border-radius: 14px;
        box-shadow: 0 12px 40px rgba(0,0,0,0.18);
        border: 1px solid #e2e2e2;
        display: flex;
        flex-direction: column;
        overflow: hidden;
        animation: a11y-slide-up 0.22s ease-out;
      }
      .panel.hidden {
        display: none !important;
      }

      @keyframes a11y-slide-up {
        from { opacity: 0; transform: translateY(12px); }
        to   { opacity: 1; transform: translateY(0); }
      }

      /* ── Panel Header ───────────────────────────────────────── */
      .panel-header {
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding: 14px 18px;
        background: #f7f8fa;
        border-bottom: 1px solid #e5e5e5;
      }
      .panel-title {
        font-weight: 700;
        font-size: 15px;
        color: #1a1a2e;
      }
      .panel-heading {
        display: flex;
        flex-direction: column;
        gap: 2px;
      }
      .save-status {
        min-height: 1em;
        color: #276749;
        font-size: 14px;
        font-weight: 600;
        visibility: hidden;
      }
      .save-status.visible {
        visibility: visible;
      }
      .save-status.error {
        color: #9b1c1c;
      }
      .icon-btn {
        width: 34px;
        height: 34px;
        border: none;
        background: transparent;
        border-radius: 8px;
        display: flex;
        align-items: center;
        justify-content: center;
        cursor: pointer;
        color: #555;
        transition: background 0.15s;
      }
      .icon-btn:hover {
        background: #e8e8e8;
      }
      .icon-btn:focus-visible {
        outline: 3px solid #ff6600;
        outline-offset: 2px;
      }

      /* ── Panel Body ─────────────────────────────────────────── */
      .panel-body {
        overflow-y: auto;
        padding: 16px 18px 20px;
        flex: 1;
      }

      /* ── Tabs ───────────────────────────────────────────────── */
      .tabs {
        display: flex;
        gap: 4px;
        margin-bottom: 16px;
        background: #f0f1f3;
        border-radius: 10px;
        padding: 4px;
      }
      .tab {
        flex: 1;
        padding: 8px 6px;
        border: none;
        background: transparent;
        border-radius: 8px;
        font-size: 16px;
        font-weight: 600;
        color: #555;
        cursor: pointer;
        transition: background 0.15s, color 0.15s;
      }
      .tab:hover {
        color: #1a1a2e;
      }
      .tab.active {
        background: #fff;
        color: #005fcc;
        box-shadow: 0 1px 4px rgba(0,0,0,0.08);
      }
      .tab:focus-visible {
        outline: 3px solid #ff6600;
        outline-offset: 2px;
      }

      /* ── Tab Panels ─────────────────────────────────────────── */
      .tab-panel.hidden { display: none !important; }

      /* ── Section Labels ─────────────────────────────────────── */
      .section-label {
        font-size: 14px;
        font-weight: 700;
        text-transform: uppercase;
        letter-spacing: 0.06em;
        color: #888;
        margin-bottom: 10px;
        margin-top: 16px;
      }
      .section-label:first-child { margin-top: 0; }

      /* ── Profile Grid ───────────────────────────────────────── */
      .profile-grid {
        display: grid;
        grid-template-columns: 1fr 1fr 1fr;
        gap: 8px;
      }
      .profile-btn {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 6px;
        padding: 14px 6px;
        border: 2px solid #e8e8e8;
        background: #fafbfc;
        border-radius: 10px;
        cursor: pointer;
        transition: border-color 0.15s, background 0.15s, transform 0.1s;
      }
      .profile-btn:hover {
        border-color: #005fcc;
        background: #f0f7ff;
      }
      .profile-btn.active {
        border-color: #005fcc;
        background: #e6f0ff;
        box-shadow: 0 0 0 1px #005fcc inset;
      }
      .profile-btn:focus-visible {
        outline: 3px solid #ff6600;
        outline-offset: 2px;
      }
      .profile-icon {
        font-size: 22px;
        line-height: 1;
      }
      .profile-name {
        font-size: 14px;
        font-weight: 600;
        color: #333;
        text-align: center;
      }

      /* ── Contrast Grid ──────────────────────────────────────── */
      .contrast-grid {
        display: grid;
        grid-template-columns: 1fr 1fr 1fr 1fr;
        gap: 6px;
      }
      .contrast-btn {
        padding: 8px 4px;
        border: 2px solid #e8e8e8;
        background: #fafbfc;
        border-radius: 8px;
        font-size: 14px;
        font-weight: 600;
        cursor: pointer;
        transition: border-color 0.15s, background 0.15s;
        color: #333;
      }
      .contrast-btn:hover {
        border-color: #005fcc;
      }
      .contrast-btn.active {
        border-color: #005fcc;
        background: #e6f0ff;
        color: #005fcc;
      }
      .contrast-btn:focus-visible {
        outline: 3px solid #ff6600;
        outline-offset: 2px;
      }

      /* ── Steppers ───────────────────────────────────────────── */
      .stepper-row {
        display: flex;
        align-items: center;
        gap: 8px;
      }
      .stepper-btn {
        width: 38px;
        height: 38px;
        border: 2px solid #ddd;
        background: #fafbfc;
        border-radius: 8px;
        font-size: 18px;
        font-weight: 700;
        cursor: pointer;
        display: flex;
        align-items: center;
        justify-content: center;
        color: #333;
        transition: border-color 0.15s, background 0.15s;
      }
      .stepper-btn:hover {
        border-color: #005fcc;
        background: #f0f7ff;
      }
      .stepper-btn:focus-visible {
        outline: 3px solid #ff6600;
        outline-offset: 2px;
      }
      .stepper-btn.reset {
        margin-left: auto;
        font-size: 16px;
        color: #888;
        border-color: transparent;
        background: transparent;
      }
      .stepper-btn.reset:hover {
        color: #d33;
        border-color: transparent;
        background: #fff0f0;
      }
      .stepper-value {
        min-width: 60px;
        text-align: center;
        font-weight: 700;
        font-size: 16px;
        color: #1a1a2e;
      }

      /* ── Alignment Row ──────────────────────────────────────── */
      .align-row {
        display: flex;
        gap: 6px;
      }
      .align-btn {
        flex: 1;
        padding: 8px 6px;
        border: 2px solid #e8e8e8;
        background: #fafbfc;
        border-radius: 8px;
        font-size: 14px;
        font-weight: 600;
        cursor: pointer;
        transition: border-color 0.15s, background 0.15s;
        color: #333;
      }
      .align-btn:hover {
        border-color: #005fcc;
      }
      .align-btn.active {
        border-color: #005fcc;
        background: #e6f0ff;
        color: #005fcc;
      }
      .align-btn:focus-visible {
        outline: 3px solid #ff6600;
        outline-offset: 2px;
      }

      /* ── Toggle Switches ────────────────────────────────────── */
      .toggle-row {
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding: 12px 0;
        border-bottom: 1px solid #f0f0f0;
      }
      .toggle-row:last-child {
        border-bottom: none;
      }
      .toggle-label {
        font-weight: 600;
        font-size: 16px;
        color: #333;
      }
      .toggle {
        width: 48px;
        height: 26px;
        border: none;
        border-radius: 13px;
        background: #ccc;
        position: relative;
        cursor: pointer;
        transition: background 0.2s;
        flex-shrink: 0;
      }
      .toggle.on {
        background: #005fcc;
      }
      .toggle:focus-visible {
        outline: 3px solid #ff6600;
        outline-offset: 3px;
      }
      .toggle-thumb {
        position: absolute;
        top: 3px;
        left: 3px;
        width: 20px;
        height: 20px;
        background: #fff;
        border-radius: 50%;
        box-shadow: 0 1px 4px rgba(0,0,0,0.2);
        transition: transform 0.2s;
        pointer-events: none;
      }
      .toggle.on .toggle-thumb {
        transform: translateX(22px);
      }

      .range-row,
      .select-row,
      .info-row {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 12px;
        padding: 10px 0;
        color: #333;
        font-size: 15px;
        font-weight: 600;
      }
      .range-row {
        flex-wrap: wrap;
      }
      .range-row span {
        display: flex;
        justify-content: space-between;
        width: 100%;
      }
      .range-control {
        width: 100%;
        min-height: 32px;
        accent-color: #005fcc;
      }
      .select-row select,
      .timer-settings input {
        min-height: 42px;
        max-width: 62%;
        padding: 6px 8px;
        border: 1px solid #767676;
        border-radius: 6px;
        background: #fff;
        color: #222;
        font: inherit;
      }
      .action-row {
        display: flex;
        gap: 8px;
        margin: 8px 0;
      }
      .action-btn,
      .reset-all-btn {
        min-height: 44px;
        padding: 8px 12px;
        border: 1px solid #005fcc;
        border-radius: 6px;
        background: #fff;
        color: #004b9b;
        font: inherit;
        font-weight: 700;
        cursor: pointer;
      }
      .action-btn {
        flex: 1;
      }
      .reset-all-btn {
        width: 100%;
        margin-top: 16px;
      }
      .action-btn:hover,
      .reset-all-btn:hover {
        background: #edf5ff;
      }
      .action-btn:focus-visible,
      .reset-all-btn:focus-visible,
      .range-control:focus-visible,
      .select-row select:focus-visible,
      .timer-settings input:focus-visible,
      .calm-notice button:focus-visible {
        outline: 3px solid #ff6600;
        outline-offset: 2px;
      }
      .timer-settings {
        display: grid;
        grid-template-columns: 1fr 84px;
        align-items: center;
        gap: 8px;
        padding: 8px 0;
      }
      .timer-settings label {
        font-size: 15px;
        font-weight: 600;
      }
      .timer-settings input {
        max-width: none;
        width: 100%;
      }
      .inline-status {
        min-height: 24px;
        color: #333;
        font-size: 14px;
      }
      .calm-notice {
        display: flex;
        justify-content: space-between;
        align-items: center;
        gap: 8px;
        margin: 8px 0;
        padding: 8px 10px;
        border-left: 3px solid #005fcc;
        background: #eef5fc;
        color: #222;
        font-size: 14px;
      }
      .calm-notice button {
        min-height: 40px;
        border: 0;
        background: transparent;
        color: #004b9b;
        font: inherit;
        font-weight: 700;
        cursor: pointer;
      }
      .calm-notice.assertive {
        border-left-color: #9b1c1c;
        background: #fff0f0;
      }
      .page-outline {
        max-height: 220px;
        overflow: auto;
        border-left: 2px solid #c5d7eb;
        padding: 4px 0 4px 12px;
      }
      .page-outline a {
        display: block;
        padding: 6px 0;
        color: #004b9b;
        text-decoration: underline;
        overflow-wrap: anywhere;
      }
      .profile-disclosure {
        margin: 16px 0;
        border: 1px solid #aebdce;
        border-radius: 6px;
        background: #fff;
      }
      .profile-disclosure summary {
        min-height: 48px;
        padding: 12px;
        color: #222;
        font-size: 16px;
        font-weight: 700;
        cursor: pointer;
      }
      .profile-disclosure summary:focus-visible {
        outline: 3px solid #ff6600;
        outline-offset: 2px;
      }
      .profile-settings-content {
        padding: 0 12px 12px;
      }
      .reading-aids-grid {
        display: grid;
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 8px 12px;
        align-items: start;
      }
      .reading-aids-grid > .section-label {
        margin: 8px 0 0;
      }
      .reading-aids-grid > .toggle-row,
      .reading-aids-grid > .select-row {
        min-width: 0;
        box-sizing: border-box;
        margin: 0;
        padding: 10px;
        border: 1px solid #e3e8ef;
        border-radius: 8px;
        background: #f8fafc;
      }
      .reading-aids-grid > .select-row {
        grid-column: 1 / -1;
      }
      .reading-aids-grid > .toggle-row {
        display: grid;
        grid-template-columns: minmax(0, 1fr);
        align-content: space-between;
        gap: 10px;
        min-height: 76px;
      }
      .reading-aids-grid > .toggle-row .toggle {
        justify-self: end;
      }
      .reading-aids-grid > .link-highlight-setting {
        grid-column: 1 / -1;
      }
      .reading-aids-grid .link-highlight-setting .toggle-label {
        display: flex;
        flex-direction: column;
        gap: 4px;
      }
      .reading-aids-grid .toggle-label {
        display: block;
        width: 100%;
        min-width: 0;
        overflow-wrap: normal;
        hyphens: auto;
        font-size: 14px;
        line-height: 1.4;
      }
      .link-highlight-description {
        color: #526173;
        font-size: 12px;
        font-weight: 400;
        line-height: 1.35;
      }
      .reading-aids-grid > .section-label,
      .reading-aids-grid > .range-row,
      .reading-aids-grid > .action-row,
      .reading-aids-grid > .inline-status,
      .reading-aids-grid > .info-row,
      .reading-aids-grid > .page-outline,
      .reading-aids-grid > #timer-controls {
        grid-column: 1 / -1;
      }
      .reading-aids-grid > .select-row {
        flex-direction: column;
        align-items: stretch;
        gap: 4px;
      }
      .reading-aids-grid > .select-row span {
        min-width: 0;
        overflow-wrap: anywhere;
        font-size: 14px;
        line-height: 1.35;
      }
      .reading-aids-grid > .select-row select {
        width: 100%;
        max-width: none;
        min-width: 0;
        box-sizing: border-box;
      }

      :host([data-dark-theme]) {
        color: #f1f5f9;
        color-scheme: dark;
      }
      :host([data-dark-theme]) .panel {
        background: #242424;
        border-color: #4a4a4a;
        color: #f1f5f9;
      }
      :host([data-dark-theme]) .panel-header {
        background: #303030;
        border-bottom-color: #4a4a4a;
      }
      :host([data-dark-theme]) .panel-title,
      :host([data-dark-theme]) .stepper-value {
        color: #f1f5f9;
      }
      :host([data-dark-theme]) .icon-btn {
        color: #cbd5e1;
      }
      :host([data-dark-theme]) .icon-btn:hover,
      :host([data-dark-theme]) .tabs,
      :host([data-dark-theme]) .profile-btn,
      :host([data-dark-theme]) .contrast-btn,
      :host([data-dark-theme]) .stepper-btn,
      :host([data-dark-theme]) .align-btn,
      :host([data-dark-theme]) .reading-aids-grid > .toggle-row,
      :host([data-dark-theme]) .reading-aids-grid > .select-row {
        background: #383838;
      }
      :host([data-dark-theme]) .icon-btn:hover {
        background: #4a4a4a;
      }
      :host([data-dark-theme]) .tabs {
        background: #181818;
      }
      :host([data-dark-theme]) .tab,
      :host([data-dark-theme]) .section-label,
      :host([data-dark-theme]) .profile-name,
      :host([data-dark-theme]) .contrast-btn,
      :host([data-dark-theme]) .stepper-btn,
      :host([data-dark-theme]) .align-btn,
      :host([data-dark-theme]) .toggle-label,
      :host([data-dark-theme]) .range-row,
      :host([data-dark-theme]) .select-row,
      :host([data-dark-theme]) .info-row,
      :host([data-dark-theme]) .timer-settings label,
      :host([data-dark-theme]) .inline-status {
        color: #cbd5e1;
      }
      :host([data-dark-theme]) .tab:hover {
        color: #f1f5f9;
      }
      :host([data-dark-theme]) .tab.active,
      :host([data-dark-theme]) .profile-btn.active,
      :host([data-dark-theme]) .contrast-btn.active,
      :host([data-dark-theme]) .align-btn.active {
        background: #505050;
        color: #fff;
      }
      :host([data-dark-theme]) .profile-btn,
      :host([data-dark-theme]) .contrast-btn,
      :host([data-dark-theme]) .stepper-btn,
      :host([data-dark-theme]) .align-btn {
        border-color: #5a5a5a;
      }
      :host([data-dark-theme]) .profile-btn:hover,
      :host([data-dark-theme]) .stepper-btn:hover {
        background: #4a4a4a;
      }
      :host([data-dark-theme]) .toggle-row {
        border-bottom-color: #475569;
      }
      :host([data-dark-theme]) .stepper-btn.reset {
        background: transparent;
      }
      :host([data-dark-theme]) .stepper-btn.reset:hover {
        background: #450a0a;
      }
      :host([data-dark-theme]) .select-row select,
      :host([data-dark-theme]) .timer-settings input {
        background: #1c1c1c;
        border-color: #5a5a5a;
        color: #f1f5f9;
      }
      :host([data-dark-theme]) .action-btn,
      :host([data-dark-theme]) .reset-all-btn {
        background: #242424;
        color: #e0e0e0;
      }
      :host([data-dark-theme]) .action-btn:hover,
      :host([data-dark-theme]) .reset-all-btn:hover {
        background: #4a4a4a;
        color: #fff;
      }
      :host([data-dark-theme]) .calm-notice {
        background: #333;
        color: #f0f0f0;
      }
      :host([data-dark-theme]) .calm-notice button,
      :host([data-dark-theme]) .page-outline a {
        color: #e0e0e0;
      }
      :host([data-dark-theme]) .calm-notice.assertive {
        background: #450a0a;
      }
      :host([data-dark-theme]) .page-outline {
        border-left-color: #5a5a5a;
      }
      :host([data-dark-theme]) .profile-disclosure {
        background: #292929;
        border-color: #5a5a5a;
      }
      :host([data-dark-theme]) .profile-disclosure summary {
        color: #f1f5f9;
      }
      :host([data-dark-theme]) .reading-aids-grid > .toggle-row,
      :host([data-dark-theme]) .reading-aids-grid > .select-row {
        border-color: #4a4a4a;
      }
      :host([data-dark-theme]) .link-highlight-description {
        color: #bdbdbd;
      }

      @media (max-width: 420px) {
        .profile-grid,
        .contrast-grid {
          grid-template-columns: repeat(2, minmax(0, 1fr));
        }
        .panel-body {
          padding: 14px 12px 18px;
        }
        .panel-header {
          padding: 12px;
        }
      }
      @media (max-width: 360px) {
        .reading-aids-grid {
          grid-template-columns: minmax(0, 1fr);
        }
      }
    `}var ht=L(()=>{"use strict"});function ie(t,e){return`<span data-i18n="${t}">${e(t)}</span>`}function te(t,e,n){return String(t[e])===n?" selected":""}function O(t,e,n){let i=n.options.map(a=>`<option value="${a.value}"${te(t,n.setting,a.value)} data-i18n="${a.labelKey}">${e(a.labelKey)}</option>`).join("");return`
    <label class="select-row" for="${n.id}">
      ${ie(n.labelKey,e)}
      <select id="${n.id}" data-setting="${n.setting}" data-i18n-label="${n.ariaKey}" aria-label="${e(n.ariaKey)}">
        ${i}
      </select>
    </label>`}function R(t,e,n){let i=n.setting==="speechRate"?`${Number(t[n.setting]).toFixed(1)}×`:`${String(t[n.setting])}%`;return`
    <label class="range-row" for="${n.id}">
      <span>${ie(n.labelKey,e)} <output data-value-for="${n.setting}">${i}</output></span>
      <input id="${n.id}" class="range-control" type="range" min="${n.min}" max="${n.max}" step="${n.step}" data-setting="${n.setting}" value="${String(t[n.setting])}" data-i18n-label="${n.ariaKey}" aria-label="${e(n.ariaKey)}">
    </label>`}function H(t,e,n){let i=n.extraClass?` ${n.extraClass}`:"",a=n.extraClass?`<span class="link-highlight-description" id="link-highlight-description" data-i18n="highlightLinksDescription">${e("highlightLinksDescription")}</span>`:"";return`
    <div class="toggle-row${i}">
      <span class="toggle-label">${ie(n.labelKey,e)}${a}</span>
      <button class="toggle" role="switch" aria-checked="${t[n.setting]}" data-toggle="${n.setting}" data-i18n-label="${n.ariaKey}" aria-label="${e(n.ariaKey)}"${n.extraClass?' aria-describedby="link-highlight-description"':""}>
        <span class="toggle-thumb"></span>
      </button>
    </div>`}function pe(t,e,n){return`
    <div class="section-label" data-i18n="${n.labelKey}">${e(n.labelKey)}</div>
    <div class="stepper-row">
      <button class="stepper-btn" data-action="${n.setting}-down" data-i18n-label="${n.downKey}" aria-label="${e(n.downKey)}">−</button>
      <span class="stepper-value" id="${n.setting}-val">${String(t[n.setting])}%</span>
      <button class="stepper-btn" data-action="${n.setting}-up" data-i18n-label="${n.upKey}" aria-label="${e(n.upKey)}">+</button>
      <button class="stepper-btn reset" data-action="${n.setting}-reset" data-i18n-label="${n.resetKey}" aria-label="${e(n.resetKey)}" data-i18n-title="reset" title="${e("reset")}">↺</button>
    </div>`}function xt(t,e){return`
      <style id="a11y-widget-style"></style>
      <div id="wrapper" class="wrapper">
        <button
          id="a11y-trigger"
          class="trigger-btn"
          data-i18n-label="openSettings"
          aria-label="${e("openSettings")}"
          aria-expanded="false"
          aria-controls="a11y-panel"
          data-i18n-title="widgetTitle"
          title="${e("widgetTitle")}"
        >
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="28" height="28" aria-hidden="true" focusable="false">
            <circle cx="32" cy="32" r="30" fill="none" stroke="currentColor" stroke-width="4"/>
            <circle cx="32" cy="14" r="5" fill="currentColor"/>
            <path d="M20 30 h24 M32 18 v12 M24 42 l-4 12 M40 42 l4 12" stroke="currentColor" stroke-width="4" stroke-linecap="round" fill="none"/>
          </svg>
        </button>

        <div id="a11y-panel" class="panel hidden" role="dialog" data-i18n-label="settingsDialog" aria-label="${e("settingsDialog")}" tabindex="-1">
          <div class="panel-header">
            <div class="panel-heading">
              <span class="panel-title" data-i18n="settings">${e("settings")}</span>
              <span id="save-status" class="save-status" role="status" aria-live="polite" aria-atomic="true"></span>
            </div>
            <button id="a11y-close" class="icon-btn" data-i18n-label="closePanel" aria-label="${e("closePanel")}" data-i18n-title="close" title="${e("close")}">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" focusable="false">
                <path d="M18 6L6 18M6 6l12 12" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/>
              </svg>
            </button>
          </div>
          <div class="panel-body">

            <label class="select-row language-row" for="language-select">
              ${ie("language",e)}
              <select id="language-select" data-i18n-label="language" aria-label="${e("language")}">
                <option value="auto"${te(t,"language","auto")} data-i18n="automatic">${e("automatic")}</option>
                <option value="de"${te(t,"language","de")} data-i18n="german">${e("german")}</option>
                <option value="en"${te(t,"language","en")} data-i18n="english">${e("english")}</option>
              </select>
            </label>

            ${O(t,e,{id:"widget-theme",labelKey:"widgetAppearance",setting:"widgetTheme",ariaKey:"widgetAppearance",options:[{value:"system",labelKey:"system"},{value:"light",labelKey:"light"},{value:"dark",labelKey:"dark"}]})}

            <nav class="tabs" role="tablist" data-i18n-label="settingsCategories" aria-label="${e("settingsCategories")}">
              <button class="tab active" role="tab" aria-selected="true" aria-controls="tab-profiles" id="btn-profiles" data-i18n="profiles">${e("profiles")}</button>
              <button class="tab" role="tab" aria-selected="false" aria-controls="tab-display" id="btn-display" tabindex="-1" data-i18n="display">${e("display")}</button>
              <button class="tab" role="tab" aria-selected="false" aria-controls="tab-reading" id="btn-reading" tabindex="-1" data-i18n="readingAids">${e("readingAids")}</button>
            </nav>

            <div class="tab-panel" id="tab-profiles" role="tabpanel" aria-labelledby="btn-profiles">
              <div class="section-label" data-i18n="presets">${e("presets")}</div>
              <div class="profile-grid">
                <button class="profile-btn" data-profile="vision" data-i18n-label="enableVisualProfile" aria-label="${e("enableVisualProfile")}">
                  <span class="profile-icon">👁</span><span class="profile-name" data-i18n="visualImpairment">${e("visualImpairment")}</span>
                </button>
                <button class="profile-btn" data-profile="dyslexie" data-i18n-label="enableDyslexiaProfile" aria-label="${e("enableDyslexiaProfile")}">
                  <span class="profile-icon">📖</span><span class="profile-name" data-i18n="dyslexia">${e("dyslexia")}</span>
                </button>
                <button class="profile-btn" data-profile="adhs" data-i18n-label="enableAdhdMode" aria-label="${e("enableAdhdMode")}">
                  <span class="profile-icon">🧠</span><span class="profile-name" data-i18n="adhdMode">${e("adhdMode")}</span>
                </button>
                <button class="profile-btn" data-profile="motor" data-i18n-label="enableMotorProfile" aria-label="${e("enableMotorProfile")}">
                  <span class="profile-icon">🖱</span><span class="profile-name" data-i18n="motorSkills">${e("motorSkills")}</span>
                </button>
                <button class="profile-btn" data-profile="kognitiv" data-i18n-label="enableCognitiveProfile" aria-label="${e("enableCognitiveProfile")}">
                  <span class="profile-icon">💡</span><span class="profile-name" data-i18n="cognitive">${e("cognitive")}</span>
                </button>
                <button class="profile-btn" data-profile="epilepsie" data-i18n-label="enableEpilepsyProfile" aria-label="${e("enableEpilepsyProfile")}">
                  <span class="profile-icon">⚡</span><span class="profile-name" data-i18n="epilepsy">${e("epilepsy")}</span>
                </button>
              </div>
            </div>

            <div class="tab-panel hidden" id="tab-display" role="tabpanel" aria-labelledby="btn-display">
              <div class="section-label" data-i18n="contrast">${e("contrast")}</div>
              <div class="contrast-grid">
                <button class="contrast-btn${t.contrast==="normal"?" active":""}" data-contrast="normal" aria-pressed="${t.contrast==="normal"}" data-i18n="normal">${e("normal")}</button>
                <button class="contrast-btn${t.contrast==="dark"?" active":""}" data-contrast="dark" aria-pressed="${t.contrast==="dark"}" data-i18n="dark">${e("dark")}</button>
                <button class="contrast-btn${t.contrast==="light"?" active":""}" data-contrast="light" aria-pressed="${t.contrast==="light"}" data-i18n="light">${e("light")}</button>
                <button class="contrast-btn${t.contrast==="high"?" active":""}" data-contrast="high" aria-pressed="${t.contrast==="high"}" data-i18n="highContrast">${e("highContrast")}</button>
              </div>

              ${pe(t,e,{setting:"textSize",labelKey:"textSize",downKey:"decreaseTextSize",upKey:"increaseTextSize",resetKey:"resetTextSize"})}
              ${pe(t,e,{setting:"lineHeight",labelKey:"lineHeight",downKey:"decreaseLineHeight",upKey:"increaseLineHeight",resetKey:"resetLineHeight"})}
              ${pe(t,e,{setting:"letterSpacing",labelKey:"letterSpacing",downKey:"decreaseLetterSpacing",upKey:"increaseLetterSpacing",resetKey:"resetLetterSpacing"})}

              <div class="section-label" data-i18n="textAlign">${e("textAlign")}</div>
              <div class="align-row">
                ${yt.map(n=>`<button class="align-btn${String(t.textAlign)===n.value?" active":""}" data-align="${n.value}" aria-pressed="${String(t.textAlign)===n.value}" data-i18n="${n.labelKey}">${e(n.labelKey)}</button>`).join("")}
              </div>
            </div>

            <div class="tab-panel hidden" id="tab-reading" role="tabpanel" aria-labelledby="btn-reading">
              <details class="profile-disclosure" data-profile-settings="general" open>
                <summary data-i18n="generalReadingAids">${e("generalReadingAids")}</summary>
                <div class="profile-settings-content reading-aids-grid">
                  ${R(t,e,{id:"general-text-size",labelKey:"fontSize",setting:"textSize",ariaKey:"fontSize",min:60,max:400,step:10})}
                  ${H(t,e,{labelKey:"readingProgress",setting:"readingProgress",ariaKey:"showReadingProgress"})}
                  ${H(t,e,{labelKey:"showReadingTime",setting:"readingTime",ariaKey:"showEstimatedReadingTime"})}
                  <div id="reading-time-row" class="info-row"><span data-i18n="estimatedReadingTime">${e("estimatedReadingTime")}</span><strong id="reading-time">${e("calculating")}</strong></div>

                  ${H(t,e,{labelKey:"readingRuler",setting:"readingRuler",ariaKey:"enableReadingRuler"})}
                  ${O(t,e,{id:"ruler-movement",labelKey:"rulerMovement",setting:"rulerMovement",ariaKey:"rulerMovement",options:[{value:"snap",labelKey:"snapToLines"},{value:"pointer",labelKey:"followPointer"}]})}
                  ${H(t,e,{labelKey:"highlightLinks",setting:"linkHighlight",ariaKey:"highlightLinks",extraClass:"link-highlight-setting"})}
                  ${H(t,e,{labelKey:"markHeadings",setting:"headingHighlight",ariaKey:"markHeadings"})}
                  ${H(t,e,{labelKey:"grayscale",setting:"grayscale",ariaKey:"enableGrayscale"})}
                  ${H(t,e,{labelKey:"readingMagnifier",setting:"readingMagnifier",ariaKey:"enableReadingMagnifier"})}

                  <div class="section-label" data-i18n="readAloud">${e("readAloud")}</div>
                  <div class="action-row">
                    <button class="action-btn" type="button" data-speech="play" data-i18n-label="readAloudSelection" aria-label="${e("readAloudSelection")}" data-i18n="readAloud">${e("readAloud")}</button>
                    <button class="action-btn" type="button" data-speech="pause" data-i18n-label="pauseReading" aria-label="${e("pauseReading")}" data-i18n="pause">${e("pause")}</button>
                    <button class="action-btn" type="button" data-speech="stop" data-i18n-label="stopReading" aria-label="${e("stopReading")}" data-i18n="stop">${e("stop")}</button>
                  </div>
                  ${R(t,e,{id:"speech-rate",labelKey:"speechRate",setting:"speechRate",ariaKey:"speechRate",min:.7,max:1.5,step:.1})}
                  <div id="speech-status" class="inline-status" role="status" aria-live="polite"></div>
                </div>
              </details>

              <details class="profile-disclosure" data-profile-settings="vision">
                <summary data-i18n="visualImpairment">${e("visualImpairment")}</summary>
                <div class="profile-settings-content reading-aids-grid">
                  ${R(t,e,{id:"vision-text-size",labelKey:"fontSize",setting:"textSize",ariaKey:"fontSizeVisual",min:80,max:200,step:5})}
                  ${R(t,e,{id:"vision-line-height",labelKey:"lineHeight",setting:"lineHeight",ariaKey:"lineHeightVisual",min:100,max:220,step:5})}
                  ${R(t,e,{id:"vision-letter-spacing",labelKey:"letterSpacing",setting:"letterSpacing",ariaKey:"letterSpacingVisual",min:100,max:180,step:5})}
                  ${O(t,e,{id:"vision-font",labelKey:"readingFont",setting:"readingFont",ariaKey:"readingFontVisual",options:bt})}
                  ${H(t,e,{labelKey:"highlightLinks",setting:"linkHighlight",ariaKey:"visualHighlightLinks"})}
                  ${H(t,e,{labelKey:"highlightHeadings",setting:"headingHighlight",ariaKey:"visualHighlightHeadings"})}
                  ${H(t,e,{labelKey:"limitLongLines",setting:"constrainLineWidth",ariaKey:"visualLimitLines"})}
                  ${H(t,e,{labelKey:"grayscale",setting:"grayscale",ariaKey:"visualGrayscale"})}
                </div>
              </details>

              <details class="profile-disclosure" data-profile-settings="dyslexie">
                <summary data-i18n="dyslexiaSettings">${e("dyslexiaSettings")}</summary>
                <div class="profile-settings-content reading-aids-grid">
                  ${O(t,e,{id:"dyslexie-font",labelKey:"readingFont",setting:"readingFont",ariaKey:"dyslexiaFont",options:Zt})}
                  ${R(t,e,{id:"dyslexie-text-size",labelKey:"fontSize",setting:"textSize",ariaKey:"fontSize",min:80,max:200,step:10})}
                  ${R(t,e,{id:"dyslexie-line-height",labelKey:"lineHeight",setting:"lineHeight",ariaKey:"lineHeight",min:100,max:220,step:10})}
                  ${R(t,e,{id:"dyslexie-letter-spacing",labelKey:"letterSpacing",setting:"letterSpacing",ariaKey:"letterSpacing",min:100,max:180,step:5})}
                  ${R(t,e,{id:"dyslexie-word-spacing",labelKey:"wordSpacing",setting:"wordSpacing",ariaKey:"wordSpacing",min:80,max:180,step:5})}
                  ${H(t,e,{labelKey:"limitLongLines",setting:"constrainLineWidth",ariaKey:"limitLongLines"})}
                  ${O(t,e,{id:"dyslexie-background",labelKey:"backgroundColor",setting:"colorTheme",ariaKey:"backgroundColor",options:[{value:"normal",labelKey:"default"},{value:"cream",labelKey:"cream"},{value:"lightblue",labelKey:"lightBlue"}]})}
                </div>
              </details>

              <details class="profile-disclosure" data-profile-settings="kognitiv">
                <summary data-i18n="cognitiveSettings">${e("cognitiveSettings")}</summary>
                <div class="profile-settings-content reading-aids-grid">
                  ${O(t,e,{id:"kognitiv-font",labelKey:"readingFont",setting:"readingFont",ariaKey:"readingFontCognitive",options:bt})}
                  ${R(t,e,{id:"kognitiv-text-size",labelKey:"fontSize",setting:"textSize",ariaKey:"fontSizeCognitive",min:80,max:200,step:10})}
                  ${R(t,e,{id:"kognitiv-line-height",labelKey:"lineHeight",setting:"lineHeight",ariaKey:"lineHeightCognitive",min:100,max:220,step:10})}
                  ${R(t,e,{id:"kognitiv-letter-spacing",labelKey:"letterSpacing",setting:"letterSpacing",ariaKey:"letterSpacingCognitive",min:100,max:180,step:5})}
                  ${R(t,e,{id:"kognitiv-word-spacing",labelKey:"wordSpacing",setting:"wordSpacing",ariaKey:"wordSpacingCognitive",min:80,max:180,step:5})}
                  ${O(t,e,{id:"kognitiv-text-align",labelKey:"textAlign",setting:"textAlign",ariaKey:"textAlignCognitive",options:yt})}
                  ${H(t,e,{labelKey:"limitLongLines",setting:"constrainLineWidth",ariaKey:"limitTextWidthCognitive"})}
                  ${H(t,e,{labelKey:"stopAnimations",setting:"reduceDistractions",ariaKey:"stopAnimationsCognitive"})}
                  ${H(t,e,{labelKey:"calmNotices",setting:"calmNotifications",ariaKey:"enableCalmNotices"})}
                </div>
              </details>

              <details class="profile-disclosure" data-profile-settings="adhs">
                <summary data-i18n="adhdMode">${e("adhdMode")}</summary>
                <div class="profile-settings-content reading-aids-grid">
                  <div class="section-label" data-i18n="orientation">${e("orientation")}</div>
                  ${H(t,e,{labelKey:"focusMask",setting:"focusMode",ariaKey:"enableFocusMask"})}
                  ${R(t,e,{id:"ruler-height",labelKey:"maskHeight",setting:"rulerHeight",ariaKey:"maskHeight",min:60,max:240,step:10})}

                  <div class="section-label" data-i18n="distractions">${e("distractions")}</div>
                  ${H(t,e,{labelKey:"stopAnimations",setting:"reduceDistractions",ariaKey:"stopAnimations"})}
                  ${H(t,e,{labelKey:"hideBanners",setting:"hideDistractions",ariaKey:"hideBanners"})}

                  <div class="section-label" data-i18n="reading">${e("reading")}</div>
                  ${H(t,e,{labelKey:"bionicReading",setting:"bionicReading",ariaKey:"enableBionicReading"})}
                  ${O(t,e,{id:"reading-font",labelKey:"readingFont",setting:"readingFont",ariaKey:"readingFont",options:Jt})}
                  ${R(t,e,{id:"word-spacing",labelKey:"wordSpacing",setting:"wordSpacing",ariaKey:"wordSpacing",min:80,max:180,step:5})}
                  ${H(t,e,{labelKey:"limitWidth60",setting:"constrainLineWidth",ariaKey:"limitTextWidth"})}
                  ${H(t,e,{labelKey:"highlightCurrentParagraph",setting:"highlightParagraph",ariaKey:"highlightCurrentParagraph"})}
                  ${H(t,e,{labelKey:"highlightSentenceWhileReading",setting:"highlightSentence",ariaKey:"highlightSentence"})}

                  <div class="section-label" data-i18n="readingTimeAndTimer">${e("readingTimeAndTimer")}</div>
                  ${H(t,e,{labelKey:"enableFocusTimer",setting:"pomodoroEnabled",ariaKey:"enableFocusTimer"})}
                  <div id="timer-controls"${t.pomodoroEnabled?"":" hidden"}>
                    <div class="timer-settings">
                      <label for="pomodoro-minutes" data-i18n="focusMinutes">${e("focusMinutes")}</label>
                      <input id="pomodoro-minutes" type="number" min="1" max="90" data-setting="pomodoroMinutes" value="${String(t.pomodoroMinutes)}" data-i18n-label="focusDuration" aria-label="${e("focusDuration")}">
                      <label for="break-minutes" data-i18n="breakMinutes">${e("breakMinutes")}</label>
                      <input id="break-minutes" type="number" min="1" max="30" data-setting="breakMinutes" value="${String(t.breakMinutes)}" data-i18n-label="breakDuration" aria-label="${e("breakDuration")}">
                    </div>
                    <div class="action-row">
                      <button class="action-btn" type="button" data-timer="start" data-i18n="start">${e("start")}</button>
                      <button class="action-btn" type="button" data-timer="pause" data-i18n="pause">${e("pause")}</button>
                      <button class="action-btn" type="button" data-timer="reset" data-i18n="reset">${e("reset")}</button>
                    </div>
                    <div id="timer-status" class="inline-status" role="timer" aria-live="off">${String(t.pomodoroMinutes).padStart(2,"0")}:00 ${e("focus")}</div>
                    <div id="timer-notice" class="calm-notice" role="status" aria-live="polite" hidden>
                      <span id="timer-notice-text"></span>
                      <button type="button" data-dismiss="timer-notice" data-i18n-label="closeNotice" aria-label="${e("closeNotice")}" data-i18n="close">${e("close")}</button>
                    </div>
                    ${H(t,e,{labelKey:"timerTone",setting:"timerSound",ariaKey:"enableTimerTone"})}
                  </div>

                  <div class="section-label" data-i18n="summaryStructure">${e("summaryStructure")}</div>
                  ${H(t,e,{labelKey:"showOutline",setting:"summaryMode",ariaKey:"showOutline"})}
                  <div id="page-outline" class="page-outline" hidden></div>
                  ${H(t,e,{labelKey:"collapsibleParagraphs",setting:"collapseLongParagraphs",ariaKey:"collapsibleParagraphs"})}

                  <div class="section-label" data-i18n="calmAppearance">${e("calmAppearance")}</div>
                  ${O(t,e,{id:"color-theme",labelKey:"colorScheme",setting:"colorTheme",ariaKey:"colorScheme",options:[{value:"normal",labelKey:"default"},{value:"soft",labelKey:"muted"},{value:"sepia",labelKey:"sepia"},{value:"dark",labelKey:"dark"},{value:"cream",labelKey:"cream"},{value:"lightblue",labelKey:"lightBlue"}]})}
                  ${H(t,e,{labelKey:"reduceSaturation",setting:"reducedSaturation",ariaKey:"reduceSaturation"})}
                  ${H(t,e,{labelKey:"calmNotices",setting:"calmNotifications",ariaKey:"enableCalmNotices"})}
                </div>
              </details>
            </div>
            <button id="reset-all" class="reset-all-btn" type="button" data-i18n="resetEverything">${e("resetEverything")}</button>
          </div>
        </div>
      </div>
      <div id="reading-progress" class="reading-progress" role="progressbar" data-i18n-label="readingProgress" aria-label="${e("readingProgress")}" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0" aria-valuetext="${e("readingProgressPercentAria",{percent:0})}">
        <div class="reading-progress-fill" id="reading-progress-fill"></div>
        <span class="reading-progress-label" id="reading-progress-label">${e("readingProgressLabel")}</span>
      </div>
      <div id="focus-mask-overlay" class="focus-mask-overlay" aria-hidden="true"></div>
      <div id="reading-ruler" class="reading-ruler" aria-hidden="true"></div>
      <div id="reading-magnifier" class="reading-magnifier" aria-hidden="true">
        <span class="reading-magnifier-title" data-i18n="magnifierTitle">${e("magnifierTitle")}</span>
        <div id="reading-magnifier-viewport" class="reading-magnifier-viewport">
          <div id="reading-magnifier-content" class="reading-magnifier-content"></div>
        </div>
      </div>
    `}var ue,fe,me,he,bt,Zt,Jt,yt,vt=L(()=>{"use strict";ue={value:"system",labelKey:"system"},fe={value:"atkinson",labelKey:"fontAtkinson"},me={value:"lexend",labelKey:"fontLexend"},he={value:"opendyslexic",labelKey:"fontOpenDyslexic"},bt=[ue,fe,me,he],Zt=[ue,he,me,fe],Jt=[ue,he,fe,me],yt=[{value:"standard",labelKey:"default"},{value:"left",labelKey:"left"},{value:"center",labelKey:"centered"}]});function St(t,e){let{shadow:n}=t;t.shadow.querySelector("#language-select")?.addEventListener("change",i=>{let a=i.currentTarget.value;W("language",a==="de"||a==="en"?a:"auto"),e.onLanguageChange(k().language)}),n.querySelectorAll(".profile-btn").forEach(i=>{i.addEventListener("click",()=>{let a=i.dataset.profile;if(!a)return;let r=G[a],o=k();if(r){if(o.profile!==a){let c=o.profile?G[o.profile]:void 0;c&&Object.keys(c).forEach(f=>{Object.assign(o,{[f]:y[f]})}),o.profile=a}Object.assign(o,r)}else{let c=o.profile?G[o.profile]:void 0;c&&Object.keys(c).forEach(f=>{Object.assign(o,{[f]:y[f]})}),o.profile=o.profile===a?null:a}let d=null;n.querySelectorAll("[data-profile-settings]").forEach(c=>{c.toggleAttribute("open",c.dataset.profileSettings==="general"||c.dataset.profileSettings===a),c.hasAttribute("open")&&(d=c)}),e.applyChange(),r&&e.onPresetApplied(d)})}),n.querySelector("#reset-all")?.addEventListener("click",e.onReset),n.querySelectorAll("button[data-speech]").forEach(i=>{i.addEventListener("click",()=>{let a=i.dataset.speech;(a==="play"||a==="pause"||a==="stop")&&e.onSpeech(a)})}),n.querySelectorAll("button[data-timer]").forEach(i=>{i.addEventListener("click",()=>{let a=i.dataset.timer;(a==="start"||a==="pause"||a==="reset")&&e.onTimer(a)})}),n.querySelector('[data-dismiss="timer-notice"]')?.addEventListener("click",e.onDismissNotice),n.querySelectorAll(".contrast-btn").forEach(i=>{i.addEventListener("click",()=>{let a=i.dataset.contrast;(a==="normal"||a==="dark"||a==="light"||a==="high")&&(W("contrast",a),e.applyChange())})}),n.querySelectorAll(".stepper-btn").forEach(i=>{i.addEventListener("click",()=>{let[a,r]=(i.dataset.action??"").split("-");if(a!=="textSize"&&a!=="lineHeight"&&a!=="letterSpacing")return;let o=a,d=ye[o],c=k()[o];if(r==="reset")W(o,y[o]);else if(r==="up")W(o,Math.min(c+d.step,d.max));else if(r==="down")W(o,Math.max(c-d.step,d.min));else return;e.applyChange()})}),n.querySelectorAll(".align-btn").forEach(i=>{i.addEventListener("click",()=>{let a=i.dataset.align;(a==="standard"||a==="left"||a==="center")&&(W("textAlign",a),e.applyChange())})}),n.querySelectorAll("[data-setting]").forEach(i=>{let a=()=>{let r=i.dataset.setting;if(r){if(i instanceof HTMLInputElement&&(i.type==="range"||i.type==="number")){let o=Number(i.value),d=Number(i.min)||o,c=Number(i.max)||o;de(r,Math.min(c,Math.max(d,o)))}else de(r,i.value);(r==="pomodoroMinutes"||r==="breakMinutes")&&e.onTimerSettingChange(),e.applyChange()}};i.addEventListener(i instanceof HTMLInputElement&&i.type==="range"?"input":"change",a)}),n.querySelectorAll("button.toggle").forEach(i=>{i.addEventListener("click",()=>{let a=i.dataset.toggle;a&&(Me(a),a==="readingRuler"&&!k().readingRuler&&W("focusMode",!1),e.applyChange())})})}var wt=L(()=>{"use strict";K();Q();le()});function kt(t){let e=Array.from(t.querySelectorAll("button.tab")),n=Array.from(t.querySelectorAll(".tab-panel"));function i(a){e.forEach(d=>{d.classList.remove("active"),d.setAttribute("aria-selected","false"),d.setAttribute("tabindex","-1")}),n.forEach(d=>d.classList.add("hidden")),a.classList.add("active"),a.setAttribute("aria-selected","true"),a.setAttribute("tabindex","0");let r=a.getAttribute("aria-controls"),o=r?t.getElementById(r):null;o&&o.classList.remove("hidden")}return e.forEach(a=>{a.addEventListener("click",()=>i(a)),a.addEventListener("keydown",r=>{let o=e.indexOf(a),d=-1;r.key==="ArrowRight"&&(d=(o+1)%e.length),r.key==="ArrowLeft"&&(d=(o-1+e.length)%e.length),d>=0&&(r.preventDefault(),e[d].focus(),i(e[d]))})}),{switchTab(a){let r=t.getElementById(a);r instanceof HTMLButtonElement&&i(r)}}}var Tt=L(()=>{"use strict"});function Et(t,e){let n=window.matchMedia?.("(prefers-color-scheme: dark)")??null;function i(){let a=e().widgetTheme==="dark"||e().widgetTheme==="system"&&!!n?.matches;t.toggleAttribute("data-dark-theme",a)}return n?.addEventListener?n.addEventListener("change",i):n?.addListener&&n.addListener(i),{update:i}}var Lt=L(()=>{"use strict"});function P(t,e){let n=t.querySelector(e);if(!n)throw new Error(`Accessibility widget element missing: ${e}`);return n}function Mt(t,e){document.getElementById(M.widgetId)?.remove();let n=document.createElement("div");n.id=M.widgetId,n.style.cssText="position:fixed;bottom:20px;left:20px;z-index:999999;",n.toggleAttribute("data-reduced-motion",e.shouldReduceMotion()),document.body.appendChild(n);let i=n.attachShadow({mode:"open"}),a=()=>q(k().language),r=(p,S)=>_(p,S,a()),o={host:n,shadow:i,getState:k,language:a,t:r,save:Pe,motion:e};i.innerHTML=xt(k(),r),P(i,"#a11y-widget-style").textContent=mt(),ee(i,a()),n.lang=a(),He(p=>{let S=i.getElementById("save-status");S&&(S.textContent=r(p?"saved":"saveFailed"),S.classList.remove("error"),S.classList.toggle("visible",!0),p||S.classList.add("error"))});let d=P(i,"#a11y-trigger"),c=P(i,"#a11y-panel"),f=P(i,"#wrapper"),s=P(i,"#language-select"),b=st(P(i,"#reading-progress"),P(i,"#reading-progress-fill"),P(i,"#reading-progress-label"),k,r),x=tt(P(i,"#focus-mask-overlay")),h=dt(P(i,"#reading-ruler"),x,k),g=ot(P(i,"#reading-magnifier"),P(i,"#reading-magnifier-viewport"),P(i,"#reading-magnifier-content"),k),l=gt(P(i,"#reading-time-row"),P(i,"#reading-time"),k,r),u=nt({controls:P(i,"#timer-controls"),status:P(i,"#timer-status"),notice:P(i,"#timer-notice"),noticeText:P(i,"#timer-notice-text")},k,r),m=Ue(),w=Ze(k),E=Xe(P(i,"#page-outline"),k,e),$=Qe({getState:k,motion:e,bionic:m,collapsible:w,outline:E,readingTime:l}),T=ut(P(i,"#speech-status"),k,r,$.getCurrentParagraph),C=kt(i),Y=Et(n,k);function X(){u.refreshText(),l.refreshText(),b.refreshText(),T.refreshText(),t.apply()}function B(){Y.update(),i.querySelectorAll(".profile-btn").forEach(p=>{p.classList.toggle("active",p.dataset.profile===k().profile)}),i.querySelectorAll(".contrast-btn").forEach(p=>{let S=p.dataset.contrast===k().contrast;p.classList.toggle("active",S),p.setAttribute("aria-pressed",String(S))}),i.querySelectorAll(".stepper-value").forEach(p=>{let S=p.id.replace("-val","");p.textContent=`${k()[S]}%`}),i.querySelectorAll(".align-btn").forEach(p=>{let S=p.dataset.align===k().textAlign;p.classList.toggle("active",S),p.setAttribute("aria-pressed",String(S))}),i.querySelectorAll("button.toggle").forEach(p=>{let S=p.dataset.toggle,z=!!k()[S];p.setAttribute("aria-checked",String(z)),p.classList.toggle("on",z)}),i.querySelectorAll("[data-setting]").forEach(p=>{let S=p.dataset.setting;p.value=String(k()[S]),i.querySelectorAll(`[data-value-for="${S}"]`).forEach(z=>{z.textContent=S==="speechRate"?`${Number(k()[S]).toFixed(1)}×`:`${String(k()[S])}%`})}),l.sync(),u.sync(),b.update(),g.sync(),h.update(),$.update(),T.syncHighlight()}function j(){B(),t.apply(),o.save()}St(o,{applyChange:j,onLanguageChange:()=>{let p=a();n.lang=p,re(p),s.value=k().language,ee(i,p),X(),o.save()},onReset:()=>{T.stop(),Ae(),u.reset(),s.value=k().language,n.lang=a(),ee(i,a()),B(),re(a()),X(),o.save()},onPresetApplied:p=>{C.switchTab("btn-reading"),p&&window.requestAnimationFrame(()=>{p.scrollIntoView({block:"nearest",behavior:e.shouldReduceMotion()?"auto":"smooth"})})},onSpeech:p=>{p==="play"&&T.start(),p==="pause"&&T.pause(),p==="stop"&&T.stop()},onTimer:p=>{p==="start"&&u.start(),p==="pause"&&u.pause(),p==="reset"&&u.reset()},onTimerSettingChange:()=>{u.resetAfterSettingsChange(),u.updateDisplay()},onDismissNotice:()=>u.hideNotice()});let V=!1;function Pt(){V=!0,c.classList.remove("hidden"),d.setAttribute("aria-expanded","true"),d.setAttribute("data-i18n-label","closeSettings"),d.setAttribute("aria-label",r("closeSettings")),c.focus()}function Z(){V=!1,c.classList.add("hidden"),d.setAttribute("aria-expanded","false"),d.setAttribute("data-i18n-label","openSettings"),d.setAttribute("aria-label",r("openSettings")),d.focus()}d.addEventListener("click",()=>V?Z():Pt()),P(i,"#a11y-close").addEventListener("click",Z),document.addEventListener("click",p=>{V&&!p.composedPath().includes(f)&&Z()}),i.addEventListener("keydown",p=>{p instanceof KeyboardEvent&&p.key==="Escape"&&V&&Z()}),c.addEventListener("keydown",p=>{if(p.key!=="Tab"||!V)return;let S=Array.from(c.querySelectorAll('a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'));if(!S.length)return;let z=S[0],U=S[S.length-1];p.shiftKey&&i.activeElement===z?(p.preventDefault(),U.focus()):!p.shiftKey&&i.activeElement===U&&(p.preventDefault(),z.focus())});let ne=0,ae=null;function be(p){ae={x:p.clientX,y:p.clientY,target:p.target},!ne&&(ne=window.requestAnimationFrame(()=>{ne=0;let S=ae;ae=null,S&&((k().readingRuler||k().focusMode)&&h.position(S.x,S.y),k().highlightParagraph&&$.updateParagraphHighlight(S.target),l.updateScope(S.target),k().readingMagnifier&&g.update(S.x,S.y))}))}document.addEventListener("pointermove",be,{passive:!0}),document.addEventListener("pointerdown",be,{passive:!0}),document.addEventListener("focusin",p=>{if(!(p.target instanceof Element))return;let S=p.target.getBoundingClientRect(),z=S.left+S.width/2,U=S.top+S.height/2;(k().readingRuler||k().focusMode)&&h.position(z,U),k().highlightParagraph&&$.updateParagraphHighlight(p.target),l.updateScope(p.target),k().readingMagnifier&&g.update(z,U)}),document.addEventListener("click",p=>{if(!(p.target instanceof Element))return;let S=p.target.closest("p.a11y-collapsible");!S||p.target.closest("a, button, input, select, textarea")||w.toggle(S)}),document.addEventListener("keydown",p=>{!(p.target instanceof Element)||!p.target.matches("p.a11y-collapsible")||p.key!=="Enter"&&p.key!==" "||(p.preventDefault(),w.toggle(p.target))}),document.addEventListener("keydown",h.step),window.addEventListener("scroll",()=>{b.update(),h.update(),g.sync()},{passive:!0}),window.addEventListener("resize",()=>{b.update(),h.update(),g.sync()}),Se(()=>{e.applyGlobal(),$.update()}),B()}var $t=L(()=>{"use strict";K();oe();J();Q();Ye();Je();et();it();at();rt();lt();ct();pt();ft();ge();ht();vt();wt();Tt();Lt()});var Qt=At(()=>{K();oe();J();Q();Ce();Be();ge();$t();function Ht(){$e();let t=(r,o)=>_(r,o,q(k().language)),e=Re(k,()=>document.getElementById(M.widgetId)),n=Ie(k,t,e),i=window.matchMedia?.("(prefers-reduced-motion: reduce)")??null,a=()=>{e.applyGlobal(),we()};i?.addEventListener?i.addEventListener("change",a):i?.addListener&&i.addListener(a),n.apply(),Mt(n,e)}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",Ht,{once:!0}):Ht()});Qt();})();
