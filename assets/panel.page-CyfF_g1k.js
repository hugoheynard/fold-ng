import{K as b}from"./kind-badge.component-DY-mrKOG.js";import{C as v}from"./composed-of.component-CkrgPb4e.js";import{P as _}from"./panel-scope.directive-Ds-tkvdg.js";import{T as k}from"./tab-panel.component-CedObU-t.js";import{s as y,ɵ as w,bx as P,aJ as C,c as T,E as x,d as t,e,f as o,g,B as l,j as s,m as F,U as B,l as A,k as u,M as z,N as d,a3 as c,O as p}from"./index-DTMrR2Gt.js";import{FoldButtonComponent as N}from"./button.component-DzC0_2_x.js";import{FoldPanelFooterComponent as I}from"./panel-footer.component-DCo3uaL8.js";import{FoldPageSectionComponent as U}from"./page-section.component-DTDi54-k.js";import"./view-nav.component-CZkAszkY.js";import"./tab-tooltip.directive-BBZBZcF6.js";import"./auto-update-_srfpL1Q.js";import"./nav-layout.context-DLeOp7Cl.js";import"./breakpoints-J4fapboB.js";const E=()=>["app-shell"];class h{count=y(0);bump(){this.count.update(m=>m+1)}open(m,f){m.open(k,{side:"right",width:260,...f})}openCode=`host.open(MyPanel, { side: 'right' });        // modal · glass · md (defaults)
host.open(MyPanel, { side: 'left', width: 'lg' });  // named size — sm·md·lg·xl (or a px number)`;behaviorCode=`// Non-modal: the page keeps scrolling & stays interactive,
// focus isn't trapped, and clicking outside does NOT close it.
host.open(MyPanel, { modal: false });

// Opaque sheet instead of the frosted-glass default.
host.open(MyPanel, { surface: 'solid' });

// Guard the casual close: Escape + backdrop no longer dismiss.
// The header close button & FoldPanelRef.close() still work.
host.open(MyPanel, { disableClose: true });`;bodyCode=`<!-- The three pieces of a component panel. The chrome mounts the component
     with display:contents, so these are the panel column's real children:
     header and footer sit at flex:none, the body takes the rest. -->
<fold-panel-header title="Réglage" subtitle="Famille" />

<fold-panel-body>
  <fold-input label="Nom" />
  <fold-danger-zone title="Archiver" actionLabel="Archiver" />
</fold-panel-body>

<fold-panel-footer>
  <button foldButton emphasis="outline" intent="neutral" (click)="cancel()">Annuler</button>
  <button foldButton (click)="save()">Enregistrer</button>
</fold-panel-footer>`;footerCode=`<!-- default: Annuler/Confirmer pushed to the trailing edge -->
<fold-panel-footer>
  <button foldButton emphasis="outline" intent="neutral" (click)="cancel()">Annuler</button>
  <button foldButton (click)="save()">Enregistrer</button>
</fold-panel-footer>

<!-- between: a leading block (a running total) + trailing actions -->
<fold-panel-footer align="between">
  <span>Total {{ "{{" }} total {{ "}}" }}</span>
  <button foldButton (click)="checkout()">Commander</button>
</fold-panel-footer>`;dataCode=`// A required data input — data must be passed.
export class UserPanel implements FoldPanelContent<User> {
  readonly data = input.required<User>();
}
host.open(UserPanel, { data: user });   // T inferred from the value

// An OPTIONAL data input — same call, no manual <T | undefined> widen…
export class NotePanel implements FoldPanelContent<Note> {
  readonly data = input<Note>();        // InputSignal<Note | undefined>
}
host.open(NotePanel, { data: note });   // ✓ infers Note from the value
host.open(NotePanel);                    // ✓ …and can open data-less too

// The data VALUE is still type-checked — a wrong shape is rejected:
host.open(UserPanel, { data: 42 });     // ✗ compile error`;cascadeCode=`// 1 · app identity — set once at bootstrap (lowest priority)
providers: [provideFoldPanelDefaults({ surface: 'solid' })];

// 2 · the panel's intrinsic nature — declared once on the class
export class CartPanel implements FoldPanelContent<CartData> {
  static readonly foldPanel: FoldPanelDefaults = { modal: false, surface: 'solid' };
}

// 3 · call site is now just the *what* — no repeated *how*
host.open(CartPanel, { data });          // modal:false + solid, from the class
host.open(CartPanel, { modal: true });   // a one-off still wins`;static ɵfac=function(f){return new(f||h)};static ɵcmp=w({type:h,selectors:[["gal-panel-page"]],decls:232,vars:11,consts:[["stage","panelScope"],["title","panel"],["description",""],["titleBadge","","kind","component"],[3,"ids"],["title","Live","description","Triggers open the demo panel inside this bounded stage. The counter proves the background stays interactive under a non-modal panel. 'Auto' docks right on a wide stage and becomes a bottom sheet when the stage is narrow — keyed off the stage's own width, not the viewport."],["panelScope","",1,"panel-stage"],[1,"stage-bg"],[1,"stage-toolbar"],["foldButton","","size","sm",3,"click"],["foldButton","","size","sm","emphasis","outline",3,"click"],[1,"stage-hint"],["type","button",1,"stage-counter",3,"click"],["title","Open","description","Imperative API. side (default right) + width tune the shell."],[1,"code-block"],[1,"code-top"],[1,"code-lang"],[1,"code-pre"],["title","Typed data — required or optional","description","open(Cmp, { data }) infers the data type from the value; a panel whose data input is optional works the same way, and can also open data-less."],["title","Panel body","description","fold-panel-body is the scrolling middle of a component panel — flex:1, overflow-y:auto and min-height:0, plus a column gap. The last one is the rule hand-rolled copies forget: a flex item's default min-height is min-content, so without it a tall child grows the box instead of scrolling and pushes the footer out of the panel."],["title","Panel header · size","description",'size="lg" : le sous-titre passe en text-sm text-secondary, pour une phrase à lire. md (défaut) garde la méta discrète.'],[1,"pf-demos"],[1,"pf-frame"],[1,"pf-label"],["title","Revoir le bon remis","subtitle","Commande 1042 · livrée ce matin"],["size","lg","title","Revoir le bon remis","subtitle","Commande 1042 · livrée ce matin"],["title","Panel footer","description","fold-panel-footer pairs with fold-panel-header: the tokenised action bar at a panel's bottom edge (top border + padding + alignment). It sits with flex:none, so it stays pinned while the body scrolls — no sticky."],["foldButton","","emphasis","outline","intent","neutral"],["foldButton",""],["align","between"],[1,"pf-total"],["title","Modal & surface","description","Two per-panel options. Both default to today's behaviour (modal, glass)."],[1,"api-notes"],["title","Config cascade","description","Where a panel's shape is declared. Resolved highest-priority-first — a per-call option, then the component's own static, then the app-wide token."]],template:function(f,n){if(f&1){const i=x();t(0,"fold-page-layout",1)(1,"p",2),e(2," The layout-owned "),t(3,"strong"),e(4,"side-panel"),o(),e(5," region — a "),t(6,"code"),e(7,"fold-panel-host"),o(),e(8," placed once in the shell, driven imperatively by "),t(9,"code"),e(10,"FoldPanelHostService.open()"),o(),e(11,". A panel owns its own header/body/footer; the host provides the sliding shell, focus, and (for modal panels) the barrier. It's a "),t(12,"em"),e(13,"layout"),o(),e(14," concern, not a catalogued element — you never write "),t(15,"code"),e(16,"<fold-panel>"),o(),e(17,". "),o(),g(18,"gal-kind-badge",3)(19,"gal-composed-of",4),t(20,"fold-page-section",5)(21,"div",6,0)(23,"div",7)(24,"div",8)(25,"button",9),l("click",function(){d(i);const a=c(22);return p(n.open(a.service,{}))}),e(26," Modal · glass "),o(),t(27,"button",10),l("click",function(){d(i);const a=c(22);return p(n.open(a.service,{modal:!1}))}),e(28," Non-modal "),o(),t(29,"button",10),l("click",function(){d(i);const a=c(22);return p(n.open(a.service,{surface:"solid"}))}),e(30," Solid "),o(),t(31,"button",10),l("click",function(){d(i);const a=c(22);return p(n.open(a.service,{side:"left"}))}),e(32," Left "),o(),t(33,"button",10),l("click",function(){d(i);const a=c(22);return p(n.open(a.service,{width:"lg"}))}),e(34," Large (lg) "),o(),t(35,"button",10),l("click",function(){d(i);const a=c(22);return p(n.open(a.service,{disableClose:!0}))}),e(36," Guarded "),o(),t(37,"button",10),l("click",function(){d(i);const a=c(22);return p(n.open(a.service,{side:"bottom"}))}),e(38," Bottom sheet "),o(),t(39,"button",10),l("click",function(){d(i);const a=c(22);return p(n.open(a.service,{side:"auto"}))}),e(40," Auto (by width) "),o()(),t(41,"p",11),e(42," Clicking the button below increments a counter. Under a "),t(43,"strong"),e(44,"non-modal"),o(),e(45," panel it still works and the click does "),t(46,"strong"),e(47,"not"),o(),e(48," close the panel; under a "),t(49,"strong"),e(50,"modal"),o(),e(51," one the background is "),t(52,"code"),e(53,"inert"),o(),e(54," and an outside click dismisses. "),o(),t(55,"button",12),l("click",function(){return n.bump()}),e(56),o()(),g(57,"fold-panel-host"),o()(),t(58,"fold-page-section",13)(59,"div",14)(60,"div",15)(61,"span",16),e(62,"typescript"),o()(),t(63,"pre",17)(64,"code"),e(65),o()()()(),t(66,"fold-page-section",18)(67,"div",14)(68,"div",15)(69,"span",16),e(70,"typescript"),o()(),t(71,"pre",17)(72,"code"),e(73),o()()()(),t(74,"fold-page-section",19)(75,"div",14)(76,"div",15)(77,"span",16),e(78,"html"),o()(),t(79,"pre",17)(80,"code"),e(81),o()()()(),t(82,"fold-page-section",20)(83,"div",21)(84,"div",22)(85,"span",23),e(86,'size="md" (default)'),o(),g(87,"fold-panel-header",24),o(),t(88,"div",22)(89,"span",23),e(90,'size="lg"'),o(),g(91,"fold-panel-header",25),o()()(),t(92,"fold-page-section",26)(93,"div",21)(94,"div",22)(95,"span",23),e(96,'align="end" (default)'),o(),t(97,"fold-panel-footer")(98,"button",27),e(99," Annuler "),o(),t(100,"button",28),e(101,"Enregistrer"),o()()(),t(102,"div",22)(103,"span",23),e(104,'align="between"'),o(),t(105,"fold-panel-footer",29)(106,"span",30),e(107,"Total "),t(108,"strong"),e(109,"128,40 €"),o()(),t(110,"button",28),e(111,"Commander"),o()()()(),t(112,"div",14)(113,"div",15)(114,"span",16),e(115,"html"),o()(),t(116,"pre",17)(117,"code"),e(118),o()()()(),t(119,"fold-page-section",31)(120,"ul",32)(121,"li")(122,"code"),e(123,"modal"),o(),t(124,"em"),e(125,"(default "),t(126,"code"),e(127,"true"),o(),e(128,")"),o(),e(129," — freezes page scroll, inerts the background, traps focus, and a backdrop click dismisses. "),t(130,"code"),e(131,"modal: false"),o(),e(132," makes it "),t(133,"strong"),e(134,"non-modal"),o(),e(135,": the page keeps scrolling & stays interactive, focus isn't trapped, and an outside click no longer closes it (header / "),t(136,"kbd"),e(137,"Esc"),o(),e(138," / "),t(139,"code"),e(140,"close()"),o(),e(141," do). "),o(),t(142,"li")(143,"code"),e(144,"surface"),o(),t(145,"em"),e(146,"(default "),t(147,"code"),e(148,"'glass'"),o(),e(149,")"),o(),e(150," — "),t(151,"code"),e(152,"'solid'"),o(),e(153," renders an "),t(154,"strong"),e(155,"opaque"),o(),e(156," sheet (no "),t(157,"code"),e(158,"backdrop-filter"),o(),e(159,") for content that must stay legible over any background, or a plain white-sheet design. "),o()(),t(160,"div",14)(161,"div",15)(162,"span",16),e(163,"typescript"),o()(),t(164,"pre",17)(165,"code"),e(166),o()()()(),t(167,"fold-page-section",33)(168,"ul",32)(169,"li")(170,"strong"),e(171,"Call site"),o(),e(172," — "),t(173,"code"),e(174),o(),e(175," wins over everything. For genuine one-offs, not for a panel's nature. "),o(),t(176,"li")(177,"strong"),e(178,"Component static"),o(),e(179," — "),t(180,"code"),e(181,"static readonly foldPanel: FoldPanelDefaults"),o(),e(182," declares the panel's "),t(183,"em"),e(184,"intrinsic"),o(),e(185," shape once on the class (a cart "),t(186,"em"),e(187,"is"),o(),e(188," non-modal + solid), so the call site stops repeating it. "),o(),t(189,"li")(190,"strong"),e(191,"App token"),o(),e(192," — "),t(193,"code"),e(194,"provideFoldPanelDefaults(…)"),o(),e(195," at bootstrap sets the product's "),t(196,"em"),e(197,"identity"),o(),e(198," (e.g. every panel is solid). The base layer. "),o(),t(199,"li"),e(200," Only "),t(201,"code"),e(202,"side"),o(),e(203," / "),t(204,"code"),e(205,"width"),o(),e(206," / "),t(207,"code"),e(208,"modal"),o(),e(209," / "),t(210,"code"),e(211,"surface"),o(),e(212," cascade. "),t(213,"code"),e(214,"data"),o(),e(215," / "),t(216,"code"),e(217,"providers"),o(),e(218," / "),t(219,"code"),e(220,"stack"),o(),e(221," / "),t(222,"code"),e(223,"ariaLabel"),o(),e(224," stay per-call. "),o()(),t(225,"div",14)(226,"div",15)(227,"span",16),e(228,"typescript"),o()(),t(229,"pre",17)(230,"code"),e(231),o()()()()()}f&2&&(s(19),F("ids",B(10,E)),s(37),A(" Background clicks: ",n.count()," "),s(9),u(n.openCode),s(8),u(n.dataCode),s(8),u(n.bodyCode),s(37),u(n.footerCode),s(48),u(n.behaviorCode),s(8),z("open(Cmp, ","{"," … ","}",")"),s(57),u(n.cascadeCode))},dependencies:[b,v,_,P,N,I,C,T,U],styles:[`@charset "UTF-8";
/* Bounded stage: a positioned box so the panel-host dock (position:absolute)
   anchors here and the panel slides *within* the demo, not the gallery. */
.panel-stage {
  position: relative;
  overflow: hidden;
  height: 420px;
  border: 1px solid var(--fold-color-border);
  border-radius: var(--fold-radius-lg);
  background: var(--fold-color-bg-page);
}

.stage-bg {
  display: flex;
  flex-direction: column;
  gap: var(--fold-space-md);
  height: 100%;
  padding: var(--fold-space-lg);
  overflow: auto;
}

.stage-toolbar {
  display: flex;
  flex-wrap: wrap;
  gap: var(--fold-space-sm);
}

.stage-hint {
  margin: 0;
  max-width: 46ch;
  font-size: var(--fold-text-sm);
  color: var(--fold-color-text-muted);
}

.stage-counter {
  align-self: flex-start;
  padding: var(--fold-space-sm) var(--fold-space-lg);
  border: 1px solid var(--fold-color-border);
  border-radius: var(--fold-radius-md);
  background: var(--fold-color-surface-card);
  color: var(--fold-color-text);
  font-weight: var(--fold-weight-semibold);
  cursor: pointer;
}

.stage-counter:hover {
  border-color: var(--fold-color-primary);
}

.api-notes {
  margin: 0 0 var(--fold-space-lg);
  padding-left: 1.1rem;
  display: flex;
  flex-direction: column;
  gap: var(--fold-space-sm);
  max-width: 70ch;
  line-height: var(--fold-leading-normal);
  color: var(--fold-color-text-secondary);
}

/* fold-panel-footer demos — framed to read like a panel bottom edge. */
.pf-demos {
  display: flex;
  flex-direction: column;
  gap: var(--fold-space-md);
  margin-bottom: var(--fold-space-lg);
}

.pf-frame {
  border: 1px solid var(--fold-color-border-subtle);
  border-radius: var(--fold-radius-md, 10px);
  overflow: hidden;
  background: var(--fold-color-surface-card);
}

.pf-label {
  display: block;
  padding: var(--fold-space-sm) var(--fold-space-lg);
  font-size: var(--fold-text-xs);
  color: var(--fold-color-text-muted);
  font-family: var(--fold-font-mono);
}

.pf-total strong {
  font-size: var(--fold-text-lg, 1.25rem);
  color: var(--fold-color-text);
}`],encapsulation:2})}export{h as default};
