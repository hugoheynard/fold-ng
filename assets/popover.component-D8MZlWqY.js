import{X as u,aL as _,Y as b,u as l,a0 as C,af as x,ag as k,a4 as h,aA as P,a5 as E,aM as S,ɵ as T,a1 as A,a2 as m,y as g,w as M,z as F,j as v,an as O,x as H,B,a8 as L,a9 as $,aN as D}from"./index-DmI0lrFy.js";import{c as U,a as R}from"./auto-update-_srfpL1Q.js";const j=["panel"],I=["inner"],N=["arrow"],W=["*",[["","foldPopoverPanel",""]]],q=["*","[foldPopoverPanel]"];function z(w,n){w&1&&D(0,"div",4,2)}class f{renderer=u(_);host=u(b);placement=l("bottom-start");fallbackPlacements=l();offset=l(8);padding=l(8);autoFocus=l(!0);arrow=l(!1,{transform:C});open=x(!1);panelId=u(k).next("fold-popover");ariaControls=l();panel=h("panel");inner=h("inner");arrowEl=h("arrow");markedTrigger(){return this.host.nativeElement.querySelector("[foldPopoverTrigger]")}static FOCUSABLE="button, a[href], input, select, textarea, [tabindex]";focusableTrigger(){const n=this.markedTrigger();return n?n.matches(f.FOCUSABLE)?n:n.querySelector(f.FOCUSABLE):null}constructor(){P(()=>{const n=this.open(),e=this.focusableTrigger(),t=this.markedTrigger();if(!e||!t)return;const o=t.getAttribute("foldpopovertrigger"),r=o==="menu"||o==="listbox"||o==="true"?o:"dialog";this.renderer.setAttribute(e,"aria-haspopup",r),this.renderer.setAttribute(e,"aria-controls",this.ariaControls()??this.panelId),this.renderer.setAttribute(e,"aria-expanded",String(n))}),E(n=>{const e=this.panel()?.nativeElement;if(!e||typeof document>"u")return;const t=typeof e.showPopover=="function";if(t||(this.renderer.addClass(e,"fpop-no-top-layer"),this.open()?this.renderer.addClass(e,"fpop-fallback-open"):this.renderer.removeClass(e,"fpop-fallback-open")),this.open()){t&&!e.matches(":popover-open")&&e.showPopover(),this.reposition(),this.autoFocus()&&e.focus({preventScroll:!0});const o=i=>{const a=i.target;if(!(a instanceof Node))return;const p=e.contains(a),d=this.markedTrigger()?.contains(a)??!1;!p&&!d&&this.open.set(!1)},r=i=>{i.key==="Escape"&&this.open.set(!1)};document.addEventListener("pointerdown",o,!0),document.addEventListener("keydown",r,!0);const c=R(this.markedTrigger(),e,()=>this.reposition());n(()=>{document.removeEventListener("pointerdown",o,!0),document.removeEventListener("keydown",r,!0),c()})}else if(t&&e.matches(":popover-open")){const o=document.activeElement,r=!o||o===document.body||e.contains(o);e.hidePopover(),r&&this.focusableTrigger()?.focus({preventScroll:!0})}})}reposition(){const n=this.panel()?.nativeElement,e=this.markedTrigger();if(!n||!e)return;const t=e.getBoundingClientRect(),o=U({anchor:t,floating:{width:n.offsetWidth,height:n.offsetHeight},placement:this.placement(),fallbackPlacements:this.fallbackPlacements(),offset:this.offset(),viewport:{width:window.innerWidth,height:window.innerHeight},padding:this.padding()});this.renderer.setStyle(n,"position","fixed"),this.renderer.setStyle(n,"left",`${o.x}px`),this.renderer.setStyle(n,"top",`${o.y}px`),this.renderer.setStyle(n,"margin","0"),this.renderer.setStyle(n,"--fold-popover-anchor-width",`${t.width}px`,S.DashCase),this.renderer.setAttribute(n,"data-placement",o.placement),this.applyCap(n,"max-width",o.maxWidth),this.applyCap(this.inner()?.nativeElement,"max-height",o.maxHeight),this.positionArrow(o.placement,t,o.x,o.y)}applyCap(n,e,t){n&&(t>0?this.renderer.setStyle(n,e,`${t}px`):this.renderer.removeStyle(n,e))}positionArrow(n,e,t,o){const r=this.arrowEl()?.nativeElement,c=this.panel()?.nativeElement;if(!r||!c)return;const i=n.split("-")[0],a=11,p=6,d=(s,y)=>this.renderer.setStyle(r,s,y);for(const s of["top","bottom","left","right"])this.renderer.removeStyle(r,s);if(i==="top"||i==="bottom"){const s=e.x+e.width/2-t-a/2;d("left",`${Math.max(p,Math.min(s,c.offsetWidth-a-p))}px`),d(i==="bottom"?"top":"bottom",`${-a/2}px`)}else{const s=e.y+e.height/2-o-a/2;d("top",`${Math.max(p,Math.min(s,c.offsetHeight-a-p))}px`),d(i==="right"?"left":"right",`${-a/2}px`)}}onHostClick(n){const e=n.target;e instanceof Node&&(this.markedTrigger()?.contains(e)??!1)&&this.open.update(t=>!t)}onArrowDown(n){const e=n.target;e instanceof Node&&(this.markedTrigger()?.contains(e)??!1)&&(n.preventDefault(),this.open.set(!0))}static ɵfac=function(e){return new(e||f)};static ɵcmp=T({type:f,selectors:[["fold-popover"]],viewQuery:function(e,t){e&1&&L(t.panel,j,5)(t.inner,I,5)(t.arrowEl,N,5),e&2&&$(3)},hostAttrs:[1,"fold-popover"],hostBindings:function(e,t){e&1&&B("click",function(r){return t.onHostClick(r)})("keydown.arrowdown",function(r){return t.onArrowDown(r)})},inputs:{placement:[1,"placement"],fallbackPlacements:[1,"fallbackPlacements"],offset:[1,"offset"],padding:[1,"padding"],autoFocus:[1,"autoFocus"],arrow:[1,"arrow"],open:[1,"open"],ariaControls:[1,"ariaControls"]},outputs:{open:"openChange"},ngContentSelectors:q,decls:7,vars:2,consts:[["panel",""],["inner",""],["arrow",""],["popover","manual","tabindex","-1",1,"fpop-panel",3,"id"],["aria-hidden","true",1,"fpop-arrow"],[1,"fpop-inner"]],template:function(e,t){e&1&&(A(W),m(0),g(1,"div",3,0),M(3,z,2,0,"div",4),g(4,"div",5,1),m(6,1),F()()),e&2&&(v(),O("id",t.panelId),v(2),H(t.arrow()?3:-1))},styles:[`@charset "UTF-8";
[_nghost-%COMP%] {
  display: contents;
}

.fpop-panel[_ngcontent-%COMP%] {
  
  inset: auto;
  margin: 0;
  padding: 0;
  border: 0;
  overflow: visible; 
  

  width: max-content;
  



  background-color: var(--fold-color-surface-card);
  background-image: linear-gradient(var(--fold-color-surface-raised), var(--fold-color-surface-raised));
  color: var(--fold-color-text);
  border-radius: var(--fold-radius-md);
  box-shadow: var(--fold-shadow-lg);
  outline: 1px solid var(--fold-color-border-subtle);
}
.fpop-panel[_ngcontent-%COMP%]:focus-visible {
  outline: 2px solid var(--fold-color-primary);
  outline-offset: 1px;
}



.fpop-inner[_ngcontent-%COMP%] {
  overflow-y: auto;
  overflow-x: hidden;
  overscroll-behavior: contain;
  border-radius: inherit;
}





.fpop-arrow[_ngcontent-%COMP%] {
  position: absolute;
  z-index: -1;
  width: 11px;
  height: 11px;
  background-color: var(--fold-color-surface-card);
  background-image: linear-gradient(var(--fold-color-surface-raised), var(--fold-color-surface-raised));
  border: 1px solid var(--fold-color-border-subtle);
  transform: rotate(45deg);
}




@media (prefers-reduced-motion: no-preference) {
  .fpop-panel[_ngcontent-%COMP%] {
    opacity: 0;
    transform: scale(0.96);
    transition: opacity var(--fold-motion-fast), transform var(--fold-motion-fast), overlay var(--fold-motion-fast) allow-discrete, display var(--fold-motion-fast) allow-discrete;
  }
  .fpop-panel[_ngcontent-%COMP%]:popover-open {
    opacity: 1;
    transform: none;
  }
  @starting-style {
    .fpop-panel[_ngcontent-%COMP%]:popover-open {
      opacity: 0;
      transform: scale(0.96);
    }
  }
}



.fpop-panel.fpop-no-top-layer[_ngcontent-%COMP%] {
  display: none;
  position: fixed;
  z-index: 2147483000;
}

.fpop-panel.fpop-no-top-layer.fpop-fallback-open[_ngcontent-%COMP%] {
  display: block;
  opacity: 1;
  transform: none;
}

@media (forced-colors: active) {
  .fpop-panel[_ngcontent-%COMP%] {
    outline: 1px solid CanvasText;
  }
  .fpop-arrow[_ngcontent-%COMP%] {
    border: 1px solid CanvasText;
  }
}`]})}export{f as FoldPopoverComponent};
