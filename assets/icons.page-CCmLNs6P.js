import{X as x,aY as z,aZ as F,s as _,a_ as P,ɵ as S,c as R,b as N,a as B,F as E,d as e,g as d,f as o,e as a,B as h,w as b,j as r,l as w,m as s,x as k,i as m,q as g,o as f,T as v,k as p,E as C,W as O,L as $,N as T,O as I}from"./index-BAP8I_yW.js";import{K as L}from"./kind-badge.component-CrnSBAc7.js";import{FoldPageSectionComponent as V}from"./page-section.component-Cw8JEYw3.js";import{FoldHeroSectionComponent as j}from"./hero-section.component-8ZY8t8vt.js";import{FoldNavLayoutComponent as A}from"./nav-layout.component-DhFw0PBQ.js";import{FoldViewNavComponent as D}from"./view-nav.component-B0g_bVe4.js";import{FoldCalloutComponent as K}from"./callout.component-tETGmxBG.js";import{FoldButtonComponent as G}from"./button.component-3EvqtZGD.js";import"./fold-at-CdPZ464G.js";import"./breakpoints-J4fapboB.js";import"./nav-layout.context-o57aEWya.js";import"./tab-tooltip.directive-BWLnHU63.js";import"./auto-update-_srfpL1Q.js";const M=(t,i)=>i.key,U=(t,i)=>i.title;function H(t,i){if(t&1){const n=C();e(0,"button",22),h("click",function(){const c=T(n).$implicit,u=g(3);return I(u.copyIconName(c))}),d(1,"fold-icon",23),e(2,"span",24),a(3),o()()}if(t&2){const n=i.$implicit,l=g(3);$("is-copied",l.copiedIcon()===n),r(),s("name",n)("title",n),r(2),p(l.copiedIcon()===n?"copied!":n)}}function W(t,i){if(t&1&&(e(0,"div",15)(1,"div",16)(2,"h3",17),a(3),o(),d(4,"fold-badge",18),e(5,"span",19),a(6),o()(),e(7,"div",20),m(8,H,4,5,"button",21,v),o()()),t&2){const n=i.$implicit;r(3),p(n.label),r(),s("content",n.names.length.toString()),r(2),p(n.desc),r(2),f(n.names)}}function Y(t,i){if(t&1&&(e(0,"fold-page-section",11),m(1,W,10,3,"div",15,M),o()),t&2){const n=g();s("description",n.totalCount+" glyphs across "+n.categories.length+" categories — click a tile to copy its name."),r(),f(n.categories)}}function q(t,i){if(t&1&&(e(0,"div",31),d(1,"fold-icon",32),e(2,"span"),a(3),o()()),t&2){const n=i.$implicit;r(),s("size",n),r(2),p(n)}}function X(t,i){if(t&1&&(e(0,"span",34),d(1,"fold-icon",36),o()),t&2){const n=i.$implicit;s("title",n),r(),s("tone",n)}}function Z(t,i){if(t&1&&(e(0,"span",37),d(1,"fold-icon",38),o()),t&2){const n=i.$implicit;O("color","var(--fold-color-"+n+")")}}function J(t,i){if(t&1&&(e(0,"fold-page-section",12)(1,"fold-card",25)(2,"pre",26)(3,"code"),a(4),o()()(),e(5,"div",27)(6,"div",28)(7,"span",29),a(8,"size · xs / sm / md / lg / xl · or a pixel number"),o(),e(9,"div",30),m(10,q,4,2,"div",31,v),e(12,"div",31),d(13,"fold-icon",32),e(14,"span"),a(15,"40px"),o()()()(),e(16,"div",28)(17,"span",29),a(18,"tone"),o(),e(19,"div",33),m(20,X,2,2,"span",34,v),o()(),e(22,"div",28)(23,"span",29),a(24,"color · inherits currentColor"),o(),e(25,"div",33),m(26,Z,2,2,"span",35,v),o()()()()),t&2){const n=g();r(4),p(n.usageCode),r(6),f(n.iconSizeSteps),r(3),s("size",40),r(7),f(n.iconTones),r(6),f(n.iconColorTokens)}}function Q(t,i){t&1&&(d(0,"fold-icon",48),e(1,"code"),a(2,'name="demo-sparkle"'),o()),t&2&&s("size",48)}function ee(t,i){t&1&&(e(0,"span",47),a(1,"nothing registered yet"),o())}function ne(t,i){if(t&1){const n=C();e(0,"fold-page-section",13)(1,"div",39)(2,"fold-card",25)(3,"span",29),a(4,"at bootstrap — idiomatic, like provideRouter"),o(),e(5,"pre",26)(6,"code"),a(7),o()()(),e(8,"fold-card",25)(9,"span",29),a(10,"at runtime — resolves reactively"),o(),e(11,"pre",26)(12,"code"),a(13),o()()()(),e(14,"fold-callout",40)(15,"strong"),a(16,"Trust contract:"),o(),a(17," icon markup is injected unsanitised, so every registered value must be a static, authored "),e(18,"code"),a(19,"<svg>"),o(),a(20," string — never user input. The registry throws on a non-"),e(21,"code"),a(22,"<svg>"),o(),a(23," root or a "),e(24,"code"),a(25,"<script>"),o(),a(26," / "),e(27,"code"),a(28,"on*="),o(),a(29," handler. "),o(),e(30,"fold-card",41)(31,"div",42)(32,"h3",43),a(33,"See it resolve, live"),o(),e(34,"p",44),a(35," Registering an icon updates the sprite reactively — no reload. Click to register "),e(36,"code"),a(37,"demo-sparkle"),o(),a(38,", then it renders on the right. "),o(),e(39,"button",45),h("click",function(){T(n);const c=g();return I(c.registerDemoIcon())}),a(40),o()(),e(41,"div",46),b(42,Q,3,1)(43,ee,2,0,"span",47),o()()()}if(t&2){const n=g();r(7),p(n.provideCode),r(6),p(n.runtimeCode),r(26),s("disabled",n.demoRegistered()),r(),w(" ",n.demoRegistered()?"Registered ✓":"Register demo-sparkle"," "),r(2),k(n.demoRegistered()?42:43)}}function oe(t,i){if(t&1&&(e(0,"fold-card",51)(1,"span",52),d(2,"fold-icon",53),o(),e(3,"h3",43),a(4),o(),e(5,"p",44),a(6),o()()),t&2){const n=i.$implicit;r(2),s("name",n.icon),r(2),p(n.title),r(2),p(n.body)}}function ae(t,i){if(t&1&&(e(0,"fold-page-section",14)(1,"fold-callout",49),a(2," Every icon renders through a "),e(3,"strong"),a(4,"shared SVG sprite"),o(),a(5," — one "),e(6,"code"),a(7,"<symbol>"),o(),a(8," per icon, a lightweight "),e(9,"code"),a(10,"<use>"),o(),a(11," per instance — so a 500-row table with three icons each is 1500 tiny references over 3 symbols, not 1500 copies of the markup. "),o(),e(12,"div",50),m(13,oe,7,3,"fold-card",51,U),o()()),t&2){const n=g();r(13),f(n.features)}}const te='<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l2.5 6.9L21.5 11l-6.9 2.5L12 20l-2.5-6.5L2.5 11l7-2.1z"/></svg>';class y{iconTones=["primary","secondary","muted","faded","success","warning","alert"];registry=x(z);devtools=x(F);tabs=[{key:"catalog",label:"Catalogue",icon:"grid"},{key:"usage",label:"Usage",icon:"code"},{key:"extend",label:"Registry",icon:"plus"},{key:"why",label:"Why it holds up",icon:"lightning"}];tab=_("catalog");iconSizeSteps=["xs","sm","md","lg","xl"];iconColorTokens=["text","text-secondary","primary","info","warning","alert","success"];features=[{icon:"code",title:"Typed names",body:"name autocompletes every built-in and compile-errors on a typo — a missing icon is caught before runtime, not after."},{icon:"copy",title:"Shared sprite",body:"Each icon is one <symbol> in a hidden sprite; every instance is a tiny <use>. 1500 renders cost 3 symbols, not 1500 copies."},{icon:"palette",title:"currentColor",body:"Colour is inherited — set color on any ancestor and the icon follows. No colour prop, no theme fork."},{icon:"sliders",title:"Token sizes",body:"xs…xl map to the --fold-icon-size-* scale (or pass a pixel number). A dense theme can rescale every icon at once."},{icon:"shield",title:"Trust-guarded",body:"The registry rejects <script> and inline on*= handlers at registration — the unsanitised inject can't become an XSS sink."},{icon:"lightning",title:"Self-contained",body:"SVGs are inlined into the package — no HTTP fetch, no .svg loader config, no network on first paint."}];descriptions={ui:"Actions, editing, files, view chrome — the everyday verbs.",nav:"The app's destinations — roughly one per rail entry.",commerce:"Cart, catalogue, payment, fulfilment — the e-commerce domain.",music:"Playback, waveforms, the audio domain.",status:"State, severity, achievement.",people:"Members, leads, rights, roles.",brands:"Third-party marks — kept apart from the single-glyph sets."};categories=P.map(i=>({key:i.id,label:i.label,desc:this.descriptions[i.id],names:i.names}));totalCount=this.categories.reduce((i,n)=>i+n.names.length,0);usageCode=`<fold-icon name="search" />
<fold-icon name="bin" size="lg" />
<fold-icon name="heart" [size]="18" />
<fold-icon name="edit" title="Edit track" />`;provideCode=`// app.config.ts — register once at bootstrap
providers: [
  provideFoldIcons({
    "my-logo": "<svg viewBox='0 0 24 24'>…</svg>",
  }),
];`;runtimeCode=`// …or at runtime — resolves reactively
const icons = inject(FoldIconRegistry);
icons.register("my-logo", svgMarkup);
icons.registerMany({ … });`;copiedIcon=_("");demoRegistered=_(!1);copyIconName(i){navigator.clipboard.writeText(i).then(()=>{this.copiedIcon.set(i),setTimeout(()=>this.copiedIcon.set(""),1200)})}registerDemoIcon(){this.registry.register("demo-sparkle",te),this.demoRegistered.set(!0)}static ɵfac=function(n){return new(n||y)};static ɵcmp=S({type:y,selectors:[["gal-icons-page"]],decls:29,vars:4,consts:[["align","start"],["heroBackdrop","",1,"ic-hero-bg"],["name","grid"],["kind","component"],[1,"ic-hero-title"],[1,"ic-hero-lede"],[1,"ic-hero-cta"],["foldButton","","size","lg","icon","sliders",3,"click"],[1,"ic-hero-hint"],["placement","side"],["tabNav","","direction","vertical","activeStyle","fill","background","transparent","size","comfortable",3,"activeKeyChange","items","activeKey"],["title","The catalogue",3,"description"],["title","Usage","description","A name, an optional size, an optional accessible label."],["title","Adding your own — the registry","description","The built-in set is the shared core; an app extends it through the root FoldIconRegistry."],["title","Why it holds up","description","The decisions behind the one-liner."],[1,"cat"],[1,"cat-head"],[1,"cat-title"],["variant","neutral","radius","square",3,"content"],[1,"cat-desc"],[1,"icon-grid"],["type","button",1,"icon-cell",3,"is-copied"],["type","button",1,"icon-cell",3,"click"],["size","lg",3,"name","title"],[1,"icon-cell-name"],["surface","sunken","padding","sm"],[1,"code-pre"],[1,"demo-row"],[1,"gal-cell"],[1,"gal-tag"],[1,"icon-sizes"],[1,"isz"],["name","bell",3,"size"],[1,"icon-colors"],[1,"icol",3,"title"],[1,"icol",3,"color"],["name","swap","size","lg",3,"tone"],[1,"icol"],["name","fire","size","lg"],[1,"reg-grid"],["variant","warning","icon","shield"],[1,"live"],[1,"live-copy"],[1,"feat-title"],[1,"feat-body"],["foldButton","","icon","plus",3,"click","disabled"],[1,"live-stage"],[1,"live-empty"],["name","demo-sparkle",3,"size"],["variant","accent","icon","lightning",1,"pitch"],[1,"feat-grid"],[1,"feat"],[1,"feat-ico"],["size","lg",3,"name"]],template:function(n,l){if(n&1&&(e(0,"fold-page-layout")(1,"fold-hero-section",0)(2,"span",1),d(3,"fold-icon",2),o(),d(4,"gal-kind-badge",3),e(5,"h1",4),a(6,"icon"),o(),e(7,"p",5),a(8," One typed component for every SVG icon. "),e(9,"code"),a(10,"name"),o(),a(11," is a compile-checked built-in (or any registered string); colour and size come from CSS, so an icon inherits "),e(12,"code"),a(13,"currentColor"),o(),a(14),o(),e(15,"div",6)(16,"button",7),h("click",function(){return l.devtools.openIconTool()}),a(17," Découvre FoldDevTool-ICON "),o(),e(18,"span",8),a(19," A dev-only overlay to search the registry & copy a "),e(20,"code"),a(21,"<fold-icon>"),o(),a(22," snippet — draggable, minimisable. "),o()()(),e(23,"fold-nav-layout",9)(24,"fold-view-nav",10),h("activeKeyChange",function(u){return l.tab.set(u)}),o(),b(25,Y,3,1,"fold-page-section",11)(26,J,28,2,"fold-page-section",12)(27,ne,44,5,"fold-page-section",13)(28,ae,15,0,"fold-page-section",14),o()()),n&2){let c;r(14),w(" and scales with a token. ",l.totalCount," glyphs ship inlined — no HTTP, no loader config. "),r(10),s("items",l.tabs)("activeKey",l.tab()),r(),k((c=l.tab())==="catalog"?25:c==="usage"?26:c==="extend"?27:c==="why"?28:-1)}},dependencies:[L,R,V,j,A,D,N,K,B,G,E],styles:[`@charset "UTF-8";
/* ── icons page — the fold-icon system: pitch, registry, full catalogue ────
   Premium, airy layout: the page retunes its own vertical rhythm and every
   band breathes. Scoped under \`gal-icons-page\` (the page is ViewEncapsulation
   .None), so nothing here leaks to other gallery pages. */
gal-icons-page {
  /* Airier band-to-band rhythm than the default 32px — the page reads spacious,
     not dense. One knob, inherited by the fold-page-layout below. */
  --fold-page-gap: 56px;
  display: block;
}

/* The section-leading pitch reads like a statement, not a notice. */
/* ── Hero (full-bleed top band) ─────────────────────────────────────── */
gal-icons-page .ic-hero-title {
  margin: 0.4rem 0 0;
  font-size: clamp(2.2rem, 6vw, 3.4rem);
  font-weight: var(--fold-weight-bold);
  letter-spacing: var(--fold-tracking-tighter);
}

gal-icons-page .ic-hero-lede {
  margin: 0.75rem 0 0;
  max-width: 44rem;
  font-size: var(--fold-text-base);
  line-height: var(--fold-leading-relaxed);
  color: var(--fold-color-text-secondary);
}

gal-icons-page .ic-hero-cta {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--fold-space-md);
  margin-top: var(--fold-space-lg);
}

gal-icons-page .ic-hero-hint {
  max-width: 22rem;
  font-size: var(--fold-text-sm);
  color: var(--fold-color-text-muted);
  line-height: var(--fold-leading-normal);
}

/* The decorative backdrop glyph — oversized, faint, behind the text. */
gal-icons-page .ic-hero-bg {
  position: absolute;
  top: 50%;
  right: 4%;
  transform: translateY(-50%);
  color: var(--fold-color-primary);
  opacity: 0.06;
  pointer-events: none;
}

gal-icons-page .ic-hero-bg :is(svg, fold-icon) {
  display: block;
  width: clamp(9rem, 22vw, 16rem);
  height: clamp(9rem, 22vw, 16rem);
}

/* The section-leading pitch reads like a statement, not a notice. */
gal-icons-page .pitch {
  display: block;
  margin-bottom: var(--fold-space-lg);
  font-size: var(--fold-text-base);
  line-height: var(--fold-leading-relaxed);
}

/* ── Why it holds up — feature cards ─────────────────────────────────────── */
gal-icons-page .feat-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: var(--fold-space-xl);
}

@media (max-width: 880px) {
  gal-icons-page .feat-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}
@media (max-width: 560px) {
  gal-icons-page .feat-grid {
    grid-template-columns: 1fr;
  }
}
gal-icons-page .feat {
  display: flex;
  flex-direction: column;
  gap: var(--fold-space-md);
  transition: transform var(--fold-motion-base), box-shadow var(--fold-motion-base), border-color var(--fold-motion-base);
}

gal-icons-page .feat:hover {
  transform: translateY(-3px);
  box-shadow: var(--fold-shadow-md);
  border-color: var(--fold-color-primary-border);
}

gal-icons-page .feat-ico {
  display: grid;
  place-items: center;
  width: 46px;
  height: 46px;
  border-radius: var(--fold-radius-md);
  border: 1px solid var(--fold-color-primary-border);
  color: var(--fold-color-primary-text);
  background: linear-gradient(150deg, var(--fold-color-primary-surface), transparent 130%);
}

gal-icons-page .feat-title {
  margin: 0;
  font-size: var(--fold-text-base);
  font-weight: var(--fold-weight-semibold);
  letter-spacing: var(--fold-tracking-tight);
  color: var(--fold-color-text);
}

gal-icons-page .feat-body {
  margin: 0;
  font-size: var(--fold-text-sm);
  line-height: var(--fold-leading-relaxed);
  color: var(--fold-color-text-secondary);
}

/* ── Usage — size + colour demos ─────────────────────────────────────────── */
gal-icons-page .demo-row {
  display: flex;
  flex-wrap: wrap;
  gap: var(--fold-space-xl);
  margin-top: var(--fold-space-lg);
}

gal-icons-page .demo-row .gal-cell {
  flex: 1 1 260px;
  padding: var(--fold-space-lg);
  border-radius: var(--fold-radius-lg);
  border: 1px solid var(--fold-color-border-subtle);
  background: var(--fold-color-surface-sunken);
}

gal-icons-page .icon-sizes {
  display: flex;
  align-items: flex-end;
  flex-wrap: wrap;
  gap: 26px;
  margin-top: var(--fold-space-md);
  color: var(--fold-color-text);
}

gal-icons-page .isz {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
}

gal-icons-page .isz span {
  font-size: var(--fold-text-xs);
  color: var(--fold-color-text-muted);
  font-variant-numeric: tabular-nums;
}

gal-icons-page .icon-colors {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: var(--fold-space-lg);
  margin-top: var(--fold-space-md);
}

/* ── Registry — code cards + live demo ───────────────────────────────────── */
gal-icons-page .reg-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
  gap: var(--fold-space-md);
}

gal-icons-page .reg-grid .gal-tag {
  margin-bottom: var(--fold-space-sm);
}

gal-icons-page .live {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--fold-space-xl);
  margin-top: var(--fold-space-md);
}

gal-icons-page .live-copy {
  flex: 1 1 320px;
  display: flex;
  flex-direction: column;
  gap: var(--fold-space-md);
  align-items: flex-start;
}

gal-icons-page .live-stage {
  flex: 0 0 auto;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: var(--fold-space-sm);
  min-width: 200px;
  min-height: 160px;
  padding: var(--fold-space-xl);
  border-radius: var(--fold-radius-lg);
  border: 1px dashed var(--fold-color-primary-border);
  color: var(--fold-color-primary);
  background: radial-gradient(120% 120% at 50% 0%, var(--fold-color-primary-surface), transparent 70%);
}

gal-icons-page .live-stage code {
  color: var(--fold-color-text-muted);
  font-size: var(--fold-text-xs);
}

gal-icons-page .live-empty {
  color: var(--fold-color-text-faded);
  font-size: var(--fold-text-sm);
}

/* ── Catalogue — one titled block per category ───────────────────────────── */
gal-icons-page .cat {
  margin-top: var(--fold-space-xl);
}

gal-icons-page .cat:first-child {
  margin-top: 0;
}

gal-icons-page .cat-head {
  display: flex;
  align-items: baseline;
  flex-wrap: wrap;
  gap: var(--fold-space-sm);
  margin-bottom: var(--fold-space-md);
}

gal-icons-page .cat-title {
  margin: 0;
  font-size: var(--fold-text-lg);
  font-weight: var(--fold-weight-semibold);
  letter-spacing: var(--fold-tracking-tight);
  color: var(--fold-color-text);
}

gal-icons-page .cat-desc {
  font-size: var(--fold-text-sm);
  color: var(--fold-color-text-muted);
}

gal-icons-page .icon-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(104px, 1fr));
  gap: var(--fold-space-md);
  width: 100%;
}

gal-icons-page .icon-cell {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
  padding: 18px 8px;
  border-radius: var(--fold-radius-md);
  border: 1px solid var(--fold-color-border-subtle);
  background: var(--fold-color-surface-card);
  color: var(--fold-color-text);
  font: inherit;
  cursor: pointer;
  overflow: hidden;
  transition: transform var(--fold-motion-fast), border-color var(--fold-motion-fast), color var(--fold-motion-fast);
}

gal-icons-page .icon-cell:hover {
  transform: translateY(-2px);
  border-color: var(--fold-color-primary);
  color: var(--fold-color-primary-text);
}

gal-icons-page .icon-cell.is-copied {
  border-color: var(--fold-color-success);
  color: var(--fold-color-success-text);
}

gal-icons-page .icon-cell-name {
  max-width: 100%;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-family: var(--fold-font-mono);
  font-size: var(--fold-text-2xs);
  color: var(--fold-color-text-muted);
}`],encapsulation:2})}export{y as default};
